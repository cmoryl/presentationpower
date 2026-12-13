# Event lessons log

### 2026-12-09 — More pixels do not correct a malformed football
**What happened:** B v2 decorative renders had isolated oval footballs, toy-like laces and rectangular joins; an approved corrective edit repeated the football defect.
**Rule now:** inspect reference-scale lace/edge crops before assembly; withhold failed motifs and label partial corrections rather than hiding seams with blur or claiming native print detail from larger exports.
**Enforced by:** partial B v3 review, unchanged temporary pennants and manifest/tests.

### 2026-12-09 — Saved campaign animations are not stage templates
**What happened:** Main stage browsing displayed campaign animations as current screen artwork.
**Rule now:** show dedicated stage templates as Waiting until created; retain existing campaign files separately without inferring screen sizes or assignment.
**Enforced by:** Main stage register, asset tags and focused area tests.

### 2026-12-07 — Temporary Bowl exports need an explicit metadata-cleaning path
**Context:** Eleven refreshed Bowl credential PNG exports staged outside `src/assets`.
**What happened:** calling `sjb-strip-ai-metadata.py` with temporary file arguments did not clean them; its command-line loop only scans Bowl folders under `src/assets`. Export verification caught the remaining XMP/EXIF before the app switched to the new files.
**Rule now:** for temporary exports, call the script's `any_file()` directly or place files in its scanned source tree; verify pixel identity, remaining metadata fields and served bytes before replacing live pointers.
**Enforced by:** the December 7 credential export check: all eleven cleaned files retained identical pixels, only DPI metadata, and byte-identical hosted downloads.

### 2026-11-15 — A current event homepage can display another year's photographs
**Context:** NeXus/Hackathon London and LegalNEXT 2026 web reference search.
**What happened:** the Hackathon 2026 site uses stage photos visibly labelled Barcelona '25; NeXus uses an Athens-named photograph. Legalweek recap media are video covers rather than full photographs.
**Rule now:** inspect the actual pictured event branding before associating a photograph with city/year; label retrieved video covers separately and preserve rights-pending references privately.
**Enforced by:** source register `docs/EVENT-WEB-REFERENCES-2026.md`, visual contact-sheet review and event reference separation tests.

### 2026-11-14 — Source-map field paint must not show through a 3D overlay
**Context:** Interactive Bowl source-map reconstruction.
**What happened:** the illustrated map contained a skewed copy of the field; a correctly proportioned 3D field left duplicate yard lines visible beside it.
**Rule now:** cover the old painted footprint with unmarked turf sampled from the supplied artwork before applying the exact-aspect field texture; inspect overhead and close field views. Do not redraw sponsor marks.
**Enforced by:** `sjb-stadium-concept.test.ts` aspect-ratio check and browser overhead/field screenshot review.

### 2026-11-02 — Event-calendar pages and historical galleries are not recap evidence
**Context:** NEXT San Francisco post-event research, review v1.0.
**What happened:** initial searches found advance promotion, an opening-day indexed post and historical NYC/London images. A second targeted search found two dated attendee/partner reflections and five real attendee images. Public access did not establish image reuse rights, and the photo set did not cover the whole event.
**Rule now:** distinguish scheduled programme, indexed claims, directly retrieved reflections and photo observations. Verify city/year before reusing images; store rights-pending attendee imagery privately with marketing clearance off. Missing attendance, awards or ROI remain unknown, never zero or inferred success. Submit research through learning review rather than directly declaring approved knowledge.
**Enforced by:** `next-sf-review.test.ts`, five private photo records with `marketing_ok=false`, source register and signed-in review verification.

### 2026-10-24 — A licensed stadium photograph may not satisfy the crowd brief
**Context:** Wikimedia photo-based Bowl kit v1.
**What happened:** the actual licensed 5993 × 2397 original depicts a 2010 baseball game with sparse spectators, not packed stands or the 2026 renovation. The first suggested CDN hash path returned 404; the verified Commons file page supplied the correct `/0/07/` original.
**Rule now:** verify actual downloads and inspect original content before promising full crowds or current geometry; preserve reality when exactness is requested and disclose temporal/configuration limits. Do not generatively fill spectators under an exact-photo claim.
**Enforced by:** source checksum, output manifest, full-source inspection and 14-output visual review; judgement only.

