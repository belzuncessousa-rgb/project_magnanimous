# Compass coverage

Choices that move Lara's compass, per axis and direction (plus / minus), per chapter, for the whole game. The table is generated: run `node tools/compass-coverage.mjs` from the repository root after each scene batch (author direction D5, `_MERGED-PROPOSAL.md`). A choice is a numbered option carrying a token such as `[+1 ECON]`; a scene's chapter is the calendar slot that lists it, otherwise its front matter. Programmes also move the compass once when they start (`content/ministries.json`: transfers and basic schooling +1 WELF, public health and domestic monitoring STRUCT, the Ballistics Institute and the border staff +1 FORCE, the border staff +1 IDEN); those are not in the table.

Last regenerated after chapters 1 to 3.1 of the skeleton pass (2026-12-01). Turns 3.2 and 3.3 were not rewritten in that batch.

<!-- table:start -->
| Chapter | ECON + / - | WELF + / - | IDEN + / - | FORCE + / - | STRUCT + / - | RELIG + / - | Scenes |
|---|---|---|---|---|---|---|---|
| unslotted | 2 / 1 | 6 / 3 | 0 / 4 | 9 / 4 | 7 / 2 | 2 / 0 | 12 |
| 1 | 3 / 1 | 3 / 2 | 3 / 2 | 3 / 4 | 4 / 4 | 1 / 0 | 7 |
| 2 | 0 / 5 | 1 / 3 | 2 / 2 | 2 / 0 | 1 / 0 | 0 / 0 | 6 |
| 3 | 6 / 9 | 1 / 2 | 8 / 6 | 3 / 2 | 4 / 2 | 3 / 3 | 19 |
| 4 | 2 / 8 | 3 / 2 | 8 / 8 | 5 / 4 | 5 / 9 | 4 / 3 | 13 |
| 5 | 0 / 7 | 5 / 1 | 4 / 6 | 3 / 0 | 2 / 3 | 1 / 2 | 9 |
| 6 | 14 / 19 | 7 / 4 | 4 / 3 | 7 / 3 | 1 / 2 | 3 / 2 | 16 |
| 7 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 1 / 1 | 1 |
| 8 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 |
| **Total** | 27 / 50 | 26 / 17 | 29 / 31 | 32 / 17 | 24 / 22 | 15 / 11 | 83 |
<!-- table:end -->

## What is still thin after this batch

**RELIG** now has one real decision before chapter 4 (`party-communion-therecio`, 3.1: both directions), beside the greeting of the address and the pastor's photograph at 3.2 (`p2-celia`, still only the plus side; the planned `-1 RELIG` on "please don't" is not yet written). It stays the thinnest axis and has nothing from chapter 5 on until `party-fff-donations`, the vigil and `party-fff-baal` are built.

**FORCE** gained marks at 1.2 (disbanding the Guard), 2.1 (public arrests) and 2.3 (the courts' front on the cartels). The cartel truce at 3.3 (`term-cartel-truce`), which is the natural FORCE decision of chapter 3, is not built yet.

**Chapters 5, 7 and 8** still have almost nothing, as measured before this pass; the taper the author asked for needs chapters 4 and 5 filled first.

**Choices deliberately left unmarked.** Four options that are political were left without a token because they are the answers the calibrated route tests take by default, and one compass point on them moves measured results (the first budget vote at 2.2, the count on Lessa's motion at 4.1, the election fairness test, the operating-form comparison). They should be marked when those counts are next calibrated:

| Scene | Option | Mark it should carry |
|---|---|---|
| `p1-health-briefing` | "Nobody in Mognagna will go hungry while I'm in office." | +1 WELF |
| `p1-great-project` | "Finish the housing and sanitation works." | +1 WELF |
| `p3-marco` | Temporary housing; free meals | +1 WELF each |
| `p1-treasury-briefing`, `p1-avros-bench` | telling the public; published or refused amendments | STRUCT, both directions (weak case; may stay unmarked) |

The measured slack is about one point: a single extra WELF point on the default route passes every test, a second one takes three votes from Lessa's motion at 4.1.
