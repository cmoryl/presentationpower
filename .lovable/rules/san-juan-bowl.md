---
description: San Juan Bowl design-session sync, expression tiers and production governance
---

# San Juan Bowl

- SJB colours, event facts and logo files come only from `src/lib/san-juan-bowl.ts`. Never duplicate a master hex, date or venue. Proposal/access-zone colours in the production register are reported non-master values, not palette additions.
- Classify every new piece: **Tier 1 · Core identity** preserves the supplied resting badge and every clear-space, minimum-size, misuse and single-colour rule. **Tier 2 · Brand system applications** covers signage, stage, pennants, flags, credentials, bus windows and lanyards: logo-style flat fills, thick navy outlines, two-tone shading, hard white highlights; no gradients, glow or 3D. **Tier 3 · Campaign and merch expression** covers matchup tees, Creator Zone, tagline treatments, billboards and screen loops: designer-led restyled/metallic lettering, extruded type, photoreal helmets/players/stadiums and light effects are allowed only when authored or signed off by Chris; nobody else restyles the badge.
- Every new or changed SJB deliverable adds or updates `src/lib/sjb-workstreams.ts` in the same change: status, live file, direction and open items. Preserve supplied month-only dates rather than inventing a day.
- A message beginning `SJB sync:` is a register/guide update from design sessions: apply it to the register and guide; do not redesign anything.
- Production entries accept optional `previews` and `links` arrays of label/URL pairs; unhosted files remain live-file labels with “Preview to follow”. Never invent or generate production visuals. Future `SJB sync:` screenshot uploads use the existing Bowl asset storage flow and attach to the matching entry; Creator Zone backdrop previews reuse the existing Canva registry.
- The designer's latest live file is always the baseline. Earlier generated versions are source material, not current designs.
- Tier 2 waves are interpreted and continued from the logo, never stretched, copied, tiled or placed; compositions are symmetric about the centre line. Nothing is non-proportionally scaled. Anything going to a printer is print-aware at every stage. Canva work happens in the TransPerfect Canva account.
- Geist remains supporting type for documents, web and Tier 1. Tiers 2–3 may use designer-chosen condensed display type; Anton in current working files is pending official designer sign-off.
- Internal file locations (Dropbox paths and Canva edit links) never appear on `/share` routes. The production register has no share route and requires a confirmed sign-in. The public brand-kit share may carry only the curated designer source downloads projected by `sjb-designer-files`; restricted artist originals, standalone licensed stock images and every Canva edit link remain signed-in only.
- Internal file names may use SJB; public-facing copy must not use SJB, the TP Bowl or San Juan Classic.