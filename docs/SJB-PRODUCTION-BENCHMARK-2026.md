# San Juan Bowl 2026 — production benchmark and next-year lead times

Measured 2026-12-14 from the build's change history (617 Bowl changes on 31 working days,
2026-10-16 to 2026-12-14). Days are counted back from game day.

## What this is, and is not

- **Measured:** when each group of pieces was first and last changed in the build, on how many
  separate days it was worked on, how many changes were made and how many were corrections
  (changes whose description says fix, correct, restore, replace, retire, withdraw or rework).
- **Not measured:** designer hours in Illustrator and Canva, printer turnaround and proof rounds.
  Changes were grouped by keywords in their descriptions, so a change can count in two groups.
- **Not tested:** no side-by-side trial of AI-built layouts against designer-built ones was run.
  The "who builds" column in `src/lib/event-production-recipes.ts` is a judgement from this record.

## Measured

| Group | First change (days out) | Last change (days out) | Working days | Changes | Corrections |
| --- | --- | --- | --- | --- | --- |
| Logo, brand guide and brand kit | 56 | 3 | 17 | 67 | 6 |
| Social looks, frames and calendar | 36 | 3 | 8 | 27 | 1 |
| Team pages, matchup sets and player cards | 56 | 2 | 8 | 41 | 6 |
| Digital billboards and ad sizes | 41 | 4 | 13 | 28 | 2 |
| Tailgate stage and entry-area print | 33 | 3 | 8 | 54 | 2 |
| Signage, flags, bus windows and containers | 36 | 2 | 16 | 80 | 7 |
| Credentials and badges | 56 | 6 | 11 | 30 | 3 |
| Merchandise price lists and tags | 33 | 2 | 5 | 12 | 3 |
| Shirts | 34 | 3 | 8 | 37 | 3 |
| On-field and hotel screens | 56 | 2 | 12 | 24 | 0 |
| Roster tri-fold | 8 | 4 | 3 | 6 | 0 |
| Spanish version | 11 | 3 | 7 | 22 | 0 |
| Winners, MVP and recap socials | 2 | 2 | 1 | 5 | 0 |

## What the record shows

- Every group was still changing 2–6 days before the game. Nothing was locked early.
- 63% of all Bowl changes (390 of 617) fell in the last twelve days.
- Signage, flags, bus windows and containers took the most changes (80) and corrections (7): AI
  rounds drifted from the designer's style. Start from the designer's vector pieces.
- Roster tri-fold, screens and the Spanish version needed no corrections once inputs were in hand:
  these are where AI layout worked end to end.
- Spanish started 11 days out and after-game templates 2 days out. Both must move earlier.
- Merchandise prices changed two days out and lists and tags disagreed: one price table must feed both.

## Proposal for next year (not a measurement)

Lock print 14 days out (confirm with each printer), digital 7 days out and game-day templates
3 days out. Start each piece early enough to fit twice this year's working days before its lock,
never less than two weeks. The dated plan is computed by `productionSchedule(gameDay)` and shown
on the Stadium bowl game starting plan under "Lead times and layout recipes".

## Still to do before these are honest lead times

1. Record designer hours and printer turnaround per piece during the next event.
2. Run a trial brief → editable design → approved print file on three pieces (one print, one
   social set, one data-driven handout) and time each stage.
