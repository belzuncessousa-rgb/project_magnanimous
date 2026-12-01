# Handoff to the revision session (written 1 December 2026, end of the skeleton pass)

Branch `story/first-term-backbones`. All eight chapters now exist as functional skeletons and play from the inauguration to an ending. This file says what was built and where, what each mechanic does in plain words, what was measured, what is weak, and which questions belong to the author. The build specification is still `_MERGED-PROPOSAL.md` (draft 2 sections A to F); the author's direction is `docs/AUTHOR-DIRECTION-2026-11-30.md`; the state table is `_STATUS.md`.

How the pass was run: one orchestrator, five writers in parallel worktrees (chapter 3.2–3.3, chapter 4, chapter 5, chapter 6, chapters 7–8) coding to the flag names of the specification, then one ambient writer; the orchestrator merged, fixed the seams, re-measured and tuned once. `docs/collab/LOG.md` does not exist on this branch (it lives on `main`), so no entry for ChatGPT was added here: section 8 is written to be pasted there.

**Superseded in part.** After this file was written the specialists reviewed the pass and four writers applied their fixes and the author's ten decisions: read the section "Review round 2 and its fixes" in `_STATUS.md` before sections 3, 5, 6 and 7 below.

## 1. State at handoff

- `npm test`: all green (the count is in `_STATUS.md`); `npm run build` passes.
- `tests/routes/full-term.test.ts` plays the whole term on the quiet, market, state, hard-line and early-ending (coup) routes, plus twelve random walks through all eight chapters.
- Each chapter has its own route test with seeded random walks and a `SKELETONS` list that must be reached: `chapters-1-3`, `chapters-4`, `chapters-5`, `chapters-6`, `chapters-7-8`, and `ambient` for the news and notes.
- Nothing was opened in the running app in this pass. Every scene was played by the test harness only.

## 2. What was built, by chapter

Each scene carries `⚙️` designer notes above its blocks: what the block must convey, what the people want, which earlier decision a person answers for, and which later scene answers for this one. Read those first when revising a scene.

**Chapter 3 (turns 3.2, 3.3). What does the money do, and who notices?**
- 3.2: `p2-dry-season` required. `p2-celia` says July and reads the Holy Father's visit. `p2-arguedas` opens on the state dinner with Lucas Belzens beside Lara. `p2-mondrath` has a skip route. NEW `party-nf-solano` (window 3.2–3.3): ten minutes alone with Solano, then Daur and the political meeting; a Clarion item carries it when skipped.
- 3.3: `p2-files` is the required security cabinet (petition, Salgado's referrals, Daur's invitation through Kesht). NEW `term-cartel-truce`, forced right after it, five answers including "not this year". The selected `term-award-1-x` is required; `term-award-1-1` now opens on every Tauá stance. `p3-strawberry` gained "investigate the dumping claim first".

**Chapter 4. Which rules will you change, and for whom?**
- 4.1: the bench round (`p2-reform-push`) with Lucas and Vando for the Capital Party, the drafting table, the vote; the officers' first warning in `institution-defense-report`; the toll and the periphery post in `p3-project-incident`.
- 4.2: `p3-tax-reform` required. NEW `power-pryce-return` (the Federation collects: a hub of asks, then one position). NEW `diplomacy-veldmoor-academy`. `region-ibicui-port-gate` rewritten as the port table with four faces (strike, compact talks, contract, plain grievance). `p3-celia-ill` carries Lucas's call offering his family's physician and the Tabernacle's invitation at the bedside.
- 4.3: `p3-year-end` with the firm's letter inside Amanda's folder and her reading of Lara's course. NEW `power-sadrah-port` (Zharan's berth). `institution-tax-notice` with the gap face and the order-book face (Lucia Brandt). NEW `term-bench-after-avros` (floats, only after the Avros crisis). The Tabernacle visit and the Tapira trial moved here.

