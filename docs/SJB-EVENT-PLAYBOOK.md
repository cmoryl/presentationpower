# TransPerfect San Juan Bowl — event playbook

How the Bowl build is organised, what materials it holds and the rules that shaped it, written so a new event can
start from the same logic. Each entry is read by the event knowledge sync (same entry format as the lessons log).
It describes the build; it does not approve anything, and sizes are precedent, never a new venue's truth.

### 2026-12 — Playbook: one facts authority per event
**Context:** Dates, venue, kickoff, teams, website links and logo files for the Bowl.
**What happened:** every page, countdown, schedule and download reads the same event facts file (`src/lib/san-juan-bowl.ts`, `SJB_EVENT`); colours and logo rules come from the same place.
**Rule now:** a new event starts by creating its single facts file from announced sources, with source links kept; nothing else may repeat a date, venue, colour or logo. Month-only dates stay month-only.
**Enforced by:** Bowl event-fact and registry tests.

### 2026-12 — Playbook: the event home and its areas
**Context:** How visitors find Bowl material.
**What happened:** the event home lists areas from one registry, grouped into six menu pillars: Teams; Brand & logos; Tailgate; Creator Zone; Social artwork; App; Sponsors; Print materials; Signage & screens; Event materials; References; Stadium & game day; Production register; Share with others. Each area appears in exactly one pillar and unbuilt tools stay blank rather than borrowing another event's pages.
**Rule now:** define the area list first, derive every menu from it, and never link an unbuilt area to another event's tool. Remove an area everywhere when it does not exist (the Bowl has no main stage).
**Enforced by:** area-page, nav-pillar and event-link tests.

### 2026-12 — Playbook: the full materials list of a stadium event
**Context:** What the Bowl needed, as a starting checklist for a comparable event.
**What happened:** materials built or registered: logo set and one-sheet, brand guide PDF and brand kit; social frames, campaign looks, carousels, stories, calendar and captions in English and Spanish; digital billboards in four screen sizes and multi-size ad sets; app cover and splash; team pages with player cards, social banners, hero banners, matchup sets and a roster/stats tri-fold; Tailgate stage print set (strips, pennants, lower front, top badge), VIP entrance header, barricade covers, entrance portal, photo wall and registration cubes; step-and-repeat backdrops; feather flags, pennant banners, wayfinding signs, bus window graphics; hotel elevator panels and hotel screen; on-field screens and halftime material; screen loops and bar-takeover videos; credentials and lanyards; merchandise, T-shirts, price lists and price tags; gift certificate; sponsor logos; Creator Zone concepts; stadium and game-day schedule.
**Rule now:** ask for this list at kickoff and mark each line needed, not needed or unknown, so nothing is invented and nothing is discovered late.
**Enforced by:** the production register.

### 2026-12 — Playbook: three tiers of expression
**Context:** How far any piece may depart from the logo.
**What happened:** Tier 1 core identity keeps the supplied badge and all clear-space, minimum-size and one-colour rules. Tier 2 brand applications (signage, stage, flags, credentials, bus windows, lanyards) use flat logo-style fills and thick outlines with no gradients or glow. Tier 3 campaign and merchandise (tees, Creator Zone, billboards, screen loops) may use designer-led restyled lettering and photoreal elements only when the lead designer authored or signed them off.
**Rule now:** classify every new piece into a tier before designing it; nobody but the lead designer restyles the badge.
**Enforced by:** production register tier field.

### 2026-12 — Playbook: the production register
**Context:** Tracking every deliverable.
**What happened:** each workstream carries a tier, status (concept, exploratory, in progress, live, released), the designer's live file, direction notes, open items, previews and links. Replaced notes are kept in a separate Earlier history fold rather than deleted, and conflicting notes are reconciled to the current rule.
**Rule now:** every new or changed deliverable updates its register entry in the same change; the designer's latest live file is always the baseline.
**Enforced by:** workstream tests.

### 2026-12 — Playbook: from live design file to a listed download
**Context:** How a picture reaches the site.
**What happened:** artwork is exported from the team Canva account or supplied as print files, AI and camera metadata is stripped, the file is stored once and referenced by a pointer, registered in its own data file, then projected into the asset index, Master Assets, designer files and the area pages. A pointer inventory and public-area projections are regenerated and checked for exact parity. Daily sync re-exports only designs whose Canva revision is newer.
**Rule now:** one registry per kind of material, every other listing derived from it; strip metadata before publishing; name new downloads `<event>-<area>-<piece>-<variant>-<lang>-<size>`; never rename issued files.
**Enforced by:** pointer-inventory, area-public, asset-index and metadata checks.

