# QA report

Date: 14 December 2026
Scope: the full team loop, permissions, review conflicts, URL fetching and failure handling, exercised in two browser contexts against a local Postgres.

## Environment

- Agent runs go through the local OpenCode service with `OPENCODE_MODEL=opencode-go/deepseek-v4.1-flash`; the CLI is signed in.
- A separate worker process claims queued tasks. `npm run dev` starts the web app and the worker.
- The demo video is a real run through OpenCode on a production build (`next build` + `next start`).
- `npm run check` passes: Biome, `tsc`, 28 unit tests, slop-check. `npm run build` passes.

## What passed

- A real run end to end: create, worker claim, OpenCode session, streaming output, review.
- Steering from a second user reached the live session and changed the draft to lead with the churn risk.
- The run loaded approved precedent (`load_approved_work`) and the draft cited the approved Northwind renewal brief.
- `https://example.com` in a brief was fetched before the run; the draft returned `Example Domain`.
- `http://127.0.0.1:3000` was rejected after DNS/IP resolution, and the draft said it could not be read.
- Dev login as two names in separate contexts; org create, join by code.
- Assigning a task opens the run; the second user's board updates over the subscription.
- Draft autosave; the second user sees the first user's edit.
- Two editors save at once: the loser keeps their text, sees `changed the draft while you were editing`, and is offered `Load their version`.
- Viewer role: no create form, draft is read-only, no approve button.
- Private task: hidden from a member's board; visible to the admin.
- Approval stores approver and version; the header shows both.
- Retry on a failed task resets it and reaches review.
- Production `next start` serves orgs and tasks after the host fix below.

## Findings

| # | Severity | Finding | Status |
|---|---|---|---|
| 1 | High | The configured Anthropic key was rejected, so every real run failed at the first model call. | Fixed: the Anthropic client is gone; runs go through the authenticated OpenCode service |
| 2 | High | Production `next start` returned `UntrustedHost` for every Auth.js request, so the org and task pages 500'd on a self-hosted deployment. | Fixed: `trustHost: true` in the auth config |
| 3 | Medium | Assigning a task left the user on the board while the run started. | Fixed: navigate to the task after create |
| 4 | Medium | A failed task had no recovery path. | Fixed: `task.retry`, guarded to `failed` |
| 5 | Medium | Reopening a task within the 30-second cache window showed an old run; a reconnect did not replay missed events. | Fixed for stored state: queries refetch on mount and when a subscription starts. Text deltas published during a gap are still not replayed. |
| 6 | Medium | The runner lived in the web process, so a restart stranded a running task. | Fixed: the web process only queues; a worker claims with `SKIP LOCKED` and requeues `running` rows on start |
| 7 | Low | Approved tasks showed no approver or signed version. | Fixed: header shows `Approved by NAME · vN`; the approval event carries the version |
| 8 | Low | The draft header read `Unsaved` during a conflict. | Fixed: reads `Conflict` |
| 9 | Low | The task page renders `Loading...` on first paint even though the server already fetched the task. | Open |
| 10 | Low | A role change applies when the subscription reconnects, not immediately. | Open |
| 11 | Low | `fetch_url` blocked private hostnames by name only, not resolved addresses. | Fixed: the URL is rejected if any resolved IPv4 or IPv6 address is private; `net.test.ts` covers the ranges |
| 12 | Low | The board shows a failed task but not why it failed. | Open |
| 13 | Low | The board rendered empty columns while the task query loaded. | Fixed: shows `Loading tasks...` |
| 14 | Low | Steering sent just after review started failed silently. | Fixed: the form shows the server error and keeps the text |
| 15 | Low | When a source is blocked, a weaker model may write tool-call syntax into the draft instead of a sentence. | Mitigated: sources include the failure reason, and one corrective turn retries; a second failure fails the run |
| 16 | Medium | The model cannot fetch a URL mid-run or choose what to search; links are read only if present in the brief, and memory is the recent approved work. | Open: acceptable for the brief wedge, not for research-heavy tasks |
| 17 | Medium | Only one worker is safe per database. A second worker requeues the first one's active run. | Documented in the README |
| 18 | Low | OpenCode's global plugins and instructions load into every session, inflating input tokens and pulling toward coding-agent behavior. | Open: the system prompt keeps the draft clean, but a dedicated OpenCode config would remove the overhead |

## Repro notes for open items

- 5: open a task while a run is active, drop the network for 20 seconds, restore it. Stored events and the draft come back; text deltas from the gap do not.
- 9: load a task URL with a cold cache. The server HTML contains the task, but the client query still renders the loading state first.
- 15: put `http://127.0.0.1:3000` in a brief. The prefetch records a blocked result; the model sometimes writes the attempted tool call as text, then the corrective turn rewrites it.
- 17: start two workers while a task runs. The second worker's startup requeues the running row.

## Not tested

- Providers other than `opencode-go/deepseek-v4.1-flash`.
- Killing the worker mid-run and watching the requeued run finish. The recovery query runs on start and the claim path was exercised, but not the kill itself.
- Approving from a stale version after another person edits; the compare-and-swap branch is covered by code review, not a browser test.
- Subscription visibility for a private task created after a viewer connects.
- Mobile layout, screen reader order, keyboard-only review flow.
- Load: many concurrent runs, Postgres NOTIFY payload limits at high token rates.
