import { mkdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { OpenCode } from "@opencode/client";
import { Service } from "@opencode/client/service";
import { and, asc, desc, eq, inArray, sql } from "drizzle-orm";

import { env } from "~/env";
import { canSeeTask } from "~/server/access";
import { db } from "~/server/db";
import { memberships, type Role, runEvents, type TaskStatus, tasks } from "~/server/db/schema";
import { publishDelta, publishTaskChanged, recordEvent, type TaskScopeRow } from "~/server/events";
import { assertPublicUrl } from "./net";

const MODEL = env.OPENCODE_MODEL;
const AGENT = env.OPENCODE_AGENT;
const POLL_MS = 800;
const MAX_RUN_MS = 10 * 60 * 1000;
const MAX_URLS = 3;
const MAX_SOURCE_CHARS = 20_000;
const MAX_MEMORY_CHARS = 20_000;
// DeepSeek writes this markup when it tries to call a tool that the session denied.
const TOOL_SYNTAX = /DSML|<\/?invoke\b|<\/?parameter\b/;

const SYSTEM_PROMPT = `You are the Huddle agent for a team workspace. A teammate assigned you a task. Your final message is the draft that the team will review, edit and approve, so make it the finished deliverable itself.

You cannot call tools. Do not write tool calls, XML tags, function syntax or code fences. All available sources and approved precedent are included below. If a source could not be read, say so in one sentence in the deliverable.

Output only the deliverable. No preamble, no sign-off, no description of what you did. Do not mention skills, notes, skipped work or caveats. When approved precedent or fetched sources are included, use them and name the precedent you followed.`;

type AgentContext = { orgId: string; userId: string; role: Role };

type Client = ReturnType<typeof OpenCode.make>;

let client: Client | undefined;

async function getClient(): Promise<Client> {
  if (client) return client;
  const endpoint = await Service.ensure();
  client = OpenCode.make({ baseUrl: endpoint.url, headers: Service.headers(endpoint) });
  return client;
}

export async function runTask(taskId: string): Promise<void> {
  const task = await db.query.tasks.findFirst({ where: eq(tasks.id, taskId) });
  if (!task) return;
  const membership = await db.query.memberships.findFirst({
    where: and(eq(memberships.orgId, task.orgId), eq(memberships.userId, task.createdById)),
  });
  if (!membership) {
    await recordEvent(task, "error", { message: "The task creator is no longer in this org." });
    await setStatus(task, "failed");
    return;
  }
  const ctx: AgentContext = { orgId: task.orgId, userId: task.createdById, role: membership.role };

  try {
    await recordEvent(task, "status", { status: "running" });
    await publishTaskChanged(task);
    const sources = await fetchSources(task);
    const memory = await loadApprovedWork(task, ctx);
    const draft = await runSession(task, sources, memory);
    await recordEvent(task, "text", { text: draft });
    await db
      .update(tasks)
      .set({ status: "review", draft, draftVersion: sql`${tasks.draftVersion} + 1`, draftEditedById: null })
      .where(eq(tasks.id, task.id));
    await recordEvent(task, "status", { status: "review" });
    await publishTaskChanged(task);
  } catch (err) {
    await recordEvent(task, "error", { message: describeError(err) });
    await setStatus(task, "failed");
  }
}

async function runSession(
  task: TaskScopeRow & { title: string; prompt: string },
  sources: string[],
  memory: string,
): Promise<string> {
  const c = await getClient();
  const directory = join(tmpdir(), "huddle-agent");
  await mkdir(directory, { recursive: true });

  const session = await c.session.create({ location: { directory } });
  await c.session.switchModel({ sessionID: session.id, model: parseModel(MODEL) });
  await c.session.switchAgent({ sessionID: session.id, agent: AGENT });
  // The agent only writes text; sources are fetched by us so the SSRF check cannot be skipped.
  await c.session.update({
    sessionID: session.id,
    permissions: [{ action: "*", resource: "*", effect: "deny" }],
  });

  const prompt = [
    SYSTEM_PROMPT,
    `Task: ${task.title}\n\n${task.prompt}`,
    memory ? `Approved precedent from this org:\n\n${memory}` : "",
    sources.length ? `Fetched source material:\n\n${sources.join("\n\n---\n\n")}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");

  await c.session.prompt({ sessionID: session.id, text: prompt });

  const state = { published: "" };
  let idle = await awaitRun(c, session.id, task, state, Date.now());
  let draft = lastAssistantText(await c.session.context({ sessionID: session.id }));
  if (TOOL_SYNTAX.test(draft)) {
    await c.session.prompt({
      sessionID: session.id,
      text: "You tried to call a tool. Tools are unavailable and every fetch has already run. Rewrite the deliverable now using only the provided sources. Do not include tool calls, XML, function syntax, code fences or notes.",
      delivery: "queue",
    });
    idle = await awaitRun(c, session.id, task, state, Date.now());
    draft = lastAssistantText(await c.session.context({ sessionID: session.id }));
  }
  if (TOOL_SYNTAX.test(draft)) throw new Error("The agent tried to call a tool that is not available.");
  if (idle.outcome === "failed") throw new Error(idle.error?.message ?? "The agent run failed.");
  if (idle.outcome === "interrupted") throw new Error("The agent run was interrupted.");
  if (!draft) throw new Error("The agent returned no text.");
  return draft;
}

type Idle = { type: "idle"; outcome: "succeeded" | "failed" | "interrupted"; error?: { message: string } };

async function awaitRun(
  c: Client,
  sessionID: string,
  task: TaskScopeRow,
  state: { published: string },
  started: number,
): Promise<Idle> {
  let last: Idle | undefined;
  while (Date.now() - started < MAX_RUN_MS) {
    const messages = await c.session.context({ sessionID });
    const text = assistantText(messages);
    if (text.length > state.published.length) {
      const delta = text.slice(state.published.length);
      state.published = text;
      await publishDelta(task, delta);
    }
    const tail = messages.at(-1);
    if (tail?.type === "idle") {
      last = tail;
      break;
    }
    await steer(c, sessionID, task);
    await sleep(POLL_MS);
  }
  if (!last) throw new Error("The agent did not finish within 10 minutes.");
  return last;
}

async function steer(c: Client, sessionID: string, task: TaskScopeRow): Promise<void> {
  const rows = await db.query.runEvents.findMany({
    where: and(eq(runEvents.taskId, task.id), eq(runEvents.type, "steer"), eq(runEvents.consumed, false)),
    with: { user: { columns: { name: true } } },
    orderBy: asc(runEvents.id),
  });
  if (rows.length === 0) return;
  for (const row of rows) {
    await c.session.prompt({
      sessionID,
      text: `[steer from ${row.user?.name ?? "a teammate"}] ${String(row.payload.text)}`,
      delivery: "steer",
    });
  }
  await db
    .update(runEvents)
    .set({ consumed: true })
    .where(
      inArray(
        runEvents.id,
        rows.map((r) => r.id),
      ),
    );
}

async function fetchSources(task: TaskScopeRow & { prompt: string }): Promise<string[]> {
  const urls = [
    ...new Set((task.prompt.match(/https?:\/\/[^\s<>"')\]]+/g) ?? []).map((url) => url.replace(/[.,;:!?]+$/, ""))),
  ].slice(0, MAX_URLS);
  const sources: string[] = [];
  for (const raw of urls) {
    const id = crypto.randomUUID();
    await recordEvent(task, "tool_call", { id, name: "fetch_url", input: { url: raw } });
    try {
      const url = await assertPublicUrl(raw);
      const res = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(15_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status} from ${url.href}`);
      const body = (await res.text()).slice(0, MAX_SOURCE_CHARS);
      await recordEvent(task, "tool_result", { id, name: "fetch_url", content: body, isError: false });
      sources.push(`Source ${raw}:\n\n${body}`);
    } catch (err) {
      const message = describeError(err);
      await recordEvent(task, "tool_result", { id, name: "fetch_url", content: message, isError: true });
      sources.push(`Source ${raw} could not be read: ${message}`);
    }
  }
  return sources;
}

