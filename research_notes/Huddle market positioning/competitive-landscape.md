# Competitive landscape: shared, steerable, approvable agent runs (late 2026)

Scope note: Huddle's loop = a teammate assigns a task to a Claude agent → the whole org watches the run stream live → anyone can steer mid-run → the team co-edits the draft with version checks → an approver signs off → approved work becomes org memory. Everything below is evaluated against that loop, not against "AI coding" generally.

---

## Which products let multiple people watch, steer, or approve a single AI agent run?

### Takeaway

Live, multi-human steering of one agent run exists in exactly two shipped places — Warp's Agent Session Sharing and Databricks' Omnigent — and both are developer tools with no approval artifact and no draft. Everything else is either async handoff (Devin, Cursor, Copilot), multi-agent-but-single-human (Claude Code Agent Teams), or multiplayer only at the level of the agent's *definition* or its *Slack thread* (ChatGPT Workspace Agents, Claude Tag).

### Cited Findings

**Live shared sessions (multiple humans, one run, real time)**

- Warp Agent Session Sharing: "Multiple participants can observe and interact with the same session simultaneously, each with their own cursor and avatar"; viewers can request edit access and then send their own agent queries, run commands, and switch conversations. Works for Warp's agent *and* third-party CLI agents (Claude Code, Codex). Openable from app, any browser, or mobile with no install — [Warp docs](https://docs.warp.dev/agents/local-agents/session-sharing/)
- Warp shares are operational, not governance: sessions "expire automatically about one week after you create the share", there is "currently no separate control to delete a single shared session's data before that expiry", and "Secret Redaction isn't applied to Session Sharing" — [Warp docs](https://docs.warp.dev/agents/local-agents/session-sharing/)
- Omnigent (Databricks, open source + managed): a "meta-harness" over Claude Code, Codex, Cursor, Pi and custom agents that lets you "share a live agent session via URL with full history, so teammates can review, comment, and steer together in real time" — [Databricks blog](https://www.databricks.com/blog/introducing-omnigent-meta-harness-combine-control-and-share-your-agents); "watch it work live, co-drive it on your machine, or fork the conversation to continue on their own" — [GitHub](https://github.com/omnigent-ai/omnigent); on Databricks, sessions are governed by Unity AI Gateway with "cost controls, smart routing, and audit logs" — [Atlan summary](https://atlan.com/know/ai-agent/databricks/what-is-databricks-omnigent-meta-harness/) (secondary)
- Omnigent's own positioning is that collaboration is a *layer above* the harness: "sessions, policies, and skills stay with you no matter which agent or model is running" — [omnigent.ai](https://omnigent.ai/)

**Multiplayer but asynchronous (share a link, pick up later)**

- Devin: "Share any session to pick up where your teammate left off. Devin is natively multiplayer to collaborate on complex PRs" — [Cognition on X](https://x.com/cognition/status/2067673467349090743); "Every Devin session gets its own link that you can share and pick up where your teammate left off" — [Cognition on X](https://x.com/cognition/status/2041888298654650658)
- Devin roles are org-level, not per-run: Member / Admin / "DeepWiki Only", plus custom roles with fine-grained permissions on Enterprise — [Devin docs](https://docs.devin.ai/product-guides/invite-team)
- Cursor, asked directly for a live shared session: a Cursor staff reply (Jul 31, 2026) says "The live piece isn't there today: local agent sessions don't sync conversation state between people in real time." Workarounds are "shared transcripts" (a snapshot with a Fork button, Team/Enterprise only) and cloud-agent "team follow-ups" where "a teammate [can] open the same cloud agent and send it messages, so you're both steering one session" — async, admin-enabled, repo access required — [Cursor forum](https://forum.cursor.com/t/shared-live-agent-memory-for-teammates-on-the-same-project/167009)
- GitHub Copilot coding agent: assign an issue, it opens a PR, "then request a review from you when it's finished"; feedback loops through PR comments until approval. Approval is deliberately separated from authorship: "The person who created the issue can't be the final approver" — [GitHub blog](https://blog.github.com/ai-and-ml/github-copilot/assigning-and-completing-issues-with-github-copilot/)

**Multiplayer at the artifact level, not the run**

- ChatGPT Workspace Agents shipped "multiplayer editing" — but of the agent, not a run: access levels "Can chat / Can edit / Owner", a shared draft with explicit "Save conflict" handling ("it does not merge simultaneous changes in real time"), and version history with republish — [OpenAI Help](https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business)
- Same doc, on approval during a run: "By default, write actions for apps are set to **Always ask** during an agent run", configurable per app to Never ask or Custom, plus "action constraints" that limit what the agent may ask an app to do. The approval is granted by whoever is running the agent, not by a designated approver — [OpenAI Help](https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business)
- Workspace agents are distributable like internal products: private / anyone-with-link / publish to workspace directory, group sharing with inherited access, Slack channel deployment, scheduled runs, API triggers returning `202 Accepted` + `conversation_url`, and an Agent Analytics page counting unique users and runs — [OpenAI Help](https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business)

**Multi-agent, single human**

- Claude Code Agent Teams: "teammates share a task list, claim work, and communicate directly with each other", one session is the lead, you can step into any teammate's pane — but the human is singular: "Teammate permission prompts appear in the lead session, so approve them there yourself" — [Claude Code docs](https://code.claude.com/docs/en/agent-teams)
- Anthropic's own review of the feature nine months in frames it as one engineer coordinating parallel sessions ("three terminal sessions, one shared task list"), with file locking so two teammates can't claim the same task — [Towards AI](https://pub.towardsai.net/claude-codes-agent-teams-nine-months-later-20f28fd1abbd) (secondary)

**Single-player with an approval gate**

- Claude Cowork: "You come back to polished work for your review"; "Claude shows each step… Follow along from anywhere, and redirect it if you need to"; "Claude asks before acting… shows its plan and waits for your approval"; admins "set access by team, manage spend limits, and control tool permissions by department" and stream activity to a SIEM via OpenTelemetry — [claude.com/product/cowork](https://claude.com/product/cowork). No shared session, no second human.
- Claude Duet: proactive single-player agent with channels and morning briefs; "Approve before important actions… There are times it won't always ask, for example when it runs a task you've scheduled" — [claude.com/product/claude-duet](https://claude.com/product/claude-duet)

**Pricing (for the buyers' comparison)**

- Devin: Free $0, Pro $20, Max $200, **Teams flat $80/mo for up to 100 members** as shared credits (not a seat fee), Enterprise custom — [devin.ai/pricing](https://devin.ai/pricing); Cognition calls the Teams plan "usage based, with a minimum spend of $80/month" adding "collaboration, centralized billing, and admin controls" and notes it replaces the old $500/mo Team plan — [Cognition blog](https://cognition.com/blog/new-self-serve-plans-for-devin)
- GitHub Copilot: Pro $10, Pro+ $39, Max $100 per user/month; premium request units replaced by "GitHub AI Credits" starting June 1, 2026 — [Copilot plans](https://github.com/features/copilot/plans), [GitHub blog](https://blog.github.com/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/)
- Cursor: Hobby free, Pro $20, Pro+ $60, Ultra $200, Teams seats ~$40/user (per a secondary tracker, not Cursor's page) — [mem0 pricing roundup](https://mem0.ai/library/llms-and-models/cursor-pricing) (secondary)
- Claude Cowork: included in Pro ($17/mo annual, $20 monthly), Max $100, Ultra $200; enterprise controls sold on top — [claude.com/product/cowork](https://claude.com/product/cowork)

### Inferences

- The market has split the loop into three separable pieces — *watch* (Warp, Omnigent), *handoff/steer* (Devin, Cursor team follow-ups), *approve* (Copilot PR review, ChatGPT write approvals) — and nobody sells all three on one artifact.
- Where a product does have shared state, it is either ephemeral (Warp: one-week link) or engineer-shaped (Omnigent: a harness over CLIs). Neither produces a versioned draft that a non-engineer can edit and sign.
- Multiplayer in 2026 mostly means "one shared identity per channel/org" (Claude Tag, ChatGPT agent-owned connections), which solves visibility and creates a credential problem (see gaps).

### Gaps

- No public data found on how many people actually use Warp session sharing or Devin multiplayer sessions; vendor claims only.
- Could not verify Copilot Business/Enterprise per-seat pricing (page returned only individual tiers).
- Not researched in this pass: Google Jules, Replit Agent, Factory, Amp, Zed, LangSmith/LangGraph Studio, CrewAI, AutoGen, Manus, MultiOn, Airtable/Notion agent features. Treat their absence here as unexamined, not as absence of capability.
- Reddit/HN/G2 sentiment could not be retrieved directly (Reddit fetch returned nothing); sentiment claims below rest on HN comment pages and secondary blogs.

---

## For each product: collaboration model, approval/audit story, pricing, buyer

### Takeaway

Collaboration model sorts cleanly into four buckets, and the buyer follows the bucket: live shared session → platform/infra teams; async handoff → engineering managers buying seat-based coding agents; shared agent definition → IT/ops buying workspace suites; shared channel identity → business teams already living in Slack.

### Cited Findings

| Product | Collaboration model | Approval / audit | Price | Buyer |
|---|---|---|---|---|
| Warp | Live multi-viewer, multi-editor, avatars/cursors, web+mobile, any CLI agent — [docs](https://docs.warp.dev/agents/local-agents/session-sharing/) | None beyond link permissions + 1-week expiry; secret redaction not applied to shares — [docs](https://docs.warp.dev/agents/local-agents/session-sharing/) | Not verified in this pass; Warp markets "Teams of 10+ engineers" — [warp.dev/agents](https://www.warp.dev/agents) | Platform / infra engineers, "software factory" orgs |
| Omnigent (Databricks) | Live shared session URL, comment on files, co-drive, fork — [GitHub](https://github.com/omnigent-ai/omnigent) | OSS: none built in; Databricks managed: Unity AI Gateway audit logs, cost controls — [Atlan](https://atlan.com/know/ai-agent/databricks/what-is-databricks-omnigent-meta-harness/) (secondary) | Open source; managed via Databricks — [docs](https://docs.databricks.com/aws/en/omnigent/) | Data platform teams already on Databricks |
| Devin | Session link, async pick-up, "natively multiplayer" — [X](https://x.com/cognition/status/2067673467349090743) | Org roles Member/Admin/DeepWiki Only, custom roles on Enterprise — [docs](https://docs.devin.ai/product-guides/invite-team); ACU usage visible per session | $80/mo flat Teams, up to 100 members, shared credits — [pricing](https://devin.ai/pricing) | Eng managers buying autonomous PR work |
| Cursor | No live shared local session; shared transcript snapshot + Fork; cloud "team follow-ups" for async co-steering — [forum](https://forum.cursor.com/t/shared-live-agent-memory-for-teammates-on-the-same-project/167009) | Repo/PR review, Team/Enterprise sharing controls | $20/$60/$200; Teams ~$40/seat — [mem0](https://mem0.ai/library/llms-and-models/cursor-pricing) (secondary) | Individual devs → eng orgs |
| Claude Code Agent Teams | One lead session + teammate sessions sharing a task list; humans are not multi — [docs](https://code.claude.com/docs/en/agent-teams) | Permission prompts surface in lead session; per-teammate permission modes not settable at spawn — [docs](https://code.claude.com/docs/en/agent-teams) | Included in Claude plans / API usage | Senior engineers running parallel agents |
| GitHub Copilot coding agent | Assign issue → PR → review; no live watch/steer — [blog](https://blog.github.com/ai-and-ml/github-copilot/assigning-and-completing-issues-with-github-copilot/) | Strong: PR review cycles, repo reviewer rules, issue author cannot be final approver, security filter runs during work — [blog](https://blog.github.com/ai-and-ml/github-copilot/whats-new-with-github-copilot-coding-agent/) | $10/$39/$100 per user; AI Credits from Jun 1 2026 — [plans](https://github.com/features/copilot/plans) | Orgs already on GitHub, security-conscious |
| Claude Cowork | Single-player, cross-device, "redirect it if you need to" — [page](https://claude.com/product/cowork) | Per-action approval ("shows its plan and waits"), admin RBAC + spend limits + OpenTelemetry to SIEM — [page](https://claude.com/product/cowork) | Pro $17–20, Max $100, Ultra $200 — [page](https://claude.com/product/cowork) | Non-technical knowledge workers, teams on Claude |
| Claude Duet | Single-player proactive agent, channels, self-scheduled work — [page](https://claude.com/product/claude-duet) | Approve-before-action with scheduled-run exceptions — [page](https://claude.com/product/claude-duet) | Included in Pro/Max/Ultra/Team — [page](https://claude.com/product/claude-duet) | Executives / "chief of staff" use |
| Claude Tag | One shared Claude per Slack channel; anyone tags, anyone steers, same work visible to all — [help](https://support.claude.com/en/articles/15594475-what-is-claude-tag) | Org identity + admin-scoped tools, org-billed; Activity page lists every scheduled/one-time task and Agent Identity network calls; per-channel memory admins can review/delete — [help](https://support.claude.com/en/articles/15594475-what-is-claude-tag) | Team & Enterprise plans; Slack only, beta — [help](https://support.claude.com/en/articles/15594475-what-is-claude-tag) | Whole companies in Slack, non-devs included |
| ChatGPT Workspace Agents | Shared agent (definition + permissions), single runner per run; Slack deployment — [help](https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business) | Write actions default "Always ask"; action constraints; RBAC for enable/build/publish; Agent Analytics — [help](https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business) | Bundled in ChatGPT Business/Enterprise — [help](https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business) | IT/ops standardising repeatable workflows |

### Inferences

- Approval quality correlates with where the artifact lives: Copilot's approval is strong because the artifact is a PR with a real review UI; Warp's is weak because the artifact is a terminal scrollback.
- Seat pricing is collapsing in favor of shared credit pools (Devin flat $80/100 members, Copilot AI Credits, Claude plan limits). A small product charging per-seat for "watching" will be compared against free viewers.

### Gaps

- No verified pricing for Warp, Omnigent managed, Doe, Agentforce, Gumloop, Lindy, Zapier Agents.
- Devin's per-session concurrency limits ("up to 2 free SWE-2 sessions at a time per member" per [replicas.dev](https://replicas.dev/resources/devin-pricing), secondary) not confirmed on Cognition's own page.

---

## Which products target non-developers or mixed teams rather than only engineers?

### Takeaway

Non-developer agents now exist in volume, but they are single-player with an approval gate (Cowork, Duet) or a shared Slack identity (Claude Tag, Doe, Agentforce). Mixed-team *review* of agent output is still mostly "read the thread", not "co-edit and sign the draft".

### Cited Findings

- Anthropic explicitly splits the audience: Cowork "is built for non-coding knowledge work — research, analysis, document creation", Claude Code "is built for software engineering" — [claude.com/product/cowork](https://claude.com/product/cowork)
- Cowork ships department-level admin controls (access by team, spend limits, tool permissions by department, SIEM streaming), i.e. it is sold to IT for mixed teams even though the run itself is personal — [claude.com/product/cowork](https://claude.com/product/cowork)
- Claude Tag is aimed at organisations, not developers: "Grant Claude access to selected channels… anyone in the channel can tag @Claude in, and delegate tasks"; Access is "tightly controlled"; available on Team and Enterprise — [Anthropic news](https://www.anthropic.com/news/introducing-claude-tag)
- Claude Tag is "multiplayer" by design: "Within a given Slack channel, there's one Claude that interacts with everyone… anyone can see what it's working on, and can pick up the conversation from where the last person left off" — quoted from Anthropic's framing in [HN discussion](https://news.ycombinator.com/item?id=48648039)
- ChatGPT Workspace Agents are sold on repeatable business workflows, with examples "meeting follow-ups, process and route vendor, procurement, and approval requests, and qualify and engage inbound leads" — [OpenAI Help](https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business)
- No-code agent builders (Gumloop, Lindy, Zapier Agents, Copilot Studio) are consistently segmented as "business teams" vs n8n/Dify/Langflow for technical teams; Lindy is noted for embracing "human-in-the-loop approvals" — [Simular roundup](https://www.simular.ai/alternatives/best-ai-agent-builders), [Zapier blog](https://zapier.com/blog/best-ai-agent-builder/) (both vendor-authored, directional only)
- Slack is becoming the default surface for mixed-team agents: Agentforce in Slack, "every handoff and approval in one thread the team can read" — [Ando](https://www.ando.so/blog/ai-agents-in-slack) (secondary), [Slack](https://slack.com/ai-agents)
- Google shipped a single consumer-style "universal agent for work" (Gemini agent) rather than a team run surface — [Google Cloud blog](https://cloud.google.com/blog/products/ai-machine-learning/welcome-to-gemini-at-work-2026)

### Inferences

- The mixed-team buyer wants the agent *in the tool they already share* (Slack, ChatGPT, Drive), which is why Anthropic and OpenAI both shipped channel-shaped agents rather than a new app.
- A new app for mixed teams must beat "just tag @Claude in the channel", which means offering what Slack structurally cannot: private tasks, roles, versioned drafts, and a per-run audit trail.

### Gaps

- No usage or revenue figures for Cowork, Duet, Claude Tag, or Workspace Agents; adoption is unverifiable from public sources.
- Did not find any product marketing itself to "non-technical teams who need to approve agent output" as a primary category — closest is Doe, and its own page is the source.

---

## Where is the shared, steerable, approvable agent run still missing or weak?

### Takeaway

Weak in the same place everywhere: live shared *state* is either ephemeral (Warp), engineer-only (Omnigent, Cursor cloud), or asynchronous (Devin, Cursor transcripts, Copilot PRs) — and where a shared identity exists (Claude Tag, Workspace Agents, Claude Cowork with shared credentials) the audit/approval layer is the acknowledged hole.

### Cited Findings

- Cursor, staff, July 2026: "The live piece isn't there today… local agent sessions don't sync conversation state between people in real time"; shared transcripts are "a snapshot rather than a live feed"; real-time co-steering only exists for cloud agents via team follow-ups — [Cursor forum](https://forum.cursor.com/t/shared-live-agent-memory-for-teammates-on-the-same-project/167009)
- That thread attracted third-party attempts to fill the hole (an MCP "Relay" server for multi-agent coordination, and a wrapper "over almost every existing coding tool… a session link anyone can drop into"), which is demand evidence, not product evidence — [Cursor forum](https://forum.cursor.com/t/shared-live-agent-memory-for-teammates-on-the-same-project/167009)
- Warp's shared session is explicitly temporary and un-auditable: one-week expiry, "no separate control to delete a single shared session's data", and secret redaction explicitly not applied — [Warp docs](https://docs.warp.dev/agents/local-agents/session-sharing/)
- Claude Tag's audit story is partial: an Activity page listing scheduled/one-time tasks and Agent Identity network calls exists, but reporting on the launch argues "the trust layer that would prove what a shared async agent did is still unbuilt" — [aibuilderclub](https://www.aibuilderclub.com/blog/what-is-claude-tag) (secondary, opinion)
- Claude Tag's shared credentials were criticised immediately: "It uses shared credentials… all random people in that channel can now ask it to do stuff with code… opposite of what Cursor does" — [HN comment](https://news.ycombinator.com/item?id=48648039); the same risk is documented by OpenAI for agent-owned connections ("Anyone who can use the agent may be able to access data or perform actions through those connections as the creator") — [OpenAI Help](https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business)
- ChatGPT Workspace Agents explicitly do not merge concurrent human edits: "If another person saves changes before your changes are saved, you will see a **Save conflict** message… Refreshing replaces your local draft" — [OpenAI Help](https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business). No compare-and-swap, no version pinning on a run's output.
- Devin's multiplayer is a handoff, not a review gate: roles are org-scoped (Member/Admin), and the collaboration primitive is "share the link, pick up where they left off" — [docs](https://docs.devin.ai/product-guides/invite-team), [X](https://x.com/cognition/status/2041888298654650658)
- The "team plan ≠ team session" critique is being made publicly by practitioners: "You can buy ten seats for an agent product and still end up with ten private assistants. A colleague cannot see the work until you send a link" — [r/AI_Agents thread title/summary](https://www.reddit.com/r/AI_Agents/comments/1yf6f75/your_agent_has_a_team_plan_can_a_teammate/) (search snippet only; page fetch failed, treat as sentiment not fact)
- An aggregator's comparison table draws the same line: ChatGPT and Claude offer "shared chats and workspaces" but "sharing is closer to distribution than collaboration… a shared chat is a snapshot others can read, not a live session several people work inside together" — [doe.so](https://doe.so/info/multiplayer-ai-platforms-that-let-your-whole-team-work-in-one-session) (vendor-authored, directional)
- Marketplace pressure is real on the developer side: Omnigent is open source and already claims live shared sessions, file comments, co-driving, and forking across Claude Code/Codex/Cursor — [GitHub](https://github.com/omnigent-ai/omnigent) — so "shareable live agent session" is on its way to being table stakes for engineers.

### Inferences

- Concrete gaps a small product can hold, each with evidence above: (1) **persistent, permissioned shared runs** — Warp expires in 7 days and hides secrets poorly; (2) **reviewer/approver roles per run** — Devin and Cursor only have org roles and link access; (3) **human co-editing of the artifact with conflict control** — Workspace Agents ships a "Save conflict" dead end; (4) **private tasks inside a shared org** — every shared surface found is channel-public or link-public, none has per-task visibility; (5) **approved output becoming reusable org memory** — Claude Tag has per-channel memory, Cowork has per-user memory, nothing has "approved work becomes the team's memory" as a first-class object.
- The credible wedge is not "watch the stream" (Warp/Omnigent will commoditise, Omnigent is free) but "the run produces a versioned draft that a named approver signs, and the signature feeds the org's memory" — a governance claim, which is where incumbents are weakest and where their own docs admit the missing piece.
- If the wedge is chosen, expect Anthropic to compress it from below via Claude Tag (Slack, free with Team plans), so differentiation must live in what Slack cannot express: roles, private tasks, versioned drafts, and cross-task org memory.

### Gaps

- No hard adoption numbers for any shared-session feature; all "who uses this" claims are vendor marketing.
- Could not retrieve Capterra/G2 reviews for Warp, Devin, or Cursor collaboration features (no reliable fetch); sentiment is thin.
- No evidence found either way on whether buyers pay specifically for *approval* vs *speed*; pricing pages sell speed and seats only.

---

## Does any product already own the exact "team watches agent stream and approves draft" loop?

### Takeaway

No product owns all of it. Four products own a strict subset and each is missing one leg of the loop: Omnigent has watch + steer (no draft, no approval, developer-only); Warp has watch + steer (ephemeral, no approval); Devin has handoff + PR-level review (async, no live watching, no draft artifact); Claude Tag has shared visibility + steering (no draft, no approval gate, Slack only). Doe claims the closest full loop for knowledge work but is a vendor making an unverified claim.

### Cited Findings

- Omnigent: share live session URL with full history, comment on files in the workspace, send commands, fork — closest to "team watches and steers the run" — [omnigent.ai](https://omnigent.ai/), [GitHub](https://github.com/omnigent-ai/omnigent). Nothing in its docs describes an approval step or a versioned deliverable.
- Warp: "full visibility and control over agent activity… watch progress, review output, and steer the agent" — but the review unit is a session link that expires in a week, not an artifact — [Warp docs](https://docs.warp.dev/agents/local-agents/session-sharing/)
- Devin: "natively multiplayer to collaborate on complex PRs" — approval is delegated to the git host's PR review, not to Devin — [X](https://x.com/cognition/status/2067673467349090743), [Devin docs](https://docs.devin.ai/product-guides/invite-team)
- Claude Tag: "Everyone in a channel works with the same Claude, so anyone can steer it or pick up where it left off", with org identity, channel memory and an Activity page — [Claude Help Center](https://support.claude.com/en/articles/15594475-what-is-claude-tag). Output is a thread reply; no draft object, no approver, no version.
- Claude Cowork: steering and review exist, but for one person — "You come back to polished work for your review" — [claude.com/product/cowork](https://claude.com/product/cowork)
- Doe (doe.so) markets the loop almost verbatim for knowledge work: @Doe in a Slack channel, "the request, the agent's updates, and the finished result all happen in the same shared thread", plus a "Trace Panel" showing "every agent action in real time" and "approval gates before sensitive actions" — [doe.so](https://doe.so/info/multiplayer-ai-platforms-that-let-your-whole-team-work-in-one-session). This is the single closest match found, and also the least independently verifiable: the source is Doe's own comparison page, and no third-party review or funding data was located.
- An aggregator listing competitors to Cowork names the missing category explicitly: "A shared team workspace with agents inside it" is listed as a distinct product shape (Notion, ClickUp, Linear) rather than as something Cowork does — [todofor.ai](https://todofor.ai/alternatives/claude-cowork) (secondary)

### Inferences

- The exact loop is unowned, but it is being approached from three directions at once: harness-level (Omnigent, open source, free, fast), channel-level (Claude Tag, bundled with Team plans), and workspace-level (Doe, ChatGPT agents). A small product survives only by owning the artifact and the approval record, not the stream.
- Positioning that follows from the evidence: "the approval layer for agent work" — a versioned draft, a named approver, an immutable event log, and per-task visibility — sold to mixed teams, agnostic to which agent produces the run. That is a claim none of the researched products make.
- "Org memory of approved work" is genuinely unclaimed: Claude Tag keeps channel memory automatically, Cowork keeps per-user memory, nothing gates memory on human approval. Approval-gated memory is both a differentiator and a defensible data asset.

### Gaps

- Doe's actual capabilities, pricing, funding and customer base are unverified — its page is the only source found, and it is a competitive comparison page.
- No analyst coverage (Gartner/Forrester) of "multiplayer agent workspaces" was found; the category may not be named yet, which is itself a finding but also means no third-party market sizing.
- Did not verify whether Omnigent's Databricks-managed tier includes an approval workflow; the blog mentions policies and audit logs but no human sign-off step.
