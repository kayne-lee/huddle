# Huddle: differentiation and retention patterns for a small multiplayer AI-agent workspace

Scope note: Huddle already ships orgs/roles, live-streamed agent runs, mid-run steering, version-checked draft editing, approval, private tasks, and approved-work memory. These notes focus on what would make those primitives defensible and what to build/sell around them. All figures are as reported by the cited source; vendor-reported ARR and usage numbers are marked.

## Which collaboration primitives create durable retention in AI tools: shared sessions, presence, approvals, audit trails, reusable team memory/context, templates, integrations?

### Takeaway
Reusable team context — approved artifacts, decisions, and skills that persist across sessions and across agents — is the only primitive here that compounds and creates real switching cost. Live multiplayer sessions and presence went from differentiator to table stakes in a single quarter (Nov–Dec 2026): Cursor, Kiro, Perplexity, Warp, Amp, Atlassian and Slack all shipped some form of shared agent session. Approvals and audit trails are retention through compliance and habit, not delight. Templates are copyable and integrations are expected. Huddle's durable asset is the approved-work corpus, not the live run.

### Cited Findings

**Shared context and memory compounds**
- Notion's 2026 repositioning is explicitly from "workspace" to "context system for every agent": it reports roughly half of pages in Notion are now created by agents, AI usage up 9× in the year, and MCP volume up roughly 60× — [Notion, "The Next Era of Notion"](https://www.notion.com/blog/the-next-era-of-notion) (company-reported).
- Notion 3.8 (Oct 2026) sells "shared context" as the product: connect any MCP agent so switching agents doesn't mean starting over, with admin visibility into who connected which tool and revocation per person — [Notion 3.8 release notes](https://www.notion.com/releases/2026-10-13).
- Notion open-sourced Lore, a shared memory layer for agents, and reports from an internal pilot that 55–60% of stored memories were experiential and worth keeping, 15–20% duplicates, 8–12% inferable by the agent — [Notion, "Building Shared Memory for AI Agents"](https://www.notion.com/blog/building-shared-memory-for-ai-agents-in-notion). The useful signal is that memory quality, not memory volume, is the hard part.
- Harvey reached a company-reported $400M ARR and 97% gross revenue retention by Q3 2026, with 80% of the Am Law 100 as customers. Its "system of record" framing (Vault files grew 2×+ in the quarter; 1.2B documents stored) is the retention mechanism, not the model — [Harvey Q3 recap](https://x.com/harvey/status/2105675947693183113); [Sacra](https://sacra.com/c/harvey) (company-reported/estimated).
- Kiro's shared crews give a whole team one memory, one skill set, shared schedules and connected tools, and record every request, correction and approval against the person who made it — [Kiro, "Shared Kiro Crew"](https://kiro.dev/blog/crew-for-teams) (launched Nov 30, 2026).

**Multiplayer sessions and presence are now table stakes, not a moat**
- Cursor made Projects multiplayer on Nov 10, 2026: shared context (plans, docs, designs, tasks, skills, memories), a shared task board, agent-to-agent coordination across teammates, and on-call handoff where the next engineer's coordinator picks up in-flight work — [Cursor, "Projects is now multiplayer"](https://cursor.com/blog/projects-multiplayer).
- Kiro's shared crew shares every session; anyone with access can give work, correct the approach, or review results — [Kiro](https://kiro.dev/blog/crew-for-teams).
- Perplexity launched multiplayer Teammates on Dec 9, 2026: colleagues and multiple agents in one Project, editing the same deliverables, with one accountable owner — [Perplexity](https://www.perplexity.ai/hub/blog/multiplayer-teammates).
- Warp shipped Agent Session Sharing with multi-viewer cursors/avatars, live steering, and browser access without install — [Warp docs](https://docs.warp.dev/agents/local-agents/session-sharing).
- Atlassian announced its Agentic Multiplayer Protocol and says humans and agents already collaborate over 10 million times a month on its platform, backed by a 250B+ connection Teamwork Graph — [Atlassian](https://www.atlassian.com/blog/company-news/team26-europe-ai-platform).
- Devin's Teams plan ($80/month flat, up to 100 members as of Dec 2026) lists "share and collaborate with multiplayer sessions" as a paid team feature — [Devin pricing](https://devin.ai/pricing).
- A December 2026 comparison counts seven-plus tools offering shared agent sessions across three forms: shared live workspaces (AQ, Conductor, Amp, Agor), review-first control planes (HumanLayer, Zed Delta) and team channels (Slack Code) — [Reinvently](https://reinvently.co.uk/blog/multiplayer-coding-agents-compared/); [Kylon comparison](https://kylon.io/blog/multiplayer-ai-agents-compared).

**Approvals and audit trails create retention through governance**
- KPMG's 2026 survey: 30% require human approval for every agent action, 29% allow pre-approved routine tasks, 48% always require human approval for irreversible actions, and 71% do not authorize agents to initiate financial transactions — [KPMG, "Managing risk, controls and trust"](https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/realizing-ai-value-managing-risk.pdf).
- EY's Trust in Agentic AI survey: 99% of organizations report at least one agent issue or near-miss in the past year; 41% let agents make or approve material business decisions; only 6% can monitor, detect and recover from agent errors across most agents — [EY](https://www.ey.com/en_gl/newsroom/2026/12/ey-survey-organizations-with-connected-ai-agent-controls-more-likely-to-report-greater-savings-and-to-reinvest-in-growth).
- 46% of organizations cannot easily produce a complete audit trail of a specific agent's last 30 days of activity — [EMA Research, "Agents Without Guardrails"](https://go.cyberproof.com/hubfs/EMA-Research-Report-Agents-Without-Guardrails.pdf).
- Nylas's H2 2026 survey: 53% can fully attribute what an agent did; where agents run on an employee's account rather than their own identity, only 51% have full audit capability — [Nylas](https://www.nylas.com/blog/the-state-of-agentic-ai-h2-2026/).

**Integrations are expected, and distribution beats destination**
- Slack reports 50% of messages now come from apps and agents, 127M MCP tool calls per week doubling quarter over quarter, and 1.9M weekly users of third-party agents — [Salesforce/Slack stats](https://www.salesforce.com/news/stories/slack-stats) (company-reported).
- Vercel's internal "V" superagent launched as a standalone web app and saw limited adoption; after moving into Slack it saw a 250% increase in adoption. Slack's own write-up attributes this to the app being "not multiplayer and not where work happened" — [Slack, "Solving the last-mile problem"](https://slack.com/blog/ai/the-last-mile).
- Slackbot is described as the fastest-adopted AI product in Salesforce history, with 96% satisfaction and 80% of users using it daily internally — [Slack customer story](https://slack.com/customer-stories/slackbot) (vendor-reported).

**Templates and reusable skills spread adoption but do not lock anyone in**
- At Exemplar, one program manager built a skill to draft recurring updates and the whole team adopted it; one company's business team built more than 2,000 skills — [Slack](https://slack.com/blog/news/slackbot-ai-for-every-employee) (vendor-reported).
- Notion and Kiro both ship reusable "skills" as a first-class object, which suggests skills/templates are converging into the same primitive as memory — [Notion 3.8](https://www.notion.com/releases/2026-10-13); [Kiro](https://kiro.dev/blog/crew-for-teams).

### Inferences
- Ranked retention strength for Huddle: (1) approved-work corpus + decision record, (2) approval/audit history tied to named people, (3) shared skills/templates derived from that corpus, (4) integrations into where review already happens, (5) live presence/steering. Presence is the demo; the corpus is the business.
- Huddle should make the memory visibly compound: every approval should add a reusable, searchable precedent with provenance (who approved, when, against which draft version). "Search previously approved work" is stronger if it returns the approval decision and the diff, not just the text.
- Live steering is now a feature parity item. It will not differentiate by late 2027. The differentiated claim should be "the team's approved judgment is the agent's context" rather than "watch your agent work."
- The strongest lock-in is cross-agent context: if Huddle's memory is readable by other agents via MCP, Huddle becomes the neutral context layer (Notion's play). If it is readable only inside Huddle, customers will treat it as a silo and resist.

### Gaps
- No public retention or churn benchmarks specific to multiplayer AI workspaces; every multiplayer launch cited is from Nov–Dec 2026 and too new for outcome data.
- No public evidence that live steering or presence increases retention versus asynchronous review. The claim is plausible but unmeasured.
- Vendor-reported satisfaction (Slackbot 96%) and usage (Notion 9×, Slack 50% agent messages) are unaudited and should not be treated as independent benchmarks.

## What has worked for "AI ops" / "AI teammate" products in positioning: vertical focus vs horizontal, outcome-based pricing, replacing an existing workflow vs adding a tool, bottom-up vs top-down?

### Takeaway
Vertical depth and replacing an existing budget line beat horizontal "AI for everyone." Outcome pricing works when the outcome is unambiguous and high-volume (support resolution), and fails as a small-team motion because the measurable unit and the contract floor are both enterprise-shaped. Bottom-up adoption inside an existing workflow is the reliable distribution path; top-down is how you monetize once audit and procurement matter. The most robust positioning is "the review and approval layer for agent work in [specific function]," sold to a team already doing that review manually.

### Cited Findings

**Vertical focus won where horizontal tools stalled**
- Harvey: $400M ARR in about four years, 97% GRR, 80% of the Am Law 100, 3,500+ organizations, and expansion from law firms into in-house legal, compliance, procurement and tax — [Harvey Q3 recap](https://x.com/harvey/status/2105675947693183113); [OTPP press release](https://www.otpp.com/en-ca/about-us/news-and-insights/2026/teachers-venture-growth-invests-in-harvey-ai-legal-platform).
- Harvey's revenue is seat-based, and internal usage data show median seat count doubles within 12 months — a land-and-expand motion inside a named vertical — [Sacra](https://sacra.com/c/harvey).
- Tome reached 25M users but only ~$2–3.5M revenue and under 2% paid conversion, then shut down its presentation product in April 2025. Founder Keith Peiris: the model "didn't have enough context to really understand the presenter, the audience, the relationship," and no amount of general reasoning fixes that — [Scuttlebutt summary of the a16z interview](https://daily.scuttlebutt.co/p/none-of-us-like-the-product-lightfield); [Alp Suleyman case notes](https://alpsuleyman.com/en/cases/tome).
- Tome's successor, Lightfield, went vertical (AI CRM for sales), started with ten hand-picked startups using an unfinished product, and reached 1,000 paying customers in ten months — [Alp Suleyman](https://alpsuleyman.com/en/cases/tome); [Scuttlebutt](https://daily.scuttlebutt.co/p/none-of-us-like-the-product-lightfield).

**Outcome pricing: strong alignment, enterprise-shaped economics**
- Sierra charges per agreed outcome (resolved conversation, saved cancellation, upsell) and says unresolved or escalated cases are usually free; it explicitly does not rely on seat-based pricing — [Sierra, "Outcome-based pricing for AI agents"](https://sierra.ai/blog/outcome-based-pricing-for-ai-agents).
- Published per-outcome list prices in late 2026: Fin $0.99 per outcome ($1.99 voice), Zendesk $1.50 committed/$2.00 pay-as-you-go per automated resolution, Salesforce Agentforce $2.00 per conversation whether resolved or not — [lowob benchmark, Nov 30 2026](https://lowob.com/research/per-resolution-pricing-benchmarks/).
- Sierra publishes no rate card; third-party estimates put entry contracts near $150K/year with $50K–$200K implementation, and per-resolution cost falling from ~$5.56 at 3,000 resolutions/month to ~$0.49 at 60,000 — [Open.cx analysis](https://www.open.cx/blog/sierra-ai-pricing); [RTCI review](https://www.resolutionindex.com/reviews/sierra-ai). Treat as estimates, not list prices.
- Devin retired its $500/month Team entry plan and ACU billing in April 2026, replacing it with $20 Pro, $200 Max, and $80/month Teams for up to 100 members — an explicit move to lower the bottom-up entry point — [Cognition](https://cognition.ai/blog/new-self-serve-plans-for-devin); [Devin pricing](https://devin.ai/pricing).

**Replacing a workflow beats adding a tool**
- Slack's Vercel case is the cleanest statement: an agent as a separate destination failed; the same agent inside the existing conversation saw 250% more adoption — [Slack](https://slack.com/blog/ai/the-last-mile).
- Notion's own history describes AI Writer as a "GPT wrapper" and says the turning point was agents that understood customer context inside the workspace — [Notion](https://www.notion.com/blog/the-next-era-of-notion).
- MIT NANDA's contested 95% study still yields a defensible finding: externally sourced tools reached deployment ~67% of the time versus ~33% for in-house builds, and the report's stated barrier is tools that don't learn company context or fit workflows — [People Team AI analysis](https://peopleteamai.com/research/mit-95-percent-ai-pilots). The 95% headline itself is widely misreported; see the page-by-page critique — [Bardak](https://bardak.ai/posts/mit-95-percent-ai-pilots-fail).

**Bottom-up spreads; top-down monetizes**
- Microsoft's study of tens of thousands of engineers: trying Copilot CLI rose +216% when a quarter or more of skip-level peers used it, +82% when the direct manager did; retention rose +66% and +22% respectively. Engineers who already used IDE Copilot were more likely to try the CLI but 12–15% less likely to stick with it — [arXiv 2607.01418](https://arxiv.org/html/2607.01418).
- Slack says Slackbot adoption was organic: employees were not told to use it, and reusable skills spread peer to peer — [Slack](https://slack.com/customer-stories/slackbot) (vendor-reported).
- Harvey is the counter-case: top-down land with named law firms, then expand seats. A single customer (Allen & Overy) put it in front of ~3,500 lawyers who asked ~40,000 questions in an early trial — [Okara](https://okara.ai/blog/harvey-ai-revenue-growth).

### Inferences
- Huddle should not position as a horizontal "AI workspace." The winning frame is narrower: "the approval and memory layer for agent work in [function]," where the function already has a review ritual (research briefs, account briefs, support replies, compliance answers).
- Outcome pricing is a trap for a small-team product unless the billable unit is something Huddle can prove and the buyer already measures it. "Per approved artifact" is defensible and demoable; "per resolved outcome" invites disputes and requires a contract floor Huddle cannot support. A hybrid — seat base plus metered agent runs or approved artifacts — matches Devin's and Fin's revealed preference for low entry points.
- Bottom-up inside one team, then top-down when the buyer asks for SSO, retention policy, and audit export. Do not build enterprise admin before the team workflow sticks.
- Harvey's seat-doubling is the strongest argument for making Huddle's memory department-wide rather than per-user: the more approved work in the corpus, the more seats the champion can justify.

### Gaps
- No independent data on outcome-pricing retention or churn; vendor and reseller analyses dominate.
- No public evidence on whether small teams (10–50 seats) convert better on per-seat or per-artifact pricing in AI agents. All public benchmarks are enterprise or per-resolution support.
- Harvey, Sierra and Slack figures are company-reported and unaudited.

## How have products handled trust and review UX (diff review, citations, provenance, confidence, escalation to human)? What review UX do users praise or complain about?

### Takeaway
Users complain about volume and noise, not miss rate. Every credible AI reviewer now optimizes for silence and confidence, not comment count. Citations raise perceived trust even when they are wrong, so provenance must be verifiable at the claim level, not decorative. The strongest review UX combines a diff-like artifact, a confidence/severity signal, a named human approver, and a clean "no findings" state. Huddle's version-checked draft plus approval is already the right shape; the gap is making review cheap and the approval record reusable.

### Cited Findings

**Noise is the complaint; signal-to-noise decides adoption**
- LeadDev's 2026 AI code review survey: 70% worry about false positives and noisy feedback, 67% find AI judgment hard to trust on complex changes, 54% fear over-reliance, 23% cite lack of transparency, and only 3% have no significant concerns — [LeadDev AI Code Review Report 2026](https://leaddev.com/wp-content/uploads/2026/11/FINALL-AI-Code-Review-Report-2026.pdf).
- Greptile's audit of its own comments: ~19% good, 2% wrong, 79% nits that were technically correct but trivial. Filtering on team-specific reactions raised the share of comments addressed before merge from 19% to over 55% — summarized in [yceffort](https://yceffort.kr/en/2026/11/code-review-hard-for-humans-and-ai); the original is Greptile's own post (secondary citation here).
- GitHub says Copilot stays silent in 29% of reviews; Cursor's Bugbot ran the diff eight times shuffled, filtered by majority vote, then a validator — [yceffort](https://yceffort.kr/en/2026/11/code-review-hard-for-humans-and-ai).
- Practitioner thread: Copilot review has "terrible signal noise" while Bugbot has "very little noise and consistently finds things the very experienced humans on my team didn't"; Greptile was "pretty much pure noise" across three PRs — [Hacker News](https://news.ycombinator.com/item?id=46766961).
- CodeRabbit case accounts: 22 of 31 discussions of comment volume call it a problem; FerroEHR measured ~60% true positives over 25 PRs and replaced it with deterministic analysis; Lychee's maintainer rated 72% of 290 findings relevant; every account that discussed human review kept a person as the merge gate — [GILD Intelligence](http://gildhq.com/research/ai-code-review-in-agentic-workflows).
- A 2024 industrial study found developers resolved 73.8% of an AI reviewer's comments but PRs took longer to close (about 6 to 8 hours) — [SpecStory summary](https://specstory.com/learning/code-review/ai-code-review-noise).

**Citations and provenance: trust theater is real**
- 59% of consumers say citations would make them more likely to trust an AI answer; 74% say knowing the source is extremely or very important — [Raptive survey, Oct 2026](https://raptive.com/blog/trust-in-ai-answers-raptive-research).
- Citations increase self-reported trust even when the citations are random or fabricated; checking citations lowers trust — [AAAI study](https://ojs.aaai.org/index.php/AAAI/article/view/34550).
- Claim-level provenance can backfire: a CHI 2026 study found a claim-evidence interface significantly *lowered* trust versus standard citations and did not change editing behavior, because time pressure and interface complexity blocked engagement — [PaperTrail, CHI 2026](https://dl.acm.org/doi/full/10.1145/3772318.3791101).
- Eye-tracking work finds visible references act as authority cues; participants hovered over about two sources per session and often checked only that a source existed — [MDPI eye-tracking study](https://www.mdpi.com/1995-8692/19/4/89).

**Workslop is the demand driver for review UX**
- 40% of US desk workers received AI "workslop" in the past month; recipients spent about 1 hour 56 minutes per incident, estimated at $186 per employee per month — [HBR](https://www.hbr.org/2025/09/ai-generated-workslop-is-destroying-productivity); [Axios](https://www.axios.com/2025/09/24/ai-workslop-workplace-efficiency-study).
- A follow-up survey (n=962) found 52.7% admit sending workslop and 38% received it, costing ~3.4 hours/month; senders were seen as less trustworthy and reliable — [OSF preprint](https://osf.io/5f78h).
- Zapier's 2026 follow-up: the share spending 3+ hours/week fixing AI output fell from 58% to 48%, but the share saying AI increases productivity also fell from 92% to 83% — [Zapier](https://zapier.com/blog/ai-workslop).

**Human approval is expected, but approval alone does not prevent error**
- Nylas found teams requiring approval on every action report incidents at 58%, versus 54% in intermediate mode and 52% for teams letting agents act freely; the report cautions the direction is ambiguous — [Nylas](https://www.nylas.com/blog/the-state-of-agentic-ai-h2-2026/).
- EY warns human-in-the-loop is vulnerable to automation bias when reviewers defer to the agent rather than exercising independent judgment — [EY](https://www.ey.com/en_us/insights/ai/the-agentic-ai-paradox-control-isnt-a-brake-its-an-accelerator).

### Inferences
- Huddle's review UI should default to silence and severity. One high-confidence finding beats ten nits. A visible "checked X, found nothing" state matters because an empty result otherwise reads as failure — this is the same lesson GitHub and Bugbot learned.
- Show the draft as a diff against the last approved version, with the approving person's name and timestamp attached. That is the artifact-level equivalent of a merge gate, and it is what makes the approval record reusable as memory.
- Do not over-invest in citation chrome. Invest in claim-level traceability to *internal approved work* (which doc, which version, who approved it), because that is verifiable and is the thing a teammate can act on. External web citations are trust theater; internal provenance is audit evidence.
- Confidence labels should be coarse and actionable (e.g. "needs a human decision" vs "safe to approve"), because users misread numeric confidence. The 2026 factuality-indicator study found confidence indicators shift perceptions but effects disappear once the user learns the answer — [arXiv 2610.32883](https://arxiv.org/html/2610.32883).
- Escalation should route to a named role, not a channel. KPMG's finding that 30% require approval on every action and 48% on irreversible actions implies the product needs per-task approval policy, not a global toggle.

### Gaps
- No public study isolates review UX quality from model quality in an AI workspace; the code-review literature is the closest proxy but may not transfer to prose artifacts.
- No data on how often reviewers actually read approval requests versus rubber-stamping them in team AI tools. EY flags automation bias but gives no rate.
- The claim-level provenance evidence is mixed (raises trust vs lowers trust), and no study covers internal-document provenance.

## What role do MCP servers/integrations and data connectors play in adoption? Which integrations are table stakes for a team product in 2026?

### Takeaway
MCP is now the default integration surface and is moving from read to act. Registry growth and SDK downloads are enormous but inflated by CI and dependencies, so use them as direction, not market size. For a team product, table stakes are: Slack/Teams, Google Workspace or Microsoft 365, the document store where review already happens (Notion/Confluence/Drive), the task tracker (Jira/Linear), the code host (GitHub/GitLab), the CRM (Salesforce/HubSpot), SSO/SCIM, and a documented permission model. The differentiator is not connector count; it is connectors that carry the team's approval context both ways.

### Cited Findings
- The official MCP Registry listed 87,269 servers on Dec 9, 2026 (85,876 active), with 27,379 first published in the prior 30 days and 70% exposing a remote endpoint — [MCP data census](https://agents.datacensus.org/mcp); [Gravity Fast](https://gravity.fast/data/mcp-adoption-statistics).
- MCP TypeScript SDK downloads were 100.3M in the week to Dec 7, 2026 (+890% YoY); Python SDK 96.9M (+526%). Downloads count CI and transitive installs, not users — [Gravity Fast](https://gravity.fast/data/mcp-adoption-statistics).
- Official MCP support across a fixed cohort of 816 SaaS products doubled from 5.8% to 12.3% between 2025 and 2026. Workflow/operational actions grew 110%, versus 23% for read/search. 57% of the cohort still had no official server — [Cyclr, State of MCP 2025 vs 2026](https://cyclr.com/resources/reports/the-state-of-mcp-2025-2026).
- In Postman's 2026 survey (n=2,947), 23.8% use MCP in production and 31.8% are experimenting; 33.1% have exposed APIs through MCP, versus 16.5% that ship an MCP server for consumers — [Postman State of the API 2026](https://voyager.postman.com/pdf/Postman+State+of+the+API+Report+2026.pdf).
- Stacklok's survey of 300 senior technical leaders: 45% of software firms run MCP in production (26% limited, 19% broad); security is the top obstacle, named by 64% — [DEV.co summary](http://dev.co/graphics/mcp-adoption-statistics).
- Slack processes 127M MCP tool calls per week, doubling quarter over quarter — [Salesforce/Slack](https://www.salesforce.com/news/stories/slack-stats).
- Notion reports MCP volume up ~60× in 2026 and ships admin controls for who connected which AI tool — [Notion](https://www.notion.com/blog/the-next-era-of-notion); [Notion 3.8](https://www.notion.com/releases/2026-10-13).
- Category adoption is uneven: Sales went 0→5 official servers and CRM 1→5 in the cohort, while Accounting, ERP, IoT and Calendars had community servers but no official ones — [Cyclr](https://cyclr.com/resources/reports/the-state-of-mcp-2025-2026).
- Atlassian now ships 80+ connectors and an Agentic Multiplayer Protocol with scoped agent identity and reviewable results — [Atlassian](https://www.atlassian.com/blog/company-news/team26-europe-ai-platform).

### Inferences
- The connector gap is the opportunity: 57% of SaaS products have no official MCP server, and the categories with demand but no supply are exactly where a team product can be the integration layer rather than another silo.
- Table-stakes list for Huddle in 2026: Slack and Microsoft Teams (distribution and steering), Google Drive/Docs and Microsoft 365 (source artifacts), Notion and Confluence (review surface), Jira and Linear (task linkage), GitHub/GitLab (for engineering teams), Salesforce/HubSpot (for GTM teams), plus SAML SSO, SCIM, audit export, and per-user permission inheritance.
- Huddle should expose its own MCP server early, with scopes for read approved work, propose draft, and request approval. The strategic asset is that other agents can read Huddle's approved corpus — that is how Huddle becomes the team's context layer instead of a destination.
- Connector quality beats count. A connector that pulls the *approval state* and *version* of a document is worth more than ten read-only search connectors, because approval state is what the agent needs to avoid re-litigating settled work.

### Gaps
- No public data on how many MCP servers are actually used monthly versus listed; the registry and download figures are supply-side and inflated.
- No independent survey of which integrations small teams (10–50) require before purchase. The table-stakes list above is inferred from enterprise surveys and product docs.
- No evidence on whether shipping an MCP server increases retention or only adoption.

## What are the strongest wedge use cases for a small team product: research briefs, support replies, sales prep, content ops, compliance reviews, internal reporting? Which have the shortest path from "agent draft" to "approved artifact"?

### Takeaway
The shortest draft-to-approved path is internal research/account briefs, then support replies, then internal reporting. Sales prep is the best wedge for a small team because the artifact is internal, low-risk, high-frequency, and already has a review ritual; measured time savings are large and easy to demo. Support replies have the cleanest outcome metric but are high-volume and price-compressed. Compliance and legal reviews are the highest-value but need vertical depth Huddle does not have. Content ops is the weakest wedge because generation is commoditized and the buyer compares it to free chat.

### Cited Findings

**Research briefs and account briefs**
- Tome's own diagnosis was that the expensive work happens before the artifact: sales teams "spend more time researching what to include in the presentation rather than making the presentation itself" — [YesPress summary of Tome](https://yespress.io/tome).
- Anthropic sends each account executive a one-pager before every call covering attendees, history, desired outcome, discovery questions and competitors, so an AE with five minutes can still show up prepared — [Operators Said](https://www.operatorssaid.com/articles/ai-in-the-reps-day).
- Bloomreach's VP of Customer Success says exec meeting prep went from 3–4 hours across six tabs to about 10 minutes with a Claude-based tool — [Operators Said](https://www.operatorssaid.com/articles/ai-in-the-reps-day).
- Owner.com: automated pre-demo research removed 20–30 minutes of rep prep per demo; over about three years call volume and rep time with customers rose more than 90% — [Operators Said](https://www.operatorssaid.com/articles/ai-in-the-reps-day) (practitioner-reported).
- Personio: an assistant pulling account data from 10–20 systems cut expansion SDR research from two hours a day to 15 minutes, and pipeline per SDR roughly doubled — [Operators Said](https://www.operatorssaid.com/articles/ai-in-the-reps-day) (practitioner-reported).

**Support replies**
- Support has the cleanest billable outcome: Fin $0.99 per resolved conversation, Zendesk $1.50/$2.00 per automated resolution, and no charge when the AI fails — [lowob](https://lowob.com/research/per-resolution-pricing-benchmarks/).
- Salesforce Agentforce charges $2.00 per conversation whether resolved or not, which makes the outcome definition the buyer's central question — [lowob](https://lowob.com/research/per-resolution-pricing-benchmarks/).
- Sierra's model is explicitly built on agreed outcome criteria set before launch, with escalations usually free — [Sierra](https://sierra.ai/blog/outcome-based-pricing-for-ai-agents).

**AI SDR / autonomous outreach is the cautionary case**
- Only 16% of SDR teams use autonomous AI SDR agents (13% alongside the team, 3% partial replacement); 25% are evaluating and 59% have never used them — [memoryBlue, State of Sales Development 2026](https://memoryblue.com/collateral/the-state-of-sales-development-2026).
- 25% of sales organizations report a 50%+ return on AI while 20% report a negative return of 50%+ (Gartner, 210 sales leaders) — [Duckrow summary](https://duckrow.ai/blog/ai-sdrs-2026).
- AI SDRs landed in the bottom tier for ROI in a survey of 300 B2B leaders; experts say it works when humans set the rules and the agent does research, not when it sends autonomously — [SaaS Marketing Experts](https://www.saasmarketingexperts.com/takes/do-ai-sdrs-work).
- Manually edited emails replied at 5.2% versus 4.4% for fully automated ones across 31M emails — [Duckrow](https://duckrow.ai/blog/ai-sdrs-2026) (vendor data).

**Internal reporting and ops**
- Slackbot use cases that show up repeatedly: a sales rep asks for an account brief before a call; a team lead turns a week of channel updates into a status report; a new hire asks how a process works — [Slack](https://slack.com/blog/news/slackbot-ai-for-every-employee).
- Mural's recurring "Need to Know Monday" saves more than an hour of manual work per week; Dynatrace had a third of employees on Slackbot within two weeks across 40 use cases — [Slack](https://slack.com/blog/news/slackbot-ai-for-every-employee) (vendor-reported).
- Atlassian's Focus synthesizes cross-project progress into real-time summaries to reduce manual reporting — [Atlassian](https://www.atlassian.com/blog/company-news/team26-europe-ai-platform).

**Content ops is the weakest wedge**
- Jasper peaked around $120M ARR, fell to roughly $55M, cut about 45% of staff, and repositioned around brand context, governance and agents; its site traffic fell 46% between May and September 2026 — [Nexaflow analysis](https://nexaflow.io/blog/startup/jasper-deep-dive); [Nightwatch](https://nightwatcherai.com/blog/quillbot-jasper-ai-writing-tools-traffic). Figures are third-party estimates.
- US searches for "AI copywriting" fell from 1,900 in May 2025 to 320 in May 2026 — [Nightwatch](https://nightwatcherai.com/blog/quillbot-jasper-ai-writing-tools-traffic).

### Inferences
- Ranked by shortest path from draft to approved artifact for a small team:
  1. **Account/research briefs** — internal, low risk, weekly cadence, one obvious reviewer, and the output is a document the team already forwards. Best first wedge.
  2. **Support replies** — clean approval unit (one reply), but volume pricing compresses margin and the buyer may prefer an inbox-native tool.
  3. **Internal reporting/status** — high frequency, low stakes, but low willingness to pay on its own; good retention glue, weak wedge.
  4. **Compliance/legal review** — highest value per artifact, but requires domain depth, citations, and a long sales cycle; not a small-team wedge without a vertical partner.
  5. **Content ops** — commodity, price-anchored to free chat, and the buyer's quality bar is subjective. Avoid as the lead.
- Huddle's differentiated wedge is "briefs your team approves and reuses": research brief → teammate edits → approval → stored as precedent → next brief starts from it. That loop uses every Huddle primitive (steering, versioned draft, approval, memory) and produces a visible compounding artifact.
- For support, the equivalent loop is "draft reply → teammate approves → approved reply becomes a precedent for similar tickets." That is defensible against Fin because Fin optimizes autonomy, not team judgment.

### Gaps
- No independent measurement of cycle time from agent draft to approval for any of these use cases. The sales-prep time savings are practitioner-reported, not audited.
- No public data on willingness to pay for approved research briefs versus autonomous support resolution.
- Compliance-review economics are inferred from Harvey's vertical success; no small-team benchmark exists.

## What do failed or stalled AI collaboration products have in common?

### Takeaway
Four recurring failure modes: (1) the product sat beside the workflow instead of inside it; (2) it had no proprietary context, so a free model update erased the value; (3) usage was free and episodic while the cost was per-token; (4) output looked finished but transferred review work to someone else. The survivors moved toward owned context, a system of record, and a named approver.

### Cited Findings

**Commodity layer, no owned context**
- Jasper's revenue roughly halved from ~$120M to ~$55M after ChatGPT launched; the company cut about 45% of staff and repositioned around brand context and agent orchestration — [Nexaflow](https://nexaflow.io/blog/startup/jasper-deep-dive); [Edgepedia](https://www.edgepedia.org/jasper-ai-company). Third-party estimates.
- Jasper's own Trustpilot rating sits at 3.6/5 with complaints about billing and fabricated facts, showing that governance chrome does not fix output trust — [Nexaflow](https://nexaflow.io/blog/startup/jasper-deep-dive).
- Copy.ai raised $80M and merged with a competitor after the AI-writing category collapsed — [Vikas Malpani](https://vikasmalpani.com/ai-wrapper-trap) (opinion/analysis).

**Free usage, no payment, no second moment of value**
- Tome: 20–25M users, ~$2–3.5M ARR, under 2% paid conversion, 70 people down to 6, product shut down April 2025 — [Alp Suleyman](https://alpsuleyman.com/en/cases/tome); [Semafor](https://www.semafor.com/article/04/16/2024/ai-startup-tome-lays-off-staff-to-focus-on-revenue).
- Peiris: users were "less likely to pay" and used it "in this very episodic sort of way"; the product had "no second moment of value" after the first generated deck — [StartWise](https://start-wise.io/blog/what-happened-to-tome-ai); [Alp Suleyman](https://alpsuleyman.com/en/cases/tome).
- Lightfield's contrast: ten hand-picked startups, free office space in exchange for using an unfinished CRM, feedback every two hours, then 1,000 paying customers in ten months — [Scuttlebutt](https://daily.scuttlebutt.co/p/none-of-us-like-the-product-lightfield).

**Pilots that never reach production**
- Gartner predicts over 40% of agentic AI projects will be canceled or re-architected by end-2027, citing unclear business value and weak integration — [Duckrow summary of Gartner](https://duckrow.ai/blog/ai-sdrs-2026).
- MIT NANDA's contested study still found that tools which don't learn company context or fit workflows stall; the report's top barrier was unwillingness to adopt new tools, followed by output quality and poor UX — [People Team AI](https://peopleteamai.com/research/mit-95-percent-ai-pilots); [Chris Daigle](https://chrisdaigle.com/why-ai-pilots-stall).
- Gartner also predicts that by 2028 agents will outnumber sellers 10:1 but fewer than 40% of sellers will say agents improved productivity — [Duckrow](https://duckrow.ai/blog/ai-sdrs-2026).

**Output that shifts work downstream**
- 40% of workers received workslop in a month, ~2 hours per incident, and about half saw the sender as less capable and 42% trusted them less — [HBR](https://www.hbr.org/2025/09/ai-generated-workslop-is-destroying-productivity); [BusyBeacon summary](https://blog.busybeacon.app/ai-workslop).
- The follow-up identifies blank mandates, overload, and low psychological safety as predictors of sending workslop — [BetterUp](https://www.betterup.com/blog/workslop-canada).

**Survivors show the inverse pattern**
- Harvey: vertical, system of record, 97% GRR, seat expansion — [Harvey](https://x.com/harvey/status/2105675947693183113).
- Notion: context layer plus agents plus MCP, 9× AI usage — [Notion](https://www.notion.com/blog/the-next-era-of-notion).
- Slack: agents inside the conversation, 50% of messages from agents — [Salesforce/Slack](https://www.salesforce.com/news/stories/slack-stats).

### Inferences
- The common failure is not model quality; it is a missing owner for the output. Products that route work to a named reviewer with authority and a record survive; products that emit polished artifacts into a channel do not.
- Huddle's private tasks and approval are directly aimed at the workslop failure mode. The positioning should say so explicitly: "every agent output has an owner and a decision," not "faster drafts."
- The Tome lesson is the most actionable for Huddle: a first draft is not a business; the second moment of value is when the team edits, approves, and reuses it. Huddle should instrument and market the second moment (approval rate, reuse rate, time-to-approval), not generation volume.
- Beware the horizontal trap: if Huddle's demo is "any teammate can ask an agent anything," it competes with Slack, Notion, Cursor and every model vendor. If the demo is "our approved briefs make the next brief better," it competes with nobody at the small-team end.

### Gaps
- No postmortem exists for a multiplayer AI workspace that failed specifically because of the collaboration model; the available failures are single-player or horizontal content tools.
- No public churn data for AI SDR or AI research-brief products; "high early churn" is asserted by secondary sources without figures.
- The Gartner cancellation prediction is a forecast, not an observed rate, and the MIT 95% figure is widely misreported. Do not cite either as measured failure rates.
