# Issue tracker: Local Markdown

Tickets and specs for this repo live as markdown files under `docs/`. Do not create GitHub issues.

## Conventions

- The product spec is `docs/prd.md`. Acceptance criteria (AC1, AC2, ...) are defined there.
- Specs for later features go in `docs/specs/<feature-slug>.md`
- One file per ticket: `docs/tickets/<NN>-<slug>.md`, continuing the existing numbering
- Ticket format: a `# Ticket N — Title` heading, then `Depends on:`, `Delivers:` and `Done when:` lines
- Triage state is a `Status:` line directly under the heading (see `triage-labels.md`). Tickets without one predate this convention; leave them as they are.
- Comments append to the bottom of the file under a `## Comments` heading

## When a skill says "publish to the issue tracker"

Create a ticket in `docs/tickets/` using the next free number, or a spec in `docs/specs/`.

## When a skill says "fetch the relevant ticket"

Read the matching file in `docs/tickets/`. The user will normally pass the path or ticket number. If no file matches, say so; don't guess its contents.

## Wayfinding operations

Used by `/wayfinder`. The **map** is a file with one **child** file per ticket.

- **Map**: `docs/wayfinder/<effort>/map.md` (the Notes / Decisions-so-far / Fog body)
- **Child ticket**: `docs/wayfinder/<effort>/issues/NN-<slug>.md`, numbered from `01`, with the question in the body, a `Type:` line (`research`/`prototype`/`grilling`/`task`) and a `Status:` line (`claimed`/`resolved`)
- **Blocking**: a `Blocked by: NN, NN` line near the top. A ticket is unblocked when every file it lists is `resolved`.
- **Frontier**: files that are open, unblocked and unclaimed; first by number wins
- **Claim**: set `Status: claimed` and save before any work
- **Resolve**: append the answer under `## Answer`, set `Status: resolved`, then add a gist and link to Decisions-so-far in `map.md`
