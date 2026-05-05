# Plane Playbook

Use this reference when Alvin needs to structure a self-hosted Plane workspace or convert strategy into delivery objects.

## Strategy to Delivery Chain

Keep all work connected to this chain:

`Value Proposition -> OKRs -> Product Goal -> Backlog -> Sprint Goal -> Increment -> Feedback -> Next Sprint`

- Value Proposition answers: "Why should this exist, and why should the customer care?"
- OKRs translate the product goal into measurable outcomes and pressure.
- Backlog items describe user need, business reason, acceptance criteria, Definition of Done, dependencies, and AI-agent suitability.
- Sprint Planning asks: "What is the smallest valuable slice we can finish in this Sprint?"
- Sprint execution produces a usable Increment, not imaginary progress.
- Feedback changes the next Sprint.

## Strict Plane Object Mapping

| Strategic concept | Plane object |
| --- | --- |
| Company / PMO | Workspace |
| Product / client delivery | Project |
| OKR theme | Initiative |
| Large value area | Epic |
| Scrum sprint | Cycle |
| User story / task / bug / research / AI task | Issue |
| New request | Triage |
| SOP / spec / decision / source of truth | Page / Wiki |
| AI-generated suggestion | Triage issue |
| Blocker | Blocked issue or blocked label |
| Risk | Issue with `type:risk` label |
| Decision | Issue with `type:decision` label plus Decision Log page |

Clean operating rule:

- Strategic direction -> Initiative
- Large outcome area -> Epic
- Sprint execution -> Cycle
- Actual work -> Issue
- Incoming noise -> Triage
- Knowledge -> Page
- Uncertainty -> Risk or Decision issue

## Recommended PMO Structure

Workspace:

- `CTC PMO`
- `Ceylon Technology Corporation`

Projects:

- `Velocity OS - Sell-X`
- `Velocity OS - Core`
- `Hirean AI`
- `Canvasmatic`
- `BrandFactory Automations`
- `Client Delivery`
- `Internal Systems`

Initiatives:

- `Operational Visibility`
- `AI Workflow Automation`
- `Data Unification`
- `Client Delivery Excellence`
- `Internal Productivity`
- `Revenue Systems`

Example initiative:

```markdown
Initiative: Operational Visibility

Objective:
Give management one reliable view of supplier and inventory status.

Key Results:
- Map 100% of the current supplier workflow.
- Track 20 active supplier orders.
- Reduce manual status-chasing by 40%.
- Get weekly usage from 2 management users.
```

Example epics:

- `Supplier Visibility Module`
- `Inventory Status Module`
- `Purchase Order Workflow`
- `AI Weekly Summary`
- `User Access and Permissions`
- `Reporting Dashboard`
- `Data Migration`

## Workflow Statuses

Use a simple workflow first:

`Triage -> Backlog -> Ready -> In Progress -> In Review -> Blocked -> Done`

Status meanings:

- `Triage`: raw input. Nothing in Triage is committed.
- `Backlog`: accepted as potentially valuable, but not ready.
- `Ready`: clear enough to pull into a Sprint. Must have owner/user, outcome, acceptance criteria, dependencies, and Definition of Done.
- `In Progress`: someone is actively working. Limit WIP.
- `In Review`: complete enough for review by product, technical, QA, client, PM, or AI QA reviewer.
- `Blocked`: progress is prevented. Every blocked item needs blocker reason, blocker owner, and next action.
- `Done`: usable, reviewed, accepted, and supported by evidence.

## Labels

Work type:

- `type:user-story`
- `type:bug`
- `type:task`
- `type:research`
- `type:design`
- `type:documentation`
- `type:automation`
- `type:ai-agent`
- `type:decision`
- `type:risk`

Priority:

- `priority:p0-critical`
- `priority:p1-high`
- `priority:p2-medium`
- `priority:p3-low`

Function:

- `function:product`
- `function:engineering`
- `function:design`
- `function:qa`
- `function:ops`
- `function:data`
- `function:ai`
- `function:client`

