import { sql } from "drizzle-orm";

import { runTask } from "~/server/agent/runner";
import { db } from "~/server/db";

const POLL_MS = 1_000;

// One worker per database. Starting a second one requeues the first one's active run.
async function claim(): Promise<string | undefined> {
  const rows = await db.execute<{ id: string }>(sql`
    with next as (
      select id from huddle_task where status = 'queued' order by "createdAt" limit 1 for update skip locked
    )
    update huddle_task t set status = 'running' from next where t.id = next.id returning t.id
  `);
  return rows[0]?.id;
}

await db.execute(sql`update huddle_task set status = 'queued' where status = 'running'`);
process.stdout.write("huddle worker ready\n");
for (;;) {
  const taskId = await claim();
  if (!taskId) {
    await new Promise((resolve) => setTimeout(resolve, POLL_MS));
    continue;
  }
  try {
    await runTask(taskId);
  } catch (err) {
    // A restart requeues the row; keep the worker alive for the next task.
    process.stderr.write(`task ${taskId} crashed: ${err instanceof Error ? err.message : String(err)}\n`);
  }
}
