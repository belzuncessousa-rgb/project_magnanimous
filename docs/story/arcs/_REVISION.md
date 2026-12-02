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
