# San Juan Bowl · Asset organisation completion audit

Artwork, approval flags, media bytes, immutable pointer files, existing URLs, anchors and storage access are unchanged. Nothing deleted. Six requested tasks were committed in order (status reconciliation has an additional corrective commit).

## Comparable before / after

The comparison uses the same 4,372-item Phase A cohort, fresh repository references and the actual projected asset index. Organisation inventories and blanket globs are not evidence of use.

| Measure | Before | After |
| --- | ---: | ---: |
| Active redundant URLs, byte-verified | 419 | 0 |
| Historical redundant hosted URLs retained | 419 | 419 |
| Source-reference orphan candidates | 1,577 | 535 truly unreferenced findings |
| Orphan candidates without a classification | 1,577 | 0 |
| Unlabeled items | 2,941 | 2,360 |

Duplicate repointing: **153 direct references** plus **16 dynamic pointer loaders** normalising all 419 verified aliases. Canonical hosted copies were already present; no uploads/deletions/redirects were needed. Immutable original URLs remain reachable because their stored objects and pointers were never changed. Byte verification is inherited from Phase A; this run does not claim a new remote download of every file. The 71 earlier failed duplicate-candidate downloads remain unverified and were not deduplicated.

## Orphan classification

- Preview of a linked master: 50.
- Generated intermediate: 840.
- Superseded/historical alias: 152.
- Truly unreferenced in checked repository: 535.

These are source-reference/provenance classifications, not release approvals. Runtime storage links and issued ZIP contents may retain additional usage; no claim of global non-use is made. Unfiled findings appear only behind the explicit signed-in admin filter in Master Assets; hidden by default, never public/share, no downloads.

## Unlabeled review sizes

Suggestions in `docs/sjb-asset-review-list.md` remain unapplied and require TransPerfect confirmation. Every row includes title, source path, thumbnail path (or an explicit missing-thumbnail note) and suggested status.

| Area | Review items |
| --- | ---: |
| Apparel | 334 |
| Billboards | 230 |
| Brand | 341 |
| Creator Zone | 2 |
| Credentials | 5 |
| Email | 74 |
| Event materials | 214 |
| Print | 81 |
| Signage | 113 |
| Socials | 715 |
| Stadium | 78 |
| Tailgate | 173 |

## Private storage counts only

21 private buckets: 5,818 objects; 337 exact private object keys already indexed, 5,481 not indexed. The two Bowl-specific buckets have 355 objects: 337 indexed, **18 not indexed** (2 comp objects + 16 credential objects). The other 5,463 objects belong to workspace-wide buckets; their Bowl relevance cannot be established from counts alone. The 321 private Canva-sync objects are a runtime inventory, not proof they are all Bowl artwork. No object names, signed links, personal information or access changes are included in the committed inventory.

## Verification

- 43 focused tests pass across six files: archive contents, access/removal safeguards, canonical aliases and preserved pointers, lifecycle evidence, existing area rules and stage handoff regression.
- Real public flow on 1678 × 1400 desktop and 390 × 844 phone: Archive starts collapsed; seven cards open, no retired pictures public; Socials → Master Assets retains Socials area; share Master Assets retains Tailgate area; no Canva edit/Dropbox links, no overflow or page errors. Main stage and Creator Zone direct anchors remain Coming soon while signed out.
- Automatic preview build OK.
- Signed-in Tailgate, Main stage, Creator Zone, staff archive pictures and admin Unfiled interaction remain **unverified in-browser**: self sign-in has no matching app account and temporary test-user creation fails with auth HTTP 500. No authentication bypass or permission change was used; access logic is covered by focused tests.

Older roadmap tasks (native Illustrator saving, vendor cut lines/bleed artwork and barrier sizing) are outside this metadata-only sync and remain unchanged.
