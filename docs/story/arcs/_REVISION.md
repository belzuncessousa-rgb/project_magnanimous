# Revision pass: concision and connection (1–2 December 2026)

Branch `story/first-term-backbones`, from `aff6ad0` to the commit that adds this file. One session, no new systems except the one rule that merges scenes by meeting. What follows: what was cut or merged and why, what the game looks like on screen, the call made on each known item, the counts before and after, the measurements, what is still loose, and the questions that need the author.

## 1. In short

- The five routes of `tests/routes/full-term.test.ts` were played in the running app, before and after the changes. Each plays from the inauguration to its ending.
- 19 scenes were deleted (245 to 226 files). 35 scenes no longer have a stop of their own: they play inside the meeting they belong to.
- A whole term now has 92 to 106 stops on the map where it had 115 to 138. Chapters 5 to 8 have one to six stops a turn; chapters 2 to 4 lost a stop on most turns.
- Choice options in the scene files: 2088 to 2032.
- Economy, election and crisis measurements are unchanged, except the two that were changed on purpose (the extra Great Project order; the Senate's delegation).
- Tests now read frozen copies of the choice labels, so any label can be reworded in the prose pass.

## 2. What was cut or merged, and why

### Merged by meeting

The author's rule: merge scenes when the same people would be in the room at the same point in the story, even on different topics. Built as one front-matter line, `follows: <scene>` (`docs/SCENE-FORMAT.md`, "Meetings"). A scene that follows another has no marker of its own while that meeting is open in the same turn; it plays straight after it, with no return to the map. It keeps its own title, cast, flags and tests. When the meeting is not on the calendar that turn, the scene stands alone as before.

| Meeting (the stop on the map) | What now plays inside it | Why they belong together |
|---|---|---|
| The Treasury sitting of 5.1, `term-debt-second` | `term-midterm-allocation`, `fiscal-revised-estimate` (moved from 5.2), the ministers whose totals were raised | Fontes is in every one; it was three required stops and up to three optional ones |
| Kesht's office at 2.1, `p2-intelligence-briefing` | `p2-kesht` (the three names) | one visit to the same man in the same room; it is now ordered straight after the briefing |
| The Treasury sitting of 2.3, `term-debt` | `term-first-allocation`, then each minister's first instructions | Fontes brings the debt schedule and the green case together; up to five ministers came in as five more stops. 2.3 is one stop |
| The security cabinet of 3.3, `p2-files` | `term-cartel-truce` | the same four people; it was already forced to play next |
| The drafting table of 4.1, `term-pec-draft` | `term-pec-vote` | one sitting; "Back to the draft" still reopens both, once |
| The final green case of 6.2, `term-final-allocation` | each minister's late sitting | the same; 6.2 had up to nine stops |
| `term-budget-bargain` (2.2) | `term-budget-vote` | one afternoon in the Senate |
| `fiscal-accounts` (4.3) | `fiscal-relief-order` | the last page of the same accounts |
| `region-mognagna-route` (5.2) | `region-mognagna-relocation` | one water visit to Mognagna |
| `term-project-second` (5.3) | `region-taua-second-scope` | Marne is still at the model table |
| `term-final-forecast` (6.1) | `fiscal-payment-date` | Fontes brings the creditor's date with the forecast |
| `region-mognagna-land-register` (6.3) | `region-mognagna-arrivals` (moved from 6.2) | Porper's sitting; Mognagna had two separate stops in two turns |
| `term-archives` (5.1) | `institution-archive-search` | the request is filed where it is discussed |
| `region-ibicui-port-gate` | `region-ibicui-port-rota`, when both fall in the same turn | the rota is read at the port table |
| `diplomacy-arenza-delegation` (7.2) | `diplomacy-arenza-charter`, `diplomacy-vassel-terms` | one meeting with Aroun on the neighbours; three stops in the same turn before |
| `term-nomination` (8.1) | `term-public-record` | Livia reads the record as soon as the papers are filed |
| `term-final-address` (8.2) | `term-other-lectern`, `term-last-interview` | the rival's reply and the interview are the same evening |
| `term-election` (8.3) | `term-runoff`, `term-epilogue` | election night runs into the epilogue without the map |

Two merges were tried and undone because a rule depends on the order: the bank's answer (`fiscal-bank-reply`) must be heard before the final allocation, so it stays a stop of its own, and so does `fiscal-senate-correction`.

### Deleted

None of these was answered by a later scene, a person, a meter or the election. Each asked for a small administrative decision, late in the term, from an unnamed clerk.

| Deleted | What it was | What carries the thread now |
|---|---|---|
| `region-mognagna-coast`, `-coast-terms`, `region-mognagna-bookings` | a guesthouse lease on the Mognagna coast, in three steps from 6.2 to 7.2 | nothing: it had no arc; Mognagna's story is water and land titles |
| `region-ibira-visitors`, `-visitor-plan`, `-visitor-ledger` | a tourism programme in Ibira, in three steps from 7.2 to 8.1 | nothing: three new decisions in the last two chapters, read only by one line |
| `term-tapira-results`, `region-tapira-planting-estimate`, `region-tapira-monitoring` | three follow-ups to the Tapira drought of 5.2 | the drought decision comes back through Vando Trembolo at the chairs (5.3) and the cane cutter at the Tapira campaign stop |
| `term-tekoku-results` | the registry clerk a second time | `term-tekoku` and the library scenes |
| `region-mognagna-route-notice`, `region-ibira-landing-notice` | a notice posted after a visit | the title report (7.3) reads the route; the landing's decisions are read at the Ibira stop |
| `institution-tobacco-commencement`, `party-civic-midterm`, `party-capital-register` | notices with no choice at all | the news layer |
| `diplomacy-arenza-reply`, `diplomacy-arenza-customs` | a note and a customs pilot around the Arenza commission | `term-arenza` and the delegation scenes |
| `personal-amanda-diary` | a diary instruction from Amanda's office | the afternoon (7.3) and the epilogue; Amanda had four scenes in three turns |
| `fiscal-relief-review` (4.2) | Dara asking whether to bring a recommendation on the districts' second relief request | `fiscal-relief-order` (4.3), which now opens with Dara's three lines and asks the one real question: fund the food run, the food and the seed, or neither |

### Shortened

- `personal-amanda-office` (7.2) lost its diary question, which led only to the deleted diary scene, and now opens only when the afternoon of 7.3 can be asked for. On other routes Amanda's late scenes are the crossroads (6.3) and the epilogue.
- `term-project-second` (5.3) showed eleven options at once: six questions ("the mine first", "and the hub?") and five decisions. The six appraisals are now read out before the list, one pair of lines per project still on the table, and the list holds only the decision (at most seven options).

### Turn 5.2

It was the turn the handoff named (seven scenes on the default route). It now has five stops on the quiet route: the school term (required), the Mognagna water visit, the Ibira visit, Tapira and Tekoku. Its old required stop, Fontes's revised estimate, sits in the Treasury sitting of 5.1; the school term is required in its place, so the turn still cannot be ended untouched.

## 3. What the game looks like on screen

Played with `tools/app-walk/walk.js`, which clicks the same markers, dialogue buttons, vote, budget and debt screens a player clicks, following the same picks as the test routes. Results match the tests on all five routes: quiet, market and state re-elected, the hard line defeated by Solano, the early ending a coup at 7.1.

Found and fixed:
- **A turn that ended by itself.** At 1.3 the Great Project scene appears as soon as the required briefing is done, and finishing it ended the turn at once. Three optional scenes (Avros's bench, the Education briefing, Vila Tamarin) were lost without a word. The turn now ends by itself only when nothing else is on the map.
- **Two scenes with no backdrop at all** (`p2-intelligence-briefing`, `personal-amanda-afternoon`) now have one.

Found and not fixed (art and naming are the author's and ChatGPT's):
- **180 of 245 scenes used the "Presidential office" backdrop**, including every regional visit, the campaign stops and the landing at Porto Jari. On screen the room label says "Presidential office" while the text describes a pier. This is the largest gap between the text and what is seen.
- **45 speaker labels have no character entry**, so they show initials and no portrait: clerks, the Mayor of Porto Jari, the Envoy of Tarev, the Academy Envoy, Pastor Ezequiel, the campaign aide, the interviewer, and Lara's father, brother and sister. The nine placeholder people who speak have no portrait either, as expected.
- **Nineteen map pins are on the map before the inauguration speech**, among them "Katanaí watches the speech". Pins are chosen when a turn starts, so they cannot wait for a scene of the same turn.
- **Long lists and long scenes**: `p1-panorama` shows nine options at once, `term-pec-draft` seven, `term-nomination` up to eight (the cabinet list). `p1-first-night` runs to 76 blocks; `p1-blue-room`, `p1-lessa-visit` and `p1-planning-briefing` are the other long ones. All are chapter 1 scenes the author approved; none was touched.
- One label is longer than a line (`power-pryce-return`, the trade offer).
- No choice label carries a number, and no locked option was shown.

## 4. The known items: the call made on each

**An extra Great Project order.** The quarter rate is gone: an extra order gives its full outputs once it opens, as the author expected. Its limit is its cost. It costs twice the works' price, in cash, whoever runs it afterwards, and it is not offered to a Treasury that has drawn new debt (nobody lends for a file that was never tendered). Marne says so in one line. Measured:

| Min-max line | GDP over the term |
|---|---|
| no extra order | +115.1% |
| the late extra order (the hub beside the mine, at 6.3) | +122.7% |
| both extra orders, with Defense, Justice, Intelligence and the Chief of Staff's office unfunded all term | +156.5% |

The line a min-max player reaches while keeping a working government is +122.7%, inside the 120 to 135 asked for. The early extra order (the Tauá mine beside the railway at 4.1) is worth about forty points by itself and is all or nothing, so no price puts it inside the band: either it cannot be paid for, or it can and the line goes to about +156%. At twice the price it can be paid for only by a president who leaves four departments without money for the whole term. See question 1.

**Kaval's unsent letter.** It appears only when the Education total was cut. A government that inherited the total and simply funded no programme gets the ordinary school-term scene. She resigns over an act, not over an inherited number, and no longer leaves on most quiet terms.

**The Senate's delegation for a government that ignores everything.** It can now reach it. The crises a term has already met count toward the Senate's line: three or more weigh as much as a failed budget, five or more a little more again. Measured on the ignore-everything route: Mertens warns her alone at 7.1 and the delegation comes at 7.2; the default answer refuses and the term goes on to a defeat by Solano. An attentive government stays at zero; one or two crises change nothing.

**The hub gate.** The dumping inquiry no longer opens the technology hub. An inquiry into foreign prices gives the hub neither graduates nor a partner. It still takes half a point off the brain drain, and Works still reports its finding.

**The default order of the cabinet list.** Kept as built: the party of her own ticket is served last. It was tried first and undone. Served first, a list closed without a word broke an ally's promise outright (the OPP's list, the Front's pact); served last, it costs her own party one point, and her own party cannot leave the ticket.

**The other small items of the Nominees section**, left as built, with the reason:
- Kesht at Intelligence is not counted as a National Front claim. Counting it would add a fifth collision on a chair nobody asked the Front about.
- The three calls of 7.1 are served in the order the scene lists them, not the order she telephoned. The order she telephoned would need a new counter for one point of opinion.
- The Popular Movement asks for a chair only on its own ticket. On another ticket it is the opposition.
- A party that lost its chair gets no line at the forum. Election night and the epilogue already answer.

**Spare cash.** Not changed. A late extra order is now a real use for it: a quiet president with 300 in hand at 6.3 can order a project then.

## 5. Unblocking the prose

Route tests choose options by matching the wording of labels (some 660 choice lists are reached this way, and the harness's default answer also reads the wording). Instead of rewriting every route, the tests now read a frozen copy of the labels (`tests/fixtures/labels.json`), put in place before each test file by `tests/setup-labels.ts`. The game itself always shows the labels in the scene files.

- A label can be reworded freely. Checked: two labels that measured routes pick were reworded and the whole-term routes still passed.
- When a list gains or loses an option, or a beat is renamed, `tests/labels.test.ts` fails and names the list. `FREEZE_LABELS=1 npx vitest run tests/labels.test.ts` freezes the changed lists again and keeps the others.
- Not covered: a handful of tests read scene files as plain text, and many tests check spoken lines (`said(...)`). Rewording a spoken line that a test quotes will still fail that test; each failure names the line.

## 6. Counts before and after

Scene files: 245 to 226. Choice options in them: 2088 to 2032.

Stops on the map per turn, for a player who opens everything (a scene played inside another's meeting is not a stop):

| Turn | quiet | market | state | middle | hard line |
|---|---|---|---|---|---|
| 1.1 | 5 to 5 | 5 to 5 | 5 to 5 | 5 to 5 | 5 to 5 |
| 1.2 | 5 to 5 | 5 to 5 | 5 to 5 | 5 to 5 | 5 to 5 |
| 1.3 | 5 to 5 | 5 to 5 | 5 to 5 | 5 to 5 | 5 to 5 |
| 2.1 | 6 to 5 | 6 to 5 | 6 to 5 | 6 to 5 | 6 to 5 |
| 2.2 | 3 to 2 | 3 to 2 | 3 to 2 | 3 to 2 | 3 to 2 |
| 2.3 | 4 to 1 | 7 to 1 | 7 to 1 | 7 to 1 | 4 to 1 |
| 3.1 | 5 to 5 | 7 to 7 | 7 to 7 | 7 to 7 | 7 to 7 |
| 3.2 | 6 to 6 | 8 to 8 | 7 to 7 | 7 to 7 | 7 to 7 |
| 3.3 | 5 to 4 | 7 to 6 | 6 to 5 | 6 to 5 | 6 to 5 |
| 4.1 | 5 to 4 | 6 to 5 | 6 to 5 | 6 to 5 | 5 to 4 |
| 4.2 | 7 to 6 | 6 to 5 | 7 to 6 | 7 to 6 | 8 to 7 |
| 4.3 | 3 to 3 | 4 to 4 | 4 to 4 | 4 to 4 | 4 to 4 |
| 5.1 | 5 to 4 | 5 to 4 | 8 to 4 | 8 to 4 | 6 to 5 |
| 5.2 | 7 to 5 | 7 to 5 | 8 to 6 | 8 to 6 | 9 to 7 |
| 5.3 | 5 to 5 | 7 to 6 | 6 to 5 | 6 to 5 | 5 to 5 |
| 6.1 | 3 to 2 | 5 to 4 | 5 to 4 | 5 to 4 | 6 to 6 |
| 6.2 | 6 to 3 | 8 to 4 | 8 to 3 | 9 to 3 | 6 to 3 |
| 6.3 | 4 to 4 | 5 to 5 | 6 to 6 | 6 to 6 | 4 to 4 |
| 7.1 | 5 to 2 | 6 to 2 | 6 to 2 | 6 to 2 | 6 to 3 |
| 7.2 | 5 to 5 | 6 to 6 | 6 to 6 | 6 to 6 | 5 to 5 |
| 7.3 | 4 to 3 | 5 to 3 | 5 to 3 | 5 to 3 | 4 to 3 |
| 8.1 | 2 to 1 | 2 to 1 | 2 to 1 | 2 to 1 | 2 to 1 |
| 8.2 | 7 to 6 | 7 to 6 | 7 to 6 | 7 to 6 | 7 to 6 |
| 8.3 | 3 to 1 | 2 to 1 | 2 to 1 | 2 to 1 | 3 to 1 |
| Whole term | 115 to 92 | 134 to 105 | 137 to 104 | 138 to 104 | 128 to 106 |

Scenes actually played in the whole term: quiet 115 to 110, market 134 to 127, state 137 to 130. The larger fall in stops comes from meetings, not from lost content. The table can be printed again with `STOPS=<file> npx vitest run tests/routes/stops-per-turn.test.ts`.

Chapters 1 to 4 were thinned only by meeting: no approved scene was cut or shortened. Chapter 1 is untouched (its five required scenes at 1.1 teach the map between them, and the ministers of 1.2 and 1.3 are different rooms). 3.1, 3.2 and 4.2 (six to eight stops) are the busiest turns left; each stop there is a different person in a different place, so nothing more merges by meeting. Thinning them further means making scenes rarer or cutting approved text, which is the author's call (question 7).

## 7. Measurements

All from the end of the pass, with `TRACE=1`. "Before" is `_STATUS.md`, balance pass of 2 December.

**Economy** (`economy-shape.test.ts`): no row moved except the extra-order rows, which were changed on purpose.

| Line | GDP | Living conditions 4.3 / end | Cash at 7.3 | Arrears, end (peak) |
|---|---|---|---|---|
| quiet | +15.5% | +1.8 / +3.7 | 297 | 0 (0) |
| quiet, spending at the last windows | +18.6% | +1.8 / +5.6 | 143 | 0 (0) |
| state | +34.6% | +5.3 / +18.8 | 106 | 0 (0) |
| middle | +57.0% | +1.4 / +16.8 | 133 | 0 (0) |
| market | +96.9% | −0.6 / +15.9 | 130 | 0 (0) |
| careless: state companies and a tax cut | +38.4% | +5.5 / +15.0 | 0 | 254 (254) |
| careless: concessions, a tax rise, borrowing | +56.1% | +2.5 / +9.5 | 317 | 0 (0) |
| min-max | +115.1% | +2.4 / +12.5 | 114 | 0 (0) |
| min-max with the late extra order (new row) | +122.7% | +2.4 / +13.8 | 10 | 0 (0) |
| min-max with both extra orders, four departments unfunded (was +132.6% at a quarter rate) | +156.5% | +2.3 / +16.9 | 140 | 0 (0) |

**Election** (`election-calibration.test.ts`, `election-fairness.test.ts`): every family is where it was.

| Family | Re-elected | Target |
|---|---|---|
| good | 100% (24 of 24) | at least 90% |
| regular | 67% | 55 to 75% |
| coalition | 67% | 55 to 75% |
| hidden corruption | 67% | 55 to 75% |
| submission | 50% | 35 to 55% |
| Capital Party ticket | 50% | 40 to 60% |
| Vanguard, governed its way | 67% | 60 to 75% |
| Vanguard otherwise, cuts | 0% | low |
| scandal | 8% | low |
| austerity | 100% | accepted for now |

Fairness: coherent governments win 16 of 17, careless ones lose 6 of 9, Lara's share in the runoffs she wins is 50% to 62%, the campaign decides 4 of 25.

**Crises** (`crisis-neglect.test.ts`, `crisis-thresholds.test.ts`):

| Route | Crises met |
|---|---|
| ignore everything | strikes 3.1, impasse 4.1, the cartels' order 5.1, the square 5.3, the Strait 6.2, **the Senate's delegation 7.1 (new)**, the vigil 7.2, brain drain 8.1 |
| attentive middle | none |
| economy lines | quiet, state, middle none; market the strike at 3.1 |
| coherent governments | unchanged: brain drain on two, the impasse on five, the vigil on three, the square on one |
| Solano never met | the square at 5.1 (harness defaults) or 6.2 (quiet and middle lines) |

On the ignore-everything route the vigil moves from 7.1 to 7.2 and the brain drain from 7.3 to 8.1, because the delegation takes the turn at 7.1.

**Tests**: 77 files, 1157 passing, 4 skipped (three are tools run on request); build green.

## 8. One thread per arc

Checked from the scene lists and the designer notes, not by reading every line. An arc holds if one sentence says what it was about, one or two people carry it, and each decision comes back through a person.

| Arc | In one sentence | Who carries it | State |
|---|---|---|---|
| Cartels | What line does she take with the river, and what does it cost Ibira? | Kesht, Salgado | holds: 1.1, 2.1, 3.3, a war or an order from 5.1, the case lists at 7.2 |
| Files and the barracks | Does she open what the army did, and will the army let her? | Voss, Cazal, Rosa | holds: 1.2, 3.3, 6.1, the warning, the families at 7.2, the coup |
| Faith | The old church loses ground to the Tabernacle; whose side is the state on? | Baal, Muul, Celia, Kaval | holds; it has the most stops of any arc (eight) |
| National Front and Tekoku | Does the North get money and authority, or a rally? | Solano, Daur | holds; Tekoku's own scenes (the queue, the library) are administrative and sit beside the arc, not in it |
| The package | Whose votes count, and what did she owe to pass it? | Lessa, Lucas, Vando, Mertens | holds: 1.2, 4.1, 5.2, the debts at 6.2, the cabinet at 8.1 |
| Budget and debt | What will she pay to govern, and to whom does she owe it? | Fontes | holds, and is tighter: three Treasury sittings instead of ten stops |
| Great Projects | What does she build, who runs it, who buys? | Marne | holds; two mechanics for one idea (the rate and the price of an extra order) are now one |
| Labour | Who pays for the port, and does Marco stay a friend? | Marco, Sena | holds |
| Great powers | What does each power collect, and when? | Pryce, Sadrah | holds |
| Neighbours and the Strait | Does she keep the neighbours close enough to stay out of a war? | Aroun, Arguedas | holds, still long at the end: after `term-arenza` the delegation, the charter and Vassel's terms are one meeting at 7.2 and the accession is one at 7.3, but each still asks a new decision (question 6) |
| Education and technology | Do Tekoku's graduates have a reason to stay? | Kaval, Works | holds; Kaval's two ways of leaving (the curriculum, the letter) now each follow an act |
| Corruption | What does she take, and who finds out? | Avros, Salgado | holds |
| Personal | What does the office do to Celia, Amanda and Marco? | Celia, Amanda, Marco | holds; Amanda's office and afternoon now appear only on the route that leads to the afternoon |
| Mognagna water and land | Who holds the keys to the water, and whose name is on the land? | Porper | holds, but long: five stops from 3.2 to 7.3 |

## 9. Still loose

- 7.2 (five to six stops) and 8.2 (six) are the busiest late turns. At 7.2 the stops are five different rooms (the case lists, the families, the port terms, Celia's kitchen, the ministers).
- A government that leaves Defense, Justice, Intelligence and the Chief of Staff's office unfunded for the whole term is re-elected with 66% on the min-max line and meets only the strike. The barracks meter does not reach its warning from a Defense cut alone on default answers. Not retuned (question 2). *(Superseded by section 11: that government is now warned by the officers at 6.3 and re-elected with 62%.)*
- The readers of a few flags written by scenes that stayed are now gone with the scenes that read them (`amanda_diary_instruction`, `planting_report`, `ibira_landing_notice`); the flags are harmless.
- The ambient layer was not re-read. Two news items carry designer notes that name deleted scenes (`n71-canopy-planting`, `n61-canopy-built-mine`); their gates do not depend on them.
- `main` was not touched.

## 10. Questions for the author

Each is about something the player sees.

1. **How high should the very top of the economy be?** A player who wants a second Great Project in the first round (the mine beside the railway, a year into the term) now has to find twice its price in cash. The only way to have that much so early is to leave four ministries with no money for the whole term. A player who does that ends the term with the economy grown by about 156%, against about 123% for the best a player can do with every ministry working and about 100% for a good market government. Is 156% acceptable as the prize for gutting the state, or should the first-round extra project not exist at all, leaving only the late one? **Answered, 2 December 2026: 156% is acceptable as the price of leaving those ministries with nothing. Nothing changed.**

2. **Should leaving the security ministries without money be dangerous by itself?** Today a president can give Defense, Justice and Intelligence nothing for four years, answer every scene politely, and finish the term re-elected, with no warning from the generals and one strike. The coup needs more than the cut: the Guard disbanded, the families received, the files opened. Should four years of an unfunded army be enough for the officers' warning, or is it right that the coup always needs an act against them? **Answered, 2 December 2026: yes, but mildly; see section 11.**

3. **Every regional scene is shown in the Presidential office.** When Lara stands on the pier at Porto Jari or in a town hall in Mognagna, the screen shows her office and says "Presidential office". There are backdrops for a port office, a sertão town, a forest camp, a construction site and others, used by a handful of scenes. Should each regional scene be given the nearest backdrop that exists now, or wait for art made for it?

4. **The pins before the speech.** When the game opens, before the inauguration, the map already shows nineteen notes, six of them reactions to a speech that has not been given. Should the first turn open with an empty map and show them from the second turn?

5. **The Senate's delegation as the end of neglect.** A president who ignores everything now receives, at 7.1, a private warning from Mertens, and at 7.2 a delegation of senators asking her to resign, accept a programme or refuse. If she refuses, the term goes on. Is that the right last consequence of ignoring everything, or should the delegation stay reserved for a government that fought its own Senate?

6. **The late scenes with the neighbours.** In the last year of the term the player can still be asked to answer an Arenzan delegation, ratify a charter, set port terms with Vassel and consent to its accession. They are now two meetings with Aroun instead of four stops, but they are still four decisions, and by the author's rule those chapters should mostly show consequences. Should they be reduced to one decision, with the earlier choices read back?

7. **The busy turns of the second year.** In the autumn and winter of the first two years (3.1, 3.2, 4.2) the map offers six to eight meetings in one turn: the two great powers, the neighbour's state dinner, Celia, Mondrath, Solano, the drought, the Tabernacle's centre, the port. Each is a different person in a different place and most are scenes the author approved. Is that the right density for the middle of the game, or should some of these visits be offered only to the president whose earlier choices called for them?

## 11. Cutting the security ministries (author's ruling, 2 December 2026)

"Cut" is the bottom budget level, below the one every ministry starts at. A budget left alone triggers none of this, and every term is read while the level holds, so restoring a ministry takes its effect away. The author asked for mild penalties: a cut already costs loyalty, capacity and order every turn.

| Ministry | What the cut did before | What it does now |
|---|---|---|
| Defense | +2 on the barracks meter (warning at 4.5, coup at 6), with the falling opinion of the forces and Voss | unchanged |
| Intelligence | one attempt fewer survived; the cartels unwatched | also +1 on the barracks meter (nobody watches the officers' clubs). With order low in the capital's state (stability in Mognagna under 60; it starts at 65) and a weak government, an ordinary person gets too close to the President: the first attempt from chapter 5, always survived, and a second from chapter 7, after the final allocation of 6.2 where the service can be restored. The cartels are not needed for it |
| Intelligence at its full level | nothing on the meter | -1 on the barracks meter (she is told in time). The monitoring unit, whose brief already included the President's protection, now counts as the one safeguard of the palace chain |
| Justice | the cartels grow, order slips | also the government's corruption grows by one every four turns of the cut, and after four turns part of it can be seen (a new exposure source of 0.25, the size of the accountant's referral). Justice moves neither the barracks meter nor the palace chain |

The third link of the palace chain now states what it always assumed: it is the cartels' alone.

**Measured.** Tests: 78 files, 1161 passing, 4 skipped; build green. The economy table and the election of every measured line are unchanged except one:

| Line | Before | Now |
|---|---|---|
| min-max with both extra orders, Defense, Justice, Intelligence and the Chief of Staff's office cut all term (+156.5%) | re-elected with 66%, never warned by the officers | barracks meter 5.2 at 5.2, 5.7 at 6.3 (warned), 5.8 at 7.2, the last turn end at which the coup can come: 0.2 short of it. Corruption 4 at the end where it was 0, a quarter of it seen (1.5 points at the ballot). Re-elected with 62% |

So that president now hears the warning and survives it by a fifth of a point on polite answers: any one act against the army (the Guard disbanded, the registers opened, refusing Cazal) brings the coup, and conceding to Cazal or retiring him takes her clear. No attempt reaches her on that route: order in the capital's state stays above 60 there.

Not seen on screen: these rules were measured by the tests only. Tests: `tests/routes/security-funding.test.ts`.

For the prose pass: `term-palace-incident` and `term-palace-return` name nobody, so they serve both sources of an attempt; a note in the first says how to tell them apart if Kesht is to say which it was.

## 12. The economy pass: debt, unpaid bills, federalism, upkeep (author's direction of 30 November; built 2 December 2026)

The author asked for five things: a debt crisis; unpaid bills as a deep crisis; federalism inside the formulas; money that binds and inaction that costs; and all of it through the simulation (rest values and general rules reading simulated quantities), not through flat bonuses and flags. This section says what was built, what each route measured before and after, and why each expected table moved. Code: `src/core/fiscal.ts`, `src/core/arrears.ts`, `src/game/upkeep.ts`, `src/game/debt-crisis.ts`; every constant is in `src/core/tuning.ts` (`debt.meter`, `arrears`, `upkeep`, `federal`). Tests: `tests/routes/fiscal-rules.test.ts`. To print the tables: `sh tools/measure-fiscal.sh`.

### What the rules are now

**The debt meter.** One measure: of every 100 the Treasury receives in a turn, how many go to interest, at the terms the creditors signed. On inauguration day it is 11. Overdue bills count on it twice. Debt service against receipts was chosen over debt against output because it is the sentence Fontes already says, because a tax rise or a cheaper creditor moves it as they should, and because it falls by itself when the economy grows. Everything is counted per point above or below 11, with nothing felt inside a quarter of a point:

| What moves | Per point above 11 | Per point below 11 |
|---|---|---|
| The interest rate (risk premium) | +0.2% of the balance a turn, at most +0.8% | nothing |
| Approval rest value, every state | -1.5 (at most -12) | +0.4 (at most +1) |
| Stability rest value, every state (capital leaving) | -0.8 (at most -7) | +0.3 (at most +0.75) |
| The business sector's opinion rest value | -0.8 | +0.3 (at most +1) |
| Private investment (growth a turn) | -0.12% | +0.04% (at most +0.15%) |

Lenders stop at 2.5 points above: the debt screen offers only what stays under that, then nothing. At 3.5 points the debt crisis fires (`content/crises.json`, `debt_crisis`, scene `term-crisis-debt`, a skeleton with Fontes): approval -5 and order -4 in every state at once, business opinion -2, the ordinary crisis shock to output, and a downgrade the meter carries for the rest of the term (one more point; nobody lends). The answers are austerity, a rescue by the Fund on its whole list, a suspension, or nothing. The rating note prints before it.

**Borrowing gives no growth of its own.** The old rule (+0.035% a turn per 1% of the inherited debt borrowed in the last six turns) is removed. Borrowed money helps only through what it is spent on.

**The third-year options are priced through the meter.** Zharan's and the Federation's cheaper money lower it (their relief is a lower signed rate); a clean ledger lowers it; the Fund's surcharge raises it; a repudiation leaves 0.75 of a point on it for the rest of the term and a suspension 2.5 (while payments are suspended no interest is paid and the meter no longer counts the debt itself). After either, nobody lends.

**Unpaid bills.** The overdue balance grows by 4% a turn (late fees). Each payment missed is felt the same turn in every state (approval -12 and order -8 for a whole turn's receipts missed, in proportion). The balance as a share of a turn's receipts then holds every state's approval and order lower (-12 and -10 at a whole turn overdue), the unions' and the business sector's opinion lower, output lower (up to 1.5% a turn), and adds to the port's strike meter.

**Upkeep.** After her first signature, roads, schools, clinics and the services that keep order wear down where their department's total does not pay for keeping them. The increased total pays all of it; the inherited total leaves half unpaid, which wears an eighth as fast as a total cut to nothing. Output and living conditions follow through their own formulas. A security department cut to nothing keeps the author's ruling of 2 December (section 11) and adds nothing here.

**Federalism.** The finance clause and the authority clause are one parameter: how much is left to the states. Retention: each state keeps 0.5% of the domestic tax it yields (about 2.0 a turn for the Treasury at the start, more as the economy grows), and each state's own growth moves by its output per person against the nation's. Equalization: 0.25% of the take (about 1.0) goes to the states below the national figure, by how far below they are, and growth moves the other way. The flat 2.0 and 1.0, and the flat half point of living conditions a chapter in Mognagna and Ibira, are removed.

### Measured: the economy lines (`economy-shape.test.ts`)

| Line | GDP before → now | Living conditions, end | Cash at 7.3 | Unpaid at the end | Debt | Election before → now |
|---|---|---|---|---|---|---|
| quiet (inherited totals, spends nothing) | +15.5% → +15.6% | +3.7 → +2.7 | 297 → 298 | 0 → 0 | 1,174 → 1,174 | won, round 2 → won, round 2 (59%) |
| quiet, spending at the last windows | +18.6% → +19.3% | +5.6 → +5.1 | 143 → 143 | 0 → 0 | 1,174 → 1,174 | won → won, round 1 (51%) |
| state | +34.6% → +33.1% | +18.8 → +18.9 | 106 → 105 | 0 → 0 | 1,254 → 1,314 | won, 69% → won, 69% |
| middle | +57.0% → +61.0% | +16.8 → +17.5 | 133 → 139 | 0 → 0 | 1,114 → 1,114 | won, 68% → won, 69% |
| market | +96.9% → +99.5% | +15.9 → +16.3 | 130 → 130 | 0 → 0 | 1,174 → 1,174 | won, 66% → won, 67% |
| careless: state companies and a tax cut | +38.4% → +20.8% | +15.0 → +11.1 | 0 → 0 | 254 → 341 | 1,174 → 1,174 | **won, 60% → lost** in the second round (48%) |
| careless: concessions, a tax rise, borrowed spending | +60.4% → +56.6% | +10.1 → +10.0 | 317 → 271 | 0 → 0 | 1,350 → 1,350 | won, 73% → won, 74% |
| min-max | +115.1% → +117.6% | +12.5 → +12.0 | 114 → 110 | 0 → 0 | 1,186 → 1,186 | won, 63% → won, 64% |
| min-max with the late extra order | +122.7% → +122.8% | +13.8 → +13.3 | 10 → 34 | 0 → 0 | 1,186 → 1,186 | won → won (the sanitation works now, not the hub: the hub's price is out of reach) |
| min-max, both extra orders, four departments unfunded | +156.5% → +153.4% | +16.9 → +15.8 | 140 → 135 | 0 → 0 | 1,186 → 1,186 | won, 62% → won, 63% |

Why they moved. The coherent lines gain a little because the economy growing out of its debt now returns a little investment and order, and lose a little to upkeep where a department sits on its inherited total. The state line borrows 140 for the railway instead of 80 (its route was changed on purpose): without the growth a loan used to give by itself, 80 no longer left enough cash at 5.1 to sign the expanded services, and its receipts carry the larger loan under the inherited burden by the mid-term. The careless tax-cutter is the case the author described: it now loses. The one careless line that still wins is the one whose tax rise pays for its borrowing: its meter stays near the inherited share.

### Measured: three presidents and the debt

| President | Debt at the end | Meter, highest / end (points from 11) | GDP | Approval, order (change) | Election |
|---|---|---|---|---|---|
| holds the schedule | 1,174 | 0 / -1.5 | +15.6% | +2.4, +0.8 | won, second round |
| borrows the maximum and keeps it | 1,542 | +3.2 / +3.3 | -3.2% | -6.3, -5.5 | lost: not in the second round |
| borrows the maximum and spends it | 1,552 | +1.6 / +0.5 | +23.0% | +1.2, -0.6 | won, first round, 54% |
| pays down the maximum | 1,012 | 0 / -3.8 | +18.0% | +3.3, +1.6 | won, second round, 62% |

Before the pass the maximum borrower ended with +34.8% GDP against +16.7% for holding and a better election; paying down bought nothing a player could see.

### Measured: provision promised and not funded

| Government | Unpaid at the end | Meter, highest | GDP | Approval | Crises | Election |
|---|---|---|---|---|---|---|
| the largest ceiling, expanded services and works, paid from ordinary receipts | 0 | 0 | +37.0% | +4.5 | none | won, 64%; cash 25 at 7.3 |
| the same and a tax cut | 672 | +14.3 | -5.5% | -24.9 | strike 6.2, debt crisis 7.1, impasse 7.3 | lost |
| the same, a tax cut and every loan | 417 | +8.7 | +13.6% | -17.8 | debt crisis 7.2, strike 8.1 | lost |

Within four turns of the first unpaid bill approval is down four points or more in every one of them, and the bills are over 100.

### Measured: federalism, fifteen turns from 4.1 (against the same government under the inherited rules)

| State | Retention: its own output / living conditions | Retention with state authority | Equalization |
|---|---|---|---|
| Tapira (richest per person) | +4.8 points / +3.0 | +7.1 / +3.8 | -4.4 / -1.3 |
| Ibicuí | +1.9 / +0.9 | +2.6 / +1.1 | -1.7 / -0.4 |
| Tekoku | +0.3 / +0.1 | +0.4 / +0.2 | -0.3 / 0 |
| Mognagna | -2.9 / -1.2 | -4.3 / -1.3 | +3.1 / +2.4 |
| Ibira (poorest) | -2.6 / -1.2 | -4.1 / -1.3 | +3.3 / +2.5 |
| The country | +1.5 points of GDP | +2.2 | -1.3 |

### Measured: idle cash and the government that does not operate

- A balanced president who changes nothing great (keeps roads, clinics and schools from 2.3, raises the departments that keep order at the last window): cash between 64 and 113 all term, 97 at 7.3, +25.9% GDP, won in the first round. Every window takes what the turn leaves.
- The president who spends nothing still ends with 298. The rules do not take it from her; it costs her ten points of GDP and 2.7 of living conditions against the balanced one.
- A government that does not operate (no optional meeting, "not now" to everything): -15.9% GDP, eight crises, lost with 4%. With every department on its lowest total: -20.1%, a coup at 6.3. With no crisis at all, eighteen turns of every department cut: -4.2%, still falling; inherited totals +10.5%; increased totals +21.0%.

### Election suites

- `election-calibration`: good 100% → 83% (the four that now lose raise taxes, expand transfers and leave 260 in the Treasury); regular 67%, coalition 67%, hidden 67%, scandal 8%, cvStrong 67%, submission 50%, Capital Party 50%: unchanged; austerity 100% → 0% (a tax cut with Planning cut now loses, which was the known flaw).
- `election-fairness`: coherent governments win 16 of 17 (unchanged); careless ones lose 8 of 8, and G17 (borrow everything, cut taxes, fund every bench) ends in a coup before the vote.
- Routes changed on purpose, each with a comment where it is defined: G2, P3, P4 and the services half of the Capital Party family pay for their tax cut with the smaller state and the port authority sold (`institution-tax-notice`, 4.3), as the market line of the economy suite always did. Left unpaid, the same cut ends in overdue bills and a debt crisis. The min-max anchor of `gdp.test.ts` no longer borrows (+84.2%, band 70 to 140).
- Engineered crisis 1 (the market made to fail, then the orders): its route as first built now reaches the debt crisis at 6.3 and loses with a quarter of the vote. With the services and the works raised but not Justice and Defense, the bills are overdue when the Fund's man comes (36.0 at 7.1), no debt crisis fires, and she wins on the Vanguard's ticket in the second round with 55%. The route was changed to that. The door itself was not touched.
- `big-state.test.ts`: the state line that never goes to the port table now strikes at 5.1 (it held to 6.1 before): the loan for the railway weighs on approval in Ibicuí in its first year.

### Flat terms removed, and those that remain

Removed: the growth bonus for borrowing; the flat 2.0 / 1.0 a turn of the finance clause; the flat half point of living conditions a chapter in Mognagna and Ibira; the growth drag per billion overdue (now a share of receipts).

Remain, and why: the Fund's surcharge, the clean-ledger discount and the cheaper share refinanced at 5.1 are signed terms of a loan (and are now read by the meter); the downgrade, the repudiation and the suspension are events the meter carries as points; the seat schedule's half point a chapter in the states that lose weight belongs to the constitutional package (another writer's area); the approval answers at commencement are one-off shocks; the lean state's saving and the tiers' growth figures in `growth.ts` are settings of a decision, not consequences.

### Not verified

- Nothing was looked at on screen: the debt screen's two new lines, the ledger slip's sentences and the crisis scene were checked by the type checker, the build and the tests only.
- `term-pec-draft.md` still has Fontes say "about 2.0 billion less every turn" for retention. It is true at the start and grows with the economy; the file belongs to the other writer.
- Old saves get the designed 11% as their starting share on load; not played.
- The debt crisis scene is a skeleton; its lines are placeholders.

## 13. The simulation pass: consequences through rest values and inputs (author's direction of 2 December; built 2 to 3 December 2026)

The author's words: "The balancing did not use the system we made to actually represent decisions into numbers. That design was one of the strengths of our game and it is severely overlooked by flat bonuses and flags (that have places, but should affect scenes and choices mostly)." And on moving effects into rest values: "yes, but bear in mind that shocks can also exist."

The rule applied. A lasting consequence is a term of a rest value, or a general rule reading a simulated quantity. A one-off event is a shock that drifts back. Nothing adds to living conditions directly. Flags say what scenes show, unlock and remember. Code: `src/core/turn.ts`, `src/core/effects.ts`, `src/core/deterrence.ts`, `src/game/standing.ts`, `src/game/upkeep.ts`, `src/game/growth.ts`, `src/game/term.ts`, `src/game/security.ts`, `src/game/exports.ts`, `src/game/chapter-five.ts`, `src/game/term-story.ts`; every new constant is in `src/core/tuning.ts` or in the table of the module that owns it, with a comment in plain words. Tests: `tests/routes/simulation-rules.test.ts` (33 tests). The formulas are written out in `docs/gdd/05-mechanics-reference/indices/rest-values.md`, last section.

### What was built

**1. Living conditions by their formula.** The four inputs of the design stay (schooling, infrastructure, output per person, order). Two were added, because health and income support had nowhere honest to go: `health` (clinics, clean water, sanitation within reach) and `household` income (agreed wages, transfers, prices and charges), each worth a quarter of a point of living conditions per point, each starting at 50 in every state. Health also raises a state's output potential a little. Every flat amount of living conditions was removed and its cause moved to the input it changes:

| Cause | Before | Now |
|---|---|---|
| A Great Project opens | living conditions +1.5 to +2.5 in its state | infrastructure +3 everywhere it opens; the water: health +10 in Mognagna; sanitation: health +5 and household +3 in Ibicuí; the river network: infrastructure +4 more and household +3 in Ibira; jobs (mine, railway, water) are order that lasts; the hub adds a point of technology. The welcome (+2 approval) is a shock |
| Public health, transfers, the labour compact | living conditions +0.4, +0.6, +0.5 a turn | health +1.6, household +2.4, household +2 a turn (the same amounts through the formula); transfers also hold approval 2 higher in Mognagna and Ibira instead of +0.3 every turn |
| Who pays at the clinic and the school | a level of living conditions | a standing level of health (clinic) and household income (school fees), returned if the form changes back |
| A Health total below the upkeep | living conditions -0.25 a turn | health -1 a turn |
| The cartels' order | living conditions -0.5 a turn in two states, Ibira's output cut 10% at once, its order frozen | a standing condition that deepens for ten turns: Ibira's order rests 0.5 lower each turn, its infrastructure loses 0.5, households in Ibira and Ibicuí lose 1.2. Output falls because the inputs fall. If the order ends, order and income come back; the roads do not |
| A concession's export terms | living conditions -0.4 a turn everywhere | household income falls by what the extra shipping adds to national output (it leaves with the buyer), and order rests a little lower while the terms are kept. The lasting move of approval, 0.5 a turn, was already a rest-value term and stays |
| Suspending payments, repudiating, a bond issue | living conditions -2; output cut for good | one shock to output, and to order for a suspension; both come back. What lasts is on the debt meter, as before |
| Story results (the arrivals in Tekoku, the regional water, the seed) | living conditions -1, +2, +1 | health and household income |
| Growth from a tax cut | living conditions -0.2 per point | household income -0.8 per point (the same amount) |
| 25 scene tokens `[col ...]` | living conditions | health, household income or technology, by what the choice does |

No scene, programme or rule writes living conditions any more (a test checks it).

**2. Lasting effects in scenes.** 81 choices were re-marked. 40 regional tokens (33 approval, 7 order) and 116 party or sector opinion tokens became lasting; before, one regional token in 234 files was. The rule: a choice that signs, funds for the term, enacts, appoints, stations or breaks a promise is lasting (the Front's pact, a fund written into law, the wage package, the clinic boat every week, a police post, the lean state, the five-year rule for business, the coronel's pact, a lease of thirty years, the benches' list refused, a pact withdrawn). A speech, a visit, a scandal breaking, a one-off payment and a vote lost or won on the day stay reactions. Left as reactions on purpose: the emergency orders (they can fall in ninety days), the Senate's votes in chapters 2 and 3 (the schedule itself now carries the standing part), and filing for the Capital Party (the election already counts the Movement's grievance). No prose and no label changed.

**3. Budget totals, taxes and crises through the system.** A department total no longer carries a growth figure. Planning builds infrastructure, Education schooling, Health health: a little on the increased total, more on the expanded one; the inherited total wears them slowly, a total cut to nothing fast. Output follows its rest value. While bills are overdue, what is built and what programmes deliver is multiplied by the share really paid. The tax reform no longer adds growth by itself: it moves where business opinion rests (progressive -2, lower and simpler +5, loopholes -1; half when amended), and investment answers through confidence, whose reach was widened (up to +0.5% a turn, down to -0.45%). A crisis no longer takes 2% and then 0.3% a turn off output for good: on the day it shocks output (2%) and order (2 points) in every state, and both come back; what stays is one point of order and three quarters of a point of business opinion for each crisis the term has met. A strike nobody settled holds Ibicuí 4 points lower in order while it lasts.

**4. The constitution.** A seat schedule by output or by population, one vote per state and the finance clause keep the day's reaction (a shock, the same figures as before) and now also hold half of those figures on the approval and order rest values for as long as the clause is in force; a later schedule replaces what the earlier one held. The equal schedule confirmed has the reaction only. Presidential immunity holds the Civic Alliance's opinion one point lower. The half point of living conditions a chapter in the states that lose weight is now infrastructure (-0.5) and health (-1.4) a chapter, returned by a safeguard or by equalization.

**5. Dead ends.** `cultural_power`, `military_prowess`, `research` and `survival_bonus` are no longer written. Culture is the country's figure (`[nation culture ...]`: the culture fund +0.5 a turn, the festival's stage +2) and the neighbours' cultural drift reads it. Research is technology: the universities programme +0.1 a turn, the military institute +0.05, the hub +1 on opening, either power's technical package +1; each point raises every state's output potential by 1%. The epilogue says whether the schools are better or worse than she found them. Strength deters: the Defense total builds or runs down the armed forces (+0.15 a turn increased, +0.4 expanded, -0.5 cut), the institute adds 0.3, and each neighbour's aggressiveness rests lower or higher by 0.3 per point gained or lost. The Strait's meter reads that instead of counting an expanded Defense total as a provocation: ten turns of it take about 1.2 off the meter where it used to add 1; ten turns of a Defense total cut to nothing add 1.5. `survival_bonus` was removed: the palace chain already counts the strengthened courts.

### The austerity family (item 6)

Measured on the starting commit and turn by turn: the president who cuts Planning to nothing and lowers taxes had 186 in the Treasury, no unpaid bill and a debt meter below the inherited share. She lost because her economy stood still for a year. A Planning total cut to nothing was charged twice: once as a growth figure of its own (-0.25% a turn) and once more as the wear the economy pass had just added (roads losing 0.4 a turn, about -0.3% a turn). Growth ended at +6.0% with living conditions flat, she came third in the first round, and a vigil in the last chapter took another 2%. It was an artefact of two rules for one cause, not a judgement on austerity. With the growth figure gone the same president grows +11.7%, living conditions +0.7, and wins the second round with 53% in six of the family's twelve routes (0 of 12 before; 12 of 12 before the economy pass; the calibration's own target for this family is one in four). Her roads still rot: Ibira ends with half the infrastructure it had.

The four "good" governments that lost narrowly were the ones that raise taxes, expand transfers and leave about 260 unspent: +6.9% growth. They now win with 50 to 52%, because the increased Health and Education totals they sign build health and schooling. The family is 24 of 24.

### Measured: the economy lines (`economy-shape.test.ts`), before → now

| Line | GDP | Living conditions, end | Cash at 7.3 | Debt | Election |
|---|---|---|---|---|---|
| quiet (spends nothing) | +15.6% → +15.7% | +2.7 → +2.7 | 298 → 297 | 1,174 | won, round 2, 59% → 60% |
| quiet, spending at the last windows | +19.3% → +18.0% | +5.1 → +6.5 | 143 → 142 | 1,174 | won, round 1, 51% → 53% |
| state | +33.1% → +33.0% | +18.9 → +24.1 | 105 → 102 | 1,314 | won, 69% → 72% |
| middle | +61.0% → +60.2% | +17.5 → +22.6 | 139 → 130 | 1,114 | won, 69% → 71% |
| market | +99.5% → +96.8% | +16.3 → +19.8 | 130 → 129 | 1,174 | won, 67% → 70% |
| careless: state companies and a tax cut | +20.8% → +19.2% | +11.1 → +13.0 | 0 → 0; unpaid 341 → 344 | 1,174 | lost, 48% → lost, 49% |
| careless: concessions, a tax rise, borrowed spending | +56.6% → +51.0% | +10.0 → +15.4 | 271 → 247 | 1,350 | won, 74% → 76% |
| min-max | +117.6% → +121.3% | +12.0 → +15.4 | 110 → 113 | 1,186 | won, 64% → 67% |
| min-max, late extra order | +122.8% → +130.3% | +13.3 → +16.9 | 34 → 10 | 1,186 | won → won, 68% |
| min-max, both extra orders | +153.4% → +162.9% | +15.8 → +18.8 | 135 → 142 | 1,186 | won, 63% → 64% |

Why. Growth barely moved: the totals build about what their growth figures gave. Living conditions rose three to five points on every line that funds Planning, Health or Education, because roads, clinics and schools are living conditions by the formula and the old growth figures gave none. The order is kept (state, middle, market) and the state line's lead over the market widened from 2.6 to 4.3. At 6.3 Mognagna stands near 61 on the state line, near 51 on the middle road and under 41 on the market line, so the housekeeper's cousin says what she said before. The charge at the clinic and the school was deepened in the poorer states (from 12 and 20 points of the input to 15 and 26) to keep that true.

### Measured: the fiscal lines (`fiscal-rules.test.ts`)

| Line | GDP | Living | Election |
|---|---|---|---|
| borrows the maximum and keeps it | -3.2% → +1.1% | → +0.4 | lost → lost, not in the second round |
| borrows the maximum and spends it | +23.0% → +20.0% | → +11.0 | won 54% → won 60% |
| pays down | +18.0% → +18.0% | → +3.1 | won 62% → won 64% |
| the promise alone, paid | +37.0% → +35.6% | → +21.5 | won 64% → won 66% |
| the promise and a tax cut | -5.5% → -10.5% | → +5.2 | lost → lost; unpaid 672 → 716 |
| the promise, a tax cut and every loan | +13.6% → +9.2% | → +13.3 | lost → lost |
| balanced | +25.9% → +25.0% | → +9.4 | won, round 1 → won, round 1, 64% |
| does not operate | -15.9% → -6.1% | → -4.2 | lost, 4% → lost, 5%; eight crises both times |
| does not operate, every total cut | -20.1% → -8.0% | → -8.5 | a coup at 6.3 both times |
| eighteen turns, no event: every total cut / inherited / increased | -4.2% / +10.5% / +21.0% → +2.5% / +10.1% / +20.2% | | |

Unfunded provision is deeper than before: a clinic nobody pays builds nothing, so the promise with a tax cut ends ten points poorer and with a quarter of the living conditions of the paid one. The government that does not operate shrinks less (6% where it was 16%): its eight crises no longer each remove 3.2% of output for good. It is still a recession and still a lost election. With every total cut and no event at all, the country now stands still where it used to shrink: that shrinkage was the same double charge as the austerity family's.

### Measured: elections

- `election-calibration`: good 83% → 100%; austerity 0% → 50%; regular, coalition and hidden 67%, submission 50% (the six wins are still the terms that funded clinics and schools), Capital Party 50%, cvStrong 67%, scandal 8%, cuts, cv and cvCuts 0%: unchanged. No election constant was touched.
- `election-fairness`: coherent governments win 15 of 17 (16 before): the president submissive to Zharan, who keeps the reserved export slots and spends nothing on people, now loses the second round with 49% (she won it with 51%). Careless governments lose 7 of 8 (8 of 8 before): the austerity president with a tax cut now wins with 53%, for the reason above.
- GDP anchors (`gdp.test.ts`): inherited +10.8% / +3.6 → +11.6% / +2.7; good +14.0% / +11.1 → +16.7% / +12.3; min-max +84.2% / +9.1 → +87.6% / +12.4. The min-max term's living conditions now equal the good term's: its expanded Planning total builds infrastructure in every state. The assertion that it stayed clearly below was loosened on purpose and is a question for the author.
- Routes changed on purpose, each with a comment where it is defined: the Strait war's hostile president no longer signs an expanded Defense total (she provokes without arming); the Capital Party ticket comparison keeps both presidents away from the port table (the route now meets the port strike, and settling it filled the coalition list on both runs); the Senate's delegation walk moved to seed 216.

### Flat terms that remain in this area, and why

- The Senate's spending room after the tax reform (+8, -4, +3 a turn): Fontes reads those figures out in `institution-tax-notice`. It is an institution's decision with a printed number, like a loan's signed rate. Changing it means changing prose.
- Growth while a Great Project operates and while exports ship (a rate per project): settings of what was built, not yet worked out from inputs.
- The trend (+0.6% a turn), the tax term and the confidence term: general rules reading a simulated quantity.
- The education and order terms of growth (`educationGain`, `stabilityGain`): they read simulated quantities but count again what the output formula already holds. Left for a decision.
- Per-turn loyalty of ministers by department total, the Chief of Staff's influence point, the war's order loss per turn: small standing nudges written as shocks each turn.
- The approval a programme's start gives once, the relief trucks, the opening day of a project: one-off reactions, which is what a shock is for.
- Everything in `src/game/election.ts` and the triggers of `content/crises.json` (except the Strait's one term): the next step.

### Not verified

- Nothing was looked at on screen. Health, household income, technology and strength are not shown on any screen yet.
- Old saves get the new figures at rest on load; not played.
- The 116 opinion tokens made lasting were chosen from the choices whose flags or labels name a pact, a signature, a law or a promise (114 candidates read one by one); the other 700 opinion tokens were not read one by one.
- The scenes of the first three chapters that are played only in the short prototype were converted by the same rule but are measured by no whole-term route.

## 14. The vote, the scandal, the crises and the absent government through the simulation (author's direction of 2 December; built 4 December 2026)

The author's words: "The balancing did not use the system we made to actually represent decisions into numbers. That design was one of the strengths of our game and it is severely overlooked by flat bonuses and flags (that have places, but should affect scenes and choices mostly)." "Bear in mind that shocks can also exist." And on a president who does nothing: "That is not a quiet government, it is a non-operating government and probably will face lots of crises and a recession."

The rule applied, as in section 13: a lasting consequence is a term of a rest value or a general rule reading a simulated quantity; a one-off event is a shock that fades; flags say what scenes show, unlock and remember. Code: `src/game/election.ts`, `src/game/integrity.ts` (new), `src/game/upkeep.ts`, `src/core/query.ts`, `src/core/crisis.ts`, `content/crises.json`; constants in `src/core/tuning.ts` (`vote`, `campaign`, `integrity`, `absent`, `cartelsFall`, `wingLeft`). Tests: `tests/routes/election-buckets.test.ts` (rewritten, 21 tests), `tests/routes/country-first.test.ts` (new, 9 tests), and the suites named below.

### What was built

**1. Rivals and parties.** A rival is as strong as his party. Lucas's and Solano's standing reads the Capital Party's and the National Front's capacity against inauguration day (0.375 of a point of score per point of capacity, between -3 and +4.5) and how the party's opinion of her moved (0.15 a point, at most 1.5 either way). The twenty `popularity.cp` / `popularity.nf` tokens became `[cp capacity_rv +4]` for each old point; a charge left unanswered at the other lectern is a shock to capacity that fades. The coalition term reads the parties that field nobody against her: seats times opinion above zero, 0.045 a seat-point, at most 3.75. The list of thirteen entries is gone. The Movement's grievance on a Capital Party run is how far the Movement's opinion of her fell (0.25 a point, at most 3); the Faith Front's pulpits speak for Solano in Tapira and Mognagna by how ill it thinks of her. Solano's charge of submission reads the relation with the Federation and with Zharan against inauguration day (1.2 a point beyond the first, at most 5; a relation that fell takes up to 1.5 from him) and her identity axis (0.25 a point). The table of eighteen flags stays only for the record's words.

**2. Scandal.** Two figures of the country. Graft rests on the deeds she tolerated, on the Justice total (cut to nothing +3, inherited +0.5, increased 0, expanded -1) and on the cartels (their capacity above inauguration day, their opinion of the government). A deed counts at once; the rest drifts a quarter of a point a turn. The counters that added one point every four or six turns are gone. Scandal rests at graft, and Lara's own gain, times how much of it can be seen. An exposure is an event: approval falls in every state that day by the graft newly seen, and a public hearing that implicates her adds 8 to the scandal, which fades half a point a turn. The vote reads the scandal; the hearing's finding and the Avros meter read graft. Lara's gain stays a fact the scenes keep.

**3. Local and campaign terms.** Removed from the count, because the states' own figures now carry them: an operating project (+2), the files' outcome (+1 / -1), a dismantled organisation (+1.5), the open war (-1), the survived authority crisis (+2 everywhere), a minister's departure (+1). Where a scene gave nothing lasting, a token was added: the opened registers hold approval two points higher in three states and two lower in Tapira; an organisation that falls gives its state four points of order and three of approval; the officers faced down is a shock of five and two that stay. What is left in the `local` term is one rule: where the cartels rule they deliver votes to a government they are content with (their opinion above zero times their capacity). The campaign is approval: the 41 `campaign.<state>` tokens became approval in that state (1.5 a point at a stop, a shock; one point lasting for a standing arrangement such as the pulpit tour). Approval drifts back a point a turn, so a stop at 8.2 counts for more than one at 8.1.

**4. Crises.** Six meters now read the country. The Strait reads Mondrath: his readiness to act and the relation lost since inauguration day; the eleven terms that read which letter was sent are gone, because every answer already moved both in its scene. The river reads Tarev's readiness and the relation; a joint patrol keeps a term. The Front's meter reads the Front's capacity and its opinion of her, and Solano's charge as the vote counts it. The Avros meter reads graft. The vigil reads the Faith Front's opinion against inauguration day. Not rebuilt: the port strike, the impasse, the barracks, the two cartel meters, the brain drain and the Senate's delegation (see "what remains").

**5. The absent government.** Two rules, both read by order, by business confidence and, through them, by output and approval. Services not delivered: each of the three service departments below its inherited total holds every state's order up to 2.5 lower and the business sector's opinion up to 1 lower (the whole of it on a total cut to nothing; nothing on the inherited total). Files nobody opens: each arc of the country being neglected (the crisis table already counts it) holds order 0.8 lower and business opinion 0.6 lower while it lasts, up to eight arcs; taking the meeting gives it back.

### Measured: the government that does not operate

| Government | Before | Now |
|---|---|---|
| does not operate (no meeting taken, "not now" to everything, inherited totals) | -6.1%, eight crises, lost with 5% | -11.8%, eight crises, lost with 2% |
| does not operate, every total cut | -8.0%, a coup at 6.3 | -16.2%, a coup at 6.3 |
| eighteen turns, no event: every total cut / inherited / increased | +2.5% / +10.1% / +20.2% | -10.3% / +10.1% / +20.2% |

### Measured: the economy lines (`economy-shape.test.ts`), before -> now

| Line | GDP | Living conditions | Election |
|---|---|---|---|
| quiet (spends nothing) | +15.7% -> +15.7% | +2.7 -> +2.7 | won, round 2, 60% -> 61% |
| quiet, spending at the last windows | +18.0% -> +18.0% | +6.5 -> +6.6 | won, round 1, 53% -> 53% |
| state | +33.0% -> +32.9% | +24.1 -> +24.1 | won, 72% -> 66% |
| middle | +60.2% -> +60.1% | +22.6 -> +22.6 | won, 71% -> 69% |
| market | +96.8% -> +96.7% | +19.8 -> +19.8 | won, 70% -> 61% |
| careless: state companies and a tax cut | +19.2% -> +19.0% | +13.0 -> +12.9 | lost, 49% -> lost, 50% |
| careless: concessions, a tax rise, borrowed spending | +51.0% -> +51.0% | +15.4 -> +15.5 | won, 76% -> 74% |
| min-max | +121.3% -> +121.2% | +15.4 -> +15.4 | won, 67% -> 59% |
| min-max, late extra order | +130.3% -> +130.3% | +16.9 -> +16.9 | won, 68% -> 59% |
| min-max, both extra orders | +162.9% -> +157.1% | +18.8 -> +18.1 | won, 64% -> 56% |

Why. Growth and living conditions did not move: the coherent lines neglect no arc and cut no service. The shares fell where the country moved closer to the powers: the market and min-max lines trade with both, and Solano's charge now reads that closeness, where it used to read a count of signed concessions.

Fiscal lines (`fiscal-rules.test.ts`): borrows the maximum and keeps it +1.1% -> +1.0%, lost; borrows and spends +20.0% -> +19.8%, won 60% -> 59%; pays down +18.0%, won 64%; the promise paid +35.6% -> +35.5%, won 66%; the promise and a tax cut -10.5% -> -10.8%, lost; with every loan +9.2% -> +8.9%, lost; balanced +25.0% -> +24.9%, won 64%. GDP anchors (`gdp.test.ts`): inherited +11.6% / +2.7 -> +11.5% / +2.7; good +16.7% / +12.3 -> +16.6% / +12.3; min-max +87.6% / +12.4 -> +83.4% / +11.9.

### Measured: elections

One retune, against the same families: `lucasOffset` 2 -> 1.5 (his party's opinion of her now gives him about half a point on an ordinary term).

| Family | Before | Now |
|---|---|---|
| good | 100% | 83% (the four that lose expand transfers under the progressive tax and lose the second round to Lucas with 48%) |
| regular, coalition, hidden | 67% | 67% |
| submission | 50% | 50% (the six wins are still the terms that funded clinics and schools) |
| Capital Party ticket | 50% | 50% |
| cvStrong | 67% | 67% |
| scandal | 8% | 8% |
| austerity | 50% | 0% (a Planning total cut to nothing is now felt as order lost in every state) |
| cuts, cv, cvCuts | 0% | 0% |

`election-fairness`: coherent governments win 14 of 17 (15 before): G5, G11 and G12 lose. G11, submissive to the Federation, is new among them: it now meets the Front in the square and loses the second round to Solano with 45%. Careless governments lose 8 of 8 that reach the vote (7 of 8 before: the austerity president with a tax cut no longer wins), and G17 still ends in a coup.

Route and test changes made on purpose, each with a comment where it stands: the Capital Party ticket comparison (the earned ticket wins with 54.1%, 52.4% before; the unearned one loses with 49.4%, now to Solano and not to the Movement's candidate); G11 in the neglect table (three crises, one before); the government that ignores everything now meets the Strait and the Tarev border in turn, and the graduates' crisis waits behind them; fixtures that set a flag where a scene now moves a figure were given the figure.

### The two balance notes of section 13

- The min-max route is not best at everything. Among the four lines the state route still buys the most living conditions (+24.1, against +22.6 middle, +19.8 market, +15.4 min-max) and the market route grows most of the coherent three (+96.7%). Min-max grows most (+121%) and has the lowest living conditions and the lowest share of the four (59%). It equals the "good" anchor of `gdp.test.ts` only because that anchor is a modest services term, not the state route.
- The president submissive to Zharan loses with 49%, and it follows from the rules: the charge of submission is at its ceiling, she spent nothing on people, and living conditions fell in two states. The same president who funds clinics and schools wins (six of the family's twelve). It is close to the line, not an artefact.

### Flag terms, counted

`src/game/election.ts`: about 60 flag reads in the count before (2 popularity, the hearing and the counter, 10 of the coalition's 13 entries, 6 local inputs, 2 national, 5 campaign counters and 5 honest answers, 18 of submission, 6 of the Movement's grievance, the endorsement). Now none of them. What the count still reads from flags: who is on the ballot and on which ticket, whether one vote per state is in force, whether Tekoku left, the starting figures; and, in the scandal, the six facts that say what the public has seen (a hearing held, a story printed, a notice public, an ally charged, the accountant's review, her own file), with immunity and the department.

`content/crises.json`: 133 flag terms and 36 that read the country before; 121 and 43 now, and the 43 weigh more than they did. Remain as flags, and why: the port strike's levers (their twin figures, household income and health in Ibicuí, move too slowly in the first two years to fire the strike at 3.1 where the dossier sets it); the impasse (it is the Senate's votes); the barracks (who was retired, what was opened, what was promised: each also moves the forces' opinion, but not by the same amount); the two cartel meters (the cartels' suspicion is the natural twin and the tokens do not match the weights); the brain drain; the Senate's delegation (tried with order lost since inauguration day and reverted: four scenes of the delegation rely on the count of crises met); the constitution's clauses in the Front's meter; and 0.45 a degree of the scenes' count of concessions there.

### Not verified

- Nothing was looked at on screen. Graft, scandal, a party's capacity and the charge of submission are shown on no screen.
- Old saves: the new starting figures are filled on first use from the values as loaded; not played.
- Seeds are random in every route (a wing leaving the Capital Party, the St. Veldra council). The families were calibrated on one fixed seed; the whole suite then passed twice on random seeds. Rows within a point of the line can change sides on another seed.
- The 30 scene files whose tokens changed were checked by the parser, the frozen labels and the suites, not read as scenes.
- The six crisis meters not rebuilt were not re-measured beyond the suites.

### Not finished

The work was stopped here at the author's request, before a further pass. The last full `npx vitest run` (90 files, 1,391 tests passed, 6 skipped) and `npx tsc --noEmit` covered the final code; only this list was written after it. `npm run build` was run after it as well.

- Item 1, rivals and parties: complete.
- Item 2, scandal: complete. The six facts that say what the public has seen are still flags (`src/game/integrity.ts`, `exposureSources`).
- Item 3, local and campaign terms: complete.
- Item 4, crises read the country first: PARTIAL. Six meters were rebuilt (the Strait, the Tarev border, the Front, Avros, the vigil in part, the debt crisis already was). Not rebuilt in `content/crises.json`: `strikes` (18 flag terms), `impasse` (9), `civilian_authority` (17), `cartel_war` (11), `cartel_dominance` (12), `brain_drain` (10), `legitimacy` (7), and most of `faith_unrest` (10). 121 flag terms remain against 43 that read the country.
- Item 5, the non-operating government: complete for the two measured governments (-11.8% and -16.2%) and for the government that cuts everything (-10.3% in eighteen turns with no event).
- Item 6, the two balance notes: answered above from the measured routes; no rule was changed for them.
- Calibration left as measured, not pursued further: the "good" family is at 83% (it was 100%), austerity at 0% (the calibration's own target is 25%), coherent governments win 14 of 17 (15 before).
- The Front's meter still reads the scenes' count of concessions at 0.45 a degree beside the relations, because the relation with Zharan starts near the top of its scale.
