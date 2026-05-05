# Alvin the PM Local Archive

Saved on: 2026-05-04

This folder preserves the Alvin skill, the Plane setup script, and a read-only snapshot of the live Plane project created for the GAG 2.0 migration.

## Plane Project

- Workspace slug: `geeksaroundglobe`
- Project name: `Geeksaroundglobe Migration to GAG 2 0`
- Requested title stored in project description: `geeksaroundglobe.com Migration to gag 2.0`
- Project identifier: `GAG20`
- Project ID: `e52eb01b-c97c-4e5b-a927-654b6789c5fe`
- Project URL: `https://plane.167.86.81.161.nip.io/geeksaroundglobe/projects/e52eb01b-c97c-4e5b-a927-654b6789c5fe`
- Sprint cycle: `Sprint 01 - Migration & Cutover`
- Cycle ID: `c93758fc-7d69-4362-83d5-d8484743caed`

## What Was Created In Plane

- `25` labels
- `6` pages
- `17` work items
- `1` sprint cycle
- `15` work items committed to Sprint 01
- `2` post-cutover monitoring items kept in Backlog

## Local Folder Contents

- `skill/alvin-the-pm/` - local copy of the Alvin Codex skill.
- `Alvin The PM (Geeksaroundglobe)/` - local Geeksaroundglobe specialization built on top of Actual Alvin the PM.
- `scripts/setup_gag2_plane.js` - idempotent Plane setup script used to create the project, pages, labels, cycle, and issues.
- `scripts/fetch_plane_snapshot.js` - read-only snapshot refresh script.
- `plane-snapshot/` - local-only raw Plane export folder. It is intentionally ignored by git because snapshots can contain user data and operational project details.
- `OKRS_AND_SPRINT.md` - human-readable OKRs, sprint goal, pages, and issue list.

## Specialization Skill

The discoverable Codex skill is installed at:

```text
/Users/mbkesara/.codex/skills/alvin-the-pm-geeksaroundglobe
```

It inherits from Actual Alvin:

```text
/Users/mbkesara/.codex/skills/alvin-the-pm
```

## Refresh The Snapshot

Do not store the API key in this folder. To refresh the local snapshot, run:

```bash
PLANE_API_KEY="your-key-here" node scripts/fetch_plane_snapshot.js
```

The setup script is also key-free. It expects `PLANE_API_KEY` in the environment if you intentionally rerun or extend the Plane setup.

## Security Note

No Plane API key is saved in this archive. Keep it that way. Raw snapshots are local-only and should be reviewed before any manual publish.
