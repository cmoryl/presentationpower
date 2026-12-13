# Events, kiosks, signage, venue maps

- Bowl announcement, Varsity, Sets 2–4 and VIP arch/wayfinding-arrow sign retirements use `sjb-retired-announcements` across calendar, galleries, imagery, bundles, sync and `sjb-event-signs`; originals stay archived — why: old artwork must vanish together without losing sources.

- NEXT location masthead photos resolve city-specific private references for signed-in staff and the existing approved-and-marketing-cleared guide feed for visitors; shared pages retain issued artwork — why: human event headers must not expose uncleared attendees or mix cities.

- NEXT opens with main event information, then a Locations chooser; shared specialist tools stay under Resources and venue editing is opt-in — why: the event hierarchy must precede production settings without changing access enforcement.

- London revision history transfers bounded JSON snapshot pages; maps use only the newest snapshot — why: accumulated artwork exceeds the serializer's response limit when history is expanded in one request.

- Generated map SVG downloads (including ZIP entries) and PDF/PNG inputs pass through `selfContainedSvg` before delivery; SVG logos are nested vector paths with unique IDs, raster images embedded, and missing assets block export — why: Illustrator cannot reliably resolve linked web logos and proofs must not silently lose them. Issued source files remain byte-for-byte unchanged.

- QEII symbol cleanup applies only to the issued QEII floor IDs; imported venues retain every symbol path — why: restroom heads also resemble structural pillar dots.

- Event label patches reuse `venue_map_edits` with scope `event-<eventId>` and floor keys; `qeiiPlanLayout` measures Geist advances and rotated bounds for preview/export — why: text edits do not change shared venue drawings or diverge in SVG downloads.
- SF label defaults resolve through `qeiiFloorMapEdits` in the shared layout and map controls; saved fields override defaults — why: corrected wrapping and turns reach previews and exports without changing venue geometry.

- Designer-supplied SF kiosk CMYK masters (SWOP v2) live in `src/assets/california-kiosks/cmyk/` and are served byte-for-byte via `next-california-kiosk-cmyk-masters.ts` — why: CMYK must never be re-rendered or converted by the app.
- SF kiosk side strips are native faces (`native.faces` + `kioskFaceLayout`), split one object per page from the native PDF and edited by the same editor/export path as the front; strip edits save under `<kiosk>--left|right` — why: one editor and one CMYK export path for every face.
- Legal NEXT signage templates (`legalnext-*` layouts in `src/lib/legal-next-signage-layouts.json`, registry `src/lib/legal-next-signage.ts`) reuse the kiosk layer editor/export via `layout.sign`, kept out of `KIOSK_LIVE_LAYOUTS` (use `liveLayoutById`) — why: one editor/export path, kiosk list stays kiosks only.
- Event agendas and room lists are added in-app (`event_agendas` / `event_rooms`, versioned; publish = admin or brand_lead, enforced by trigger); agenda boards prefer the newest published agenda over the built-in programme, and the SF production status is computed by `assetGates` — why: build users update events without code changes.
- Dark-wall venue sheets (e.g. hotel plans) are tone-flipped for styled map looks by `floorForStyledLook` in `src/lib/venue-floor-normalise.ts`; the issued look keeps the venue inks — why: styled looks map tones by lightness and assumed the QEII light-wall convention.
- Event sign sets: approved `sign_templates` (a base layout id + saved edits + text→fact links) fill `venue_sign_spots` per event into `event_signs`; each built sign's edits live in `kiosk_layer_edits` under `signset:<id>` via the editor's `editKey` prop, and templates only fit spots of the same size (±¼ in) — why: one editor/export path, and artwork is never stretched or reworded with invented facts.
- SF breakout screen surrounds (`sfsurround-*` layouts in `legal-next-signage-layouts.json`, registry `SF_SCREEN_SURROUNDS`) are app-drawn RGB artwork cut to the supplied templates, edited via the sign editor — why: same editor/export path as other signs.
- Venue spot first versions are the generic `divsign-venue-first` template re-flowed per submitted artboard (`divsign-venue-first.<spot8>-<n>of<N>~<w>x<h>`; multi-artboard spots draw one shared ramp across tiers (n=1 bottom) and step lines from `venue-step-guides.ts`, editor id `venue~<spot8>~<sizes>`); rebuild the template with `scripts/venue-first-version-build.py` — why: every new submission gets an editable first version without a per-upload build.
- 3D signs (demo booth, surrounds, pillars, desks, pedestals) are `event_booths` rows with `kind='sign'`; saving a mapped sign face (`signArtTarget` in `booth-art-publish.ts`) pushes its proof to `booth_art` like kiosks; `SIGN_3D` entries stay `pending` (no button) until BoothHub publishes the model — why: booth artwork must come from Element, not BoothHub.
- A turned line is measured with `rotatedBox` everywhere (selection, snapping, align tools, print checks, `resizedSignLayout`) and the align tools never change its own `align` — why: it turns about its anchor, so an unturned box or a changed anchor puts it in the wrong place.
- The InterContinental SF meeting space (floor plans + capacity chart) comes only from the hotel's supplied fact sheet, transcribed in `src/lib/next-sf-venue-rooms.ts`; it reaches the event room list only as a draft that an admin/brand lead publishes — why: hotel figures are never printed unconfirmed.

