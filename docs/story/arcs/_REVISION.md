# Revision pass: concision and connection (1–2 December 2026)

Branch `story/first-term-backbones`, from `aff6ad0` to the commit that adds this file. One session, no new systems except the one rule that merges scenes by meeting. What follows: what was cut or merged and why, what the game looks like on screen, the call made on each known item, the counts before and after, the measurements, what is still loose, and the questions that need the author.

## 1. In short

- The five routes of `tests/routes/full-term.test.ts` were played in the running app, before and after the changes. Each plays from the inauguration to its ending.
- 18 scenes were deleted (245 to 227 files). 29 scenes no longer have a stop of their own: they play inside the meeting they belong to.
- A whole term now has 97 to 111 stops on the map where it had 115 to 138. Chapters 5 to 8 have one to six stops a turn.
- Choice options in the scene files: 2088 to 2039.
- Economy, election and crisis measurements are unchanged, except the two that were changed on purpose (the extra Great Project order; the Senate's delegation).
- Tests now read frozen copies of the choice labels, so any label can be reworded in the prose pass.

## 2. What was cut or merged, and why

### Merged by meeting

The author's rule: merge scenes when the same people would be in the room at the same point in the story, even on different topics. Built as one front-matter line, `follows: <scene>` (`docs/SCENE-FORMAT.md`, "Meetings"). A scene that follows another has no marker of its own while that meeting is open in the same turn; it plays straight after it, with no return to the map. It keeps its own title, cast, flags and tests. When the meeting is not on the calendar that turn, the scene stands alone as before.

| Meeting (the stop on the map) | What now plays inside it | Why they belong together |
|---|---|---|
| The Treasury sitting of 5.1, `term-debt-second` | `term-midterm-allocation`, `fiscal-revised-estimate` (moved from 5.2), the ministers whose totals were raised | Fontes is in every one; it was three required stops and up to three optional ones |
| The green case of 2.3, `term-first-allocation` | each minister's first instructions | up to five ministers came in as five separate stops |
| The final green case of 6.2, `term-final-allocation` | each minister's late sitting | the same; 6.2 had up to nine stops |
| `term-budget-bargain` (2.2) | `term-budget-vote` | one afternoon in the Senate |
| `fiscal-accounts` (4.3) | `fiscal-relief-order` | the last page of the same accounts |
| `region-mognagna-route` (5.2) | `region-mognagna-relocation` | one water visit to Mognagna |
| `term-project-second` (5.3) | `region-taua-second-scope` | Marne is still at the model table |
| `term-final-forecast` (6.1) | `fiscal-payment-date` | Fontes brings the creditor's date with the forecast |
| `region-mognagna-land-register` (6.3) | `region-mognagna-arrivals` (moved from 6.2) | Porper's sitting; Mognagna had two separate stops in two turns |
| `term-archives` (5.1) | `institution-archive-search` | the request is filed where it is discussed |
| `region-ibicui-port-gate` | `region-ibicui-port-rota`, when both fall in the same turn | the rota is read at the port table |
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

### Shortened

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

Scene files: 245 to 227. Choice options in them: 2088 to 2039.

Stops on the map per turn, for a player who opens everything (a scene played inside another's meeting is not a stop):

| Turn | quiet | market | state | middle | hard line |
|---|---|---|---|---|---|
| 1.1 | 5 to 5 | 5 to 5 | 5 to 5 | 5 to 5 | 5 to 5 |
| 1.2 | 5 to 5 | 5 to 5 | 5 to 5 | 5 to 5 | 5 to 5 |
| 1.3 | 5 to 5 | 5 to 5 | 5 to 5 | 5 to 5 | 5 to 5 |
| 2.1 | 6 to 6 | 6 to 6 | 6 to 6 | 6 to 6 | 6 to 6 |
| 2.2 | 3 to 2 | 3 to 2 | 3 to 2 | 3 to 2 | 3 to 2 |
| 2.3 | 4 to 2 | 7 to 2 | 7 to 2 | 7 to 2 | 4 to 2 |
| 3.1 | 5 to 5 | 7 to 7 | 7 to 7 | 7 to 7 | 7 to 7 |
| 3.2 | 6 to 6 | 8 to 8 | 7 to 7 | 7 to 7 | 7 to 7 |
| 3.3 | 5 to 5 | 7 to 7 | 6 to 6 | 6 to 6 | 6 to 6 |
| 4.1 | 5 to 5 | 6 to 6 | 6 to 6 | 6 to 6 | 5 to 5 |
| 4.2 | 7 to 7 | 6 to 6 | 7 to 7 | 7 to 7 | 8 to 8 |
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
| Whole term | 115 to 97 | 134 to 110 | 137 to 109 | 138 to 109 | 128 to 111 |

Scenes actually played in the whole term: quiet 115 to 110, market 134 to 127. The larger fall in stops comes from meetings, not from lost content. The table can be printed again with `STOPS=<file> npx vitest run tests/routes/stops-per-turn.test.ts`.

Chapters 1 to 4 were not thinned. They hold the scenes the author has approved and the chapter-4 package, and 3.2 and 4.2 (seven to eight stops) are the busiest turns left.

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

**Tests**: 77 files; the count and the build result are in the commit message of this file.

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
| Neighbours and the Strait | Does she keep the neighbours close enough to stay out of a war? | Aroun, Arguedas | **thin at the end**: after `term-arenza` there are still four small scenes (delegation, charter, Vassel's terms, accession) in 7.2 and 7.3, each a new decision |
| Education and technology | Do Tekoku's graduates have a reason to stay? | Kaval, Works | holds; Kaval's two ways of leaving (the curriculum, the letter) now each follow an act |
| Corruption | What does she take, and who finds out? | Avros, Salgado | holds |
| Personal | What does the office do to Celia, Amanda and Marco? | Celia, Amanda, Marco | holds; Amanda still has three scenes in 7.2 and 7.3 |
| Mognagna water and land | Who holds the keys to the water, and whose name is on the land? | Porper | holds, but long: five stops from 3.2 to 7.3 |

## 9. Still loose

- The four small Arenza and Vassel scenes of chapters 7 and 8, and Amanda's office at 7.2, were not merged. Each needs a read of the lines to decide whether it is a consequence or a new decision.
- 7.2 (five to six stops) and 8.2 (six) are the busiest late turns.
- A government that leaves Defense, Justice, Intelligence and the Chief of Staff's office unfunded for the whole term is re-elected with 66% on the min-max line and meets only the strike. The barracks meter does not reach its warning from a Defense cut alone on default answers. Not retuned (question 2).
- The readers of a few flags written by scenes that stayed are now gone with the scenes that read them (`amanda_diary_instruction`, `planting_report`, `ibira_landing_notice`); the flags are harmless.
- The ambient layer was not re-read. Two news items carry designer notes that name deleted scenes (`n71-canopy-planting`, `n61-canopy-built-mine`); their gates do not depend on them.
- Chapters 1 to 4 were not thinned.
- `main` was not touched.

## 10. Questions for the author

Each is about something the player sees.

1. **How high should the very top of the economy be?** A player who wants a second Great Project in the first round (the mine beside the railway, a year into the term) now has to find twice its price in cash. The only way to have that much so early is to leave four ministries with no money for the whole term. A player who does that ends the term with the economy grown by about 156%, against about 123% for the best a player can do with every ministry working and about 100% for a good market government. Is 156% acceptable as the prize for gutting the state, or should the first-round extra project not exist at all, leaving only the late one?

2. **Should leaving the security ministries without money be dangerous by itself?** Today a president can give Defense, Justice and Intelligence nothing for four years, answer every scene politely, and finish the term re-elected, with no warning from the generals and one strike. The coup needs more than the cut: the Guard disbanded, the families received, the files opened. Should four years of an unfunded army be enough for the officers' warning, or is it right that the coup always needs an act against them?

3. **Every regional scene is shown in the Presidential office.** When Lara stands on the pier at Porto Jari or in a town hall in Mognagna, the screen shows her office and says "Presidential office". There are backdrops for a port office, a sertão town, a forest camp, a construction site and others, used by a handful of scenes. Should each regional scene be given the nearest backdrop that exists now, or wait for art made for it?

4. **The pins before the speech.** When the game opens, before the inauguration, the map already shows nineteen notes, six of them reactions to a speech that has not been given. Should the first turn open with an empty map and show them from the second turn?

5. **The Senate's delegation as the end of neglect.** A president who ignores everything now receives, at 7.1, a private warning from Mertens, and at 7.2 a delegation of senators asking her to resign, accept a programme or refuse. If she refuses, the term goes on. Is that the right last consequence of ignoring everything, or should the delegation stay reserved for a government that fought its own Senate?

6. **The late scenes with the neighbours.** In the last year of the term the player can still be asked to answer an Arenzan delegation, ratify a charter, set port terms with Vassel and consent to its accession, in four short scenes. By the author's rule those chapters should mostly show consequences. Should these become one meeting with Aroun in which the earlier choices are read back, with one decision left at most?
