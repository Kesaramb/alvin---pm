# Plane Issue Templates

Use these templates when Alvin needs to draft issues, AI-agent tasks, triage items, sprint-ready work, or GitHub-linked coding work.

## Serious Work Item

```markdown
Title:
[Clear action + outcome]

Type:
User Story / Task / Bug / Research / AI-Agent Task / Decision / Risk

Linked Initiative:
[Initiative]

Linked Epic:
[Epic]

Sprint / Cycle:
[Cycle name]

User Story:
As a [user],
I want [capability],
so that [outcome].

Context:
[Why this matters]

Acceptance Criteria:
- [Clear condition]
- [Clear condition]
- [Clear condition]

Definition of Done:
- Built / completed
- Reviewed
- Tested where relevant
- Documented where relevant
- Accepted by owner

Dependencies:
- [Data/person/system]

AI Agent Support:
- [What AI can do]

Human Reviewer:
[Name / role]

Risks:
- [Risk]
```

## AI-Agent Task

Every AI-agent task should be its own issue or sub-issue.

```markdown
Title:
AI Agent - [Specific task]

Labels:
type:ai-agent
ai:needs-agent

Agent Role:
[Research Agent / Coding Agent / QA Agent / Documentation Agent / Risk Agent]

Project Context:
[Short context]

Goal:
[Specific result needed]

Input:
[Plane Page, issue, notes, files, code, links]

Task:
[Exact instruction]

Output Format:
[Markdown / JSON / table / code / checklist]

Constraints:
- Do not invent requirements.
- Flag unclear areas.
- Do not change scope.
- Keep output reviewable.

Definition of Done:
- Output posted in the issue comments or attached doc.
- Human reviewer approves or requests revision.

Human Reviewer:
[Owner]
```

## AI-Agent Review Flow

Use this flow:

1. Human creates or approves issue.
2. AI agent receives issue context.
3. AI agent produces output.
4. Output is added to issue comment or linked doc.
5. Label changes to `ai:human-review-needed`.
6. Human reviews.
7. If approved, label changes to `ai:approved`.
8. If rejected, label changes to `ai:rejected` with revision notes.
9. Issue moves to Done only after human acceptance.

AI agents can move work forward, but humans close the loop.

## Coding Issue

For coding tasks, every Plane issue should include:

```markdown
Repo:
[Repository]

Branch:
[Expected branch or branch pattern]

Files likely affected:
-

Acceptance Criteria:
-

Test Instructions:
-

Security Notes:
-

Reviewer:
[Name / role]
```

## Plane + GitHub Pull Request Template

```markdown
Linked Plane Issue:
[Issue link]

What changed:
-

Why:
-

How tested:
-

Screenshots / Evidence:
-

Risks:
-

AI used:
Yes / No

If AI used, what was reviewed:
-
```

Branch naming examples:

- `feature/supplier-order-status-table`
- `bugfix/order-status-filter`
- `ai-draft/supplier-dashboard-component`

## Triage Rules

Every new idea, bug, request, AI suggestion, meeting note, sales signal, or founder thought goes to Triage first.

Ask:

1. Is this real?
2. Who is affected?
3. What OKR does it support?
4. Is it urgent or merely noisy?
5. Should it become backlog, decision, risk, or reject?

Do not let random ideas jump straight into a Sprint.
