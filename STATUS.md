# STATUS

Last updated: 2026-12-08 (Impeccable design setup PR opened; NOT merged)

## Latest task: Impeccable design skill + design notes (branch `claude/impeccable-setup`)

### What changed
- Added the Impeccable design skill (v4.13.2) for Claude Code at project scope:
  `.claude/skills/impeccable/` and its design hook in `.claude/settings.json`.
- Added `DESIGN.md` (the site's look, written from the PR #9 rebuild styles).
- Added `PRODUCT.md` (who the site is for and the brand rules). Guessed lines are marked.
- `_config.yml`: these three notes files are excluded from the public site.
- No page, style, form, tracking or DNS changes. No design fixes applied.

### Merged or not
- NOT merged. Waiting on Ryan's OK. Marked "ready for Service review".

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
