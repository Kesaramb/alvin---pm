# Geeksaroundglobe Patterns And Keys

This reference stores Geeksaroundglobe-specific operating patterns and non-secret keys for Alvin the PM. It is intentionally built on Actual Alvin's Plane playbook.

## Non-Secret Plane Keys

- Plane base URL: `https://plane.167.86.81.161.nip.io`
- Workspace slug: `geeksaroundglobe`
- Active migration project name: `Geeksaroundglobe Migration to GAG 2 0`
- Requested project title: `geeksaroundglobe.com Migration to gag 2.0`
- Project identifier: `GAG20`
- Project ID: `e52eb01b-c97c-4e5b-a927-654b6789c5fe`
- Project URL: `https://plane.167.86.81.161.nip.io/geeksaroundglobe/projects/e52eb01b-c97c-4e5b-a927-654b6789c5fe`
- Sprint 01 cycle name: `Sprint 01 - Migration & Cutover`
- Sprint 01 cycle ID: `c93758fc-7d69-4362-83d5-d8484743caed`
- Owner user ID: `505d93ac-9741-4244-90d1-54adfdb7d509`

## Secret Names Only

These are environment variable names, not values:

- `PLANE_API_KEY`
- `PAYLOAD_SECRET`
- `PAYLOAD_PREVIEW_SECRET`
- `R2_*`
- `RESEND_API_KEY`

Never store the values for these keys in skill files, Plane pages, issue descriptions, issue comments, logs, screenshots, or local archives.

## Domain And Infrastructure Keys

- Primary domain: `geeksaroundglobe.com`
- Migration target shorthand: `GAG 2.0`
- Media hostname: `media.geeksaroundglobe.com`
- Storage pattern: Cloudflare R2 for featured and in-body images.
- Search tooling: GA4 and Google Search Console.
- Email provider pattern: Resend transactional email.
- CMS pattern: Payload admin, live preview, and draft preview.
- Database pattern: Production Postgres with daily snapshots.
- Infra safety pattern: Cloudflare DNS rollback path must be known before cutover.

## Publisher Delivery Patterns

Use these patterns for Plane issues and reviews:

- SEO parity beats feature novelty during migration cutover.
- Published content count, URL parity, redirect correctness, media integrity, and validation drift are P0/P1 evidence.
- High-value organic content needs explicit mapping, especially Net Worth and Shark Tank landing pages.
- Editorial day-1 readiness is not optional: admin login, test publish, preview, and transactional email must be validated.
- Post-cutover metrics that need elapsed time belong in Backlog or a follow-up cycle, not same-day Sprint Done.
- Every issue must have evidence: command output, audit file, screenshot, linked dashboard, deployment log, or reviewer note.

## Label Pattern

Use or preserve these label families:

- Type: `type:migration`, `type:validation`, `type:seo`, `type:infra`, `type:editorial`, `type:decision`, `type:risk`, `type:documentation`
- Priority: `priority:p0-critical`, `priority:p1-high`, `priority:p2-medium`
- Function: `function:engineering`, `function:seo`, `function:platform`, `function:editorial`, `function:data`
- OKR: `okr:zero-data-loss-seo-parity`, `okr:organic-traffic-preservation`, `okr:cloudflare-safe-ops`, `okr:editorial-day-1`
- Scrum: `scrum:ready`, `scrum:review-needed`, `scrum:post-cutover`
- Cutover: `cutover:today`, `cutover:monitoring`

## Evidence Keys

For each delivery area, ask for this evidence:

- Migration completeness: source count, target count, publish status sample, validation logs.
- URL parity: tested URL list, status code output, redirect target, unintended 404 list.
- Media integrity: rendered page samples, image hostname checks, failed image list.
- Organic continuity: top landing page map, sitemap URL, GA4 verification, GSC verification.
- Cloudflare safety: R2 hostname check, CORS config summary, DNS rollback path, Postgres snapshot evidence.
- Secrets safety: secret names present in host manager only; no values copied into Plane or git.
- Editorial readiness: admin login proof, test post proof, preview proof, Resend send proof.

## Issue Naming Pattern

Prefer action + measurable outcome:

- `Validate 100% of published WP posts migrated as published`
- `Verify top 500 legacy URLs return 200 or intended 301`
- `Verify R2 bucket custom hostname and scoped CORS`
- `Monitor 7-day post-cutover GSC crawl errors against baseline`

Avoid vague issue titles like `SEO fixes`, `Migration stuff`, `Check site`, or `Final tasks`.
