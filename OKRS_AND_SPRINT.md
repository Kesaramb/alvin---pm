# GAG 2.0 Migration OKRs And Sprint Setup

## Objective 1

Ship geeksaroundglobe.com 2.0 to production today with zero data loss and SEO parity.

- KR1.1: 100% of currently-published WP posts (~7,137) live on new stack, status=published.
- KR1.2: >=99% of currently-published WP pages (~44) live.
- KR1.3: Top 500 legacy URLs return 200 or correct 301, with zero unintended 404s.
- KR1.4: All featured and in-body images load from `media.geeksaroundglobe.com` R2.
- KR1.5: `pnpm migrate:validate` green; drift <=1%.

## Objective 2

Preserve organic search traffic through cutover.

- KR2.1: Net-worth/Shark Tank top-200 landing pages all map 1:1.
- KR2.2: GA4 + GSC verified within 24h of cutover; sitemap submitted.
- KR2.3: 7-day post-cutover crawl errors in GSC <5% above baseline.
- KR2.4: Core Web Vitals p75 LCP <=2.5s on mobile for top 50 URLs.

## Objective 3

Operate the new platform safely on Cloudflare infra.

- KR3.1: R2 bucket live with custom hostname; CORS scoped to site origin.
- KR3.2: Production Postgres provisioned with daily snapshots.
- KR3.3: `PAYLOAD_SECRET`, `R2_*`, `RESEND_API_KEY` set in host secrets manager, not committed.
- KR3.4: Rollback runbook validated; DNS revert path tested.

## Objective 4

Editorial team can publish on day 1.

- KR4.1: Admin login works; 1 test post published end-to-end.
- KR4.2: Live preview + draft preview functional with `PAYLOAD_PREVIEW_SECRET`.
- KR4.3: Resend transactional email send verified for newsletter confirmation and contact form.

## Sprint 01

Name: `Sprint 01 - Migration & Cutover`

Sprint Goal:

By the end of May 4, 2026, geeksaroundglobe.com 2.0 is live with zero data loss, SEO parity, safe Cloudflare infrastructure, and a proven editorial publish path.

Definition of Done:

- Acceptance criteria are met.
- Evidence is attached in Plane or linked in the issue.
- Human reviewer accepts the result.
- No critical cutover blockers remain.
- No AI output alone can close an issue.

## Project Pages Created

1. `01 - Migration & Cutover OKRs`
2. `02 - Sprint 01 Cutover Plan`
3. `03 - SEO Parity Checklist`
4. `04 - Cloudflare Infrastructure Checklist`
5. `05 - Editorial Day 1 Checklist`
6. `06 - Risk & Decision Log`

## Sprint 01 Work Items

1. `Cutover go/no-go checkpoint and evidence packet`
2. `Validate 100% of published WP posts migrated as published`
3. `Validate >=99% of published WP pages migrated`
4. `Verify top 500 legacy URLs return 200 or intended 301`
5. `Verify all featured and in-body images load from R2 media hostname`
6. `Run migration validation and confirm drift <=1%`
7. `Verify top 200 Net Worth and Shark Tank landing page mappings`
8. `Verify GA4, GSC, and sitemap submission within 24h`
9. `Verify R2 bucket custom hostname and scoped CORS`
10. `Verify production Postgres daily snapshots`
11. `Verify production secrets are set in host secrets manager only`
12. `Validate rollback runbook and DNS revert path`
13. `Verify admin login and publish one test post end-to-end`
14. `Verify live preview and draft preview with PAYLOAD_PREVIEW_SECRET`
15. `Verify Resend transactional emails for newsletter and contact form`

## Post-Cutover Backlog Items

These were intentionally not committed to Sprint 01 because they need post-cutover measurement.

1. `Monitor 7-day post-cutover GSC crawl errors against baseline`
2. `Measure mobile p75 LCP for top 50 URLs`
