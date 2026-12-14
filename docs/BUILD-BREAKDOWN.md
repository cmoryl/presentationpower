# TransPerfect Element — Full Build Breakdown

Backend + developer reference for the whole system (formerly "Presentation Power").
Refreshed **2026-12-14** from the repo and the live backend; counts below were measured that day.
Standing rules live in `AGENTS.md`, `src/lib/AGENTS.md`, `src/components/events/AGENTS.md`,
`src/lib/print-library/AGENTS.md`, `scripts/AGENTS.md` and `.lovable/rules/*.md` — those win over this file.

---

## 0. At a glance (2026-12-14)

| Measure                                 | Now              | Sept 13 overview |
| --------------------------------------- | ---------------- | ---------------- |
| Route files (`src/routes`)              | 277              | —                |
| Server functions                        | 403 in 106 files | 193 in 50        |
| Server-only helpers (`*.server.ts`)     | 33               | 5                |
| Public tables (RLS on all)              | 131              | 54               |
| Storage buckets (all private)           | 21               | 6                |
| Migrations                              | 209              | —                |
| MCP tools                               | 27               | 6                |
| Module variants / brand modes (DB rows) | 213 / 12         | —                |
| Test files under `src`                  | 559              | 30               |
| Maintenance scripts                     | 135              | ~12              |

One governed content system for TransPerfect across four render surfaces: presentation
(decks → PPTX), print (case studies, e-brochures, press PDF), social/digital kits, and events
(signage, badges, pillars, step-and-repeat, and the San Juan Bowl event site).

---

## 1. Runtime & architecture

| Layer          | Tech                                                          | Notes                                                                                                  |
| -------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Framework      | TanStack Start v1 (`@tanstack/react-start` 1.168, React 19.2) | file routes in `src/routes`, generated `src/routeTree.gen.ts` (never edit)                             |
| Build          | Vite 8 + Tailwind v4 (`src/styles.css`)                       | no `tailwind.config.js`; tokens in `@theme`; brand tokens generated into `src/styles/brand-tokens.css` |
| Server runtime | Cloudflare Worker (edge, `nodejs_compat`)                     | no child_process, sharp, canvas, native addons                                                         |
| Backend        | Lovable Cloud (Postgres + Auth + Storage + pgvector)          | 131 public tables, RLS on all                                                                          |
| AI             | Lovable AI Gateway (`LOVABLE_API_KEY`)                        | every model id lives only in `src/lib/ai-models.ts` (`AI_MODELS` by area)                              |
| State          | Zustand (`src/lib/deck-store.ts`) + TanStack Query            | deck editing is client-store-driven, persisted via server fns                                          |
| Tests          | Vitest 4 + Playwright                                         | vitest setup loads the signage font                                                                    |

**Boundaries**

- `src/lib/*.functions.ts` — thin `createServerFn` declarations only.
- `src/lib/*.server.ts` — server-only helpers (33), including `event-knowledge.server.ts`,
  `event-knowledge-oracle.server.ts`, `oracle-mirror.server.ts`, `glossary-oracle.server.ts`,
  `print-knowledge.server.ts`, `learning.server.ts`, `canva.server.ts`, `canva-sync.server.ts`,
  `logo-scrub.server.ts`, `notify*.server.ts`, `sjb-master-asset-removals.server.ts`,
  `sjb-set5-removals.server.ts`.
- `src/routes/api/*` — agent chat streams (`agent-chat`, `kit-agent-chat`, `print-agent-chat`),
  `canva-import`, `deck-export-validate`, `deck-export-visual-validate`.
- `src/routes/api/public/*` — auth-bypassed once published; each handler verifies its caller:
  `booths.$event`, `venue.$event`, `brandhub-image`, `brandhub-seed-proxy`, `canva-ad`,
  `canva-sync.$designId`, `canva.callback`, `division-image`, `skin-backdrop`, `pdf-index-proxy`,
  `health`, and the cron hooks `hooks/canva-sync` and `hooks/logo-scrub`
  (token held in service-role-only `internal_job_tokens`).
