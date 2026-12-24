# Sweater pattern app product brief

Dec 23, 2026 · @Taresa

## Overview

An app that creates sweater patterns from a person’s measurements and keeps the knitter’s place as they work. The first milestone is a Sweater Wizard replacement for Taresa’s mom by February 25, 2027. Later, it will be shared with friends, with the goal of competing with existing tools.

**Problem:** Cable and lace patterns take a lot of tracking, and it is easy to lose your place.

**Audience (proposed):** Knitters who want a custom fit and enjoy cables and lace, including people returning to knitting.

## Market and differentiators

Custom sweater generators already exist, so the app needs to win on the knitting experience.

| Tool | What it offers | Gap or concern |
| --- | --- | --- |
| [KnitsThatFit](https://apps.apple.com/us/app/knitsthatfit-sweaters-premium/id1051125077) | Custom pullovers and cardigans, including set-in sleeves | A reviewer found the interface tricky |
| [CustomFit](https://www.ravelry.com/patterns/library/customfit) | Patterns from gauge and body measurements, set-in sleeves | Listed as discontinued |
| [KnitFit](https://apps.apple.com/us/app/knitfit/id1527557415) | Custom sizing and project library | Reviews cite usability and login problems |
| [Knittable](https://www.knittable.com/en/patterns/sweater/) | Custom raglan sweaters | Raglan alone would not set us apart |
| [knitCompanion](https://www.knitcompanion.com/) | Row tracking, recorded audio notes, voice commands on Apple | Tracks patterns rather than fitting sweaters |
| [InterTwined](https://www.tryintertwined.com/) | Imports a PDF pattern; "Next row" voice command | Does not generate patterns |
| [Knit Impression](https://www.knitimpression.com/) | Free personalized pattern from body measurements and gauge | One top-down seamless style; not tried ([Ravelry research](research/ravelry-free-sweaters.md)) |

**Proposed differentiator: say where you are in your own words, and the app finds the spot.** The knitter says where they stopped or what went wrong. AI finds the section, row and repeat, and the knitter confirms it. Voice row commands and audio notes already exist. A search on December 23, 2026 found no app that places a spoken note in the pattern, but the apps were not installed or tried.

## First version (proposed)

The first version is a web app for a plain set-in sleeve pullover with a crew or V-neck. See the [version one plan](version-one-plan.md). It is a Sweater Wizard replacement for Taresa’s mom, not yet a competitive product: existing tools already make custom set-in sleeve sweaters. Cables and lace, which Taresa’s mom loves, come after version one.

1. Enter body measurements, ease and swatch gauge.
2. Generate printable written instructions and a dimensioned schematic.
3. By January 6: collect Sweater Wizard printouts and the inputs behind them.
4. By January 20: match a plain set-in sleeve sweater against those printouts.
5. By February 5: knit test swatches and check the fit calculations.
6. By February 18: fix problems and finish the printout.

Features for after version one are listed under Future enhancements.

## Future enhancements

| Enhancement | Notes |
| --- | --- |
| Cable and lace panels | First priority for Taresa’s mom |
| Place tracking and spoken notes | AI matches a note to a row and the knitter confirms |
| Photo try-on | Knitter sees themselves in the planned sweater; illustrates the look, not the exact fit |
| Live preview | Drawing updates as fit and length change |
| Recalculation mid-project | Adjusts for a new gauge or length |
| More styles and panels | Raglan, cardigans |
| Sharing with friends | Needed before competing with other tools |

## Parity roadmap

What popular tools offer that the list above does not yet cover in full. All of it comes after version one, and cables and lace stay the first priority.

| Order | Feature | Seen in | Why |
| --- | --- | --- | --- |
| 1 | Keep the screen awake on phones and tablets (with an on/off switch) | Not checked | The knitter can read the pattern without touching the screen |
| 1 | Saved measurements and patterns | CustomFit (discontinued), KnitFit | Avoids re-entering or losing entries |
| 1 | Centimeters and standard sizes | KnitsThatFit | Friends will need them |
| 2 | Row counter, place marker and reminders | knitCompanion | Spoken notes build on this |
| 2 | Voice “next” and “back” | knitCompanion, InterTwined (“next” only) | Expected alongside spoken notes |
| 3 | Raglan, drop shoulder, cardigan and vest | KnitsThatFit, Knittable (raglan only), CustomFit (discontinued) | More styles |
| 3 | Top-down and in-the-round construction | KnitsThatFit | Knitter preference |
| 3 | Waist and hip shaping | KnitsThatFit (takes these measurements) | Better custom fit |
| Later | PDF pattern import | knitCompanion, InterTwined | Large job and a different product |

A social feed and native phone apps are left out for now.

### Online designs and Ravelry (later)

| Feature | Notes |
| --- | --- |
| Save designs online | Needs user accounts; builds on saved measurements and patterns |
| Share designs | The owner chooses who can see a design; body measurements stay private unless the owner includes them |
| Convert to standard sizes | Turns a personal pattern into XS, S, M, L and XL (called grading), using a published body measurement chart rather than the author’s own measurements. Each size needs its fit and stitch repeats checked |
| Ravelry-ready export | A complete, standard knitting pattern that the author publishes on Ravelry. The app does not upload it. Sales and test knitters are the author’s responsibility |
| Edit a pattern | The author describes a change or fix in plain language. AI proposes the edit, the author sees what changes and confirms, and the counts are rechecked |
| Learn from edits | With the author’s permission, edits are collected and reviewed. Recurring fixes become changes to the formulas or wording, which must pass tests before release |

**Standards source:** [The Knitting Guild Association (TKGA)](https://tkga.org/) is the primary source for pattern components. Its public material used here is a [sample pattern](https://tkga.org/wp-content/uploads/2017/01/Sample%20Pattern%20format%20for%20website.pdf), [How to Read a Knitting Pattern](https://tkga.org/wp-content/uploads/2019/03/How%20to%20Read%20a%20Knitting%20Pattern.pdf) and [Schematics](https://tkga.org/wp-content/uploads/issue_archives/2023/Spring/DE_STID_Schematics_Final_upload.pdf). These are guidance and examples, not one formal standard.

**A Ravelry-ready pattern includes, in this order:**

1. Name, designer, yarn weight and skill level ([Craft Yarn Council criteria](https://www.craftyarncouncil.com/standards), which TKGA points to)
2. Sizes, written as XS (S, M, L, XL), and finished measurements with ease
3. Materials: yarn, amount for each size, needles and notions
4. Gauge, naming the stitch pattern it was measured in
5. Abbreviations and stitch patterns, with charts when used
6. Instructions for each piece, then finishing
7. Schematics drawn to scale

**Schematic rules from TKGA:** take measurements from the final stitch counts, including seam (selvedge) stitches on flat pieces. Show body width, cross back, back neck width, shoulder width, length to underarm, armhole length, overall length, cuff width, upper arm width and sleeve length. If a pattern gives inches and centimeters, carry both throughout.

**Our additions, not from TKGA:** photo, description, copyright and usage terms, and version number and date.

The app does not change its own formulas automatically. One author’s fix may be a personal preference or a mistake, and the same inputs must keep giving the same pattern within a version.

## Risks, open questions and next steps

The biggest risk is that custom sizing breaks cable and lace repeats or changes the fit. Each panel needs a knitted test before sharing.

**Open questions**

- What is the app called?
- Which cable and lace panels does Taresa’s mom like best?
- Should spoken audio be saved, or only the text?
- Will it be free for friends, and how might it earn money later?

**Next steps**

- [ ] Try Knittable, KnitsThatFit and knitCompanion
- [ ] Ask knitting friends where they lose their place
- [ ] Confirm Taresa’s mom’s copy of Sweater Wizard still opens and prints ([Ravelry lists it as discontinued](https://api.ravelry.com/patterns/library/sweater-wizard))
- [ ] Collect Sweater Wizard printouts and settings
- [x] Create the GitHub repo and add this brief
