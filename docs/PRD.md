# Huddle PRD

Status: draft, 14 December 2026
Research behind this document: [Huddle market positioning](../reports/Huddle%20market%20positioning.md)

## 1. Position

**Huddle turns an agent's output into the team's decision, and the team's approved decisions into the agent's context.**

Category: approval and memory layer for agent work.
Wedge: internal account and research briefs. Low risk, weekly cadence, one obvious reviewer, and a document the team already forwards.
Buyer: a 200-5,000 person company with a named ops, research or customer-success function whose deliverable a human must sign before it leaves the building.

## 2. Why this position

- Live shared runs are no longer scarce. Cursor Projects, Kiro crews, Perplexity Teammates, Warp session sharing and the free Omnigent all shipped multi-viewer or steerable sessions between November and December 2026. A category claim of "multiplayer agent workspace" competes with bundled features and a free product.
- Buyers choose oversight over raw capability. Asked what would raise trust, buyers picked visibility and control over reliability 79% to 21%, and explanation quality is rated lower than accuracy (G2, 2026).
- Nobody ships approval-gated memory with provenance. Channel agents keep automatic memory; coding agents keep per-user memory. Neither makes a human decision the gate for what the agent may reuse.
- The incumbents are structurally weak here. A Slack channel cannot express a private task or separation of duties. Microsoft Agent 365 governs agents, not artifacts. A channel agent has no artifact to sign.
- The workaround is expensive. The team uses ChatGPT plus Slack plus a shared doc plus someone's memory, and 40% of US desk workers received AI work they had to redo in the past month, at about two hours per incident.

The consequence for the roadmap: do not spend the next quarter making the run prettier. Make the approval record and the approved corpus the product.

## 3. Goals

- G1: every approved task carries an auditable signature: who approved, which draft version, when.
- G2: an approved task measurably improves the next task through reusable, attributable memory.
- G3: a team can go from assigned task to approved artifact without leaving Huddle, in under one working session.
- G4: the review step reduces rework rather than moving it downstream.

## 4. Non-goals

- No model or agent runtime. Huddle runs agents through OpenCode; it does not compete on inference.
- No general chat, no workflow builder, no code review.
- No connector marketplace in the first release. One memory surface, read by other agents, is enough.
- No outcome-based pricing while the unit of value is a signed brief.

## 5. Anti-goals

- A rubber-stamp approval that records a click but no judgment.
- Approved memory that only Huddle can read.
- A horizontal "ask an agent anything" pitch that puts Huddle against Slack, Notion and Microsoft on price.
- A first moment of value with no second: a good first brief that never makes the next brief cheaper.

## 6. Users and jobs

| Role | Job |
|---|---|
| Assigner (member) | Turn a request into a task with enough context for the agent to start. |
| Reviewer (member) | Watch the run, correct it while it works, edit the draft, approve or send it back. |
| Viewer | See what the team is producing without changing it. |
| Admin | Control membership, visibility and who may approve. |

The approver is a role, not a rank. A viewer can be a named approver on a task if the org allows it.

## 7. Core loop

1. Assign: title, intent, links, visibility, and an optional precedent task.
2. Run: the agent streams text, tool calls and results to everyone who can see the task.
3. Steer: any contributor adds a message; the agent reads it on its next turn.
4. Review: the team edits one versioned draft; conflicts are detected, never overwritten.
5. Approve: a named person signs a specific version. The signature and the artifact become memory.

Every step must remain true under two people acting at once. The product's claim is coordination, so races are product bugs, not edge cases.

## 8. Requirements

### P0: required before the next external demo

**R1. Signature on the artifact**
- Approval stores approver, draft version and timestamp together. The UI shows `Approved by NAME · vN · DATE`.
- An approved version cannot be edited or re-approved. A later edit starts a new version and clears the signature.
- The approval event is part of the run log with the approver's identity.
- Org setting `separationOfDuties` (default off): when on, the assigner cannot approve their own task.
- Acceptance: two browsers, approver A signs v3; B edits; the signature is gone and the task returns to review. With separation on, the assigner's approve button is disabled with a reason.

**R2. Memory with provenance**
- `search_approved_tasks` returns title, approver, approval date, version and the approved text.
- The draft shows which approved tasks it reused, with links.
- Only approved work is searchable. Failed, running and rejected work never is.
- Acceptance: a new task's run lists `search_approved_tasks` with two results, and the brief names both precedents. A viewer cannot see a private precedent through the agent.

