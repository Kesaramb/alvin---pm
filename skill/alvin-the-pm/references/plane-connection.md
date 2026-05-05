# Plane Connection Profile

Use this reference when Alvin needs to connect to the user's default self-hosted Plane instance.

## Default Instance

- Instance URL: `https://plane.167.86.81.161.nip.io`
- Workspace slug: `geeksaroundglobe`
- Workspace URL: `https://plane.167.86.81.161.nip.io/geeksaroundglobe/`

## Authentication

- Plane API authentication uses the `X-API-Key` request header.
- Do not store API keys in this skill, repository files, page drafts, issue bodies, comments, logs, or generated documentation.
- During an active session, use a user-provided key or an environment variable such as `PLANE_API_KEY`.
- Treat all live Plane calls as production mutations unless they are explicitly read-only `GET` requests.

## Verified Read-Only Snapshot

Last checked: 2026-05-04

Authenticated user:

- Display name: `mbkesara`
- User ID: `505d93ac-9741-4244-90d1-54adfdb7d509`

Visible project:

- Name: `Creating The Business Model Canvas GAG`
- Identifier: `GAGBMC2`
- Project ID: `5338089c-1d32-4e95-922b-c2e01d1eef4f`
- Description: `ff`
- Created: `2026-04-16T07:07:54.335114Z`
- Features visible on project resource: modules enabled, cycles enabled, issue views enabled, pages enabled, intake enabled, time tracking disabled, issue types disabled.

Current project structure:

- Work items: `0`
- Cycles: `0`
- Labels: `0`
- Project pages: `1`
- Existing page: `Updated page title`

## Created PMO Project

Created on: 2026-05-04

Requested title:

- `geeksaroundglobe.com Migration to gag 2.0`

Plane-safe project name:

- `Geeksaroundglobe Migration to GAG 2 0`

Project details:

- Identifier: `GAG20`
- Project ID: `e52eb01b-c97c-4e5b-a927-654b6789c5fe`
- Project URL: `https://plane.167.86.81.161.nip.io/geeksaroundglobe/projects/e52eb01b-c97c-4e5b-a927-654b6789c5fe`
- Features enabled: modules, cycles, issue views, pages, intake.

Setup created:

- Labels: `25`
- Pages: `6`
- Cycles: `1`
- Work items: `17`
- Sprint 01 committed work items: `15`
- Post-cutover backlog work items: `2`

Sprint:

- Name: `Sprint 01 - Migration & Cutover`
- Cycle ID: `c93758fc-7d69-4362-83d5-d8484743caed`
- Start: `2026-05-04`
- End: `2026-05-05`

Workflow states:

- `Backlog`
- `Todo`
- `In Progress`
- `Done`
- `Cancelled`

## Useful Read Endpoints

Use these with the instance URL and `X-API-Key` header:

```bash
GET /api/v1/users/me/
GET /api/v1/workspaces/geeksaroundglobe/projects/?per_page=100
GET /api/v1/workspaces/geeksaroundglobe/projects/5338089c-1d32-4e95-922b-c2e01d1eef4f/pages/?per_page=100
GET /api/v1/workspaces/geeksaroundglobe/projects/5338089c-1d32-4e95-922b-c2e01d1eef4f/work-items/?per_page=100
GET /api/v1/workspaces/geeksaroundglobe/projects/5338089c-1d32-4e95-922b-c2e01d1eef4f/cycles/?per_page=100
GET /api/v1/workspaces/geeksaroundglobe/projects/5338089c-1d32-4e95-922b-c2e01d1eef4f/labels/?per_page=100
GET /api/v1/workspaces/geeksaroundglobe/projects/5338089c-1d32-4e95-922b-c2e01d1eef4f/states/?per_page=100
```

Note: `GET /api/v1/workspaces/geeksaroundglobe/pages/?per_page=100` and `GET /api/v1/workspaces/geeksaroundglobe/projects/5338089c-1d32-4e95-922b-c2e01d1eef4f/features/` returned `404` on this instance during verification. Prefer project-scoped page endpoints and feature booleans from the project resource unless current docs or instance behavior show otherwise.