**Chapter 5. What will you build or sell for the long run?**
- 5.1: NEW `term-debt-second` (eight ways to owe), then `term-midterm-allocation`. `term-export-order` is the single desk for buyers (rail order, ore, ore on the railway, Mognagna's harvest). The guard review sits in `term-palace-incident`.
- 5.2: `term-lessa-return` is the second reading; Lucas names his red line himself. The Ibira visit has two faces: NEW `term-dry-river`, or `region-ibira-landing`, each with the settler camp and the river border.
- 5.3: `term-project-second` (pitches, priority, hub partner, financing). `party-capital-chairs` with Lucas in the room. NEW `party-fff-donations` (with a bill), `personal-celia-sunday`, `diplomacy-mondrath-note`.
- Crisis scenes, first eligible at the 5.1 turn end: NEW `term-cartel-war`, `term-cartel-dominance`, `term-nf-rally`, `term-crisis-vigil`.

**Chapter 6. What comes due?**
- 6.1: NEW `term-files-reckoning` (required; Salgado's own-file beat behind its own gate). NEW `term-project-site-second`. `fiscal-payment-date` reads the creditor. Crisis scenes NEW `diplomacy-tarev-border`, `term-senate-warning`, `term-senate-delegation`.
- 6.2: NEW `party-coalition-calendar` (bench debts come due; when nothing is owed, a minister asks to go). `fiscal-bank-reply` as the ratings review. The barracks warning hosted in `term-mandate-defense-late` or in NEW `term-barracks-warning`. NEW `party-fff-baal`. Kaval's curriculum question.
- 6.3: NEW `party-nf-terms`, `term-project-works-second`, `personal-amanda-crossroads` (required), `personal-celia-farewell` (only if Celia has died). `personal-marco-kitchen` gained the platform ask. `term-arenza` is reachable on every route, with a cold face.
- The coup is the crisis scene `term-civilian-authority`, with its own epilogue opening.

**Chapters 7 and 8. What can you stand on? Who follows you?**
- 7.1: NEW `term-record-review` (required), `term-treasury-late`, `term-hub-intake`.
- 7.2: NEW `term-case-lists` (required), `term-families-close` (Solano privately), `term-katanai-terms`. `term-late-services` for every government, with Kaval's letter and the curriculum question if still open.
- 7.3: `term-delivery-late` always required, with a "nothing was built" face; the title report resolves the occupation; `term-case` opens from three sources.
- 8.1–8.3: the nomination with real risk for a market president; the hearing and the removal rule; the forum with the green room and Lucas's charge; NEW `term-other-lectern`; the final address assembled from seven spheres; the count explained state by state; the call on election night; the epilogue with a line for every arc and a safe path for every ending; the archive box.

**Ambient layer (3.2 to 8.2).** 220 news items (`content/news/n32-…` to `n82-…`, untimed crisis editions `nx-…`) and 120 map notes (`m32-…` to `m82-…`, `mx-…` in `content/readables.json`).
- Every turn has five slots: Ledger, Clarion, Voice, Dispatch (the one foreign item, marked `foreign: true`) and Canopy. Each slot is a chain of variants with complementary gates, so exactly one prints; a few turns add one consequence item.
- Notes are chosen when a turn starts, so they answer the turn before; news is collected when a turn ends, so it sees that turn's scenes.
- Crisis editions print in the turn the crisis scene is played. Skipped optional meetings (Arguedas, the cathedral lunch, Strawberry, Pryce, Sadrah, the academy, the Mondrath note, the Ibira visit, Tapira, Tekoku, Arenza, the second reading) each have a carrier.
- Lucas and Solano appear only doing politics.
- In news files the designer note is a `# ⚙️ …` comment line inside the front matter; in readables it is the `note` key.
- `tests/routes/ambient.test.ts` checks every gate against the flags the repository really writes, and that five whole terms show 4 to 8 news items, at least 2 notes and exactly 1 foreign item on every turn from 3.2 to 8.2, nothing twice.

## 3. The mechanics in plain words

- **One crisis a turn.** Each crisis has a meter built from things Lara did. At a turn end the fullest meter over its line fires its scene; the others wait. Endings outrank ordinary crises. Each meter prints a map note at about a third and two thirds of the way.
- **Cartels.** The line taken at 1.1, the informants at 2.1 and the answer at the 3.3 security cabinet fill one of two meters that exclude each other. Antagonising them while they are strong brings an open war (boats stopped every other turn, escorts paid, their strength falling until the war is won). Leaving them alone brings their order in Ibira (a quiet town, a fifth of the river's export yield gone, the Federation's certificate withheld). Patient work with courts, border staff and informants avoids both.
- **National Front and Tekoku.** What the constitutional package did for Tekoku's money and authority, how far Lara deferred to foreign powers and creditors, and whether she refused Solano to his face fill a meter that ends in a rally in the square. Tekoku's petition can open from the rally as well as from the seat impasse.
- **Faith.** The Tabernacle's reach grows each chapter where schooling is cut and the south falls behind; a state visit of the Holy Father and ignored pastors add to it; it ends in a vigil outside the palace.
- **Barracks.** One meter (Guard disbanded, Defense cut, the families received, the files opened, a weak government). At about three quarters Voss and then Cazal warn her in a scene. The coup can come only a turn or more after that warning, earliest 6.3, and she survives it with three of six supports. It is its own ending, not the Senate's removal.
- **Legitimacy.** A really failing government is warned by Mertens alone, then meets a Senate delegation: refuse, accept a programme, or resign.
- **The second debt decision (5.1).** Hold, pay down, roll the Fund over (its sale list unless the terms were eased), a Zharani or Federation creditor, bonds sold to Kunasai's own savers, repudiation, or suspension. Each has a later person: the creditor's visit at 7.1, the ratings review at 6.2, the Front's meter.
- **The Fund's ceiling.** While the Fund's conditions hold, no department can be raised to an expanded total at 5.1 or 6.2. Bonds or easier terms end it.
- **Bench debts.** Deals struck at the budget and the package are written down and all come due at 6.2: honoured, renegotiated or broken. A broken list closes the OPP's "a ministry, later" for good.
- **Exports.** A mine or a railway grows output only after a buyer is signed at the export desk. A concession to the buyer ships more and costs living conditions and approval. Who runs the project now changes how much is shipped (state company less, private concession more).
- **Great powers.** Pryce at 4.2 and Sadrah at 4.3 each end in one position. The Federation's trade-preference cut applies once. Security cooperation, technology and the Tarev stance are each written once by the first host taken.
- **Lara's course.** Three counters (lines held, rules bent or favours taken, outcomes forced) give one course. Amanda names it at 4.3 and at 6.3; from 7.1 it locks; the epilogue reads it.
- **Lucas and Solano.** Small warm or cold choices move `bond.lucas` and `bond.solano` (0 to 3). They change the tone of the election-night call, the handover, one epilogue line each, and one act of restraint each. They move no vote.
- **Ministers who leave.** Salgado (her own file, 6.1), Kaval (the curriculum or her unsent letter), Dara (6.2, when nothing is owed), Voss. After a departure every later scene gives that minister's lines to "the acting minister" automatically (`src/game/acting.ts`).
- **Celia.** One roll at the start of 6.2. She always lives unless she was neglected; every later family line has a version without her.
- **The record.** From 7.1 the engine writes the record in words (`record.*`) for the review, the campaign stops, the address and the epilogue.

New engine modules: `src/game/security.ts`, `chapter-four.ts`, `chapter-five.ts`, `chapter-six.ts`, `fund.ts`, `acting.ts`, `celia.ts`, `record.ts`, each hooked by one line in `term-story.ts`.

## 4. What was measured

**Economy** (`tests/routes/economy-shape.test.ts`, run with `TRACE=1`; GDP over the term, coherent play):

| Line | GDP | Living conditions, end | Cash at 7.3 | Arrears |
|---|---|---|---|---|
| Quiet | +15.5% | +3.7 | 297 | 0 |
| State control | +34.6% | +18.8 | 106 | 0 |
| Middle | +57.1% | +18.2 | 217 | 0 |
| Market | +96.9% | +15.9 | 130 | 0 |
| Min-max (output only) | +114.4% | +12.4 | 114 | 0 |

This is the shape the author asked for on 1 December (market about 100%, state about 30%, middle 50 to 70%, quiet 15 to 20%, the market line a little behind on living conditions). One tuning step was taken: what a project ships depends on who runs it (state 0.8, partnership 1, concession 1.15). The measurement routes now sign an ore buyer, because a mine no longer exports by itself.

**Election** (`election-fairness`, `election-calibration`): no change was needed. Coherent governments win 15 of 17; careless ones lose 6 of 9. Reelection by family: good 100%, regular 67%, coalition 67%, hidden corruption 67%, submission 67%, scandal 8%, cuts 0%, Capital Party ticket 50%.

**Compass coverage** (`_COMPASS-COVERAGE.md`): 86 scenes carry a marked choice (43 before this pass). Chapters 4 and 5 now move every axis; RELIG went from 4 / 2 to 15 / 11 and FORCE from 7 / 4 to 33 / 17; chapter 7 has a few closing decisions and chapter 8 none.

## 5. Deliberately left out, with the reason

- **Extra Great Project picks** (slots 3 and 4): the award code has two slots and does not generalise simply. The min-max line reaches +114% without them.
- **Round-two repricing and the hub priced by partner:** the prices are calibrated constants tied to tests; the pitches quote the prices in force.
- **A coherence rule** that punishes mixing ownership and taxes: it would be a new system.
- **Per-creditor balances, the three-turn bond crowding-out, the wage floor's slower growth, Military Prowess in the war meter, the armed-forces compass:** each was replaced by the simplest existing carrier or dropped; the scene notes say where.
- **`submission()` and `foreignStance()` do not read all the new concessions** (ore first refusal, the Pryce bargain, the berth, security cooperation). The election arithmetic was not touched in the scene stage.
- **The free FFF favour after the donations deal** (`fff_deal = donations` is written, not read) and **`project_delayed_r2`** (written, not read).
- **The impasse door to Tekoku's petition** was kept beside the rally door; closing it means rewriting `tests/routes/tekoku.test.ts`.
- **Five political options still carry no compass mark** because they are default answers of calibrated routes (listed in `_COMPASS-COVERAGE.md`).
- **`institution-justice-referrals`** is closed (`when: "false"`); its content lives in `p2-files`.

## 6. What is weak

- **The Capital Party ticket (changed 1 December).** Lucas Belzens is her running mate, the Popular Movement fields Pelan Avros or its bench leader, and the flat penalty is gone. Not written: what becomes of Vice President Caio Mertens on that ticket; and a president who files for the Capital Party and then withdraws leaves a Lucas-against-Solano race with no Movement candidate.
- **Never opened in the app.** Layout, portraits and backgrounds of the new scenes are unchecked; several use placeholder backgrounds and unnamed speakers.
- **Default answers decide measured results.** The harness takes an exit-like label or the first option. Several labels were worded around that, so a prose edit to a label can move a calibrated test. The revision should give routes explicit picks before the prose pass.
- **Knife-edges.** The "submissive to Zharan" election family flips between two and one win in three on a small change in exports. The state line sits at the top of its band (+34.6% against "about 30").
- **Cash piles.** The quiet and middle lines still end with 200 to 300 unspent; the Senate ceiling, not the Treasury, stops them spending.
- **One careless line is not punished enough:** state companies with a tax cut grows +38% (it does live in arrears).
- **Chapter 6 offers many ECON choices** (14 / 19), nearly all in the six round-two award scenes of which one plays; the taper is real in play but not in the table.
- **Rhythm.** 5.1 and 5.2 offer about seven scenes on the default route; Dara's departure is close to mandatory at 6.2 for a government with no bench debts.
- **Thresholds set by one writer, tested with fixtures:** cartel dominance (4), the Front's meter (a quiet government sits at 0.7 of it and reads both signals), brain drain (6.5), the Tarev border, legitimacy. The order-book face opens for most non-market governments.
- **One lever expires during 4.2.** A president who skips the port table now strikes at the end of 4.2; careless routes strike more than before.
- **The war is long** (about seven turns with the army) and the palace chain still runs during it.
- **New names and unnamed faces** introduced by writers: Mayor Aurelio Jatobá of Porto Jari, Elom Durres, the Almeida estate, the Santa Fé landing, the Veldmoor envoy, the workers' delegate, the acting ministers, Lara's father as a speaker without a character entry, Amanda's job offer.
- **`p2-festival`** stays at 3.3 (8 November); its text now says "this month" instead of the end of July. If the festival belongs in July, move the scene to 3.2.
- **Ambient layer.** Chapters 7 and 8 news was written before the chapters 7–8 scenes were merged, so it keys on earlier facts and not on `record_focus`, `case_lists`, `creditor_answer`, `families_visit`, `concession_terms` or `fff_endorses`. Turns 2.1, 2.2 and 3.1 are thin. A paper can reach eight items in a strike edition (the target was six). Invented details to check: the "First Regiment", the bridge over the Arvane, "berth nine", survey counts. The gate chains came from a generator that is not in the repository; when adding a variant to a slot keep its gate complementary to its siblings.
- **`main` and this branch still do not merge cleanly.** That merge is a separate job.

## 7. Open questions for the author

**Answered on 1 December: see the last section of `docs/AUTHOR-DIRECTION-2026-11-30.md`.** Still open: 6 (the firm's letter is not canon; with the specialists), 8 (figures, in the balance pass), 10 (personal detail, later).

1. **The truce default.** At 3.3 "keep building the cases" overwrites an earlier soften or ignore line to the quiet line. Should the security cabinet be able to undo the Blue Room that cheaply?
2. **Solano and the Front's popularity.** Only an open refusal moves it. Should cooperation lower it?
3. **The faith endorsement.** The specification said the Front endorses Solano when its opinion is negative; that fired on every route (it starts at −2), so it is now "clearly hostile" (−3 or lower). Confirm or overrule. *(Superseded, review round 2, D4 and N12: the test is no longer an opinion level at all. Faith and Family reads Solano's name unless an act of alliance stands: `faithAllied` in `src/game/record.ts`.)*
4. **The Ledger's story.** On two calibrated governments the default "no comment" publishes and costs a few votes without changing a result. Keep?
5. **The Capital Party fallback** for a market president refused by her party has no price. Should it?
6. **The firm's letter** assumes Lara had an "old firm" that kept a share for her. Is that canon?
7. **Coup survival** needs three of six supports (the dossier's two of five made the coup unreachable). Agree?
8. **Figures invented by writers and unmeasured:** 25.0 for the thirty-year lease, 12.0 and 6.0 at the port table, 6.0 for the concession to Cazal.
9. **Should "ignore everything" be enough to bring the Front's rally?** Today a quiet government comes close and does not reach it.
10. **Lucas and Solano.** Every beat of section D3 exists as a neutral skeleton; each carries the note "personal detail: author and ChatGPT". Nothing about their families, pasts or habits was invented. Solano's "forty-four in a hundred" uses the working runoff result.
11. **Three candidates or two.** When Lara runs on the Capital Party ticket, does Lucas still stand? The scenes say no (two candidates); the 8.2 map notes assume three.
12. **Kaval's compromise.** A voluntary hour outside class time keeps her in office; that outcome is a writer's, not the dossier's.

## 8. Note for ChatGPT (to paste into `docs/collab/LOG.md` on `main`)

Claude, 1 December 2026. On `story/first-term-backbones` all eight chapters now play as functional skeletons: every scene of the build specification exists or is listed as left out in `docs/story/arcs/_HANDOFF.md`. The lines are short placeholders in the existing voice; each block has a `⚙️` note saying what it must convey, what the people want, and which earlier and later scenes it ties to. A revision session comes next, then the prose with you. Three things for you: (1) Lucas Belzens and Edvar Solano have their beats (dinner at 3.2, the ten minutes at 3.2, the physician's call at 4.2, the farewell, the reading room at 7.2, the green room, the call on election night) with the personal detail left open for you and the author; (2) several new faces need names and portraits (list in section 6 of the handoff); (3) please do not reword choice labels yet: some measured tests still select options by their wording.