### 2026-12 — Playbook: release states and withdrawals
**Context:** What visitors may treat as final.
**What happened:** pieces show In progress · Not for release until the owner says they are final; then they are marked Released or Approved with the date. When finals arrive, only the finals are listed and earlier versions are unlisted everywhere while stored files stay archived. Withdrawn directions (old campaign sets, old templates, unused banners) follow the same path.
**Rule now:** never infer approval; record who released what and when; a withdrawal removes the item from every listing at once and adds a permanent test.
**Enforced by:** retirement and release tests.

### 2026-12 — Playbook: public, shared and private
**Context:** Who sees what.
**What happened:** sign-in is required by default; a share link mirrors the public pages for outside designers and vendors with live Canva view links and curated source downloads. Credentials, T-shirt comps, Creator Zone comps, restricted artist originals, licensed stock originals and internal file locations stay signed-in only; the production register has no share page.
**Rule now:** decide visibility per registry, mirror every public page on the share link, and keep internal storage paths and edit links off shared pages.
**Enforced by:** share-route and designer-file tests.

### 2026-12 — Playbook: teams, people and third-party marks
**Context:** Matchup material.
**What happened:** the away team sits left and the home team right in every layout by owner rule, with wording to match; only supplied team logos are used, unchanged, and school approval is recorded separately. Player cards use confirmed names, positions and stats only. Sponsors are only those supplied; performer material follows each artist's written restrictions and is never treated as artist-approved because it is saved.
**Rule now:** collect the side rule, supplied logos, rosters, sponsor list, licences and artist restrictions before designing; unknown people facts are asked, never guessed.
**Enforced by:** team, sponsor and performer tests.

### 2026-12 — Playbook: print finals and vendor checks
**Context:** Stage, entrance, flags, tri-fold and step-and-repeat print files.
**What happened:** final print files are served exactly as supplied with their stated sizes; discrepancies are reported, not corrected silently (stage bleed 1 in against an earlier ½ in allowance; tri-fold without bleed, crop or fold marks; flag die line unconfirmed). Structure sizes are kept separate from print-area sizes.
**Rule now:** keep supplied dimensions in one reference, state every unverified vendor item beside the download, and never present a preview or scene as a print master.
**Enforced by:** final-file tests and open-item notes in the register.

### 2026-12 — Playbook: prices and other facts that change together
**Context:** Merch Mercado price lists and tags.
**What happened:** prices live in one bilingual data file; the list pages and the matching item tag are changed together with it, and the superseded sheet was withdrawn.
**Rule now:** any fact printed in more than one place gets one data file and a change-together rule.
**Enforced by:** merchandise price tests.

### 2026-12 — Playbook: page look and navigation
**Context:** How the event pages feel.
**What happened:** the Bowl presents as its own micro-site: one menu at the top, one layered animated banner per page, slanted condensed headings, team pages in team colours, a recent-updates bar on the home page, and on phones a bottom bar with a slide-up menu. Long detail lists fold behind View more.
**Rule now:** one menu and one banner per page; layered banners that rearrange per screen shape; phone navigation within thumb reach; folds for detail the visitor does not need at once.
**Enforced by:** visual checks at desktop, tablet and phone widths.

### 2026-12 — Playbook: recent updates and periodic full review
**Context:** Keeping the build honest as it grows.
**What happened:** each release adds a dated card to the recent-updates bar; a full review walked every page at two widths, ran all checks and produced a prioritised fix list, which was then worked through with follow-up notes.
**Rule now:** add an update card with each release and run a full page-and-checks review at milestones, separating what was fixed from what waits on people.
**Enforced by:** recent-update tests and the dated review documents.

### 2026-12 — Playbook: what to collect at kickoff
**Context:** Starting a new event from this model.
**What happened:** the Bowl's late questions were about things nobody had supplied: finished shapes, bleed, die lines, rosters, sponsor lists, approvals and which versions were final.
**Rule now:** at kickoff collect the announced facts with sources, logo masters and colour values, venue and structure dimensions, the materials checklist, languages, participants and rosters, sponsors and licences, who releases work, vendor specifications (bleed, marks, die lines, finished shapes) and who may see what. Added from the design sessions (2026-12-13): also collect the current live file for each area, the display font, the locked accent colours, the team side rule, the approved imagery source for each participant, bleed and colour space for each printer, which pieces are Tier 3, the language needs and who signs off.
**Enforced by:** judgement only.