### 2026-10-23 — Cinematic garita details can drift into fantasy architecture
**Context:** Bowl cinematic background revision, master Puerto Rico v3.
**What happened:** the earlier generated garita resembled an ornate castle turret rather than the narrow masonry sentry boxes seen in real San Juan photographs.
**Rule now:** use photographic references for the cylindrical body, slit opening, low dome and projecting corbel; keep coastal motifs a symbolic montage separate from stadium architecture. Photo-referenced generation is not architectural exactness.
**Enforced by:** visual comparison of v3 against reference photographs; judgement only.

### 2026-10-23 — Generic football stadiums misrepresent Hiram Bithorn
**Context:** San Juan Bowl flyer background research.
**What happened:** the chosen dramatic background showed an enclosed multi-tier stadium, unlike the real venue's low horseshoe grandstand and pointed concrete canopy.
**Rule now:** reference real venue photographs and official architecture; distinguish generated promotional visualisations from exact photographs, and report native pixel resolution rather than promising print detail through upscaling.
**Enforced by:** visual comparison and `docs/SJB-HIRAM-ROOFLINE-RESEARCH.md`; judgement only.

### 2026-10-20 — Palm highlights are not complete palm symbols
**Context:** San Juan Bowl source component previews.
**What happened:** individual palm groups include white trunk highlights; navy contours belong to the shared badge base, so highlight-only extracts appear incomplete.
**Rule now:** preserve the white paths, expose every source shape with ink filtering and never promise whole independent symbols from fused contours.
**Enforced by:** `sjb-shape-extraction.test.ts` and source-shape ZIP verification.

### 2026-10-20 — Linked logos do not travel with SVGs
**Context:** downloaded event floor maps opened in Illustrator.
**What happened:** logos referenced website URLs; Illustrator reported missing images.
**Rule now:** embed SVG logos as nested vector artwork before download, keeping placement and unique gradient/clip IDs. Missing artwork blocks the download rather than disappearing silently.
**Enforced by:** `export-self-contained-svg.test.ts` and downloaded SF floor verification.

### 2026-10-20 — Bathroom heads are not pillar dots
**Context:** San Francisco Levels 4–5.
**What happened:** QEII-specific pillar cleanup suppressed circular head paths in imported hotel bathroom figures.
**Rule now:** scope symbol cleanup to the issued QEII floors; preserve imported venue pictograms path for path.
**Enforced by:** real Level 4/5 SVG fixtures in `venue-map-import.test.ts`.

### 2026-10-20 — Narrow map rooms need turned text
**Context:** San Francisco Union Square, Telegraph Hill and Pacific Terrace Foyer.
**What happened:** horizontal names crossed the edges of narrow room areas.
**Rule now:** fit text with measured Geist advances and full rotated bounds; keep size, rotation and position as saved patches rather than changing venue geometry. Current narrow-room names use vertical text.
**Enforced by:** `qeii-map-edits.test.ts`; signed-in save/reload and SVG verification.

A running record of judgement calls, near-misses and "we tried this and it was wrong"
from real event builds. Tests lock in fixed bugs; this file carries the reasoning that
tests cannot express. Read it before starting a new city, venue or signage family.

Its companion is `docs/EVENT-DECISIONS.md`: this file records what went wrong, that one
records the choices we tested and settled on. Both are harvested into the searchable
event knowledge store, so a new city can ask them in plain language.

**How to use it**
- Add an entry the moment something is learned — during the work, not after.
- One entry per lesson. Keep it short and decision-shaped: what happened, what we do now.
- Never delete an entry. If a rule is superseded, add a new entry and mark the old one
  `SUPERSEDED by <date/title>`.
- If a lesson can be enforced in code, add the test/gate too and link it here.

Entry format:

```
### YYYY-MM-DD — Title
**Context:** which event / surface / file.
**What happened:** the mistake, near-miss or rejected approach.
**Rule now:** the thing to do going forward.
**Enforced by:** test, QA gate, or "judgement only".
```

---

## NEXT 2026 London (Job 2281, QEII Centre)

