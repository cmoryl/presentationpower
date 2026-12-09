# Bowl asset audit · December 9, 2026

Phase A source inventory, before organisation.

- **total:** 4372
- **cdn pointers:** 3446
- **invalid pointers:** 6
- **external links:** 217
- **orphans:** 1577
- **unlabeled:** 2941
- **duplicates removed:** 0

## Scope and uncertainty
- Repository Bowl CDN pointers, bundled/public files and literal external links. Private storage uploads without repository references and runtime-only URLs cannot be enumerated here.
- Source-reference orphans are candidates, not confirmed unused objects; dynamic registries and issued ZIP contents can retain them.
- Approval and source live file are not inferred from storage or filename. Unclear rows are Unlabeled and remain preserved.
- Private storage without repository pointers and dynamic signed URLs require authorized storage enumeration.
- Same artwork is not byte equality; matching previews are never deleted.

Every inventory row, file size, source-reference area and classification is in the companion JSON. Byte verification found 300 identical groups / 419 redundant URLs; 71 candidate downloads failed. No assets were deleted because historical deployments still reference them.
