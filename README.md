# Alvin the PM

Alvin the PM is a Codex skill and Plane operating kit for turning strategy into reviewable delivery work.

It helps map this chain into a self-hosted Plane workspace:

```text
Value Proposition -> OKRs -> Product Goal -> Backlog -> Sprint Goal -> Increment -> Feedback -> Next Sprint
```

The goal is simple: keep product management work structured, human-reviewable, and safe enough for AI agents to support without becoming the source of truth.

## What Is Included

- `skill/alvin-the-pm/` - the base Codex skill for Alvin the PM.
- `Alvin The PM (Geeksaroundglobe)/` - a Geeksaroundglobe specialization layered on top of Alvin.
- `scripts/setup_gag2_plane.js` - an idempotent Plane setup script for the GAG 2.0 migration project.
- `scripts/fetch_plane_snapshot.js` - a local snapshot refresh script for Plane exports.
- `OKRS_AND_SPRINT.md` - human-readable OKRs, sprint goal, pages, and work items.
- `LOCAL_ARCHIVE.md` - notes about the local archive and live Plane project context.

## Safety Model

Alvin is designed for production PM systems where AI output must remain reviewable.

- Work from approved source context: BMCs, pages, issues, sprint goals, stakeholder notes, and accepted decisions.
- Do not invent requirements, metrics, owners, credentials, permissions, or completion evidence.
- Keep API keys and secret values out of git, Plane pages, issue bodies, logs, and screenshots.
- Use AI agents for draftable, auditable support work; keep final acceptance with a human reviewer.
- Treat Plane as production infrastructure. Draft before mutating unless the user explicitly asks for live changes.

## Local Setup

Install the base skill by copying `skill/alvin-the-pm` into your Codex skills directory:

```bash
cp -R skill/alvin-the-pm ~/.codex/skills/alvin-the-pm
```

Then restart Codex or reload skills so `alvin-the-pm` is discoverable.

## Plane Scripts

The scripts expect a Plane API key in the environment. Do not commit the key.

```bash
PLANE_API_KEY="your-key-here" node scripts/setup_gag2_plane.js
```

To refresh a local snapshot:

```bash
PLANE_API_KEY="your-key-here" node scripts/fetch_plane_snapshot.js
```

Raw Plane snapshots are intentionally excluded from git with `.gitignore` because they can contain user data and operational project exports.

## Repository Notes

This repository is meant to preserve the Alvin skill, specialization notes, and repeatable setup scripts. Public commits should contain source, templates, and non-secret configuration names only.
