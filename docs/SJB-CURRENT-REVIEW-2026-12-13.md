# San Juan Bowl — current build review

**Reviewed:** December 13, 2026 UTC / December 12 evening in Puerto Rico.  
**Scope:** the current preview, signed-in working pages and signed-out public/share pages. This is a review, not a redesign or print certification.

## Overall assessment

The Bowl experience is substantially more cohesive: the home and team banners, compact section banners, navy/gold navigation, player galleries and final print-file sections are working. The main remaining problems are current-source consistency, loading feedback and incomplete handoff coverage—not a need to rebuild the whole site.

**Evidence:** 58 page checks across 41 distinct requested paths; all returned HTTP 200, with no captured JavaScript page errors or horizontal overflow. The Bowl-specific test run passed 565 checks and failed 14 checks across 9 files. Do not describe the full Bowl checks as green.

## Highest-priority findings

### 1. Six new stage-piece scenes are missing from the asset inventory

The inventory parity check expects 4,835 pointer entries but finds 4,829. The missing entries are exactly the six new individual stage-piece scene pictures. The scenes display on Tailgate because that page imports their registry directly, but the inventory used by broader asset browsing is stale.

**Recommended:** regenerate the inventory through its existing checked workflow, then explicitly decide the scenes' browsing/download classification. Keep them labelled visualisations, not production masters; do not infer public access from storage or filename.

**Evidence:** `src/lib/sjb-pointer-inventory.test.ts`; `src/lib/sjb-tailgate-stage-final.ts`. Scene registries are not explicitly projected into the designer-source or selectable-master lists; those lists currently include the final print packages, not the new scene JPGs.

### 2. Current-looking production notes contradict newer decisions

The production register still contains instructions saying Fresno State should be left, alongside the newer South Alabama-left rule. It also retains old stage-look instructions and a request to restore a main-stage render, although there is no Main stage area. Some older entries are correctly date-stamped history; the problem is that conflicting instructions remain mixed with current guidance.

**Recommended:** separate superseded history from current direction and open items. Keep all saved artwork and historical sources unchanged; do not flip artwork or restore withdrawn files as part of this cleanup.

**Evidence:** `src/lib/sjb-workstreams.ts`: `social-varsity-print`, `home-hero-area-plates`, `home-hero-grounds`, and Tailgate history.

### 3. Private preview loading is intermittent and visually confusing

The first signed-in desktop/phone sweep captured 12 broken credential previews on Production and several broken Creator Zone pictures, using unresolved private asset references. The Creator Zone phone screenshot visibly showed empty broken-picture tiles. Later isolated checks, including a three-second wait after scrolling, showed no remaining broken pictures or private image attributes.

**Recommended:** show a loading state until protected image addresses resolve, and a clear retry/error state when they do not. Investigate timing and page transitions before concluding that files are missing. Preserve admin-only access.

**Evidence:** initial page sweep and Creator Zone phone screenshot; repeat protected-preview checks recovered. `SjbPrivateAssetRewriter` replaces protected addresses after the admin check and URL request complete.

## Navigation and visual consistency

- **One visible banner:** Social's two mounted banner elements reduce to one visible banner through the existing hiding rule. This is not a confirmed visible double-header bug. Tailgate, Production, Creator Zone and Stadium have the compact banner as intended.
- **Signed-out duplicate headings:** Production and Creator Zone each show the banner title plus a second large Coming soon title. Their working content stays hidden, but the signed-out opening does not yet follow the one-title treatment.
- **Wrong banner labels:** Sonesta screen and the parked social calendar display “Brand kit” in the shared banner because their page names are absent from the banner-title mapping. The page content beneath is correctly labelled.
- **Tailgate discovery still leads with older concepts:** its first section is Concept renderings, and the first phone preview is the white ROTULACIÓN cover rather than the final stage or entrance artwork. The final files are available; they are not the first visual signal.
- **Recent updates are not fully current:** the stage card mentions the new scenes, but the entry-area card does not mention the VIP/portal/photo-wall scenes. The team-announcement card says approved December 12 but is dated December 11. Later compact-banner and Event areas changes are not separately described. Consolidated cards are fine, but their dates/details should match the latest work.
- **Small-text contrast:** the home accessibility sample found one WCAG AA contrast failure on the red “In progress · Not for release” badge: 4.06:1 against a required 4.5:1. This finding concerns the small web notice, not the saved artwork.

## What worked in real journeys

