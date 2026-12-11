# San Juan Bowl engineering audit and safe cleanup — December 11, 2026

## Confirmed findings and fixes

- **Team shirt links missed the approved artwork.** Both team pages now route to the existing approved-shirt view in app and share contexts; the public `/share/san-juan-bowl/tshirts` route retains the original Illustrator download.
- **The phone step-and-repeat picker could be verified only visually.** A mounted regression test now proves pattern/colour selection updates the preview and every download together.
- **Failed previews and private-file reads could look like empty content.** The logo construction preview and credential/private-file paths now expose loading errors and retries; incomplete credential sets fail rather than downloading a partial ZIP. Storage/removal listings paginate instead of stopping at 1,000 rows.
- **Canva freshness used publication time as though it were source revision time.** `canva_asset_sync.source_updated_at` now records the Canva revision represented by the exported bytes. The immediate check, daily queue and admin status list all use `source_updated_at ?? synced_at ?? bundled created_at`.
- **Partial Canva failures could produce an “all match” message.** Partial results now report successful and failed counts explicitly. Latest-picture responses use `max-age=0, must-revalidate`; revision URLs retain their normal cache busting.
- **Every Canva consumer queried the full sync registry.** Consumers now pass only displayed design IDs, deduplicated and sorted, with bounded 100-ID queries.
- **Public area strips imported the full staff catalogue.** Public strips load only their area's generated public-only JSON. Staff load the full catalogue on demand. Parity tests require exact equality with the existing public projection and forbid staff-only rows.
- **The full index eagerly imported 4,661 pointer modules.** It now reads one generated pointer inventory. A same-directory source-glob parity test requires more than 4,000 entries and exact equality.

## Safe deletion

Removed five unreferenced Bowl component implementations and four Python cache files. Removed 21 raw Set 5 variation images only after every file was byte-identical to its retained hosted pointer: 22,719,157 bytes. All 67 pointer files remain. After deletion, all 21 hosted artwork URLs returned HTTP 200 with the expected byte lengths. The other 22 raw candidates were retained because no same-name hosted pointer existed.

The designers routes remain as redirect-only modules, preserving their old URLs and metadata. No artwork approval, Canva source, private storage object, issued original or public-access rule was changed.

## Verification

- `bunx tsgo -b --noEmit`: passed.
- 50 focused regression tests: passed.
- Full suite: 3,241 tests passed; 19 failed in 12 files. Five are the previously known table-wrap expectations. The others are existing Bowl content/export expectations plus unrelated light-mode and London-map checks; they were not rewritten merely to make the suite green.
- 15 public desktop/phone page checks: HTTP 200, no page errors, broken images, not-found pages or horizontal overflow.
- Tailgate renders its area strip and requests only `sjb-area-public/Tailgate.json`; it does not request the full asset index or selection registry.
- Public billboard Canva requests contain only the displayed design IDs.
- Signed-in/admin browser flows remain unverified: no matching owner session and temporary test-user creation returned HTTP 500. No authentication bypass was used.
- The available MCP security scan was already complete with no findings; other security scan kinds were stale. A fresh Security-tab scan is still recommended.

## Regeneration

After changing the Bowl registries or pointers, run the matching parity test with its generation flag, then rerun without it:

- `SJB_GENERATE_AREA_PUBLIC=1` on `src/lib/__tests__/sjb-area-public.test.ts`
- `SJB_GENERATE_POINTER_INVENTORY=1` on `src/lib/sjb-pointer-inventory.test.ts`

The ordinary test run must pass afterward. Generated files are checked into source control so normal builds do not need filesystem scanning or test execution.