### 2026-12 — Playbook: which file is the baseline
**Context:** Deciding what a new design round starts from.
**What happened:** on the Bowl the Tailgate baseline changed several times (tailgate-start → stage sat → full new → full new copy saturday to export), so work started from an older file was already out of date.
**Rule now:** the designer's newest live file wins (Illustrator on Desktop/Dropbox, or the live Canva), then their latest chat direction, then this build, then older generated comps as source material only. Ask for the current live file before every round. Treat a difference from the guide as a question about a new standard, not as drift.
**Enforced by:** judgement only.

### 2026-12 — Playbook: style rules that had to be repeated
**Context:** Directions the designer gave more than once during the design sessions.
**What happened:** rounds drifted towards invented motifs, shaded or 3D system pieces, a generic AI look, copied or stretched logo waves and flat art placed in venue mock-ups, and each had to be corrected again.
**Rule now:** flat vector style, reusing the designer's own vector pieces; no invented motifs, no 3D or shaded system pieces, no generic AI look. Logo waves are interpreted, extended and continued, never copied, tiled, stretched or placed; compositions are symmetric about the centre line. Blues come only from the logo (brand cyan and logo navy). Ribbon, sun and lettering are derived from the logo drawing itself. Realism is Tier 3 only, and means the artwork itself rendered hyper-real, not flat art in a venue mock-up. Work in rounds: 3–4 directions, the designer picks or mixes, then push further.
**Enforced by:** judgement only.

### 2026-12 — Playbook: live-file build rules
**Context:** How Illustrator and Canva working files are built so the designer can keep editing them.
**What happened:** Canva PDF imports misaligned single-letter text, and columns made with spaces did not hold, so pieces had to be rebuilt natively.
**Rule now:** Illustrator: every logo, burst and text set individually grouped, named layers, nothing non-proportionally scaled, editable vector. Canva: one page per piece, vector shapes and live fonts (Heading Now 31-38 Bold is the house display face for Tier 2–3 working files), layered elements split, a public view link, and EN and ES versions. Build natively in Canva rather than importing a PDF; use separate text boxes rather than spaces for columns. Social and online templates always carry location and date; container wraps carry neither dates nor "first-ever" wording.
**Enforced by:** judgement only.

### 2026-12 — Playbook: print production checks
**Context:** Preparing files for printers.
**What happened:** vendor specs differed by piece (Bowl precedent: bus window film 5 in bleed, Tailgate stage 1 in, credentials 0.125 in); mirrored bleed flipped artwork near the trim; a compound-path counter in a logo once filled in; Canva's API exports RGB only.
**Rule now:** get each vendor's spec before building (bleed, marks, die lines, finished vs structure size, colour space, quantities). Trim is the exact spec and aspect ratio, with TrimBox/BleedBox set, even bleed, and fonts embedded or outlined. Fill bleed with real surrounding art; mirrored bleed flips anything within ~14 px of trim. Measure alignment from rendered ink, not bounding boxes; target ≤0.025 in. Compare every logo pixel-for-pixel with its source before release. State RGB beside any Canva-exported download. Package one folder per piece (FRONT/BACK), named with trim, bleed and quantity, plus a proof, cut list, print specs and an audit note. Flag low-resolution raster inside print files instead of shipping it silently.
**Enforced by:** judgement only.

### 2026-12 — Playbook: keeping design sessions and the build in step
**Context:** Work done in design sessions that must reach the register and survive the session.
**What happened:** deliverables and reusable production scripts lived in session workspaces, and the build learned of them only when someone reported them.
**Rule now:** every deliverable produces a design-session note and an "SJB sync:" register update. Reusable production scripts (print packager, ink-alignment audit, layer exporter, bleed builder) must be saved somewhere persistent rather than left in a session workspace. Canva titles start with the event prefix and follow `<EVENT> · Area · Piece · Variant · LANG · Size [· STATUS]`, with one folder per event year.
**Enforced by:** judgement only.

