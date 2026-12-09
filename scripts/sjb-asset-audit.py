"""Reconcile the frozen Phase A cohort with current references and projected metadata.
No media, pointer JSON, approval or access mutation. Suggestions are docs only.
"""
from pathlib import Path
import argparse, collections, json, re
ROOT = Path(__file__).resolve().parents[1]

def read(path):
    return json.loads(path.read_text())

def canonical(url, aliases):
    return aliases.get(url, url)

def evidence_for(row, indexed, aliases, design_status):
    url = canonical(row['url'], aliases)
    live = indexed.get(url)
    if live and live['status'] != 'Unlabeled':
        return live['status'], 'Existing registry projection: ' + (live.get('title') or row['title'])
    # Exact known Canva design ids, not merely a calendar-looking filename.
    for design, status in design_status.items():
        if re.search(r'(?<![A-Za-z0-9_-])' + re.escape(design) + r'(?![A-Za-z0-9_-])', row['path']) or Path(row['path']).name.startswith(design + '.') or Path(row['path']).name.startswith('sjb-' + design + '-illustrator'):
            if re.search(r'preview|/live/', row['path']):
                return 'Reference', 'Generated snapshot of labelled Canva master ' + design
            return status, 'Known Canva master in preserved ' + status.lower() + ' campaign registry: ' + design
    if row['status'] != 'Unlabeled':
        return row['status'], 'Preserved existing Phase A lifecycle label (no approval change)'
    text = row['path'] + ' ' + row['title']
    for pattern, status in [(r'\bsuperseded\b', 'Superseded'), (r'\bretired\b|\bwithdrawn\b|\barchived\b', 'Retired'), (r'\breview\b|\btest\b|\bconcept\b|\bstudy\b|\bdraft\b|look-[bc](?:/|\b)', 'Test'), (r'\breference\b|\bconstruction\b|\bdimension[s]?\b|\bmeasurement[s]?\b', 'Reference')]:
        if re.search(pattern, text, re.I): return status, 'Explicit existing label: ' + status
    return 'Unlabeled', None

def source_references(rows):
    # Deliberately exclude organisation inventories/aliases and tests: they do not establish usage.
    refs = collections.defaultdict(set)
    for base in ['src', 'public']:
        for p in (ROOT / base).rglob('*'):
            if not p.is_file() or p.suffix not in ['.ts', '.tsx', '.json', '.css'] or p.name.endswith('.asset.json'): continue
            name = p.relative_to(ROOT).as_posix()
            if any(x in name for x in ['routeTree.gen', '__tests__', '.test.', 'sjb-asset-index', 'sjb-asset-aliases', 'sjb-asset-lifecycle', 'sjb-asset-orphans', 'sjb-bundled-asset-inventory']): continue
            for token in re.findall(r'''["']([^"'\n]+)["']''', p.read_text(errors='replace')):
                if token.startswith(('/', 'https://', 'private:', '@/')):
                    refs[token].add(name)
                elif token.startswith('.'):
                    try: refs[(p.parent / token).resolve().relative_to(ROOT).as_posix()].add(name)
                    except ValueError: pass
    for row in rows:
        path = row['path']; url = row['url']
        row['currentReferences'] = sorted(refs[path] | refs['@/' + path.removeprefix('src/')] | refs[url])
    return refs


# Provenance authorities for generated families; not lifecycle or approval rules.
GENERATED_FAMILIES = {
    'sjb-shirt': 'scripts/sjb-shirt-audit.py',
    'sjb-illustrator': 'scripts/sjb-illustrator-masters.py',
    'sjb-lettering': 'scripts/sjb-lettering-exact.py',
    'sjb-lockups': 'scripts/sjb-lockups.py',
    'sjb-mark': 'scripts/sjb-small-mark.py',
    'sjb-billboards': 'scripts/sjb-billboards.py',
    'sjb-set5': 'src/lib/sjb-set5-assets.ts',
    'sjb-sequence': 'src/lib/sjb-post-sequences.ts',
}

