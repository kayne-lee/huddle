function byId(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing #${id}`);
  return el;
}

const badge = byId("badge");
const events = byId("events");
const steer = byId("steer");
const draft = byId("draft");
const draftText = byId("draft-text");
const edited = byId("edited");
const approve = byId("approve");

const PLAN = [
  "1. Dual-write invoices to both ledgers for one week behind a flag.",
  "2. Backfill closed invoices from the last 24 months and compare totals per customer.",
  "3. Move reads to the new ledger one region at a time.",
  "4. Keep the old ledger read-only for 30 days, then remove it.",
];
const EDITED_LINE = "3. Move reads to the new ledger one region at a time, starting with APAC.";

type Step =
  | { kind: "status"; status: string }
  | { kind: "text"; text: string }
  | { kind: "tool"; name: string; input: string }
  | { kind: "result"; name: string }
  | { kind: "steer"; who: string; text: string }
  | { kind: "edit" }
  | { kind: "approve" };

const script: [number, Step][] = [
  [600, { kind: "status", status: "running" }],
  [500, { kind: "text", text: "I'll check whether the org has approved a similar migration plan before." }],
  [2200, { kind: "tool", name: "search_approved_tasks", input: '{"query":"migration"}' }],
  [900, { kind: "result", name: "search_approved_tasks" }],
  [700, { kind: "text", text: "The ledger cutover used a week of dual writes. I'll follow the same order." }],
  [2600, { kind: "steer", who: "Sam Kim", text: "Backfill 24 months. Finance audits two years." }],
  [1200, { kind: "text", text: PLAN.join("\n") }],
  [2600, { kind: "status", status: "review" }],
  [2400, { kind: "edit" }],
  [2600, { kind: "approve" }],
];

let timers: number[] = [];

function later(ms: number, fn: () => void) {
  timers.push(window.setTimeout(fn, ms));
}

function add(className: string, ...children: (string | Node)[]): HTMLLIElement {
  const li = document.createElement("li");
  li.className = className;
  li.append(...children);
  events.append(li);
  return li;
}

// Mirrors the app: model text streams into a live box, then the stored event replaces it.
function stream(text: string, animate: boolean) {
  if (!animate) {
    add("ev-text", text);
    return;
  }
  const li = add("ev-text live");
  const words = text.split(" ");
  words.forEach((_, i) => {
    later(i * 70, () => {
      li.textContent = words.slice(0, i + 1).join(" ");
    });
  });
  later(words.length * 70 + 150, () => {
    li.className = "ev-text";
  });
}

function setStatus(status: string) {
  badge.textContent = status;
  badge.dataset.status = status;
  add("ev-status", `Status: ${status}`);
}

function run(step: Step, animate: boolean) {
  switch (step.kind) {
    case "status":
      setStatus(step.status);
      if (step.status === "review") {
        steer.hidden = true;
        draft.hidden = false;
      }
      break;
    case "text":
      stream(step.text, animate);
      break;
    case "tool":
      add("ev-tool", `${step.name}(${step.input})`);
      break;
    case "result":
      add("ev-result", `${step.name} returned`);
      break;
    case "steer": {
      const who = document.createElement("span");
      who.textContent = `${step.who}: `;
      add("ev-steer", who, step.text);
      break;
    }
    case "edit": {
      const line = document.createElement("span");
      line.className = "changed";
      line.textContent = EDITED_LINE;
      draftText.replaceChildren(`${PLAN[0]}\n${PLAN[1]}\n`, line, `\n${PLAN[3]}`);
      edited.textContent = "Last edited by Jo Reyes · Saved";
      break;
    }
    case "approve":
      approve.hidden = true;
      edited.textContent = "Last edited by Jo Reyes";
      for (const el of draftText.querySelectorAll(".changed")) el.classList.remove("changed");
      setStatus("approved");
      break;
  }
}

function reset() {
  for (const t of timers) clearTimeout(t);
  timers = [];
  events.replaceChildren();
  badge.textContent = "queued";
  badge.dataset.status = "queued";
  steer.hidden = false;
  draft.hidden = true;
  draftText.textContent = PLAN.join("\n");
  edited.textContent = "Written by the agent · Saved";
  approve.hidden = false;
}

function play() {
  reset();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (const [, step] of script) run(step, false);
    return;
  }
  let t = 0;
  for (const [delay, step] of script) {
    t += delay;
    later(t, () => run(step, true));
  }
}

byId("replay").addEventListener("click", play);
reset();
const started = new IntersectionObserver(
  (entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    started.disconnect();
    play();
  },
  { threshold: 0.35 },
);
started.observe(events);

const flow = byId("flow");
const toggles = document.querySelectorAll<HTMLButtonElement>(".flow-toggle button");

function attr(el: HTMLElement, name: string): string {
  const value = el.getAttribute(name);
  if (value === null) throw new Error(`Missing ${name}`);
  return value;
}

function showVisibility(vis: string) {
  flow.dataset.vis = vis;
  for (const b of toggles) {
    const on = attr(b, "data-vis") === vis;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", String(on));
  }
  for (const li of flow.querySelectorAll<HTMLLIElement>(".browsers li")) {
    const gets = attr(li, "data-gets").split(" ").includes(vis);
    li.classList.toggle("skip", !gets);
    const label = li.querySelector("em");
    if (label) label.textContent = gets ? "Receives the event" : "Skipped by canSeeTask";
  }
}

for (const b of toggles) b.addEventListener("click", () => showVisibility(attr(b, "data-vis")));