### 2026-09 — Preview correctness is not press correctness
**Context:** London signage `.ai` / PDF masters.
**What happened:** files that opened cleanly in LibreOffice, python-pptx and lxml still
failed to open, or printed wrong, in Illustrator and PowerPoint.
**Rule now:** only Office/Illustrator prove a file. Every signage file passes
`gateOnQa()` before it is written; no download path may bypass it.
**Enforced by:** `src/lib/london-signage-qa.ts` + panel-audit suites.

### 2026-09 — Never stamp a revision number that has not been published
**Context:** file naming across the signage kit.
**What happened:** draft exports carried a revision number and vendors printed from them.
**Rule now:** files are `r<NNN>-<slug>` from the revision in force, or `rdraft-` when
unpublished.
**Enforced by:** naming tests.

### 2026-09 — Finished supplied artwork must not be over-drawn
**Context:** hub cards and sign editors.
**What happened:** the kit drew its own logo and headline on top of a finished vendor file,
so previews and exports disagreed with the approved design.
**Rule now:** when a supplied file owns the lockup or copy layer, the kit's own lockup and
copy default off. Layers become editable only when the user switches them to "Edit here".
**Enforced by:** `londonBrandingPlan()` layer-claim logic + live-layer tests.

### 2026-09 — Hyper-realistic in-scene renders are not the default card image
**Context:** London hub preview cards.
**What happened:** visualisations read as approved venue photography and misled reviewers
about how the print would actually look.
**Rule now:** cards default to flat artwork; in-scene renders sit behind a toggle and are
labelled as visualisations unless the plate is a real, sourced venue photograph with
provenance metadata.
**Enforced by:** scene provenance fields in `next-london-scenes.ts`; judgement otherwise.

### 2026-09 — Measure the surface, do not guess it
**Context:** scene face quads, door leaves, screens.
**What happened:** artwork was stretched onto faces with invented proportions; double doors
were rendered as single leaves.
**Rule now:** every scene face carries measured dimensions and a mount mode; artwork is
fitted to the measured face, never stretched to fill. Assumed dimensions are flagged as
assumed.
**Enforced by:** `scene-face-fit.ts`, `next-london-doors.ts`, scene alignment tests.

### 2026-09 — Accent colour never carries body text
**Context:** division signage and slides.
**What happened:** 10 of 11 division accents fail WCAG on light grounds.
**Rule now:** accent is for fills, rules, bars and icons. Text is ink, or white on primary.
**Enforced by:** WCAG helpers + contrast tests.

### 2026-09 — QR codes are print-critical
**Context:** step-and-repeat walls.
**What happened:** overscan tiling clipped QR plates and destroyed quiet zones on export.
**Rule now:** QR plates and quiet zones survive every tiling, bleed and artboard clip; QA
warns and offers a one-click scannability fix; a failed QR check blocks the download.
**Enforced by:** `stepRepeatQrScanBlockers()` + export tests.

### 2026-09 — Disable before rebuild
**Context:** several broken options during the signage push.
**What happened:** re-architecting a broken feature mid-job risked the print deadline.
**Rule now:** a broken option is hidden behind a flag and reported honestly, not rebuilt
under time pressure.
**Enforced by:** judgement only.

### 2026-09 — Carry sizes forward as provisional, not as fact
**Context:** next-city starter reusing London families.
**What happened:** London trim/bleed sizes risked being treated as the new venue's truth.
**Rule now:** carried sizes are labelled "carried from London — confirm on survey", and a
missing family is reported as a gap rather than substituted.
**Enforced by:** `next-city-starter.ts` gap reporting.

### 2026-09 — Never silently convert colour space
**Context:** CMYK export.
**What happened:** automatic RGB→CMYK conversion produced unapproved brand builds.
**Rule now:** RGB is the house space. CMYK stays opt-in and hidden until every ramp stop has
an approved build; a failed wrap surfaces to the user instead of falling back.
**Enforced by:** `next-london-cmyk.ts APPROVED` + CMYK metadata tests.

### 2026-09 — Copy in print masters is outlined vector, and outlines must be exact
**Context:** `.ai` masters.
**What happened:** quadratic curve segments were approximated, so outlined text exported at
visibly low quality.
**Rule now:** no `<text>`, no `/Font`, no `Tj` in a master; builders throw if the face is
unavailable; quadratic→cubic conversion is exact.
**Enforced by:** `vector-path-pdf.ts` tests + master content checks.