**R3. Review that reduces work**
- The editor shows a diff against the version the agent produced, and against the last approved version when one exists.
- A clean review says `No changes` explicitly; an empty diff must not read as a failure.
- A conflict preserves the local edit, names who changed the draft, and offers load-theirs without losing the local text.
- Acceptance: two editors type at once; the loser keeps their text, sees the other author's name, and can recover in one click.

**R4. Runs survive a restart**
- A run is a queued job outside the web process. A worker restart requeues the active run; it never strands the task in `running`.
- Failed tasks can be retried without creating a duplicate task.
- Acceptance: kill the worker during a run and restart it; the task leaves `running` and reaches review or a visible failure. Retry starts exactly one new run.

**R5. Audit export**
- An org admin can export a task's run log as JSON: prompt, steering with author, tool calls with inputs and outputs, draft versions, approval identity and time.
- Acceptance: the export contains no event the exporter cannot see, and no draft version that was never approved is labelled approved.

### P1: next quarter

- Presence: who is viewing a task, who is typing in the draft.
- Concurrent editing: replace compare-and-swap saves with a shared document, keeping the version boundary for approval.
- Approval policy per task: every action, irreversible actions only, or routine-exempt.
- A read-only MCP server over the approved corpus, scoped to the caller's org and visibility.
- Rejection with a reason, stored as memory the agent may read but not reuse as approved.
- Slack notification on review and approval, without moving the artifact into Slack.
- Spend cap per org and per task, visible before the run starts.

### P2: later

- SSO, SCIM and audit retention controls.
- Connectors that carry approval state and version (Drive, Notion, Jira, Linear, GitHub).
- Per-client spaces and billing for agencies and consultancies.
- Templates for the wedge: account brief, renewal brief, research brief, weekly ops brief.

## 9. What exists today

| Capability | State | Gap |
|---|---|---|
| Orgs, roles, private tasks | Built | Role change applies on reconnect |
| Live run stream and steering | Built | Text arrives in ~1s chunks from the OpenCode session; not per-token |
| Versioned draft and conflict detection | Built | No diff view; conflict recovery is coarse |
| Approval | Built | Signature stores approver and version, no timestamp; no separation setting |
| Approved-task memory | Built | Loaded into the prompt as recent precedent; no provenance or reuse evidence in the UI |
| URL fetching | Built | Prefetched before the run; private addresses blocked after DNS lookup |
| Retry a failed task | Built | — |
| Durable runs | Built | One worker per database; no heartbeat |
| Audit log | Stored per event | No export |
| MCP / integrations | None | — |

## 10. Metrics

North star: **approved artifacts reused per org per month**.

Supporting:
- Approval rate: review tasks that reach approved within 7 days.
- Time to approval: median minutes from run end to signature.
- Reuse rate: share of new drafts that reference at least one approved precedent.
- Rework rate: share of approved artifacts edited again within 14 days.
- Review load: editor minutes per approved artifact.

Pilot targets for one team over 90 days: 10 approved artifacts per week, 30% reuse on new drafts, median time to approval under 30 minutes, rework under 10%.

## 11. Risks

| Risk | Mitigation |
|---|---|
| Incumbent bundles approval into a channel product | Own private tasks, separation of duties, versioned signatures and cross-task memory, which a channel cannot express |
| Approval becomes a rubber stamp | Record rejection reasons, show what changed between versions, measure rework |
| Memory becomes a silo | Ship the read-only MCP surface early; make the corpus readable outside Huddle |
| Teams never reach a second moment of value | Instrument reuse from day one; a brief that is not reused is a failed brief |
| Setup cost kills adoption | One org, one join code, one review screen. No workflow builder |
| Run reliability damages trust | Durable queue and retry before any external pilot |

## 12. Decisions needed

1. Is separation of duties a per-org setting (recommended) or always on for regulated orgs?
2. Is the first wedge account briefs or weekly ops briefs? Pick one for the demo and landing page.
3. Does the approver need a rejection reason in P0, or can it wait for P1?
4. Is the audit export a file download or an API endpoint first?

## 13. Roadmap

Milestones live in [PLAN.md](../PLAN.md). M6 presence, M7 concurrent editing, M8 durable runs, M9 deploy, M10 signed artifacts and memory provenance.