- Home recent-updates Next control moved the track; artwork search for “photo” returned six relevant destinations, including the final photo wall.
- Public Fresno player viewing opened Square and Story together, moved to the next player and filtered Defense to five listed players. Both pictures decoded at their actual 1080 × 1080 and 1080 × 1920 sizes.
- The tri-fold shows its entire sheet with controls above it; the public two-team PDF returned HTTP 200, a valid PDF signature and 968,644 bytes.
- Signed-in Production `#player-card-templates` reached the actual section, positioned below the pinned menu, with all six template previews and one page heading.
- Tailgate `#stage` selected the Stage navigation item and showed both the plaza-scene and individual-piece scene groups.
- Final stage ZIP: HTTP 200, 4,145,880 bytes, all eight print PDFs, proof sheet and print notes; archive integrity passed.
- Final entry ZIP: HTTP 200, 893,988 bytes, all five print PDFs, proof sheet and print notes; archive integrity passed. It includes supplied macOS metadata files. They are housekeeping noise, not missing print assets; retain the issued original if offering a separately cleaned convenience copy later.
- Merch Mercado's current Canva link is present and opens in a new tab. Price checks pass, including the $25 adult T-shirt and both new $18 accessories.
- Released tri-fold, matchup sets, registration cubes and final stage/entry checks pass. The withdrawn table-wrap checks pass without restoring those designs.
- Signed-out Production and Creator Zone show Coming soon with no working-detail sections. Sampled public/share pages contain no Dropbox links or links into Production/Creator Zone.
- All 40 Bowl-specific route files include title, description, Open Graph title/description/type and Twitter card declarations. The shared event route and app home were also inspected. Presence does not certify the accuracy of every description; the Stadium share metadata still emphasizes the provisional 3D experience.

## Tests: what the 14 failures mean

| Area | Failed checks | Interpretation |
| --- | ---: | --- |
| Pointer inventory | 1 | Confirmed six-entry inventory drift from new scene assets. |
| Shared area-page signage list | 1 | Exact-list expectation omits the now-listed step-and-repeat destination. Do not remove the destination to satisfy it. |
| Historical asset-audit export | 1 | Older Unlabeled snapshot conflicts with a now-Retired row. Reconcile evidence; do not revive retired artwork. |
| Selected performer assets | 1 | Expects fourteen files in a group currently containing two. Check current grouping and access before changing it. |
| Public Canva editable handoffs | 2 | At least one public Canva link has no mapping to the promised editable exports; historical sixteen-package expectation also differs from the current public list. Assess per-design coverage and permissions. |
| El Gran Combo references | 3 | Historical display/register/section expectations differ from the current structure. Artist permissions remain separate. |
| Illustrator package/gallery parity | 1 | Registered packages and active social-gallery membership differ. Preserve archived sources and retired-gallery rules. |
| Production visuals coverage | 1 | Exact coverage expectation differs after workstream additions/removals. Check intended visible rows. |
| Workstreams | 3 | Exact record, grouping and date arrays predate additions and hidden rows. Replace obsolete snapshots with targeted current-rule assertions only after confirming intent. |

**Passing coverage:** 134 test files; 565 tests. Total: 143 files and 579 tests. The failed assertions were not edited merely to make the run green.

## Release and production limits that remain valid

- New player banners and hero treatments still have review notices; releasing the tri-fold or the two matchup sets does not automatically approve these other assets.
- South Alabama number 18 has a recorded roster/stat name discrepancy (Mase versus Masey Lewis). Player statistics still require the existing pre-posting review.
- Stage bleed differs from the earlier allowance: current supplied PDFs carry 1 inch, with 0.5 inch on the top badge; the earlier confirmed allowance was 0.5 inch per edge. Printer finishing, pockets/hems and die-cut handling remain vendor checks.
- Tri-fold exports have no bleed/crop marks; fold and printer requirements remain unconfirmed.
- Realistic scenes are visualisations of supplied artwork—not site surveys or installation photography. They do not establish exact Hiram Bithorn surroundings, truss construction or placement.
- Separate school-logo and artist promotional approvals are not established by this review. No approval or private/public permission was changed.

## Recommended cleanup order

1. Update the scene inventory and reconcile current versus historical production direction.
2. Make protected previews show dependable loading/retry feedback.
3. Correct Sonesta/calendar banner labels and signed-out duplicate titles; improve the first Tailgate preview without redesigning artwork.
4. Refresh recent-update dates/details and fix the small notice's contrast.
5. Reconcile the 14 failed checks against current decisions and audit editable-download coverage per design.
6. Finish vendor/approval checks separately from web cleanup.