### 2026-09 — Anything rasterised from the DOM is a proof, not a master
**Context:** badges, production studio, kits.
**Rule now:** label DOM-rasterised output as a proof. Guides carry
`data-export-ignore="true"` or they print.
**Enforced by:** export-ignore tests.

### 2026-10 — Written-down knowledge only helps if it can be asked
**Context:** carrying the London build forward to the next NEXT venue.
**What happened:** the specs, template families, grounds and lessons all existed, but
answering "how big were the room door vinyls" still meant reading 154 rows by hand, so
people re-derived sizes instead of reusing them — and near-misses stayed in chat history.
**Rule now:** everything a venue teaches is harvested into the event knowledge store and
embedded, so it is searchable in plain language at `/events/next/knowledge`. Publishing a
live file records what actually shipped. Precedent answers always carry "confirm on
survey" — a past venue's size is a sanity check, never the new venue's truth. Records that
fail to index are shown as pending, never silently dropped.
**Enforced by:** `src/lib/__tests__/event-knowledge.test.ts`; fingerprints keep one row per
fact so revisions update instead of twinning.

### 2026-09 — A settled choice is not knowledge until the losing options are written down
**Context:** hub card renders, Brew grounds, door mounting, colour space — all chosen after
testing alternatives.
**What happened:** the chosen option survived only as the current state of the code. Nothing
recorded what it beat or why, so a later change could reverse it in good faith and a new city
could re-test a rejected approach from scratch.
**Rule now:** a choice between real alternatives gets an entry in `docs/EVENT-DECISIONS.md`
at the moment it is made, naming the options it beat and the condition that would reopen it.
Decisions are harvested into the knowledge store alongside lessons and specs.
**Enforced by:** `src/lib/__tests__/event-knowledge.test.ts` (decision log suite).

### 2026-09 — Agenda copy inks were never contrast-checked

Only the QR code was gated for contrast; the printed copy inks were a free
choice, so white copy could land on the pale end of a gradient ground and stop
reading. Swept every ground the agenda editor can build (11 gradients x 2 faces
x every division) against the face inks and the approved headline inks, judging
each band where it actually prints. Six dark grounds have no approved ink that
reads across the whole board and are now named in `AGENDA_GUARD_GAPS`.

**Enforced by:** `src/lib/__tests__/agenda-contrast.test.ts`

### 2026-09 — The agenda page-fit model only added up on tall formats

**Context:** an end-to-end sweep of every combination the agenda studio can build
(12 division areas x 11 grounds x 2 faces x 10 formats x 3 band treatments x 2 row
looks x 2 QR anchors = 31,680 boards), each one also checked page by page.
**What happened:** on the short, wide screen formats (16:9 and 21:9) the programme
bands printed over the footer band. The band heights were scaled proportionally and
then each band was raised to a legible floor — floored bands kept their new height
while nothing else gave any back, so the column added up to more than the band it
had to fit in. Pagination did not save it, because the page carried the same sum.
Separately, a typed line break in a session note crashed the press PDF build on the
ruled list: the single-line fitter measured the newline as an unencodable glyph.
**Rule now:** band heights are water-filled — bands that hit the legible floor are
pinned at it and taken out of the budget, and the rest re-share what is left, so the
column can never exceed the band. When even the floor no longer fits, every band sits
on the floor and the fit report / page capacity says "over" out loud. The single-line
fitter collapses line breaks and tabs before measuring.
**Enforced by:** `src/lib/__tests__/agenda-full-matrix.test.ts` — the full combination
sweep plus a real press PDF, Word and PowerPoint build for every option value.

## Two signs can share a live-file name — map by folder, never by filename

**What happened:** the September hand-back folder contained `Lifts_Template.ai` twice —
once under `GF/Lift Door Template/` (unchanged) and once under `GF/Lift Walls Template/`
(newly finished). A basename match would have given the lift doors the wall artwork and
missed the wall update entirely.