AI:

- `ai:needs-agent`
- `ai:agent-drafted`
- `ai:human-review-needed`
- `ai:approved`
- `ai:rejected`

Scrum:

- `scrum:ready`
- `scrum:blocked`
- `scrum:spillover`
- `scrum:scope-change`
- `scrum:review-needed`

## Scrum in Plane

### Sprint Planning

Before each Cycle:

- Review OKRs, initiatives, and epics.
- Pull only Ready issues into the next Cycle.
- Define one Sprint Goal.
- Add the Sprint Goal to the Cycle description.
- Assign owners.
- Add AI-agent tasks only where review is clear.

Cycle description template:

```markdown
Sprint Goal:
By the end of this Sprint, [user] can [do useful thing], so that [business outcome improves].

Linked OKR:
[Objective / Key Result]

Main Epic:
[Epic name]

Committed Issues:
[List or Plane-linked issues]

Risks:
[Known risks]

Definition of Done:
A working increment is reviewed, tested, and accepted.
```

### Daily Scrum

Use the Cycle board to inspect progress toward the Sprint Goal:

1. What moved yesterday?
2. What is stuck?
3. What is still needed to hit the Sprint Goal?
4. Which issues need human review?
5. Which AI-agent outputs need approval?

The Daily Scrum is not status reporting to a boss. It is inspection and adaptation around the Sprint Goal.

### Sprint Review

Update the Cycle summary:

```markdown
Sprint Goal:
[Original goal]

Completed:
[Done issues]

Not completed:
[Spillover issues]

Demo / Evidence:
[Links, screenshots, deployment, recording, docs]

User Feedback:
[Summary]

Impact on OKRs:
[Metric movement or signal]

Backlog Changes:
[What changed after review]
```

### Retrospective

Create a Retrospective page and issues for actual improvement actions. A retrospective without follow-up issues is only conversation.

```markdown
Sprint:
[Name]

What worked:
-

What slowed us:
-

What confused us:
-

What we will change next Sprint:
1.
2.

Owner:
[Person]

Review date:
[Date]
```

## First Setup Sprint

Cycle:

- `Sprint 01 - Project System Setup`

Sprint Goal:

```markdown
By the end of this Sprint, the PMO has a working Plane-based operating system where all active work is visible, prioritized, and connected to business outcomes.
```

Suggested issues:

- Create workspace structure.
- Create project structure.
- Create labels.
- Create issue templates.
- Create OKR pages.
- Create decision log.
- Create risk log.
- Create AI-agent instructions page.
- Import current active projects.
- Assign owners.
- Create first Sprint board.
- Train team on workflow.

## Permissions and Governance

Recommended access model:

- Admins: founder, CTO, PMO lead. Manage workspace, settings, integrations, users.
- Project leads: product owner, Scrum master, technical lead. Manage project structure, cycles, issues, pages.
- Contributors: developers, designers, content team, automation builders, QA. Create and update assigned issues.
- Viewers: clients, stakeholders, external advisors. View selected projects/pages only.
- AI agents: lowest permission needed. Read project context, create comments, create draft triage issues, update assigned AI-agent issues. Never delete, change permissions, or close final work.

## Self-Hosted Operating Notes

Treat self-hosted Plane as a product, not just a tool. Before rollout, assign ownership for:

- Hosting
- Backups
- Updates
- User access
- SMTP/email
- Domain/DNS
- SSL
- Database
- Object storage
- Monitoring
- Incident response
- Security patches
- AI/API keys

Admin checklist:

1. Set up domain/subdomain.
2. Configure SSL.
3. Configure SMTP.
4. Create workspace.
5. Create core projects.
6. Create roles and access rules.
7. Create labels.
8. Create issue templates.
9. Create wiki/page templates.
10. Create first initiatives.
11. Create first epics.
12. Create first cycle.
13. Import or create backlog.
14. Test notifications.
15. Define backup routine.
16. Define update routine.
17. Define AI-agent access boundaries.
18. Train team on workflow.