- The Master NEXT brand kit (`src/lib/next-brand-kit.ts`, `/events/next/brand-kit`, partner view `/share/next-brand-kit/$token` gated by `get_next_brand_kit_share`) is assembled from existing registries only — why: page, share view and download pack must never drift from the templates and brand guide.
- Cross-surface cascade: curated print-library e-brochures/case studies feed social + print sizes (`/convert?print=<id>`) and slide decks only through `src/lib/print-cascade.ts`, which reads the piece's own copy/figures/hero and never adds numbers — why: one master piece, every surface, no drift or invented figures.

- Booth↔BoothHub pairing lives in `event_booths` (bundled `SF_BOOTH_FALLBACK` is offline-only); saved kiosks push PNG proofs to `booth_art`, served to BoothHub by `/api/public/booths/$event` — why: one list, and 3D always shows the latest saved art.
- Designer-supplied NEXT division templates join the registry only via `src/lib/next-supplied-templates.ts` (live desk files via `DIVISION_LIVE_SIGNS` with a `preview`) — why: the assets listing, division tiles and counts all read `loadNextRegistry()`, so one entry shows everywhere.
- Re-sized signs are their own layout id `<face>~<w>x<h>` (inches), resolved by `liveLayoutById` via `resizedSignLayout` (ground stretched via `native.bgBox`, pieces re-flowed via `LivePart.rx/ry/rs`); artwork files always come from the base id — why: saves, approvals and exports keep working per size without duplicating supplied files.
- Outside-designer files follow one layout, naming rule and version in `src/lib/next-designer-pack.ts` (ZIP, guide PDF, vendor packs read it) — why: every hand-off surface must match.
- Event floor maps are edited only at `/events/next/maps/$eventId`; other pages show them read-only with `EventMapView`, drawn by `src/lib/event-floor-plan.ts` — why: two map editors drifted apart.
- Event floor room names break onto two lines when one line would fill over 60% of the room (its air-wall cut outline when it has one); saved names always win — why: rooms in shared halls must not print names wider than the room.
- NeXus London '26 and the GlobalLink Hackathon London '26 are separate built-in events, each with its own supplied kit (`KIT_EVENT` maps kit → event); files are CDN copies listed in `src/lib/supplied-kits/*.json`, shown by the one data-driven `/events/kits/$kitId` page via `src/lib/supplied-event-kits.ts` — why: new supplied kits add a manifest, not a new page.
- Event web-reference, map-preview, SF issued-map and venue-spot submission component rules live in `src/components/events/AGENTS.md`.

- Byte-verified Bowl duplicate references resolve through `sjb-asset-canonical`; retain all immutable pointers and hosted copies — why: one active URL must not break issued historical links.

- Bowl lifecycle annotations require recorded registry or explicit-label evidence; review suggestions live only in docs and never feed status or public access — why: metadata organisation must not invent approval.
- Tailgate entry-area realistic scenes come from `SJB_TAILGATE_ENTRY_SCENES` and render inside the existing entry sections; artwork is placed on rendered placeholder panels at its own proportions by `scripts/sjb-tailgate-entry/scene_place.py`, never stretched or redrawn by an image model — why: a scene that distorts a sign misstates the print size.
- Event knowledge sync harvests `harvestEventKnowledge()` (London data and logs plus `docs/SJB-EVENT-PLAYBOOK.md`); log entries need `### date — Title` + bold field lines — why: other forms are skipped (`event-knowledge-logs.test.ts`).
