# Compass coverage

Choices that move Lara's compass, per axis and direction (plus / minus), per chapter, for the whole game. The table is generated: run `node tools/compass-coverage.mjs` from the repository root after each scene batch (author direction D5, `_MERGED-PROPOSAL.md`). A choice is a numbered option carrying a token such as `[+1 ECON]`; a scene's chapter is the calendar slot that lists it, otherwise its front matter. Programmes also move the compass once when they start (`content/ministries.json`: transfers and basic schooling +1 WELF, public health and domestic monitoring STRUCT, the Ballistics Institute and the border staff +1 FORCE, the border staff +1 IDEN); those are not in the table.

Last regenerated at the end of the skeleton pass, with all eight chapters written (2026-12-01). "unslotted" rows are crisis scenes and floating scenes, which have no fixed chapter.

<!-- table:start -->
| Chapter | ECON + / - | WELF + / - | IDEN + / - | FORCE + / - | STRUCT + / - | RELIG + / - | Scenes |
|---|---|---|---|---|---|---|---|
| unslotted | 2 / 1 | 5 / 3 | 2 / 6 | 11 / 4 | 7 / 2 | 2 / 0 | 13 |
| 1 | 3 / 1 | 3 / 2 | 3 / 2 | 3 / 4 | 4 / 4 | 1 / 0 | 7 |
| 2 | 0 / 5 | 1 / 3 | 2 / 2 | 2 / 0 | 1 / 0 | 0 / 0 | 6 |
| 3 | 6 / 9 | 1 / 2 | 8 / 6 | 3 / 2 | 4 / 3 | 3 / 3 | 20 |
| 4 | 3 / 9 | 3 / 2 | 8 / 8 | 5 / 4 | 5 / 9 | 4 / 3 | 13 |
| 5 | 0 / 7 | 6 / 2 | 4 / 6 | 3 / 0 | 2 / 7 | 1 / 2 | 10 |
| 6 | 15 / 20 | 7 / 5 | 4 / 3 | 7 / 3 | 2 / 3 | 3 / 2 | 17 |
| 7 | 0 / 3 | 5 / 0 | 3 / 2 | 1 / 0 | 1 / 1 | 1 / 1 | 5 |
| 8 | 0 / 1 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 1 |
| **Total** | 29 / 56 | 31 / 19 | 34 / 35 | 35 / 17 | 26 / 29 | 15 / 11 | 92 |
<!-- table:end -->

## Reading the table at the end of the pass

**The gaps the author named are filled.** Chapters 4 and 5 now move every axis. RELIG went from 4 / 2 to 15 / 11 (the cathedral lunch, Celia's pastor, the Tabernacle's centre and visit, the donations bill, the vigil, Pastor Baal, the curriculum). FORCE went from 7 / 4 to 33 / 17 (the security cabinet at 3.3, the officers' warning, the toll and the periphery post, the cartel war and the cartels' order, the barracks, the eviction).

**The taper.** Chapter 7 has a few closing decisions (the wage floor, the Fund's sale, the curriculum, the occupation) and chapter 8 none, as asked. Chapter 6 looks heavy on ECON only because each of the six round-two award scenes offers the same "who runs it" choice and one of them plays.

**Still thin.** Chapter 5 has no FORCE choice toward the civil side and little RELIG in its scheduled scenes: both live in the crisis scenes that fire from 5.1 (the "unslotted" row), so a quiet government meets few of them. STRUCT has little after chapter 5.

**Choices deliberately left unmarked.** Five options that are political were left without a token because they are the answers the calibrated route tests take by default, and one compass point on them moves measured results (the first budget vote at 2.2, the count on Lessa's motion at 4.1, the election fairness test, the operating-form comparison). They should be marked when those counts are next calibrated:

| Scene | Option | Mark it should carry |
|---|---|---|
| `p1-health-briefing` | "Nobody in Mognagna will go hungry while I'm in office." | +1 WELF |
| `p1-great-project` | "Finish the housing and sanitation works." | +1 WELF |
| `p3-marco` | Temporary housing; free meals | +1 WELF each |
| `p2-dry-season` | the federal drought programme | +1 WELF |
| `p2-reform-push`, `term-lessa-return`, `term-tekoku`, `region-ibira-landing`, `term-project-second` | conceding retention; every option of the second reading; "keep the offices open"; the landing options; domestic financing | STRUCT, IDEN or ECON as the scene notes say |
| `p1-treasury-briefing`, `p1-avros-bench` | telling the public; published or refused amendments | STRUCT, both directions (weak case; may stay unmarked) |

The measured slack is about one point: a single extra WELF point on the default route passes every test, a second one takes three votes from Lessa's motion at 4.1.