**Rule:** map a hand-back file to a sign by its full path inside the pack, and record that
path in the version note so the next issue can be diffed against it. Where a supplied
artboard is a 1:10 proof, scale the trim up ×10 and say so in `dimsSource`.

## Venue maps (learned on the QEII Centre map set — applies to every venue)

### 2026-09 — Ask for vector floor plans, never picture scans
**Context:** QEII map set, third floor.
**What happened:** the third floor arrived as a low-resolution picture. Tracing it took several rebuild passes and it never reached the line quality of the six vector floors.
**Rule now:** the venue intake asks for vector plans (PDF, AI or SVG) per level. A picture scan is accepted only as a tracing reference and is flagged "lower quality" on the intake checklist until a vector replaces it.
**Enforced by:** intake checklist (`src/lib/event-intake.ts`) — floor plans marked `scan` stay amber.

### 2026-09 — Room colour only fills rooms closed by walls
**Context:** QEII room colours (Churchill, St. James, Westminster, Wordsworth, Mountbatten).
**What happened:** colour leaked into corridors wherever the venue drawing left a doorway gap, and a shared block (Churchill) flooded a plain rectangle. Trimming colour off neighbouring spaces cut real parts out of St. James and was undone.
**Rule now:** close a gap only by carrying an existing wall on along its own line (`QEII_ROOM_CLOSING_RUNS`), never by drawing a new wall. An open area gets a colour only after the reviewer names where it ends (`QEII_ADDED_ROOMS`). Every coloured room keeps its own named, selectable shape in every export.
**Enforced by:** `src/lib/__tests__/qeii-room-containment.test.ts` — every coloured room holds its label and known hallway points stay outside.

### 2026-09 — Strip venue clutter, keep what closes walls
**Context:** QEII plans.
**What happened:** catering lifts, voids and pillar dots made the plans busy and pillar dots punched holes in room colour.
**Rule now:** drop catering-lift and void labels (`QEII_LABELS_OFF_PLAN`) and do not draw pillar dots, but keep pillar positions in the wall model so rooms still close.
**Enforced by:** `next-london-qeii-symbols.test.ts`.

### 2026-09 — Every map export must carry the live state of every floor
**Context:** all-floors PowerPoint/Illustrator packs.
**What happened:** floors other than the one on screen exported without fills, key names or edits, and white logos vanished on pale rooms.
**Rule now:** exports build every floor from its own saved colours, key and edits; a white or reverse logo on a pale room falls back to the colour lockup. The "Find your way" directory leads every all-floors export.
**Enforced by:** `qeii-map-export.test.ts`.

### 2026-09 — Online research is a suggestion, never an issued fact
**Context:** venue research for new events.
**What happened:** (rule set before first use) web-published room names, capacities and plans are often out of date or marketing renders.
**Rule now:** anything found online is stored as "found online — confirm with venue" with its source link, and nothing prints from it until someone confirms it. A found plan is a tracing reference, never the print master.
**Enforced by:** `event_venue_research` status column; print paths read confirmed values only.

### 2026-09 — Any venue's maps load from the venue's own SVG
- New venues don't need a build job: export each floor from the venue's vector file as SVG and load it at /events/next/maps/<event>. The same map engine (looks, room cuts, approved palette) draws it.
- Room names must be live text inside closed room shapes, or rooms can't be matched and coloured. Outlined text and picture-only files are reported, never faked.
- Floor ids are namespaced `<event>:<floor>` so London-only room rules never touch another venue.

## Re-laying finals across aspect ratios (2026-09-25)
- Several London finals don't carry art into the full 100 mm bleed — never sample return strips from the outer bleed; sample the finished front's edge.
- Pink/magenta waves false-trigger TV-frame detection; require two thin frame lines with an empty middle row.
- Textured (wave/dot) grounds can't be stretched without streaks — fill behind-TV gaps with a gradient from the neighbouring rows instead.

- 2026-09-26 · SF kiosk editor: reopening a saved kiosk wrote an empty edit set back over the saved one (load/autosave race). Autosave now waits for sign-in to resolve and never echoes the value it just loaded; a failed load pauses saving. Always test save → leave → reopen, not just "All changes saved".

