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

## Practical deadlines for next year (planning allowances, not measurements)

The earlier proposal — twice the recorded active days plus a blanket two-week print lock — was
replaced on 2026-12-15. Active build days are not elapsed project time: they exclude briefing,
review waits, designer hours, proofing and vendor production. Each group now has four explicit
milestones and a stated dependency. Two design/review rounds and contingency are included.

| Group | Brief by | Design starts | Approval by | Final files by |
| --- | ---: | ---: | ---: | ---: |
| Logo, brand guide and brand kit | 26 weeks | 24 weeks | 18 weeks | 16 weeks |
| Social looks, frames and calendar | 17 weeks + 1 day | 15 weeks | 10 weeks | 8 weeks |
| Team pages, matchup sets and player cards | 90 days | 12 weeks | 4 weeks | 2 weeks |
| Digital billboards and ad sizes | 12 weeks | 10 weeks | 5 weeks | 4 weeks |
| Tailgate stage and entry-area print | 17 weeks + 1 day | 14 weeks | 7 weeks | 5 weeks |
| Signage, flags, bus windows and containers | 17 weeks + 1 day | 15 weeks | 8 weeks | 6 weeks |
| Credentials and badges | 10 weeks | 8 weeks | 5 weeks | 4 weeks |
| Merchandise price lists and tags | 8 weeks | 6 weeks | 4 weeks | 3 weeks |
| Shirts | 17 weeks + 1 day | 15 weeks | 10 weeks | 8 weeks |
| On-field and hotel screens | 8 weeks | 6 weeks | 3 weeks | 2 weeks |
| Roster tri-fold and handouts | 8 weeks | 6 weeks | 4 weeks | 3 weeks |
| Spanish version | 90 days | 12 weeks | 4 weeks | 3 weeks |
| Winners, MVP and recap socials | 8 weeks | 6 weeks | 3 weeks | 2 weeks |

All figures count back from game day. The code keeps exact day offsets where they do not divide
into whole weeks. Weekend deadlines move to the previous Friday; local holidays and earlier vendor
or media-owner deadlines win. Spanish is produced alongside English, not as a final-week translation
pass. Team templates are approved before rosters arrive; final names, numbers and statistics still
require supplied facts. Printer, garment and media-owner turnarounds remain assumptions until those
vendors confirm their cutoffs. The dated example is computed by `productionSchedule(gameDay)` and
shown on the Stadium bowl game starting plan under "Realistic deadlines and layout recipes".

## Still to do before these become measured lead times

1. Record designer hours and printer turnaround per piece during the next event.
2. Run a trial brief → editable design → approved print file on three pieces (one print, one
   social set, one data-driven handout) and time each stage.