async function loadApprovedWork(task: TaskScopeRow, ctx: AgentContext): Promise<string> {
  const rows = await db
    .select({ title: tasks.title, draft: tasks.draft, createdById: tasks.createdById, visibility: tasks.visibility })
    .from(tasks)
    .where(and(eq(tasks.orgId, ctx.orgId), eq(tasks.status, "approved")))
    .orderBy(desc(tasks.updatedAt))
    .limit(20);
  const visible = rows.filter((row) => canSeeTask(ctx.role, ctx.userId, row)).slice(0, 5);
  const id = crypto.randomUUID();
  await recordEvent(task, "tool_call", { id, name: "load_approved_work", input: { limit: 5 } });
  await recordEvent(task, "tool_result", {
    id,
    name: "load_approved_work",
    content: visible.length === 0 ? "No approved work in this org yet." : visible.map((r) => `- ${r.title}`).join("\n"),
    isError: false,
  });
  if (visible.length === 0) return "";
  return visible
    .map((row) => `## ${row.title}\n\n${row.draft}`)
    .join("\n\n---\n\n")
    .slice(0, MAX_MEMORY_CHARS);
}

function parseModel(model: string): { providerID: string; id: string } {
  const slash = model.indexOf("/");
  if (slash === -1)
    throw new Error("OPENCODE_MODEL must be provider/model, for example opencode-go/deepseek-v4.1-flash");
  return { providerID: model.slice(0, slash), id: model.slice(slash + 1) };
}

function assistantText(messages: Awaited<ReturnType<Client["session"]["context"]>>): string {
  return messages
    .filter((m) => m.type === "assistant")
    .flatMap((m) => m.content)
    .filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("");
}

function lastAssistantText(messages: Awaited<ReturnType<Client["session"]["context"]>>): string {
  const assistant = messages.filter((m) => m.type === "assistant").at(-1);
  if (!assistant) return "";
  return assistant.content
    .filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("")
    .trim();
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function setStatus(task: TaskScopeRow, status: TaskStatus): Promise<void> {
  await db.update(tasks).set({ status }).where(eq(tasks.id, task.id));
  await recordEvent(task, "status", { status });
  await publishTaskChanged(task);
}

function describeError(err: unknown): string {
  if (err instanceof Error) return err.message;
  return String(err);
}