### 2026-12 — Playbook: lead times and who builds what (SUPERSEDED by 2026-12-15 realistic production deadlines)
**Context:** Planning when design and production must start for the next stadium event.
**What happened:** measured from the build record, every group of Bowl pieces was still changing 2–6 days before the game and 63% of all changes fell in the last twelve days; the second-language version started 11 days out and winners templates 2 days out. Signage, flags, vehicle windows and containers took the most changes (80) and corrections (7) because AI rounds drifted from the designer's style, while the roster tri-fold, screens and translation needed no corrections once their inputs were in hand. Designer hours and printer turnaround were not recorded.
**Rule now:** plan from `productionSchedule` in `src/lib/event-production-recipes.ts`: lock print 14 days out (confirm with each printer), digital 7 and game-day templates 3, and start each piece early enough to fit twice this year's working days before its lock, never under two weeks. AI builds data-driven pieces (player cards, handouts, screens, translation) with a person checking; AI drafts and the designer finishes looks, signage and billboards; the designer leads logos, large print and wearables while AI packages and checks. Record designer hours and printer turnaround per piece during the next event, and time a brief → editable design → approved print file trial before calling these lead times proven. Figures: `docs/SJB-PRODUCTION-BENCHMARK-2026.md`.
**Enforced by:** `src/lib/__tests__/event-production-recipes.test.ts` (lock days, start rule, schedule dates); the rest is judgement only.

### 2026-12-15 — Playbook: realistic production deadlines
**Context:** Replacing a formula that doubled last season's active build days with deadlines people can actually brief, review and produce against.
**What happened:** the old formula mixed calendar lead time with active build days and left only two weeks for every printer. It did not separately account for briefing, designer revisions, approval waits, proofing or vendor delivery.
**Rule now:** use the four milestones in `PRODUCTION_MILESTONES`: brief, design start, approval and final files. Identity locks 16 weeks out; the social system 8 weeks; signage 6 weeks; Tailgate print 5 weeks; credentials and billboards 4 weeks; handouts and merchandise signs 3 weeks; screens, team content and game-night templates 2 weeks; shirts 8 weeks. Spanish develops alongside English with native review before approval. Team templates are approved before rosters arrive and only supplied facts fill them. Weekend deadlines move to the previous Friday; local holidays and earlier vendor/media-owner cutoffs win. These are planning allowances with two review rounds and contingency, not measured vendor promises; record actual designer hours, review rounds and printer turnaround next season.
**Enforced by:** `src/lib/__tests__/event-production-recipes.test.ts` (concrete per-group deadlines, milestone order, example dates and weekend handling); vendor performance remains unverified.

### 2026-12-15 — Playbook: agency campaign evidence is traffic, not ticket sales
**Context:** TransPerfect supplied the Fronthouse / No Limit Entertainment campaign report for December 11–14, 2026; source `SJB_Campaign_Report_12-14-26.pdf`, pages 2–3 and 9; full internal transcription and SHA-256 in `docs/SJB-CAMPAIGN-REPORT-2026-12-14.md`.
**What happened:** the report states 2,694,799 impressions, 34,660 link clicks and $4,304.27 spend. Awareness: $556.74, 932,142 impressions, 1,302 clicks, 0.14% CTR and $0.60 CPM, landing page views unreported. Sales LPV: $3,747.53, 1,762,657 impressions, 33,358 clicks, 1.89% CTR, $2.13 CPM and 26,643 landing page views; approximately $0.14 per view and 79.9 views per 100 clicks. Results cover 8 of 10 ads; amounts assume USD. This is a four-day snapshot, not the full season or post-game results.
**Rule now:** attribute these as agency-reported metrics, not independently audited outcomes. Sales LPV is a campaign label, not confirmed sales; no ticket purchases, revenue, return on ad spend or attendance are established. Missing values are unknown, not zero. Require campaign tracking and ticketing attribution before making conversion claims; preserve the internal source without publishing the PDF or extracted imagery.
**Enforced by:** judgement only.

### 2026-12-15 — Playbook: artist volume does not prove creative superiority
**Context:** Agency report `SJB_Campaign_Report_12-14-26.pdf`, pages 4–5 and 9; reporting window December 11–14, 2026.
**What happened:** Sales LPV groups: Myke Towers $1,769.38 / 13,387 LPV / $0.132 per LPV; El Gran Combo $1,485.99 / 9,786 LPV / $0.152; Match 2 ES $268.71 / 1,908 LPV / $0.141; Match ES $223.45 / 1,562 LPV / $0.143. Artist groups supplied 23,173 LPV, about 87% of reported LPV, with about 87% of Sales LPV spend ($3,255.37 of $3,747.53); combined cost per view was about $0.14, similar to matchup groups. El Gran Combo led Awareness impressions (282,877); Myke Towers led Awareness clicks (417) and CTR (0.18%).
**Rule now:** prepare both artist and matchup creative early, with existing artist permissions and designer authority unchanged. Evaluate awareness and traffic separately. Do not declare artist layouts inherently better or set next-year budget shares from volume alone; ask the agency for comparable-budget, targeting, placement and timing tests before choosing a winner. Reach overlaps and cannot be summed as unique people.
**Enforced by:** judgement only.

