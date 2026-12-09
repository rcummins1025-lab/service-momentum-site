# STATUS

Last updated: 2026-12-09 (skills and connectors audit posted on issue #13)

## Latest task: skills and connectors audit (Dec 9, notes only)
- Audit with proof and Use now / Later / Skip picks is a comment on issue #13
  (Service notes). Nothing installed, connected or changed.
- Only skill wired in here: Impeccable (`.claude/skills/impeccable/` + hook).
  The SEO, copywriting and audit skills are saved in the project folder only,
  not in this repo. Copying them in waits on Ryan's yes, after PR #9 merges.

## Earlier: Impeccable setup (PR #10, merged Dec 8)

### What changed
- Added the Impeccable design skill (v4.13.2) for Claude Code at project scope:
  `.claude/skills/impeccable/` and its design hook in `.claude/settings.json`.
- Added `DESIGN.md` (the site's look, written from the PR #9 rebuild styles).
- Added `PRODUCT.md` (who the site is for and the brand rules). Guessed lines are marked.
- `_config.yml`: these three notes files are excluded from the public site.
- No page, style, form, tracking or DNS changes. No design fixes applied.

### Merged or not
- Merged Dec 8 (PR #10, c7c3fe3).

### What's left
- Ryan picks which design findings to fix (list is in the PR description).
- "Best ever" polish plan is in the PR description; not built.
- PR #9 (site rebuild) still waits on the new email being confirmed.

### Risks
- PR #9 also adds a STATUS.md and edits `_config.yml`. Whichever merges
  second needs those two files merged by hand (simple text conflicts).
- `main` (the live site) still shows the old agency email in public copy until
  PR #9 merges.
- The official installer could not run here (its download site is blocked), so
  the skill was copied from the same GitHub release. Same files, hand-placed.
- Design review was done from the code only (no browser here), so a few
  findings may be false alarms.

## What this is
Service Momentum's public website (plain HTML/CSS on GitHub Pages,
servicemomentumsystems.com). No secrets or customer data live here.