def orphan_class(row, indexed, aliases, linked_urls):
    url = canonical(row['url'], aliases); live = indexed.get(url)
    if row['url'] != url:
        return 'superseded', 'Byte-identical historical alias; active references use ' + url
    if row['status'] in ['Retired', 'Superseded']:
        return 'superseded', row['statusEvidence']
    if live and live.get('sourceLiveFile') and row['format'] in ['png', 'jpg', 'jpeg', 'webp', 'svg']:
        return 'preview of a linked master', live['sourceLiveFile']
    if url in linked_urls or (live and live['registered']):
        return 'preview of a linked master' if row['format'] in ['png', 'jpg', 'jpeg', 'webp'] else 'generated intermediate', 'Retained by an existing source registry or linked artwork record'
    for family, authority in GENERATED_FAMILIES.items():
        if family in row['path'] and (ROOT / authority).exists():
            return 'generated intermediate', 'Generated family provenance: ' + authority
    if '/sjb-canva/live/' in row['path'] or re.search(r'sjb-(?:card-covers|sign-lettering|tailgate-reviews|tailgate-stage|social-frames)', row['path']):
        return 'generated intermediate', 'Existing exported snapshot / vector extraction / review family; no production release inferred'
    return 'truly unreferenced', 'No direct source reference, registered master relationship, canonical use or recorded generated-family provenance found in the checked repository; storage/ZIP runtime use is not asserted'

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--index', required=True)
    parser.add_argument('--orphans', action='store_true')
    args = parser.parse_args()
    baseline = read(ROOT / 'docs/sjb-asset-audit-2026-12-09.json')
    aliases = read(ROOT / 'src/lib/sjb-asset-aliases.json')
    projected = read(Path(args.index)); indexed = {a['url']: a for a in projected}
    designs = read(ROOT / 'src/lib/sjb-social-calendar-designs.json')
    design_status = {design: ('Parked' if mode == 'light' else 'Retired') for modes in designs.values() for mode, sizes in modes.items() for design in sizes.values()}
    rows = [dict(row) for row in baseline['assets']]
    source_references(rows)
    annotations = {}
    for row in rows:
        row['canonicalUrl'] = canonical(row['url'], aliases)
        row['status'], row['statusEvidence'] = evidence_for(row, indexed, aliases, design_status)
        live = indexed.get(row['canonicalUrl'])
        if live:
            row['areas'] = live['areas']; row['thumbnail'] = live['preview'] or None
            row['sourceLiveFile'] = live['sourceLiveFile']
            row['registered'] = live['registered']
        else:
            row['thumbnail'] = row['url'] if row['format'] in ['png', 'jpg', 'jpeg', 'webp', 'svg'] else None
            row['registered'] = False
        if row['status'] != 'Unlabeled' and row['canonicalUrl']:
            annotations[row['canonicalUrl']] = {'status': row['status'], 'evidence': row['statusEvidence']}
    # Derived previews get Reference, never approval for their labelled source.
    for master in projected:
        preview = master['preview']
        if master['status'] == 'Unlabeled' or not preview or preview == master['url']: continue
        for row in rows:
            if row['canonicalUrl'] == canonical(preview, aliases):
                row['status'] = 'Reference'; row['statusEvidence'] = 'Generated preview of labelled master: ' + master['url']
                annotations[row['canonicalUrl']] = {'status': 'Reference', 'evidence': row['statusEvidence']}
    (ROOT / 'src/lib/sjb-asset-lifecycle.json').write_text(json.dumps(annotations, indent=2) + '\n')
    review = collections.defaultdict(list)
    for row in rows:
        if row['status'] == 'Unlabeled':
            area = (indexed.get(row['canonicalUrl']) or {}).get('area') or row['areas'][0]
            row['suggestedStatus'] = 'Test' if re.search(r'generated|finetune|shirt|composite|render', row['path'], re.I) else 'Reference'
            review[area].append(row)
    md = ['# San Juan Bowl · Asset status review', '', 'Internal review only. Suggestions require TransPerfect confirmation and are NOT applied to the index. No approval or access change.', '', f"Frozen Phase A cohort: {len(rows):,} items. Remaining Unlabeled: {sum(map(len, review.values())):,}.", '', '| Area | Unlabeled |', '| --- | ---: |']
    md += [f'| {area} | {len(items)} |' for area, items in sorted(review.items())]
    for area, items in sorted(review.items()):
        md += ['', f'## {area} ({len(items)})', '', '| Thumbnail path | Title | Source path | Suggested status — confirm only |', '| --- | --- | --- | --- |']
        for row in sorted(items, key=lambda row: row['path']):
            clean = lambda v: str(v or 'No thumbnail recorded').replace('|', '\\|').replace('\n', ' ')
            md.append('| ' + ' | '.join(clean(v) for v in [row['thumbnail'], row['title'], row['path'], row['suggestedStatus']]) + ' |')
    (ROOT / 'docs/sjb-asset-review-list.md').write_text('\n'.join(md) + '\n')
    if args.orphans:
        linked_urls = {row['canonicalUrl'] for row in rows if row['currentReferences'] or row['registered'] or not row['orphan']}
        orphan_rows = [row for row in rows if row['orphan']]
        orphan_annotations = {}
        for row in orphan_rows:
            row['orphanClass'], row['orphanEvidence'] = orphan_class(row, indexed, aliases, linked_urls)
            if row['url'] and row['orphanClass'] == 'truly unreferenced':
                orphan_annotations[row['canonicalUrl']] = {'classification': row['orphanClass'], 'evidence': row['orphanEvidence'], 'path': row['path']}
        (ROOT / 'src/lib/sjb-asset-orphans.json').write_text(json.dumps(orphan_annotations, indent=2) + '\n')
        (ROOT / 'docs/sjb-asset-orphan-classification.json').write_text(json.dumps(orphan_rows, indent=2) + '\n')
    counts = {'cohort': len(rows), 'redundant_urls_before': 419, 'active_redundant_urls_after': len({canonical(old, aliases) for old in aliases if canonical(old, aliases) == old}), 'historical_redundant_urls_retained': len(aliases), 'orphan_candidates_before': baseline['counts']['orphans'], 'unlabeled_before': baseline['counts']['unlabeled'], 'unlabeled_after': sum(row['status'] == 'Unlabeled' for row in rows), 'review_by_area': {area: len(items) for area, items in sorted(review.items())}, 'deleted_files': 0}
    if args.orphans:
        counts['orphan_classification'] = dict(collections.Counter(row['orphanClass'] for row in orphan_rows))
        counts['orphan_candidates_remaining_unclassified'] = sum('orphanClass' not in row for row in orphan_rows)
        counts['truly_unreferenced_after'] = sum(row['orphanClass'] == 'truly unreferenced' for row in orphan_rows)
    report = {'scope': 'Comparable frozen Phase A cohort, reconciled against fresh current source references and runtime registry projection; broad inventory globs never count as use.', 'before': baseline['counts'], 'after': counts, 'assets': rows}
    (ROOT / 'docs/sjb-asset-audit-after.json').write_text(json.dumps(report, indent=2) + '\n')
    print(json.dumps(counts, indent=2))
if __name__ == '__main__': main()
