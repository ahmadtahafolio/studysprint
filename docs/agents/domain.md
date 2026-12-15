# Domain Docs

This is a single-context repo: one `GLOSSARY.md` and one `docs/adr/`, both at the root.

## Before exploring, read these

- `GLOSSARY.md`
- ADRs in `docs/adr/` that touch the area you're about to work in

If these don't exist, proceed silently. `/domain-modeling` creates them when terms or decisions get resolved.

## Use the glossary's vocabulary

When naming a domain concept (ticket title, test name, proposal), use the term as defined in `GLOSSARY.md`. If the concept isn't there, either reconsider the term or note the gap for `/domain-modeling`.

## Flag ADR conflicts

If your output contradicts an existing ADR, say so explicitly rather than silently overriding it.
