# San Juan Bowl — agency campaign evidence and next-year implications

Recorded December 15, 2026. Internal knowledge reference, not public marketing copy or a final season report.

## Source and scope

- Supplied source: `SJB_Campaign_Report_12-14-26.pdf`, 9 pages; Fronthouse / No Limit Entertainment branding. Supplied by TransPerfect for Bowl knowledge and future planning.
- SHA-256: `02b6ebbb9d17ea221c17df00fc21dd05e634eca742b1c988f5a829196392e7c9`.
- Reporting window: December 11–14, 2026. This is a four-day Meta paid-media snapshot, not the whole campaign or post-game performance.
- The PDF remains a supplied internal source; it has not been published or added to public/share downloads. No extracted artist imagery is republished.
- Amounts assume USD, as stated by the report. Underlying Meta exports and ticketing transactions were not supplied or independently audited.
- Reported results exist for 8 of 10 ads. Missing results are unknown, not zero. Reach overlaps across ads. Rows combine listed artwork formats, so they cannot establish which individual layout, size or language performs best.
- The report's historical captions/artwork are evidence only, not new event facts, permissions, approved copy or a design baseline. Issued facts continue to come from `SJB_EVENT`; the newest designer live file remains the artwork baseline.

## Reported campaign totals (pages 2–3 and 9)

| Campaign | Spend | Impressions | Link clicks | Link CTR | CPM | Landing page views |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Awareness | $556.74 | 932,142 | 1,302 | 0.14% | $0.60 | Unreported |
| Sales LPV | $3,747.53 | 1,762,657 | 33,358 | 1.89% | $2.13 | 26,643 |
| Combined | $4,304.27 | 2,694,799 | 34,660 | — | — | 26,643 reported |

Awareness supplied approximately 35% of impressions on 13% of spend. Sales LPV generated about 79.9 landing page views per 100 link clicks, at approximately $0.14 per landing page view. “Sales LPV” is a campaign label, not proof of purchases: the export does not confirm ticket sales, revenue, return on ad spend or attendance.

## Reported Sales LPV ad groups (page 4)

| Ad group | Artwork IDs | Spend | Impressions | Reach | Link clicks | CTR | LPV | Cost / LPV |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Myke Towers | 09, 10 | $1,769.38 | 854,453 | 399,291 | 16,682 | 1.95% | 13,387 | $0.132 |
| El Gran Combo | 07, 08 | $1,485.99 | 645,512 | 327,538 | 12,285 | 1.90% | 9,786 | $0.152 |
| Match 2 ES | 04, 06 | $268.71 | 147,391 | 79,946 | 2,420 | 1.64% | 1,908 | $0.141 |
| Match ES | 01, 02 | $223.45 | 115,301 | 68,931 | 1,971 | 1.71% | 1,562 | $0.143 |

Artist groups produced 23,173 LPV, approximately 87% of reported LPV, while receiving approximately 87% of Sales LPV spend ($3,255.37 of $3,747.53). Their combined cost per LPV was approximately $0.14, about the same as matchup groups. This supports preparing artist and matchup assets; it does **not** establish that artist creative is intrinsically more efficient or justify an automatic 87% allocation next year.

Meta returned no results for Match EN (03) or Match 2 EN (04, 05). Artwork IDs differ between campaign tables; preserve the report's mapping rather than assigning these IDs to app registries without confirmation.

## Reported Awareness ad groups (page 5)

| Ad group | Artwork IDs | Spend | Impressions | Reach | Link clicks | CTR |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| El Gran Combo | 07, 08 | $170.24 | 282,877 | 219,700 | 350 | 0.12% |
| Myke Towers | 09, 10 | $140.06 | 233,634 | 193,998 | 417 | 0.18% |
| Match 2 ES | 04, 05 | $139.64 | 232,557 | 187,989 | 325 | 0.14% |
| Match ES | 01, 02 | $106.80 | 183,074 | 156,125 | 210 | 0.11% |

El Gran Combo led reported Awareness impressions; Myke Towers led link clicks and CTR. These are different objectives, not a single universal creative winner. Do not sum reach as unique people.

## How to adapt next year's design and production

These are planning recommendations from a limited snapshot, not new approvals, measured design durations or fixed media commitments.

1. **Brief the asset matrix early:** separate Awareness and landing-page traffic goals; plan artist, matchup and bilingual versions with confirmed media-owner sizes, captions, destinations and launch dates. Build reusable editable layouts before names, rosters and artist permissions are final, leaving unconfirmed content blank.
2. **Parallel English and Spanish:** native-review both before launch. Require stable creative IDs linking campaign, ad, language, format, live design revision and landing URL. Obtain missing English-ad delivery results before claiming a language winner.
3. **Reserve fair testing time:** ask the agency to propose controlled comparisons with comparable budgets, targeting, placements and windows. Artist volume alone does not identify the strongest layout. Record actual production hours, revision rounds, approval waits and launch readiness; this report measures none of those.
4. **Connect traffic to outcomes:** agree UTM conventions and ticketing attribution before launch, verify the destination and click-to-page handoff, and request purchases, revenue, attribution window and refunds separately. Landing-page views are not sales.
5. **Keep realistic deadlines:** use existing brief/design/approval/final-file milestones and earlier confirmed agency, artist or vendor cutoffs. This four-day snapshot does not justify shortening production time or changing next-year budgets automatically.
6. **Close the evidence gaps:** request the complete campaign export, per-ad and per-format EN/ES delivery, targeting/placements, spend over time, ticketing results, agency launch cutoffs and final post-game report. Revisit recommendations when those arrive.

## Knowledge integration

Four sourced entries in `docs/SJB-EVENT-PLAYBOOK.md` carry the metrics, artist-versus-matchup interpretation, bilingual/format limitations and production implications through the existing event knowledge sync and Oracle mirror. Existing Bowl artwork, register statuses, routes and deadline values are unchanged.

## Benchmarks and reporting checklist (added December 15)

The reported totals now feed next year's stadium plan as baselines in `src/lib/event-marketing-benchmarks.ts`, shown on the Stadium bowl game plan under "Advertising benchmarks and reporting checklist". Baselines: Awareness $0.60 CPM and 0.14% link CTR; Sales LPV $0.14 per landing page view ($0.132–$0.152 by ad group), 1.89% link CTR, 79.9% click-to-page, $2.13 CPM. They are a starting point, not agency-agreed targets; sales, language, size, reach/frequency and whole-campaign baselines remain to be set from next year's first full report. The plan uses generic labels and does not repeat Bowl dates, venue, team or artist names.
