# Huddle

A multiplayer workspace for agent tasks. Someone on the team assigns a task, an agent runs it, and everyone in the org sees the run as it streams. Anyone can steer the agent mid-run. When it finishes, the team edits the draft together and one person approves it.

Built on the T3 stack: Next.js App Router, tRPC v11, Drizzle + Postgres, NextAuth v5 and Tailwind v4. Agent runs go through OpenCode, so they use whichever provider that CLI is signed in to.

## What it does

- **Orgs and roles.** Admins, members and viewers. Viewers can watch but not create, steer, edit or approve. A task can be private to its creator and the org's admins.
- **Live runs.** Token output, tool calls and status changes reach every viewer in real time.
- **Steering.** Messages sent while the agent works are added to its next turn, attributed to the sender.
- **Shared review.** The draft autosaves. If two people edit at once, the slower save is rejected and that person sees whose change came in.
- **Visible signature.** An approved task shows who approved which draft version.
- **Retry.** A failed run can be retried without creating a duplicate task.
- **Org memory.** Each run starts with the org's recently approved work, limited to what the task's creator can see.

Product direction: [docs/PRD.md](docs/PRD.md). QA notes: [docs/qa.md](docs/qa.md). Demo: [docs/huddle-demo.mp4](docs/huddle-demo.mp4), a real run through OpenCode.

## How a run works

```
task.create ──► huddle_task (queued)
                    │  worker claims with SELECT ... FOR UPDATE SKIP LOCKED
                    ▼
              agent run ──► recordEvent ──► Postgres insert + NOTIFY huddle_events
                                                       │
                                 every server instance LISTENs
                                                       │
                                      in-process emitter keyed by org
                                                       │
                         tRPC subscription per browser (SSE), filtered by canSeeTask
```

The worker fetches URLs from the brief before the model call (private addresses are rejected after DNS resolution) and loads approved precedent from the org. The model gets no tools, so it cannot fetch or read files during the run. Steering prompts the live session. Text and status changes reach viewers in chunks of about a second.

## Running locally

Requires Node 20+, Docker, and the OpenCode CLI signed in.

```sh
npm install
cp .env.example .env
docker run -d --name huddle-postgres -e POSTGRES_PASSWORD=password -e POSTGRES_DB=huddle -p 5432:5432 postgres:17
npm run db:push
npm run dev
```

`npm run dev` starts the web app and the worker. In production, run `npm start` and `npm run worker` as separate processes. Use one worker per database: a second worker requeues the first one's active run.

`OPENCODE_MODEL` defaults to `opencode-go/deepseek-v4.1-flash`; set it to any `provider/model` the CLI can use. `OPENCODE_AGENT` defaults to `build`.

In development, the sign-in page has a "Dev login" that accepts any name. Sign in as different names in two browser profiles to try it as two teammates: one creates an org, the other joins with the code shown on the board.

To sign in with GitHub, create an OAuth app with callback `http://localhost:3000/api/auth/callback/github` and set `AUTH_GITHUB_ID` and `AUTH_GITHUB_SECRET`.

## Checks

`npm run check` runs Biome, the TypeScript compiler, the unit tests and `scripts/slop-check.sh`, which fails on emoji, filler words, type escapes and comments that narrate code.

## Known limits

- One worker per database. A worker restart requeues its active run; a second worker would also requeue it.
- The OpenCode service must be running and signed in. The worker starts the local service when the CLI is installed.
- A subscription reads the user's role once, when it connects. A role change applies the next time the page reconnects.
- The model cannot fetch new URLs mid-run. Links in the brief are fetched before the run and blocked if they resolve to a private address.
- A host can rebind between the URL check and the fetch. Aliases and literal private addresses are rejected; a DNS race is not.