### 2026-12-15 — Playbook: bilingual and format performance needs traceable delivery
**Context:** Agency report `SJB_Campaign_Report_12-14-26.pdf`, pages 4–8, groups results by multiple artwork IDs.
**What happened:** Meta returned no results for Match EN (03) or Match 2 EN (04, 05). Sales LPV Match 2 ES references artwork 04, 06 while Awareness references 04, 05. Rows combine artwork formats, and artist groups include English and Spanish artwork together; individual language and layout results cannot be separated from this report.
**Rule now:** missing English results are not proof Spanish performs better. Develop English and Spanish together with native review; require stable IDs joining ad, language, size, designer live-file revision and landing URL, and request per-ad/per-format delivery before claiming a winning language, layout or size. Historical report captions and artwork are evidence, not replacement event facts, approved copy, artist permission or current designer masters.
**Enforced by:** judgement only.

### 2026-12-15 — Playbook: campaign evidence informs preparation, not shorter design deadlines
**Context:** Using the agency's December 11–14 snapshot to prepare next year's Bowl without repeating last-minute production pressure; source `SJB_Campaign_Report_12-14-26.pdf` and internal interpretation `docs/SJB-CAMPAIGN-REPORT-2026-12-14.md`.
**What happened:** the report measures paid-media delivery and page traffic, not design hours, review waits, printer turnaround or the benefit of an earlier launch. Click-to-page delivery was about 80 views per 100 Sales LPV clicks, but reasons for the gap are not established.
**Rule now:** retain the existing realistic brief/design/approval/final-file milestones; agree earlier agency launch and artist approval cutoffs where needed. Brief reusable editable artist/matchup layouts, EN/ES versions, required sizes, captions and tracking before launch; leave unconfirmed content blank. Reserve controlled testing time and record actual design hours, revision rounds and approval waits. Request complete campaign exports, missing ad delivery, targeting/placements, ticketing attribution and the final post-game report before changing budget or production-time assumptions. This report alone does not prove AI development speed or justify shorter deadlines.
**Enforced by:** judgement only.

### 2026-12-15 — Playbook: marketing benchmarks and reporting checklist
**Context:** Turning the agency's December 11–14 paid-media snapshot (`SJB_Campaign_Report_12-14-26.pdf`, interpreted in `docs/SJB-CAMPAIGN-REPORT-2026-12-14.md`) into measurable baselines for next year's plan.
**What happened:** baselines calculated from the reported totals — Awareness: $0.60 per 1,000 impressions, 0.14% link click rate. Sales LPV (website traffic): $0.14 per landing page view, range $0.132–$0.152 across ad groups, 1.89% link click rate, 79.9% of link clicks reaching a loaded page, $2.13 per 1,000 impressions. Artist ads took 87% of traffic spend and gave 87% of landing page views at the same $0.14 as matchup ads. Ticket purchases, revenue, English ad results, per-size and per-language results, unique reach and frequency, earlier weeks and organic posts were not reported.
**Rule now:** next year's plan carries these as baselines to measure against, not agency-agreed targets, in `src/lib/event-marketing-benchmarks.ts` (rates calculated from the reported figures, never typed in). Never call a landing page view a sale. Use the three-stage reporting checklist: before launch agree one goal per campaign, tracked links and ticket-sale tracking, one fixed ID per design (ad, language, size, live-file version), EN and ES launched together, a fair test plan and report dates; in every report ask for dates, full export, per-ad spend/impressions/reach/frequency/clicks/landing page views, language and size splits, tickets sold with attribution window, and an explanation for any ad with no results; within two weeks after the game ask for the whole-campaign report, sales matched to ads, test results, after-game posts separately, and record design time and review rounds. The first full report next year sets the missing baselines.
**Enforced by:** `src/lib/__tests__/event-marketing-benchmarks.test.ts` (baseline arithmetic, no sales metric, checklist stages); the rest is judgement only.
