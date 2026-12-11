# San Juan Bowl engineering audit and safe cleanup

## What the audit confirmed

- **A false Canva success message:** when only some design checks fail, the result can still say “All pictures match Canva.” Database read/write failures are also ignored in several sync paths. This can give staff and visitors incorrect artwork status.
- **Canva revision and caching mismatches:** sync records export completion time rather than the source revision represented by the file. The public image URL contains a version, but the handler ignores it while declaring the response immutable. A later sync can therefore change what an old “versioned” URL returns.
- **A broken shirt destination:** both team pages send “Final matchup T-shirt” through the retired Designers route. It redirects to the event home/brand kit, loses the intended destination and shows no shirt. Reproduced for both teams on public pages.
- **Silent missing content:** construction-preview fetch failures produce an empty preview; credential and private-file loading/signing failures can look like missing images or files instead of explaining the problem.
- **Unscoped and unpaginated data reads:** every sync-hook consumer reads the whole synced-design registry. Removal lists and private-folder enumeration can silently truncate. The affected records can then fall back to old artwork, reappear after removal or lose signed links.
- **The main Bowl build-weight issue is eager registry loading:** the asset index eagerly imports 4,661 pointer files plus large lifecycle, orphan, alias and production inventories. An area strip that displays at most 12 pictures still pulls in that full index. This adds source transformation, JavaScript and startup work; exact compiled savings must be measured rather than guessed.
- **Confirmed unused implementations:** the old social studio/navigation, drawn badge/shirt renderer, and projections component have no live consumers. Legacy Designers routes redirect correctly but still import the complete old page body.
- **Historical media is not disposable:** Bowl-named public files total 352.84 MB, but many are issued downloads or dynamically referenced previews. Step-and-repeat v5/v8 and other version pointers must remain available. Only 2.51 MB of exact local duplicates was found, and even those URLs are intentional.
- **Coverage gap:** existing tests validate registries and helpers, but not the broken shirt journey, partial Canva failures, immutable-version behavior, picker interactions or full sync orchestration.

Current health baseline: all 15 public Bowl routes passed desktop checks without page errors, broken images or horizontal overflow; three key pages also passed phone checks. The current automatic build is OK and 39 focused tests pass. Signed-in pages could not be checked because the owner has no app account and temporary test-user creation returned HTTP 500.

## Ordered implementation plan

### 1. Lock current behavior and add regression tests
- Inventory current Bowl routes, redirects, public/download URLs and asset-index results before refactoring.
- Add failing tests for both team-to-shirt journeys, partial Canva check failures, failed persistence, source revisions during export, versioned image responses, scoped/paginated reads and step-and-repeat preview/download coordination.
- Keep all existing artwork, approval states, Canva links, old URLs and public/private visibility unchanged.

### 2. Fix confirmed correctness bugs
- Point the shirt action at its real approved-shirt presentation/download in both app and public contexts.
- Make Canva results distinguish checked, changed and failed; never report complete success after partial failure.
- Track the Canva source revision represented by an export separately from publication time, and surface database/storage failures instead of silently converting them into empty or successful states.
- Make versioned image responses genuinely stable, or change to revalidated latest-image caching; do not leave the current mismatch.
- Add explicit loading/error/retry states for construction previews, credentials and private files without changing their access rules.

### 3. Reduce Bowl runtime and build dependencies
- Split lightweight area types/projections from the complete asset catalogue and admin-only orphan data.
- Let ordinary area strips load only their required area records, preserving lifecycle labels, removals, signed-in restrictions and public exclusions.
- Scope sync reads to requested designs and paginate complete-set removal/private-file operations.
- Make the two legacy Designers routes redirect-only, preserving their URLs and metadata while removing obsolete page imports.
- Isolate Bowl-only event-home dependencies where the existing route architecture permits it.

### 4. Remove only proven repository waste
- After a final import/reference check, remove the unreachable Social Studio, its old navigation, unused drawn merchandise renderer and unused projections component.
- Remove tracked Python cache artifacts. Do not change the platform-managed ignore file without separate permission.
- Verify the 43 raw-source candidates individually against generator inputs and hosted-byte hashes before removing any repository copy. Hosted originals and historical pointers stay intact.
- Do not delete historical step-and-repeat families, issued downloads, old aliases or public media merely because they are superseded.

### 5. Verify and measure the result
- Run the focused and full relevant test suites; add behavior tests beside the existing Bowl tests.
- Recheck every public Bowl route and the recent step-and-repeat, social-set, team, asset and stadium flows on desktop and phone.
- Exercise signed-in/admin paths if a test account becomes available; otherwise name those paths as unverified.
- Compare normal preview build output and browser dependency/request counts before claiming a speed improvement. No manual framework build is needed for this audit workflow.
- Leave the 352.84 MB public-media migration out of destructive cleanup until exact old-URL-compatible serving is proven.

## Technical notes

Primary files: `src/lib/canva-sync.server.ts`, `src/lib/canva-sync-messages.ts`, `src/lib/use-canva-sync.ts`, `src/routes/api/public/canva-sync.$designId.ts`, `src/lib/sjb-asset-index.ts`, `src/components/events/sjb-pages/useAreaAssets.ts`, `AreaAssetStrip.tsx`, `TeamAssetsPage.tsx`, `SjbPrecisionConstruction.tsx`, `src/components/events/sjb-merch/SjbMerchPages.tsx`, the two legacy Designers route files, and the confirmed unused component islands.

Security scans are not a substitute for this engineering audit. The current MCP scan reports no findings, but there is no recent complete deep-scan result; run a new scan from the Security tab for a current security assessment. This plan does not claim the app is secure.