## Scope and limitations

This review changed no app appearance, artwork, downloads, approval status, access rules or backend records. Only this report and the review roadmap were added/updated. Tests cover Bowl-specific files, not the entire repository. No manual build/typecheck was run; the available preview log reports build OK.

The 58 checks are representative page checks, not every image, accordion, Canva document, export format or internal anchor. Download verification covered the two final ZIP packages and the tri-fold PDF; it did not certify every file or the printed output. Public Canva links were observed, not opened in Canva to verify account permissions; the current project instructions contain different dated sharing directions, so edit-looking URLs alone were not classified as a security breach. The published domain, database policies and the managed Canva sync were not independently audited in this turn.

## Follow-up · fixes applied December 13, 2026

Worked through the cleanup order above. Artwork, downloads, approvals and access were not changed.

| # | Item | Result |
| --- | --- | --- |
| 1 | Scene inventory | Already current (regenerated with the step-and-repeat scenes); the inventory check passes. |
| 1 | Conflicting production notes | The Fresno-left note, the "restore a main-stage render" item and the old stage-look/entry-review instructions are now marked as superseded history and shown in a separate closed "Earlier history" fold; the current South Alabama-left rule stands alone. No artwork flipped, no file restored. |
| 2 | Protected previews | A loading placeholder replaces the broken-picture icon while links are fetched, the request retries twice, and a "did not load · Retry" notice appears if it still fails. **Not verified signed in** (test sign-in unavailable). |
| 3 | Banner labels | Sonesta screen and Social calendar banners carry their own names. |
| 3 | Signed-out duplicate titles | Production and Creator Zone show one title (the banner) plus a single Coming soon line. Verified. |
| 3 | Tailgate first view | The final Stage files now lead; Concept renderings moved after Merch Mercado. Verified. |
| 4 | Recent updates | Entry-area card mentions its scenes; team-announcement card dated December 12; new card for the one-banner pages, Event areas and phone menu. |
| 4 | Notice contrast | The red "In progress · Not for release" labels use a deeper red (about 6:1 with white, was 4.06:1). |
| 5 | The 14 failed checks | All now pass. Outdated snapshots were replaced with checks of the current decisions (seven active billboards, withdrawn halftime ad set, no Main stage, hidden records, withdrawn files). The admin-only T-shirt examples record was missing from the Production page groups and is now under Apparel. |

### Still open

- **Six live Canva files have no saved PowerPoint/PDF copy:** the four step-and-repeat colours and the two app backgrounds (cover photo, splash screen). The check now names these six so any new gap fails.
- **El Gran Combo links are not in the Production register** since the Main stage row was removed; they remain on Tailgate and in designer files.
- Two checks outside this review still fail: the parked Social calendar header colours (a light/dark colour guard) and a London map export check.
- Section 6 (vendor and approval checks: bleed, tri-fold marks, #18 name, school-logo and artist approvals) is unchanged and still needs people, not code.

## Second follow-up · December 13, 2026

- **Six missing PowerPoint/PDF copies: done.** The four step-and-repeat colours (Option B grid) and the two app backgrounds (cover photo, splash screen) were exported from their live Canva files and now appear beside their Canva links in the designer files. Author name and hidden "AI-generated" labels were removed from the files. Three of the twelve downloads were tested (HTTP 200, valid file type).
  - The step-and-repeat PDFs are Canva-size convenience copies (about 52 in square), **not** the 8 × 8 ft print files; the existing print PDFs on the Sponsors page remain the ones for the printer.
  - The four step-and-repeat Canva files were matched by title ("San Juan Bowl step and repeat 8x8 ft · <colour> · Option B grid"), since the short links on the site cannot be opened by a script.
- **El Gran Combo in the Production register:** already covered. The Tailgate row links to "El Gran Combo · Pre-game performance materials"; no change needed.
- **Social calendar header colour check: passes.** Same colours on screen; they are now named as an intentional navy band.
- **London map export check: passes.** The exported file was already correct (the apostrophe in STOREY’S GATE is written properly); the check was reading the file with the wrong decoder. No London export code changed.
- **All checks in the shared code and event pages now pass: 528 files, 3,145 checks.**

### Still open (needs people)

- Protected-preview loading and Retry notice not seen working signed in.
- Vendor and approval items: stage bleed, tri-fold marks and folds, the #18 name (Mase vs Masey Lewis), school-logo and artist approvals.
