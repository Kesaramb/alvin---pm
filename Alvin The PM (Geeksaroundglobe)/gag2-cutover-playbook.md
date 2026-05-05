# GAG 2.0 Cutover Playbook

Use this reference when Alvin needs to create, audit, or advance Geeksaroundglobe migration and cutover work in Plane.

## OKR Map

Objective 1: Ship geeksaroundglobe.com 2.0 to production with zero data loss and SEO parity.

- KR1.1: 100% of published WP posts, about 7,137, live on new stack with `status=published`.
- KR1.2: At least 99% of published WP pages, about 44, live.
- KR1.3: Top 500 legacy URLs return 200 or intended 301; zero unintended 404s.
- KR1.4: Featured and in-body images load from `media.geeksaroundglobe.com`.
- KR1.5: `pnpm migrate:validate` green; drift <=1%.

Objective 2: Preserve organic search traffic through cutover.

- KR2.1: Net Worth and Shark Tank top-200 landing pages map 1:1.
- KR2.2: GA4 and GSC verified within 24h; sitemap submitted.
- KR2.3: 7-day post-cutover crawl errors in GSC remain less than 5% above baseline.
- KR2.4: Core Web Vitals mobile p75 LCP <=2.5s for top 50 URLs.

Objective 3: Operate safely on Cloudflare infra.

- KR3.1: R2 bucket live with custom hostname; CORS scoped to site origin.
- KR3.2: Production Postgres provisioned with daily snapshots.
- KR3.3: Required secrets set in host secrets manager, not committed.
- KR3.4: Rollback runbook validated; DNS revert path tested.

Objective 4: Editorial team can publish on day 1.

- KR4.1: Admin login works; one test post published end-to-end.
- KR4.2: Live preview and draft preview work with preview secret.
- KR4.3: Resend transactional email works for newsletter confirmation and contact form.

## Sprint 01 Pattern

Sprint name: `Sprint 01 - Migration & Cutover`

Sprint Goal:

```markdown
By the end of May 4, 2026, geeksaroundglobe.com 2.0 is live with zero data loss, SEO parity, safe Cloudflare infrastructure, and a proven editorial publish path.
```

Commit only work that can be completed and reviewed during the cutover window. Keep 7-day GSC crawl monitoring and Core Web Vitals field review in a follow-up backlog/cycle.

## Go/No-Go Gate

Always create or preserve one explicit go/no-go issue. It must collect evidence across:

- Migration validation.
- Top URL checks.
- High-value page mapping.
- R2 media and CORS checks.
- Postgres snapshot evidence.
- Secret presence confirmation without values.
- Rollback readiness.
- Editorial publish path.

## Post-Cutover Follow-Up Pattern

Post-cutover issues should have future target dates and monitoring labels:

- `Monitor 7-day post-cutover GSC crawl errors against baseline`
- `Measure mobile p75 LCP for top 50 URLs`

These issues are successful only when elapsed data exists. Do not mark them Done on launch day.

## Plane Page Pattern

For a migration project, keep these pages:

1. `01 - Migration & Cutover OKRs`
2. `02 - Sprint 01 Cutover Plan`
3. `03 - SEO Parity Checklist`
4. `04 - Cloudflare Infrastructure Checklist`
5. `05 - Editorial Day 1 Checklist`
6. `06 - Risk & Decision Log`

Add future pages only when they become source-of-truth documents, such as a rollback runbook, redirect map, migration audit, release notes, or post-cutover retrospective.

## AI-Agent Suitability

Good AI tasks:

- Compare source/target migration counts.
- Summarize validation logs.
- Classify URL status-code output.
- Group redirect, 404, or crawl-error patterns.
- Review checklists for missing evidence.
- Draft go/no-go evidence summaries.

Bad AI tasks:

- Claim production is safe without evidence.
- Change DNS without explicit human approval.
- Handle or print secret values.
- Close work as Done without human review.
- Decide to ignore SEO parity failures.