- `src/routes/mcp.ts` + `src/lib/mcp/*` — MCP server `transperfect-modular-mcp`;
  `.lovable/mcp/manifest.json` is authoritative (27 tools):
  `list_decks`, `get_deck`, `list_print_assets`, `get_print_asset`, `list_campaign_kits`, `create_brief`, `list_section_variants`, `list_variants`, `get_taxonomy`, `generate_deck`, `get_deck_job`, `create_deck`, `build_deck`, `search_icons`, `search_knowledge`, `insert_slide`, `author_custom_module`, `delete_slide`, `reorder_slides`, `update_slide_content`, `set_slide_icon`, `change_slide_variant`, `update_slide_notes`, `create_share_link`, `audit_deck_visuals`, `audit_deck_completeness`, `export_deck`.
- `src/start.ts` — bearer token attached to every server-fn call; `errorMiddleware` renders the 500 page.

**Auth model**

- Email/password + Google. `profiles` auto-created by `handle_new_user()`.
- Sign-in is deny-by-default (open list in `src/lib/sign-out.ts`); gated pages render nothing until
  a session is confirmed, because the published audience is public.
- Sign-up is limited to `@transperfect.com` (plus the shared team account) by the
  `enforce_signup_domain` trigger on `auth.users`.
- Roles live in `user_roles` (`app_role`), checked with `public.has_role()`; `@transperfect.com`
  confirmed emails are auto-granted `admin`.
- Who sees which main-menu entry is decided only in `src/lib/role-nav.ts`; the admin menu lives only in
  `src/lib/admin-nav.ts`. Admin pages outside `/admin` wrap in `RequireAdmin`.
- Sales/viewer roles are create-from-approved only.
- Protected server fns use `.middleware([requireSupabaseAuth])`; never call them from a public loader.
  Public data goes through SECURITY DEFINER RPCs with token length ≥16 and expiry enforced.

---

## 2. Data model (public schema, RLS enabled on all 131 tables)

Live row counts on 2026-12-14 in brackets.

### Deck core

`decks`, `deck_slides`, `deck_versions`, `deck_comments`, `deck_reviews`, `deck_share_views`,
`briefs`, `deck_jobs` (retry-safe `generate_deck`), `surfaces`, `surface_versions`,
`print_assets`, `approved_print_variants`, `approved_print_suggestions`, `campaign_kits`,
`saved_modules`, `slide_modules`, `custom_modules` (with `review_status`), `library_slide_examples`,
taxonomy: `module_families`, `module_variants` (213), `layout_frameworks`, `section_frameworks`,
`narrative_archetypes`, `brand_modes` (12).

### Knowledge / RAG

| Table                                                                                                      | Purpose                                                               |
| ---------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `brand_assets` (296)                                                                                       | uploaded source docs per division                                     |
| `brand_asset_chunks` (2 226)                                                                               | embedded chunks (halfvec 3072)                                        |
| `knowledge_entries` (434)                                                                                  | curated brand knowledge; approved learnings carry tag `learned`       |
| `event_venue_knowledge` (383)                                                                              | event and venue knowledge written by the event sync                   |
| `oracle_knowledge_base` (691)                                                                              | Oracle store; event, print, PDF and glossary knowledge is mirrored in |
| `brand_intelligence`, `oracle_intelligence`, `pdf_extractions`                                             | BrandHub intel, Oracle layer, PDF ingest                              |
| `learning_signals` (61), `learning_suggestions` (3)                                                        | the learning loop (section 9)                                         |
| `imported_decks` (14), `division_imagery` (957), `client_logos` (392), `division_stats`, `division_quotes` | asset libraries                                                       |

### Events, approvals and integrations

`london_signage_revisions` (append-only, UNIQUE on `rev`), `event_photos`
(with `guide_status`), `approval_requests`, `sign_templates`, `logo_update_checks`,
`canva_shared_connection` (service-role only), `internal_job_tokens` (service-role only),
plus admin-only removal records for Bowl Master Assets and Set 5.

### Ops

`usage_events`, `ai_events`, `imagery_events`, `admin_audit_log`, A/B tables, GlobalLink tables,
`languages`, `glossary_terms`, `deck_translations`, `slide_translations`, `team_access_attempts`.

### Migration rules

Create → `GRANT` (`authenticated`, `service_role`, `anon` only with an anon policy) →
`ENABLE ROW LEVEL SECURITY` → policies. Seed data as literal `INSERT`s in migrations only.

### Storage buckets (21, all private, signed URLs only)

`brand-assets`, `client-logos`, `division-imagery`, `division-pptx`, `slide-media`, `slide-videos`,
`slide-files`, `skin-backdrops`, `template-intake`, `deck-exports`, `booth-masters`, `booth-proofs`,
`london-live-files`, `venue-photos`, `venue-sign-photos`, `venue-artwork`, `event-photos`,
`partner-submissions`, `canva-sync`, `sjb-credentials`, `sjb-comps`.