## SF kiosks — headline too tall for the space above the TV (Sep 2026)
When a partner's first piece can't fit above the 45 × 96 in kiosk TV even when cropped tight, it is now shrunk evenly (never below 60 %) to sit above the TV instead of leaving the space empty (COA ≈ 76 %, Global Digital Experience ≈ 68 %). Bands where pieces meet on photographic or gradient London backgrounds (Legal Support, Commercial Life Sciences) are still visible; they need a design decision, not a silent fix.

## NEXT 2026 London — post-event design audit (v4, 954 photos, Oct 2026)

Source: `next-london-2026-design-audit-in-depth_v4.pdf`. Grades and blocking figures come from the event photography; AI photo notes are unchecked first guesses. Every entry below was marked "applies to San Francisco" in the audit.

### 2026-10 — Logos and key words belong in the upper two-thirds
**Context:** London room backdrops (237 photos, grade B), pull-ups, pillars, lecterns, booths.
**What happened:** lockups sat centre-low, exactly where speakers stand; 54% of backdrop photos showed the branding blocked. Blocking was the single biggest visibility problem.
**Rule now:** put lockups in the upper third (pull-ups: top 40%), off-centre away from the lectern side; keep the bottom 35% of backdrops and pillars as ground only; booth headlines and logos above 1.5 m.
**Enforced by:** judgement only (candidate sign-editor check: flag a logo placed in the lower third).

### 2026-10 — Division names must be at least 40% of NEXT cap height
**Context:** London backdrops and pull-ups.
**What happened:** the division word (Media, Experience, Learn) was about a fifth of NEXT's height and vanished from the back of the room, so rooms lost their identity.
**Rule now:** division word at least 40% of the NEXT cap height.
**Enforced by:** judgement only.

### 2026-10 — Pale gradient ends wash out; use the deep end near white walls and windows
**Context:** London print colour audit (typical Blue 500 colour gap 37; over 45 on badges and printed items).
**What happened:** pale lavender ends merged with white walls and window light; purple/blue up-lights tinted pale areas lilac. Navy was the steadiest colour on camera.
**Rule now:** use the darker ramp end behind lockups in rooms with windows and against white walls; lean on navy grounds with white words for small items (badges, table cards, pillars); print a test strip (Blue 500, Aqua, Lavender, Blue White), hang it under event lighting and photograph it before the full run; ask for neutral white front light on backdrops and pillars.
**Enforced by:** judgement only — only a lit test print settles colour. Never auto-convert colours to compensate.

### 2026-10 — Speaker slides need a NEXT master with a dark option
**Context:** London screens and slides (184 photos, grade C — the weakest asset).
**What happened:** speakers used their own slides; blown-out white slides glowed brighter than the boards beside them, and breakout text was too small.
**Rule now:** issue a NEXT slide master to every speaker with a navy option and a minimum type size; keep screen surrounds quiet; check screen heights against sightlines on the room plan.
**Enforced by:** judgement only.

### 2026-10 — Leave 10% clear at each side of boards with something in front
**Context:** London backdrops and pull-ups.
**What happened:** blocking clustered where a screen, plant or wall stood in front of a sign.
**Rule now:** agree sign positions on the room plan away from lecterns and screens; leave 10% clear each side on any board with something in front of it.
**Enforced by:** judgement only (sign list on the venue plan).

### 2026-10 — Badges: names twice as big, shorter lanyards, print both sides
**Context:** London badges and lanyards (183 photos, 11% "hard to read").
**What happened:** names too small to read; badges hung low and flipped.
**Rule now:** first name at least twice the London size; shorter lanyard so the badge sits at chest height; print the name on both sides; publish what each lanyard colour means.
**Enforced by:** judgement only.

### 2026-10 — Stage: one lighting state and a darker on-camera ground
**Context:** London main stage set (170 photos, grade B).
**What happened:** stage colour shifted with lighting; centre-low lockups were blocked.
**Rule now:** agree one stage lighting state as the brand default; offer a darker printed ground for areas seen on camera; stage lockups high on side walls, never centre-low.
**Enforced by:** judgement only.

### 2026-10 — Wayfinding and catering signs above 2 m
**Context:** London wayfinding, entrance and catering.
**What happened:** low signs were hidden by crowds.
**Rule now:** mount catering and direction signs above head height (2 m+).
**Enforced by:** judgement only.

