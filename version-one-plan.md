# Version one plan

Dec 23, 2026 · @Taresa · companion to [product-brief.md](product-brief.md)

## Goal and pass bar

By February 25, 2027, Taresa’s mom can make a custom set-in sleeve pullover, crew or V-neck, and knit from the printout.

Version one passes when:

- Finished measurements are within about ½ inch of Sweater Wizard’s for the same inputs. Stitch and row counts may differ slightly.
- Both necklines pass, and the pieces fit together (the sleeve cap matches the armhole).
- Taresa’s mom can follow the printout without help.

## Scope

| In | Out |
| --- | --- |
| Body measurements, ease and swatch gauge | Cardigans, raglan, drop shoulder |
| Crew and V-neck pullover, set-in sleeves | Cables and lace |
| Written instructions and a dimensioned schematic | Accounts, saved projects, sharing |
| Check measurements: what a piece should measure at key points | |
| Printing from a web page | Spoken notes inside the app |

Check measurements appear after the ribbing, at the underarm, at the end of armhole shaping, and before the shoulders and sleeve cap. Each says which two points to measure between. The numbers come from the final stitch and row counts, so they match the instructions.

The pattern math is ordinary code with fixed formulas, so the same inputs always give the same pattern and every count can be tested. AI helps write the code but does not calculate patterns.

## Needed from Taresa’s mom by January 6

- Sweater Wizard printouts for one crew neck and one V-neck.
- Every setting and measurement used to make them.
- Her usual yarn and gauge.
- The device and printer she will use.

The repo is public, so her printouts and body measurements stay out of it. Tests in the repo use made-up measurements.

## Schedule

| By | Deliverable | Done when |
| --- | --- | --- |
| Jan 6 | Inputs collected | Both printouts and their settings are in hand |
| Jan 20 | Body, sleeves and crew neck | Within ½ inch of the printout |
| Jan 27 | V-neck | Within ½ inch of the printout |
| Feb 5 | Test swatches and fit checks | Swatch gauge and shaping hold up when knitted |
| Feb 18 | Fixes and finished printout | Taresa’s mom has read a draft and her comments are addressed |
| Feb 25 | Handoff | She has made her own pattern from the app |

## Testing

1. **Automated checks:** stitch counts are whole numbers, left and right match, repeated runs give the same result, and the sleeve cap fits the armhole.
2. **Comparison:** finished measurements against both printouts, kept on Taresa’s computer.
3. **Knitted checks:** swatches, plus small trials of the neckline and sleeve cap shaping.
4. **User check:** Taresa’s mom reads the draft printout.

Swatches and trials do not prove a whole sweater fits. A full test sweater is unlikely to be finished by February 25.

## AI prototype: place a note in a pattern

**Question it answers:** can AI turn “I stopped partway through the second repeat, on the row with the twists” into the right section, row and repeat?

**Start:** January 20, only if the crew neck passes. Otherwise it waits.

**Build:**

1. One short original sample pattern with sections, numbered rows and repeats.
2. A typed note goes in; the AI returns a section, row and repeat.
3. The knitter confirms or corrects it. Nothing moves without confirmation.
4. An unclear note gets a question back instead of a guess.
5. Speech input is added after typed notes work.

**Proposed pass bar:** 20 test notes written before building, at least 17 placed correctly or met with a sensible question.

**Limits:** separate from the version one app, no more than about 3 hours a week, and dropped first if the schedule slips. It needs a paid AI service, so Taresa approves the cost first.

## Risks

| Risk | Response |
| --- | --- |
| Printouts arrive late | Ask now; build from standard sweater drafting methods meanwhile |
| Sweater Wizard no longer runs | Use old printouts, and ask Mom to approve measurements directly |
| Its formulas are unknown | Compare finished measurements, not exact counts |
| V-neck adds shaping and testing | Crew neck first; V-neck has its own date |
| Little time to knit | Trial only the risky shaping |

## Confirmed

- Taresa’s mom works from paper, so printing matters more than phone layout.

## Assumptions to confirm

- Taresa or her mom knits the swatches and trials.
- Measurements are in inches.