### Secrets

`LOVABLE_API_KEY`, `TEAM_ACCESS_PASSWORD`, plus platform-managed backend keys.
Read them inside `.handler()` — never at module scope.

---

## 3. Server function map (by domain)

The deck, print, knowledge and admin core below is unchanged in shape; event, Bowl, Canva, learning and approval functions added since are summarised in sections 8–10. Total today: 403 server functions across 106 `*.functions.ts` files.

| File                                                                               | Key exports                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cloud-decks.functions.ts`                                                         | saveDeckToCloud, loadCloudDeck, listMyCloudDecks, deleteCloudDeck, listTeamTemplates, getTemplateDeck, setDeckTemplateFlag                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `deck-sharing.functions.ts`                                                        | enableDeckSharing, setDeckShareExpiry, disableDeckSharing, getSharedDeck, recordShareView, getShareAnalytics                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `deck-versions / deck-collab / deck-analytics`                                     | snapshot/restore, comments, review status, library analytics                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `print-assets.functions.ts`                                                        | create/load/update/delete, applyHeroToAllPrintAssets (+ preview/undo), synthesizeCaseStudy, createPrintAssetWithBrief                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `approved-print-variants.functions.ts`                                             | publishAssetToLibrary, suggestPrintVariant, reviewPrintVariantSuggestion, recordApprovedVariantDownload                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `imported-decks.functions.ts`                                                      | uploadImportedDeck, reparseImportedDeck, getImportedDeckSlides, embedImportedDecks, relinkDeckImage, sendImportedSlideToLibrary                                                                                                                                                                                                                                                                                                                                                                                                             |
| `pptx-import.functions.ts`                                                         | importPowerpoint                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `brand-assets.functions.ts`                                                        | ingestBrandAsset, searchBrandChunks, importBrandhubSeed, fetchAndImportBrandhubSeed                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `knowledge.functions.ts`, `division-knowledge.functions.ts`, `ai-rag.functions.ts` | CRUD + getDivisionContext(s) + synthesizeKnowledgeForBrief                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `pdf-ingest.functions.ts`                                                          | fetchPdfIndex, ingestPdfBatch, embedPdfExtractions, getPdfExtractionText                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| AI surfaces                                                                        | `ai-strategist` planDeckStrategy · `ai-copilot` copilotTurn · `ai-review` reviewDeck · `art-director` critiqueDeckRhythm · `refine-slide` refineSlideWithInstruction · `populate-slide` populateSlideWithDivisionInfo · `campaign-copy` draftCampaignCopy · `ai-assets` suggestAssetsForSlide · `imagery` / `ai-image` generateBrandImage, generateBackgroundImage · `reference-assets` analyzeReferenceAssets · `prospect-context` lookupProspectContext · `personalize` personalizeSlides · `ai-oracle` oracleChat · `ai-status` hasAiKey |
| `translation.functions.ts`                                                         | translateSlide/DeckInPlace/DeckToCopy/DeckBatch, cache + locale listing, cancel/retry jobs                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `globallink*.functions.ts`                                                         | config, connection tests, share upload, activity                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `division-imagery / imported-imagery / client-logos`                               | upload, approve, sign URLs, variants, hero picking, BrandHub logo import                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `admin.functions.ts` (24 fns)                                                      | overview, users/roles, AI + imagery analytics, A/B lab, audit log, Oracle sync, proposeAbPalettes                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `modules.functions.ts`                                                             | review queue: submit/approve/reject/requestChanges/bulkApprove, duplicates, expiring, audit                                                                                                                                                                                                                                                                                                                                                                                                                                                 |

---

## 4. Pipelines

### 4.1 Brief → deck

`brief.new.tsx` (5-step console) → validation (`brief-validation.ts`) →
`planDeckStrategy` picks section order → `synthesizeKnowledgeForBrief` pulls division-scoped RAG →
slides materialized into the Zustand deck store → `saveDeckToCloud` → land on
`brief.$deckId.tsx` (Output Hub) / `decks.$deckId.index.tsx` (editor).

### 4.2 RAG retrieval (`src/lib/knowledge-scope.ts` — single source of truth)

- One shared `EMBEDDING_MODEL` for ingest and query; mismatches silently break recall.
- Hybrid: dense cosine via `match_brand_chunks` (halfvec 3072) + BM25 lexical, fused with RRF.
- Division filter must also admit `division_id IS NULL` (global/owner-agnostic rows).
- Per-`source_type` weights and a similarity floor; a ~25 % quota interleave guarantees
  imported-PPTX chunks surface alongside curated docs.
- Grounded generation goes through `knowledge-grounding.server.ts` (`safeGrounding`), and cited
  snippets render in `src/components/GroundingCitations.tsx`.

### 4.3 PPTX import

`pptx-import.ts` parses OOXML with `fast-xml-parser`: masters/layouts inheritance, sections
(`p14:sectionLst`), z-order, geometry, tables, chart series, SmartArt, placeholder labels,
`layoutFingerprint` per slide. Alpha-bearing WMF/EMF rasterized by `emf-raster.ts`.
Ingest shared via `imported-deck-ingest.server.ts`. Rendering: `ImportedFaithfulSlide.tsx` /
`FaithfulSlideCanvas.tsx` with `imported-backdrop.ts` for inherited backdrops.
Audit tools: `/library/imported/audit`, `/library/imported/masters`.
`imported-to-deck.ts` builds an editable native deck; "Reinterpret" maps content onto module variants.

### 4.4 PPTX export (parity is a hard requirement)

`pptx-export.ts` (~3.8k LOC) has per-variant renderers plus native pptxgenjs charts.
Supporting modules: `pptx-background.ts` (multi-band gradient ramps replacing flat scrims),
`pptx-color.ts`, `pptx-font-embed.ts`, `pptx-mapping.ts`, `pptx-parity.ts`,
`pptx-vector-pref.ts`, `logo-placement.ts` (aspect-correct in-browser measurement).
Parity is regression-tested (`pptx-parity`, `pptx-theme-snapshot`, `accent-export-parity`,
`preview-pptx-token-parity`).

### 4.5 Print / PDF

`print-capacity.ts` (overflow math) → `LayoutHealthBanner` / `PrintOverflowOverlay`,
`print-vector-text.ts`, `print-html-export.ts`, `print-asset-export.ts`, `pdf-x4.ts` (PDF/X-4),
`map-png-export.ts`. Badges: `next-badge.ts` + `/events/next/badges` at 4.58″ × 6.55″ bleed.

### 4.6 Sharing & translation

`enableDeckSharing` mints a token; public viewer `share.$token.tsx` reads only through
`get_shared_deck*` RPCs. Translations cached per (slide, locale) in `slide_translations`;
the share viewer shows a locale switcher when `listSharedLocales` returns rows.

### 4.7 Additions since September

- **Corporate deck style** is Spectrum (Nov 2026 guide): constants in `SPECTRUM`
  (`src/lib/brand-colors.ts`) and `src/lib/spectrum-style.ts`, applied through `skin-s06`;
  the dark corporate look is retired. Living reference at `/library/spec`, measured audit at `/library/audit`.
- **Brand colours** live only in `src/lib/brand-colors.ts`; `bun scripts/gen-brand-css.ts` regenerates
  the CSS tokens and parity tests block drift. Division accent colours are retired outside event work.
- **Export checks**: `compliance-check.ts` flags unsourced figures and banned words
  (`/admin/needs-source`); `approved-figures.ts` is the one matcher for checks, export and generator.
  Saved PowerPoint captures are keyed by `export-capture-key.ts`.
- **Send to Canva** uses one shared team account and sends the export page's checked `.pptx`.
- **Page shapes**: letter, A4, tabloid and A3 render with `pageFit` on `ScaledSlide`.
- **Master decks**: admins may add, remove and reorder slides; each save checkpoints the prior state.
- **Approvals** live on one page, `/approvals`: Brand, Modules, Sign templates, Learning, Logos, Guide photos.
- **LogoHub** web checks run daily and only flag changes for admin review.
- **Brand-kit PDFs** share one section model, layout and export control across brands.

---

## 5. Frontend structure worth knowing

- `src/lib/deck-store.ts` — `DeckSlide` / `DeckContext` types, autosave, transitions
  (`SlideTransition`), persistence contract. Additive fields only; no persist migration.
- `src/components/slide/` — `VariantRenderer.tsx`, `ScaledSlide.tsx`,
  `SlideStage.tsx` (between-slide transitions, reduced-motion gated), `SlideLightbox`,
  `LiveEditOverlay.tsx` (inline markdown editing).
- Design tokens only: `accent-ramp.ts`, `slide-accent.ts`, `hero-variants.ts`,
  `background-library.ts`, `aurora-svg.ts`. No hardcoded color utilities.
- Hooks: `use-deck-hydrated`, `use-session-user`, `use-taxonomy`, `use-client-logos`,
  `use-print-overflow`, `use-image-drop`, `use-reduced-motion`, `use-unsaved-deck-guard`,
  `use-modal-a11y`, `use-ai-slide-populate`, `useOracleBrain`.

---

## 6. Developer workflow

```bash
bun install
bun run dev              # vite dev on :8080
bunx tsgo --noEmit       # TS-only typecheck (not tsc)
bunx vitest run          # 559 test files under src
bun run test:e2e:smoke   # Playwright route smoke (also :studios, :resize-stability)
bun run verify:exports   # export verification (also :full, :ci, verify:restyle)
bun run verify:placement # placement checks
bun run verify:textfit   # text-fit checks
bun run verify:pixel     # pixel diff of exports
bun run lint
bun run build            # production Worker build
```

`scripts/` holds 135 maintenance scripts. Ones used most this quarter:
`gen-brand-css.ts` (brand tokens), `model-bakeoff.py` (compare AI models before switching),
`sjb-translate-es.ts` (regenerates the Bowl Spanish dictionary `sjb-es.json`),
`sjb-strip-ai-metadata.py` (strips export metadata from Canva downloads before publishing),
plus the supplied-file splitter scripts described in `scripts/AGENTS.md`.

---

## 7. Invariants & gotchas

1. `.functions.ts` files stay thin — declarations only. Runtime helpers move to a `*.server.ts`
   or inside the handler; server-fn splitting deletes module-scope siblings (`ReferenceError`
   even when typecheck passes).
2. Never import `@/integrations/supabase/client.server` at module scope in a client-reachable
   file — use `await import()` inside `.handler()`. Admin client bypasses RLS; verify the caller
   (via `context.supabase` + `has_role`) before using it.
3. Never edit generated files: `src/integrations/supabase/*` (client, client.server,
   auth-middleware, auth-attacher, types), `.env`, `supabase/config.toml`, `routeTree.gen.ts`.
4. Reparsing or reworking chunk text requires a re-embed run, otherwise retrieval still serves
   old vectors.
5. Worker runtime: no `child_process`, `sharp`, `canvas`, `fs.watch`, native addons. Never set
   `ssr.external` in `vite.config.ts`.
6. Every content route needs its own `head()` with unique title/description/OG.
7. Seed data belongs in migrations as literal `INSERT`s — not page-load or server-fn seeding.
8. Hardcoded event facts live only in their registries: `NEXT_EVENT` / `LONDON_VENUE` for NEXT,
   `SJB_EVENT` (`src/lib/san-juan-bowl.ts`) for the Bowl. Nothing else may repeat dates or venues.
9. Every html-to-image capture passes `includeQueryParams: true`.
10. Every London signage file passes `gateOnQa()` before it is written; print copy is outlined vector.
11. RGB is the house colour space; CMYK is opt-in and never a silent conversion.

---

## 8. Events

- **NEXT 2026 London** (`/events/next/london`): the 54-panel scenic kit, append-only signage
  revisions, badges, pillars and step-and-repeat. Print vendors always see the revision in force.
- **Event playbooks** (`src/lib/event-playbooks.ts`): archetypes a new event starts from. Added
  December 13: kind `stadium-game` (in `HEAVY_PHYSICAL_KINDS`) and the `stadium-bowl-game`
  archetype with placeholder facts, five phases (Teams announced, Countdown, Game week print,
  Game day live, Winners and recap), a stadium materials list and modest KPIs.
- **Event logs** — read before any new city, venue or signage work:
  `docs/EVENT-LESSONS.md` (61 entries), `docs/EVENT-DECISIONS.md` (56 entries),
  `docs/SJB-EVENT-PLAYBOOK.md` (19 entries).

### San Juan Bowl

Standalone public presentation with event-only navigation. Staff pages under
`/events/san-juan-bowl/*` (24 route files): app, assets, badges, billboards, brand-kit (+ designers,
guide, lettering, logo-basics, single-colour), creator-zone, email-banners, production,
social, social-calendar, social-sets, sonesta-screen, sponsors, stadium, stadium-policies, tailgate,
teams (South Alabama, Fresno State), tshirts. Public mirror under `/share/san-juan-bowl/*`
(16 route files); edit links, credentials, badges and unreleased comps stay staff-only.

- Data lives in 185 `src/lib/sjb-*.ts` registries; rules in `.lovable/rules/san-juan-bowl.md` and
  `src/components/events/AGENTS.md`. Bowl sections never link to NEXT tools.
- English / Spanish switch in the shared page header; the Spanish dictionary is generated
  (`sjb-es.json`, 3,379+ entries) with reviewed overrides in `scripts/sjb-translate-es.ts`.
- Canva refreshes are manual, strip export metadata before publishing, and keep saved originals.
- All user-facing attribution reads TransPerfect.

---

## 9. Knowledge and learning

- **Retrieval**: `src/lib/knowledge-scope.ts` is the shared rulebook for every AI surface
  (`EMBEDDING_MODEL` `google/gemini-embedding-001`, hybrid dense + BM25 with RRF, similarity floor,
  division filter that also admits global rows). Event knowledge uses
  `EVENT_KNOWLEDGE_EMBEDDING_MODEL` (`google/gemini-embedding-2`) in `src/lib/event-knowledge.ts`.
- **Event sync**: `harvestEventKnowledge()` in `event-knowledge.server.ts` gathers the London
  harvest (panel specs, families, grounds), the lessons and decisions logs, and the Bowl playbook,
  writes them to `event_venue_knowledge`, and mirrors them into `oracle_knowledge_base`. It runs
  from **Learn from this event** on `/events/next/knowledge` — it is not automatic.
- **Last sync: 2026-12-14.** 351 items recorded and indexed. `event_venue_knowledge` went from
  306 to 383 rows, including the first 19 San Juan entries; `oracle_knowledge_base` from 614 to 691.
  Two older event rows remain unindexed and were not part of that run. Before this run the stores
  had last changed in early October, so re-run the sync after each playbook, lessons or decisions edit.
- **Knowledge screens** share the `KnowledgeTabs` strip (Entries / Ask Oracle / Oracle KB / Sources);
  `/admin/knowledge-hub` redirects to `/knowledge`.
- **Learning loop**: edits, approvals, reports, design and number fixes, MCP slide edits, module,
  print and event decisions log best-effort to `learning_signals`; admins distill them on
  `/approvals?tab=learning` into `learning_suggestions`; only approved ones become
  `knowledge_entries` (tag `learned`) or `event_venue_knowledge` (source `learned`).
- No voice integration anywhere except baked narration in `/demos` videos.

---

## 10. December 2026 Bowl updates

| Date      | Change                                                                                                                                                                                                             |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Dec 12    | Tailgate stage and entry-area final print sets are the only listed versions.                                                                                                                                       |
| Dec 13    | Spanish version checked across all areas; language switch moved to the shared header.                                                                                                                              |
| Dec 13    | Supplied VIP exit header (`SJB_VIP_EXIT_HEADER`) added to Tailgate and asset listings.                                                                                                                             |
| Dec 13    | Playbook expanded from the design sessions (baseline file, repeated style rules, live-file build rules, print production checks, session/build sync, kickoff checklist); `stadium-bowl-game` archetype added.      |
| Dec 13–14 | In-production socials section (`sjb-in-production-socials.ts`): four after-game slots, player-card placeholders with Square and Story examples.                                                                    |
| Dec 14    | Champions comps (`sjb-champions-comps.ts`) and MVP comps (`sjb-mvp-comps.ts`): 12 pages each, both teams, Feed / Square / Story, English and Spanish. Marked not for release; Canva links staff-only.              |
| Dec 14    | Merch Mercado refreshed from the expanded 35-page Canva master (`sjb-merch-prices.ts`): six price lists, 29 item tags. Open item: list variants on pages 31–35 still conflict and must be reconciled before print. |
| Dec 14    | Six Ways to Have a Great Time (`sjb-six-ways.ts`, section id `six-ways`): four formats, 13 supplied previews under `public/downloads/sjb-six-ways/`; status "Live Canva files · ready for review".                 |
| Dec 14    | Event knowledge sync run (section 9).                                                                                                                                                                              |

Open before release: placeholder names, scores and stats on the Champions and MVP comps; the
"SJB MVP" / "SJB 2026" wording on those comps; Six Ways Spanish copy not yet native-reviewed;
artist approvals for the performer item; the Merch Mercado list conflict above.