### 2026-10 — Keep what worked: lectern and tent cards
**Context:** London lecterns (grade A) and printed collateral (grade A).
**What happened:** the lectern design and the tent-card pattern (logo, one line, one QR) read well.
**Rule now:** use the London lectern as the template for every division, logo in the upper half, no fine detail at the base. Keep the tent-card pattern; add a short URL under every QR; give the programme larger type or a two-page fold. Booth panels: no more than three short lines of copy.
**Enforced by:** judgement only.

### 2026-10 — Brief the photographer for an audit-ready shot list
**Context:** London audit coverage (only 5 wayfinding and 2 booth photos).
**What happened:** several asset types could barely be graded.
**Rule now:** brief the photographer for one straight-on, evenly lit shot of every sign and booth, plus a reference shot of the stage set before doors.
**Enforced by:** judgement only.


<!-- Round 2: from docs/london-2026-photo-audit-round2.md -->

### 2026-10 — Test all signage under final lighting conditions
**Context:** London signage (outdoor banner #77, hanging sign #190, backdrops #121, #122).
**What happened:** Bright sun created glare on an outdoor banner; strong internal lights washed out a hanging sign; coloured lighting reduced the text-to-background contrast on some backdrops.
**Rule now:** All major signage must be tested in-situ under final event lighting (daylight and artificial). Use matte finishes for outdoor assets. Where coloured show lighting hits a printed wall, agree a neutral light state for it; never keyline the logo.
**Enforced by:** judgement only.

### 2026-10 — Mount key information above head height; simplify badges
**Context:** London digital screens (#259) and attendee badges (#28).
**What happened:** A low-mounted screen displaying the agenda was blocked by attendees. Wayfinding text on badges was too small to be read at a glance.
**Rule now:** Mount all informational and directional signs/screens above head height (2m+). Badges are for name, company, and track only. Move detailed maps and schedules to the app and large, dedicated print displays.
**Enforced by:** judgement only.

### 2026-10 — Keep what worked: staff sashes and registration design
**Context:** London staff sashes (e.g. #14, #66, #73) and registration area (e.g. #29, #40, #100, #162).
**What happened:** The high-contrast 'ASK ME ANYTHING' sashes were highly effective for identifying staff. The registration desk design (large front-panel branding, clear overhead screens for tracks) was impactful and functional.
**Rule now:** Replicate the London 'ASK ME ANYTHING' sash design. Use the London registration area as the template for future events.
**Enforced by:** judgement only.

### 2026-10 — Keep what worked: outdoor wayfinding flags
**Context:** London outdoor wayfinding (#4, #5, #63, #113, #115, #116).
**What happened:** Tall, vertical flags with simple, bold 'TransPerfect NEXT' branding were highly effective for marking the venue and guiding attendees from a distance.
**Rule now:** Use tall (3m+), vertical flags with a simple 'TransPerfect NEXT' or 'TransPerfect' lockup as the primary asset for all major outdoor wayfinding paths.
**Enforced by:** judgement only.

### 2026-10 — Simplify booth copy; add URL to QR codes
**Context:** London collateral (tabletop sign #67, badge #28, booth panel #171).
**What happened:** Simple signs with a clear call-to-action and QR code worked well. Some assets contained too much small text.
**Rule now:** Booth panels and backdrops: headline and max three short bullet points. Tabletop signs: use the 'Headline, Call-to-Action, QR code' pattern. Add a short URL (e.g., bit.ly) below every QR code for users who cannot scan.
**Enforced by:** judgement only.

### 2026-10 — Continue using colour-coded lanyards for tracks
**Context:** London lanyards (#28, #46, #92, #104, #281, #285).
**What happened:** Different coloured and text-branded lanyards were used effectively to identify attendees by division, track ('Legal NEXT', 'LearnNEXT'), or role ('Speaker').
**Rule now:** Continue the strategy of using distinct, colour-coded lanyards to segment attendees by track, division, and role.
**Enforced by:** judgement only.

### 2026-11 — Audit every Bowl navigation authority
**Context:** Bowl signs still opened NEXT tools after individual area-card links were removed.
**What happened:** Built-in tabs retained duplicate NEXT links, and the old sign URL remained reachable.
**Rule now:** Check both area cards and built-in event tabs; unbuilt Bowl tools stay unavailable rather than linking to NEXT.
**Enforced by:** `sjb-event-links.test.ts` and the legacy sign-route redirect.

### 2026-11-12 — Bowl carousel shields cropped inside their Canva frames
**Context:** Bowl social carousels edited in Canva.
**What happened:** shield image frames had been zoom-cropped, cutting the sun and base and crowding the top edge. Canva also caps daily exports; Set 4 story master DAHap9Nqgk8 was fixed in Canva while its downloaded pictures still needed refreshing.
**Rule now:** reset a crop with `update_fill` using the same asset; never use `resize_element` on images (it crops). Keep at least 44 px top clearance on 1080-wide pages, and plan refreshes around the daily export allowance.
**Enforced by:** judgement only.

### 2026-12-07 — Retry failed Canva export signatures before lowering quality
**Context:** Bowl credential PNG exports.
**What happened:** two corrected exports returned `SignatureDoesNotMatch`; a fresh combined export produced valid full-resolution links.
**Rule now:** keep the master edit and retry the export; never substitute a small thumbnail for the full-size proof.
**Enforced by:** judgement only.

### 2026-12-09 — AI stage references are not printable masters
**Context:** Bowl Tailgate stage Look B decorative renders.
**What happened:** renders introduced shield fragments, sun rays and a different front-panel layout even with explicit no-logo prompts; the candidates were rejected rather than substituting generated identity artwork.
**Rule now:** retain original vector logos and type, inspect every surface, and disclose native-detail limits; 4K size and DPI metadata do not establish large-format print readiness.
**Enforced by:** judgement only.

### 2026-12-11 — Bowl picture checks must report incomplete results
**Context:** Canva-to-site picture sync.
**What happened:** a check with some failed designs could still say every picture matched, and the latest-picture route used a year-long cache although its address serves newer revisions.
**Rule now:** record the Canva source revision separately from publication time, make every freshness path use that revision, revalidate latest-picture requests, and state exactly how many checks failed. Generated asset projections need parity tests.
**Enforced by:** canva-sync tests and the pointer-inventory and area-public parity tests.

### 2026-12-12 — A banner's length must be drawn, not left to the render
**Context:** Tailgate stage realistic scenes.
**What happened:** the two inner strips stopped at the stage deck, about 15 ft instead of the specified 20 ft; the owner spotted it.
**Rule now:** draw every piece on one common scale from the supplied sizes and compare rendered with specified proportions for each piece before showing a scene.
**Enforced by:** `scripts/sjb-tailgate-stage/scene_place.py` ratio print-out and the stage scene tests.

### 2026-12-12 — A rectangular supplied page is not the finished shape
**Context:** Bowl feather flag scenes.
**What happened:** the flags were first shown as straight-sided banners because the supplied pages are rectangles; the owner corrected them to tapered feather (beach) flags.
**Rule now:** when a piece's name implies a shaped product (feather flag, pennant, die-cut), ask or show the shaped outline and say the die line is unconfirmed; never present the page rectangle as the product.
**Enforced by:** `sjb-feather-flag-scenes.test.ts` and the Bowl feather flag memory.

### 2026-12-12 — Old versions must leave every listing, not only the page
**Context:** Bowl retirements (profile templates, price sheet, stage versions, unused banners).
**What happened:** items taken off a page kept reappearing through the asset index, Master Assets or a hidden workstream, and the owner had to ask again.
**Rule now:** a withdrawal is applied to the page, the register, the asset index, designer files and selection together, with a permanent test; stored files stay archived.
**Enforced by:** the per-retirement tests named in `src/components/events/AGENTS.md`.

### 2026-12-12 — Never guess a player's name, position or stats
**Context:** Fresno State and South Alabama player cards.
**What happened:** supplied photos included players with no name or shared jersey numbers; cards were built only once the Canva template or tri-fold confirmed the facts, and the rest were skipped at the owner's word.
**Rule now:** people facts come from a supplied roster, live file or the owner; unknowns are asked, never inferred from a photo or the web.
**Enforced by:** judgement only.

