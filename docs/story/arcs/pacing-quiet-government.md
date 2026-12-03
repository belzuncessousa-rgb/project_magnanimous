# Cross-arc audit: pacing of the term and the quiet government

Slot notation is `chapter.turn`. Sources: `content/chapters.json`, the frontmatter and choice lines of every file under `content/scenes/`, `content/crises.json`, `content/news/`, `content/readables.json`, `content/free-actions.json`, the scheduler in `src/game/game.ts` (`isAvailable`, lines 79–102), and four route walks run through the real harness (`tests/routes/harness.ts`, `runRoute`) with the picks of walks 1, 2, 3 and 5 in `tests/routes/walks.test.ts`. Throwaway scripts lived in the session scratchpad. Nothing in the repo was changed except this file.

**How the scheduler counts (needed to read the tables).** A scene listed in `chapters.json` is offered at its slot only. An unlisted scene with `chapter: N` / `turn: T` and no `scheduled: true` is offered **from turn T to the end of chapter N** whenever its `when` holds, then disappears silently at the chapter change. An unlisted scene with no chapter/turn but a `when` floats across the whole term. Crisis scenes play only when their meter fires (`src/core/crisis.ts`, evaluated at each turn end, **with no per-turn cap**). `required` defaults to true for kinds `fixed`, `crisis` and `personal` (`TUNING.requiredKinds`, `src/core/tuning.ts:121`). The harness opens every available optional scene except the walk's `skip` list, so the walk columns below are the *offered* load of a thorough player. The "required" row is the load of a player who ends the turn as soon as the game allows.

## 1. Verdict

The term is front-loaded and back-hollow. Chapters 1–4 carry 4–9 interactions per turn with every theme present. From 5.3 on, a thorough player sees 1–4 per turn, and a player who only plays what is required meets **no mandatory scene at all in 7.1, 7.2 and 7.3** (and none in 1.2, 3.2, 3.3 and 5.1). Chapter 7, "The Public Record", has no main decision on any of the four walks. Three themes vanish for long stretches on every walk: **foreign affairs after 3.3** (no `diplomacy-*` scene plays on any of the four walks, and `term-arenza` at 6.3 is unreachable on all four), **security after 4.1**, and **religion after 4.2**. Ibirá is absent from 1.3 to 8.2 for every player who did not pick the mine or the river network. Six of the eleven foreign countries (Veldmoor, Orvane, Selvara, Cabral, Torreval, and in practice Tarev) never appear in a scene. The ambient layer stops too: **no newspaper items and no map readables are scheduled after 4.3**, and the news that is listed for 2.3–4.3 mostly prints early at the wrong date because each news file still carries the old Year-1 prototype slot. The calendar dates also run backwards between chapters 3 and 4. A quiet government therefore does feel like a full presidency for two years, then like a waiting room until the campaign.

## 2. Load table

### 2a. Calendar load (all players)

"Listed" = scenes in `chapters.json` (required / conditional by `when`). "Pool" = unlisted scenes whose chapter/turn window is open at that slot (conditional; most players meet a few). "Ambient" = news printable at this slot by its own frontmatter / map readables timed to this slot. "W1/W2/W3/W5" = scenes actually played on the walk (thorough player). "Req." = required scenes a minimal player must play on walk 1.

| Slot | Date (as written) | Listed (req/cond) | Pool | Ambient news / readables | W1 | W2 | W3 | W5 | Req. (W1) | Main themes present | Regions / countries met |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1.1 | 1 Jan Y1 | 5 (4/3) | 0 | 9 / 24 | 5 | 5 | 5 | 5 | 4 | everything introduced (address, Blue Room, panorama, tutorial, first night) | all five named; Federation, Zharan, Arenza, Tarev, Mondrath named in the Blue Room |
| 1.2 | 8 Jan Y1 | 5 (0/0) | 0 | 9 / 5 | 5 | 5 | 5 | 5 | **0** | debt (Fontes), health, justice, Jaguars, Lessa/Tekoku | Tekoku |
| 1.3 | 26 Jan Y1 | 5 (2/0), closing GP1 | 0 | 14 / 4 | 5 | 5 | 5 | 5 | 2 | education, Avros, three appraisals, Tamarin | Ibicuí, project regions; Federation, Zharan |
| 2.1 | 4 Mar Y1 | 5 (2/0) | 1 | 9 / 7 | 5 | 6 | 6 | 6 | 2 | intelligence, Kesht, Fund, port, budget draft, declaration | Fund (Federation) |
| 2.2 | 19 Mar Y1 | 2 (2/0) | 1 | 9 / 7 | 2 | 2 | 2 | 2 | 2 | the budget vote | — |
| 2.3 | 2 Apr Y1 | 9 (2/7) | 1 | 10 / 5 | 9 | 9 | 9 | 8 | 2 | debt, green folder, seven mandates | — |
| 3.1 | 24 May **Y2** | 8 (1/5) | 2 | 10 / 6 | 4 | 4 | 5 | 4 | 1 | first results, contractor, sites, Pryce, Sadrah, Marco | Ibicuí + project region; Federation, Zharan |
| 3.2 | 17 Jul Y2 | 4 (0/0) | 4 | 11 / 5 | 5 | 5 | 5 | 5 | **0** | drought, Celia and the pastor, Arguedas, Mondrath | Mognagna; Arenza, Mondrath, Vassel |
| 3.3 | 8 Nov Y2 | 6 (0/3) | 5 | 5 / 4 | 5 | 5 | 5 | 5 | **0** | files, festival, Strawberry, GP1 award | Tekoku, Mognagna |
| 4.1 | 21 Feb **Y2** | 4 (3/1) | 4 | 0 / 0 | 6 | 6 | 6 | 5 | 3 | Lessa motion, PEC draft and vote, project incident, defence report, Kesht referral | Tekoku |
| 4.2 | 19 May Y2 | 2 (1/0) | 5 | 0 / 0 | 5 | 5 | 5 | 5 | 1 | tax reform, Celia admitted, relief review, FFF centre, port gate | Ibicuí |
| 4.3 | 18 Dec Y2 | 2 (0/1) | 8 | 0 / 0 | 4 | 5 | 3 | 3 | 1 | quiet evening, accounts, tax notice, (accountant) | — |
| 5.1 | 4 Feb Y3 | 3 (0/2) | 9 | 0 / 0 | 4 | 4 | 5 | 4 | **0** | mid-term allocation, archives, Mognagna water, port rota | Mognagna, Ibicuí |
| 5.2 | 27 Apr Y3 | 2 (0/0) | 11 | 0 / 0 | 5 | 5 | 6 | 5 | 1 | revised estimate, Tapira, Tekoku, Mognagna relocation and route | Tapira, Tekoku, Mognagna |
| 5.3 | 12 Jun Y3 | 1 (1/0) | 1 | 0 / 0 | **1** | **1** | **1** | **1** | 1 | second selection only | (Zharan named in the menu) |
| 6.1 | 9 Aug Y3 | 7 (1/6) | 5 | 0 / 0 | **2** | 5 | 3 | **2** | 1 | final forecast, payment date, round-2 award | — |
| 6.2 | 22 Sep Y3 | 8 (1/7) | 7 | 0 / 0 | 4 | 4 | 4 | 4 | 1 | final allocation, Mognagna arrivals and coast, Tekoku library | Mognagna, Tekoku |
| 6.3 | 11 Dec Y3 | 1 (0/1) | 4 | 0 / 0 | 4* | 3* | 2 | 2 | 1* | (term-arenza never reached) Marco's kitchen, Mognagna land register; *crisis | Mognagna, Ibicuí |
| 7.1 | 19 Feb Y4 | 2 (0/2) | 5 | 0 / 0 | 4 | 4 | 4 | 3 | **0** | Tapira and Tekoku results, notices | Tapira, Tekoku, Mognagna |
| 7.2 | 3 May Y4 | 2 (0/2) | 9 | 0 / 0 | **2** | **2** | 3 | **2** | **0** | Amanda's office, the late family visit | Ibicuí |
| 7.3 | 28 Jul Y4 | 2 (0/2) | 8 | 0 / 0 | 3 | 5 | 4 | 3 | **0** | Amanda's afternoon and diary, Mognagna title, (late delivery) | Mognagna |
| 8.1 | 12 Sep Y4 | 3 (3/1) | 2 | 0 / 0 | **2** | **2** | **2** | **2** | 2 | nomination, public record | — |
| 8.2 | 19 Oct Y4 | 7 (1/7) | 4 | 0 / 0 | 7 | 2 | 7 | 7 | 1 | campaign (three of five regions), forum, final address, last interview | three regions |
| 8.3 | 10 Dec Y4 | 3 (3/3) | 2 | 0 / 0 | 3 | 2 | 2 | 3 | 3 | count, runoff, epilogue | — |

\* 6.3: walk 1 fires the impasse crisis here; walk 2 fires the Avros crisis here. Walks 3 and 5 fire no crisis in the whole term.

### 2b. What the four players actually get

| | W1 quiet, services first (flat) | W2 large settlement | W3 investment in phases (growth) | W5 cut and lose (reduced) |
|---|---|---|---|---|
| Ending | defeated (Solano) | handover (Solano) | re-elected | defeated (Solano) |
| Scenes played | 101 | 101 | 104 | 96 |
| Turns at 1–2 scenes | 2.2, 5.3, 6.1, 7.2, 8.1 | 2.2, 5.3, 7.2, 8.1, 8.2, 8.3 | 2.2, 5.3, 6.3, 8.1, 8.3 | 2.2, 5.3, 6.1, 6.3, 7.2, 8.1 |
| Turns at 7 or more | 2.3 (9), 8.2 (7) | 2.3 (9) | 2.3 (9), 8.2 (7) | 2.3 (8), 8.2 (7) |
| Crises fired | impasse at 6.3 | Avros at 6.3 | none | none |
| Last foreign scene | 3.3 (Strawberry) | 3.3 | 3.3 | 3.3 |
| Last security scene | 4.1 (defence report, Kesht referral) | 4.1 | 4.1 | 4.1 |
| Last religion scene | 4.2 (FFF centre) | 4.2 | 4.2 | 4.2 |
| Ibirá scenes before the campaign | none after 1.3 | 3.1 site, 6.1 landing, 7.1 notice | none | 3.1 site |
| Mognagna scenes, chapters 5–7 | 7 | 7 | 7 | 7 |

Notes on the walk counts. Many chapter 5–7 scenes are one-line notices with a single real choice (`region-*-notice`, `region-tapira-trial-record`, `party-civic-midterm`, `institution-tobacco-commencement`, `term-hearing-finding` have one or zero flag-writing choices). The seven `term-mandate-*` scenes at 2.3 wrote no state on most walks. So the thorough player's real decision count in 5.3–7.3 is lower than the table shows, and their 2.3 count is lower in substance than in number.

### 2c. Turns with no required scene (minimal player, all four walks)

1.2, 3.2, 3.3, 5.1, 7.1, 7.2, 7.3. Seven of 24 turns. The worst stretch is **6.3 → 8.1: three consecutive turns a player can end at once**, which is the stretch where the canon wants "The Public Record" to be built. Note also that 1.2 lets the player skip Fontes's debt reveal, which DECISIONS › Debt says chapter 1 must deliver ("Ch1: Fontes reveals the hole").

## 3. Canon and author constraints that apply

- `docs/DECISIONS.md` › **Rhythm (topic 1 — closed)**: irregular visible dates; chapter 1 within the first month; each turn an irregular 3–6 main interactions in any order plus an ambient layer of map pop-ups and small news; early briefing for every sector minister; GP1 is the main decision of chapter 1.
- `docs/DECISIONS.md` › **Debt (topic 2)**: Fontes reveals the hole in chapter 1.
- `docs/story/NARRATIVE-CANON.md` › **52 — Confirmed chapter framework and narrative rhythm**: variable event counts per turn are desired; include encounters outside formal governance (family, leisure, public and cultural life, ordinary citizens); permit encounters with no mechanical reward; alternate demanding and quieter sequences; distinguish mandatory, conditional and discretionary.
- `NARRATIVE-CANON.md` › **44 — Restricted cabinet reshuffles**: replacements are rare authored opportunities, about three or four in the term at most.
- `NARRATIVE-CANON.md` › **50 — Free actions and cumulative presidential priorities**: free actions are a core feature, "roughly three options per resource", plus seasonal, circumstantial and one-time actions; routine actions resolve mechanically with rare authored callbacks (the regional interview is the named example).
- `NARRATIVE-CANON.md` › **56/58** and the long/short scene note (line 284): mix brief and long scenes; a brief scene can carry a major consequence; avoid padding.
- `NARRATIVE-CANON.md` line 204 (feature discipline): depth over breadth, no arcs or mechanics added merely because they are possible.
- `docs/story/production/FIRST-TERM-STORY-GOAL.md` › **Acceptance**: "an uneventful government can still feel like a full presidency"; refusal, failure and deferral each have a valid route.
- `docs/story/production/FIRST-TERM-HANDOFF.md` lines 30–32: compare quiet, ambitious, failed and compromised routes by number of meaningful decisions; give family, regional life and ordinary government the same attention as budgets.
- `docs/story/production/REWRITE-CALENDAR.md` intro and closing note (line 91): after a long parliamentary session prefer field delivery or personal time next; numerical consequences go to a public report or dated readable, not a scene; 4.3 is "the quiet evening nearest the midpoint".
- `docs/story/production/TERM-FREE-ACTIONS.md` › **Between the meetings**: fifteen designed free actions.
- Task rules (from the orchestrator): no numbers in player-facing text; locked options hidden; return to the map between scenes; avoid new chains; one effective ending.

## 4. Gaps and defects, ranked

1. **Chapter 7 has no main decision, and 7.1–7.3 have no required scene.** Every chapter except 7 has one (1: GP1; 2: budget and green folder; 3: GP1 award, though optional; 4: PEC and tax; 5: second selection; 6: final allocation; 8: nomination and count). All of chapter 7's listed scenes are conditional (`term-tapira-results`, `term-tekoku-results`, `term-late-services` only with `initiative.transfers`, `term-late-family`, `term-delivery-late` only with `great_project2`, `term-case` only after the Avros crisis). A quiet player can click through the last year before the campaign.
2. **The calendar runs backwards.** Chapter 3 is dated 24 May, 17 July and 8 November of Year 2; chapter 4 then starts on 21 February of Year 2. Year 1 has nothing after 2 April. The scene text agrees with chapter 3 being Year 1: `p2-dry-season` (3.2) and `p3-marco` (3.1) refer to "January" as the recent address; `p3-tax-reform` (4.2) says "It is September" while its slot says 19 May; the `c3t3-*-year` news ("The First Year", "A Year of Promises") is listed at 4.3 (December Year 2).
3. **News and readables print at the old prototype dates and stop at 4.3.** Each news file carries its own `chapter`/`turn` from the nine-turn Year-1 prototype, and `Game.collectEdition` (`src/game/game.ts:256–264`) prints any timed item at its own slot whether or not `chapters.json` lists it elsewhere. 52 of 86 items are listed in a different slot. Every item with `when: "true"` therefore prints early: "Thirty Thousand in Sugar Bay" (the Lessa march, listed 4.1) and "Ibira River Lower Than Ever in July" print at 2.3 in April; "Mercury Found in Fish", "Night Buses Withdrawn" (listed 4.2) print at 3.1; the five year-end items (listed 4.3) print at 3.3. Readables follow the same rule (`selectPopups`, `game.ts:225`) and are all timed 1.1–3.3, so "Rally for the Lessa motion" appears in March Year 1, a year before the motion. From 5.1 to 8.3 (twelve turns, half the term) **no news edition and no map readable is scheduled**; only crisis signals can publish.
4. **Foreign affairs disappear after 3.3 on every walk.** No `diplomacy-*` scene plays on walks 1, 2, 3 or 5. `term-arenza` (6.3, the only listed foreign scene after 3.3) needs `np_seed >= 1` from `p2-arguedas`, which none of the walks set. Veldmoor, Orvane, Selvara, Cabral and Torreval appear in no scene; Tarev appears in one line of `p1-blue-room`. (The foreign-regional and great-powers dossiers give the arc fixes; this item is about where they land.)
5. **Security disappears after 4.1 and religion after 4.2** for all four walks. Security after 4.1 exists only as crises (palace incident, civilian authority, Strait) that none of the walks fire. Religion after 4.2 exists only as `party-fff-service-reply` (5.1, conditional) and `party-fff-endorsement` (8.2, conditional), which no walk reached.
6. **Regional imbalance in chapters 5–7.** Mognagna gets seven scenes on every walk (relocation, route, arrivals, coast, land register, route notice, title report): a chain, against the "avoid multiplying event chains" rule. Ibirá gets none unless the mine or river network was picked, and is otherwise absent from 1.3 to the campaign. Tapira gets two (5.2, 7.1).
7. **Crises can stack.** `evaluateCrises` fires every meter over threshold in the same turn end, with no cap. Today that rarely matters (one crisis per walk), but the sibling dossiers propose six more meters from chapter 5–6 on (`cartel_war`, `cartel_dominance`, `faith_unrest`, `nf_mobilization`, `brain_drain`, `tarev-border`). Two or three in one turn on top of 6.2's allocation would break the rhythm rule.
8. **Turn overload, soft and hard.** 2.3 lists nine scenes (seven are mandate desk calls). 4.1 offers six heavy scenes, including the longest decision scene in the game (`p2-reform-push`, 13 choice lines) and the PEC draft and vote. 8.2 offers seven. Pool scenes soften 4.1, because a scene with `chapter: 4, turn: 1` stays available until 4.3, but the player is not told that, and anything left at 4.3 vanishes without a trace.
9. **Near-empty turns.** 5.3 has exactly one scene on every walk (the second selection, where walks 1 and 5 choose nothing). 6.1 has two on walks 1 and 5. 6.3 lists only `term-arenza`, unreachable on all four walks. 8.1 has two.
10. **Free actions are thin.** Four are live (`regional_visit`, `bench_calls`, `send_envoy`, `project_oversight`) against fifteen designed in `TERM-FREE-ACTIONS.md` and "roughly three per resource" in canon 50. IPI has no free action. The one authored callback, `personal-regional-interview`, needs three regional visits; none of the walks takes a free action, so it was never reached.
11. **Dead flags in the pacing layer.** `midterm_budget_reserved` (written by `term-midterm-allocation`, read nowhere), `transfers_public` and `transfers_followup` (written by `term-late-services`, read nowhere). `project_inspection_requested` is read by `src/game/term.ts` (live).
12. **A minor-looking choice that shapes the back half.** `p2-dry-season` at 3.2 (optional) opens `term-regional-water` (5.1), `region-mognagna-relocation` and `-route` (5.2), and through them five more Mognagna scenes in chapters 6–7. Skipping one optional July meeting removes about a fifth of the late-term content. Conversely, skipping `p2-arguedas` removes the whole Arenza thread silently.

## 5. Proposed skeleton

### 5a. Slot and calendar changes (no new scenes)

**CHANGE `content/chapters.json` dates.**
- 3.1 → "24 May · Year 1", 3.2 → "17 July · Year 1", 3.3 → "8 November · Year 1".
- 4.2 → "16 September · Year 2" (matches "It is September" in `p3-tax-reform` and "this autumn" said in January). 4.1 stays 21 February Year 2, 4.3 stays 18 December Year 2 (the midpoint evening).
- Consequence: Year 1 runs 1.1–3.3, Year 2 runs 4.1–4.3, Year 3 runs 5.1–6.3, Year 4 runs 7.1–8.3. Check `p3-year-end` and `p3-celia-ill` for month words when the prose pass reaches them.

**CHANGE news timing (data only).** Remove the `chapter`/`turn` frontmatter from every news file that `chapters.json` lists, so listed items print only at their listed slot. Or set each file's `chapter`/`turn` to its listed slot. Then fix the listings themselves:
- `c3t3-*-year` (five items) move from 4.3 to 3.3 (8 November Year 1 is then truly "the first year").
- 4.3 then needs its own midpoint edition (see 5c).
- `c2t3-voice-march` ("Thirty Thousand in Sugar Bay") stays at 4.1, where the motion is now voted.

**CHANGE readables timing (data only).** Retarget the prototype readables to the term calendar, following REWRITE-CALENDAR's closing note ("Retarget existing news, minister popups, private papers and location dates to the event each reports"): `i5-atiaiaba-rally` 2.2 → 3.3; `i5-sertao-departures` 2.2 → 3.2; `i6-strait-ships` 2.3 → 3.2 (with the Mondrath letter); `i7-night-buses` 3.1 → 4.2 (the news item of the same name is listed there); `i9-port` ("Christmas at the port") 3.3 → 4.3; `i7-atiaiaba-protest` 3.1 → 4.2 (it reads the reform result, voted at 4.1).

**CHANGE required flags so that every turn has at least one required interaction.**
- `p1-treasury-briefing` (1.2): `required: true`. The debt reveal is canon for chapter 1. Skip route: none needed.
- `p2-dry-season` (3.2): `required: true`. It gates most of chapter 5–7 regional life (defect 12). Its existing "do nothing" branch is the refusal route.
- The selected GP1 award (`term-award-1-x`, 3.3): `required: true` when its `when` holds; each award already has a hold or reserve option. Coordinate with the great-projects dossier (it changes `term-award-1-1`).
- `term-midterm-allocation` (5.1): `required: true`. "Keep the balance for the second project" is the refusal route. Give `midterm_budget_reserved` a reader (5c, item N4 news; and `term-final-forecast` can read it in one line).
- 7.1: NEW `term-record-review`, required (below).
- `term-delivery-late` (7.3): `required: true` once the great-projects dossier widens its `when` to any selected project. With no project at all, the scene does not exist and 7.3 is carried by N1's follow-up line and the personal scenes.

**CHANGE `term-late-services` (7.2).** Widen `when` from `flag.initiative.transfers` to `flag.first_budget_signed`: one ministry (the one whose late mandate is in force; transfers when funded, otherwise Health's inherited service) reports its last run before the election. Give `transfers_public` / `transfers_followup` (generalised to `late_service_public` / `late_service_followup`) readers: `term-campaign` (one claim) and `term-epilogue` (one line). Skip route: unchanged.

**CHANGE `personal-regional-interview`.** Lower the visit threshold to two, and let the region be the one visited most. This makes the one authored free-action callback reachable for a player who uses the map. No new flag.

**Engine change: one crisis per turn.** In `src/core/crisis.ts`, after the first crisis fires in a turn end, keep the others' meters and fire them at the next turn end (highest meter over threshold first). Add `crisisMaxPerTurn: 1` to `TUNING`. Also suppress non-terminal crises at the 8.3 turn end (the count is the last scene). This makes the siblings' new meters safe to add.

**Merge for rhythm (optional, Mognagna).** Fold `region-mognagna-route-notice` (7.1) into `region-mognagna-title-report` (7.3) as an opening `[if]` paragraph, and `region-mognagna-coast-terms` (6.3) into `region-mognagna-bookings` (7.2). Two fewer Mognagna map stops in chapters 6–7 with no lost state. Owner: whichever specialist owns Mognagna (labour or economy-state).

### 5b. NEW scenes (four; each has a skip route)

**NEW `term-record-review` — "What We Can Stand On"** (chapter 7's main decision)
- **Slot:** 7.1 (19 February, Year 4). Listed, `required: true`, `kind: briefing`. **`when`:** `!flag.term_ending`.
- **Location:** president's office, evening. **Cast:** Mertens, Livia, Fontes; Amanda by phone if `done.personal-amanda-office` is not yet true, otherwise Amanda in the room.
- **What it shows:** eighteen months before the count, the staff lay out what the record can actually support: a service that stayed open, a project phase that opened, a law that took effect, a promise still outstanding, a scandal or inquiry. Each line appears only if the state supports it (reads `budget_outcome`, `project1_operating`/`project2_operating`, `vote.term_pec`, `tax_reformed`, `regional_water`, `crisis_*`, `accountant_review`, `public_record` is not yet set). Mertens wants a short list; Livia wants the party to hear it first; Fontes reminds them what is still unpaid.
- **Tone:** tired, frank, a little proud; nobody makes speeches.
- **Choices:**
  1. "We run on the services." `[flag: record_focus = services]`. Small rise with service-heavy regions (Ibicuí, Mognagna); PM opinion small up.
  2. "We run on what we built." `[show if: project1_operating || project2_awarded]` `[flag: record_focus = works]`. Small rise in the project's region; small fall elsewhere if the project is unopened.
  3. "We run on the reforms." `[show if: vote.term_pec == 'passed' || tax_reformed]` `[flag: record_focus = reforms]`. Small rise in Tekoku or with the reform's coalition party.
  4. "We say what we didn't finish." `[flag: record_focus = honest]`. Small fall in approval now; small rise in trust lines read by the last interview and the epilogue.
  5. "I haven't decided whether I'm running." `[flag: record_focus = undecided]`. Livia's line; no effect; the nomination at 8.1 keeps all its options. This is the deferral route.
- **Cost:** none.
- **Later consumers:** `term-campaign` (8.2) opens with the chosen claim as its default appearance; `term-final-address` (8.2) offers the matching paragraph first; `term-nomination` (8.1) has Livia refer to it; `term-last-interview` (8.2) asks about the honest line if chosen; `term-epilogue` one line. Election input: a small campaign tilt in the regions named above (see section 6), never shown as a number.
- **If skipped:** cannot be skipped (required). `record_focus = undecided` is the neutral route.

**NEW `personal-day-off` — "Saturday Without the Folder"** (relief in the 5.3 trough)
- **Slot:** 5.3 (12 June, Year 3). Unlisted, `chapter: 5`, `turn: 3`, `kind: personal`, `required: false`. **`when`:** `!flag.term_ending && !flag.crisis_strikes_active`. (Use whatever flag marks an unresolved crisis; omit the guard if none exists.)
- **Location:** depends on history, one of: the festival grounds in Mognagna (`done.p2-festival`), Vila Tamarin with Celia (`done.p1-tamarin`), the Sugar Bay market otherwise. **Cast:** Amanda; Celia if her health allows (`!flag.celia_ill` or after her discharge); one ordinary citizen who recognises Lara.
- **What it shows:** a few hours off. The security detail, a stall owner who wants a photograph, Amanda making Lara put the phone face down. No briefing. The citizen mentions one thing the government did or did not do, read from the same facts as the record review (service, project, drought).
- **Tone:** light, warm, slightly awkward; the presidency intrudes once and Lara chooses.
- **Choices:**
  1. "Stay until evening." `[flag: day_off = taken]`. Personal balance small up (if the personal arc keeps a stress or family measure, use it); PT small down at next turn (a skipped office afternoon, shown as Mertens's pile).
  2. "Let them take the photograph." `[flag: day_off = public]`. Approval small up in that region; Amanda's line notes it.
  3. "Go back when Mertens calls." `[flag: day_off = cut_short]`. No effect now.
- **Later consumers:** `term-late-family` (7.2) one line from Celia or Amanda; `term-last-interview` (8.2) can ask about "the Saturday in the photograph"; `term-epilogue` one personal line.
- **If skipped:** nothing; `day_off` unset reads as "she never took one", which the last interview can also use.

**NEW `term-cabinet-departure` — "A Minister Asks to Go"** (6.3 relief and the one late reshuffle)
- **Slot:** 6.3 (11 December, Year 3). Unlisted, `chapter: 6`, `turn: 3`, `kind: briefing`, `required: false`. **`when`:** `!flag.term_ending && !flag.voss_resigned && !flag.acting_chief_of_staff` (do not stack on the armed-forces or Livia departures already in the game).
- **Location:** the minister's office at the year-end reception. **Cast:** one minister, chosen by state: the head of a department whose late mandate was cut or held (`budget.<dept> == 'cut'` at 6.2), otherwise the minister with the most completed mandate work, who has been offered a state governorship or a Senate seat. Mertens briefly.
- **What it shows:** the end-of-year reception; the minister asks to leave before the campaign, either because the department was starved or because success has opened a career. Canon 44's "voluntary resignation under specific conditions".
- **Tone:** courteous and personal; the reception noise behind the door.
- **Choices:**
  1. "Go with my thanks." `[flag: cabinet_departure = released]`. The deputy takes over; that department's late scenes use the deputy's name (same mechanism as `acting_chief_of_staff`). Small loss of competence in that department's remaining effects; the minister's party or region small up.
  2. "Stay until the election." `[flag: cabinet_departure = kept]`. Minister's loyalty small down; no other change.
  3. "Take a coalition partner's nominee." `[show if: seats of the main coalition partner > 0]` `[flag: cabinet_departure = coalition]`. Coalition party opinion medium up; department competence small down.
- **Later consumers:** `term-nomination` (8.1, the partner remembers option 3); `term-campaign` or the regional campaign scene for the minister's home region (option 1: the former minister campaigns for or against); `term-epilogue` one line.
- **If skipped:** the minister stays; no flag. 6.3 keeps its crisis and personal content.
- **Owner check:** the armed-forces and personal arcs may already propose departures; keep at most one authored departure per term besides Voss and Livia.

**NEW `term-dry-river` — "The Ibira at the Pier"** (the Ibirá visit for players without the mine)
- **Slot:** 5.2 (27 April, Year 3). Unlisted, `chapter: 5`, `turn: 2`, `kind: briefing`, `required: false`. **`when`:** `flag.project1_awarded != 1 && flag.project1_awarded != 5 && flag.great_project2 != 1 && flag.great_project2 != 5`.
- **Location:** Upper Ibira river pier (reuse the `c2t3-canopy-ibira-river` and `i6-dredges` facts: low water, gold dredges). **Cast:** a river-town mayor, an indigenous community health agent, the Defence or Justice liaison when `informants` or the cartel arc's capacity flag is high.
- **What it shows:** what the north looks like to a government that built elsewhere: dredges, a clinic boat that runs twice a month, a police post. One request.
- **Tone:** plain, distant, patient people who expect nothing.
- **Choices:**
  1. "Fund the clinic boat from the reserve." `[cost: small FC]` `[flag: ibira_river_service = funded]`. Approval small up in Ibirá; indigenous opinion small up.
  2. "Send the police post its reinforcements." `[flag: ibira_river_service = policing]`. Hands to the cartels arc (cartel capacity small down locally, indigenous opinion small down).
  3. "Put it in the final allocation file." `[flag: ibira_river_service = deferred]`. `term-final-allocation` shows it as an eligible line.
  4. "Thank the mayor and leave." `[flag: ibira_river_service = none]`.
- **Later consumers:** `term-final-allocation` (6.2), `term-campaign-ibira` (8.2: the mayor is the local host or the local critic), `term-epilogue` one line.
- **If skipped:** Ibirá appears again only in the campaign; the campaign line uses the `none` reading.
- **Owner check:** hand to the cartels and foreign-regional specialists; if one of them already proposes an Ibirá field scene in chapter 5, merge into theirs and drop this one.

### 5c. Ambient layer (not scenes)

**N4 — News editions for 4.3 and 5.1–8.2.** Four to six items per turn, one per paper, each keyed to state that already exists, so a quiet player sees the country move. Suggested hooks per slot (headline intent only; prose later):
- 4.3: midpoint ("Halfway", Ledger on actual receipts; Voice on the slopes; Canopy on the dry season result; Dispatch on the Fund review; Clarion on the reform result).
- 5.1: mid-term allocation (`midterm_budget_reserved` gets its reader here), port rota, Mognagna water order.
- 5.2: Tapira harvest, Tekoku status, school term, Arenza reply if any; Clarion on Solano (nationalism dossier N4).
- 5.3: the second selection or "capital kept in reserve".
- 6.1–6.2: payment date, final allocation; one foreign item per turn (Mondrath fees, Federation preferences, Zharan port) so foreign news never stops.
- 6.3: year-end of Year 3; the crisis if one fired.
- 7.1–7.3: results in Tapira and Tekoku; the record-review line ("Government to run on …"); the case if open; one security item (cartel capacity high or low) and one religion item (FFF, Communion) per chapter.
- 8.1–8.2: nomination, polls in words, endorsements.

**N5 — Map readables for 4.1–8.2.** Two or three per turn, incidents and notes keyed to the hidden meters (strike meter, impasse meter, cartel capacity, drought, Mondrath aggressiveness, Tekoku approval) at their low and high ends, plus one foreign note per chapter (Veldmoor, Tarev, Vassel) so these countries exist on the map. The crisis signals already use readables; extend the same mechanism with `at` steps of 0.3 and 0.6 for every crisis.

**N6 — Free actions.** Bring the live set closer to `TERM-FREE-ACTIONS.md` and canon 50, prioritising one per missing resource and one circumstantial action: "Request a trade meeting" (EPI, named counterpart), "Sound out a caucus" (IPI or PT, pending proposal), "Authorize a temporary response" (FC, current disruption: drought, strike, flood), "Contribute to a local cause" (personal funds). Results stay mechanical; at most one authored callback each, later.

## 6. Balance notes

- **Rhythm budget.** Target per turn, for one route: 3–6 offered interactions for a thorough player, at least 1 required. Today the thorough player gets 1–2 at 5.3, 6.1, 7.2, 8.1 and 9 at 2.3; the minimal player gets 0 in seven turns.
- **Election inputs.** `record_focus` adds a small regional campaign tilt (same order as one campaign appearance, `campaign.<region> += 1` or equivalent) in the regions its claim fits, only if the claim is true in state. `ibira_river_service = funded` adds a small Ibirá approval rest-value. `cabinet_departure = coalition` adds a small coalition-points bump for that party at the nomination. None of these should be larger than one campaign appearance.
- **Indices.** `day_off` touches only personal measures and one regional approval point. `term-cabinet-departure` lowers competence of one department's remaining effects by a small step (reuse the mechanism of the acting chief of staff).
- **Crisis meters.** With the one-per-turn cap, check the crisis order on routes where two meters cross in the same turn (impasse and strikes are the likely pair; the new cartel and faith meters later). Suggested priority when tied: terminal-capable crises first (palace, civilian authority, Strait), then the higher meter.
- **Tuning constants.** Add `crisisMaxPerTurn: 1` to `TUNING` in `src/core/tuning.ts`. Lower the threshold of `personal-regional-interview` from 3 visits to 2 (its `when`, not tuning). No change to `requiredKinds`.
- **Epilogue lines.** Add one line each for `record_focus`, `day_off`, `cabinet_departure`, `ibira_river_service`, and the generalised `late_service_public`.

## 7. Cross-arc dependencies

### Recommended budget of new scenes per slot (all specialists together, per single route)

| Slot | New scenes allowed | Reason |
|---|---|---|
| 1.1, 1.2, 1.3 | 0 | Dense opening, approved prose; use CHANGE only |
| 2.1 | 0–1 | Already 5–6 |
| **2.2** | **0** | The budget vote must stand alone |
| **2.3** | **0** | Nine listed; the allocation and mandates |
| 3.1 | 1 | 4–5 played, 8 listed |
| 3.2 | 1 | 5 played |
| 3.3 | 1 | 5 played |
| **4.1** | **0** | PEC draft and vote, Lessa push, incident, two pool scenes |
| 4.2 | 1 | 5 played |
| 4.3 | 2 | The midpoint; room for one political and one quiet scene |
| 5.1 | 1 | The second debt decision (great-powers) is enough |
| 5.2 | 1 | 5–6 played |
| 5.3 | 2 | 1 played |
| 6.1 | 2 | 2–5 played |
| 6.2 | 1 | The final allocation turn |
| 6.3 | 2 | 2–4 played |
| 7.1 | 2 | Record review plus one |
| 7.2 | 3 | 2–3 played |
| 7.3 | 2 | 3–5 played |
| 8.1 | 1 | 2 played |
| **8.2, 8.3** | **0** | Campaign and count |

Total room: about 26 new conditional scenes, if no single route meets more than the slot's number. Fifteen specialists at about six each would propose about 90: most proposals must become CHANGEs to existing scenes, news or readables, or be merged.

### Where the dossiers already written land, and what I recommend

| Dossier | Proposed NEW in slot | Recommendation |
|---|---|---|
| cartels-security | `term-cartel-truce` 3.2; `term-security-offers` 4.2; crises `cartel_war`, `cartel_dominance` from 5.1; `term-case-lists` 7.1 | Keep 3.2. Keep 4.2 only if it absorbs the great-powers `power-pryce-return` (both are Federation demands at 4.2). Crises fine under the one-per-turn cap. Move `term-case-lists` to **7.2** (7.1 is full). |
| corruption | `personal-consultancy-offer` 4.1; `term-bench-after-avros` 4.3; `institution-salgado-own-file` 6.1; `press-ledger-question` 7.1 | Move the consultancy offer from **4.1 to 4.3** (4.1 is closed). Keep 4.3 (crisis-gated) and 6.1. Move the Ledger question to **7.3**. |
| education-technology | `diplomacy-tech-offer` 4.1; `term-hub-intake` 7.1; crisis `brain_drain` from 6.3; `region-tapira-trial` moved to 4.2 | Move the tech offer from **4.1 to 3.3** (beside Strawberry) or 4.2. Keep `term-hub-intake` at 7.1 (it is GP2-gated, so it rarely meets the others). Do not move the Tapira trial into 4.2 if 4.2 takes the security or Pryce scene; use **5.1**. |
| foreign-regional | `diplomacy-veldmoor-academy` 4.2; `diplomacy-tarev-river` 4.2; `diplomacy-mondrath-note` 5.3; `diplomacy-leiva` 7.3; crisis `tarev-border` ch6+ | 4.2 cannot take two more. Move Veldmoor to **7.2** and Tarev river to **6.1**. Keep the Mondrath note at 5.3 and Leiva at 7.3. These answer defect 4 directly. |
| great-powers-debt | `power-pryce-return` 4.2; `power-sadrah-port` 4.3; `term-debt-second` 5.1 (required); `power-two-offers` 5.3; `power-creditor-collects` 7.1 | Merge Pryce's return with the cartels 4.2 Federation scene, or move it to **4.3**. Keep `term-debt-second` 5.1 as the chapter's second main decision. Keep 5.3. Move the creditor visit to **7.2**. |
| great-projects | `term-project-site-second` 6.1; `term-project-works-second` 6.3; `term-project-combo` pool ch≥6 | Fine (6.1 and 6.3 have room). Keep the combo pool out of 8.x. |
| nationalism-identity | `party-nf-solano` 3.2; crisis `nf_mobilization`; `party-nf-terms` 6.3; `party-nf-endorsement` 8.1 | 3.2 then has the cartel truce and Solano: allowed only because the cartel truce may be conditional; otherwise move Solano to **3.3**. Keep 6.3 and 8.1. |
| religion | `party-communion-therecio` 3.1; `party-fff-donations` 5.2; crisis `faith_unrest` ch≥5; `party-fff-baal` 6.2 | Keep 3.1. 5.2 is at its limit with my `term-dry-river`; one of the two moves to **5.3**. Move Baal from 6.2 (allocation turn) to **6.3** or **7.2**. |

### What I hand to others
- **Endings / election (`endings-reachability`)**: `record_focus` and the small regional tilt; one-per-turn crisis cap and no non-terminal crisis at 8.3.
- **Personal arc**: `personal-day-off` (5.3) and its readers in `term-late-family` and `term-last-interview`; avoid a second leisure scene in 5.3–6.1.
- **Armed forces / representation / personal**: `term-cabinet-departure` must not stack with Voss's resignation or Livia's handoff; keep it the one late reshuffle.
- **Great projects**: required GP1 award at 3.3 and required `term-delivery-late` at 7.3 depend on their `when` changes.
- **Economy (state and market)**: reader for `midterm_budget_reserved`; the generalised `late_service_*` flags at 7.2; N6 free actions on FC and IPI.
- **Cartels, foreign-regional**: `term-dry-river` hooks (`ibira_river_service = policing`) and the readables for Tarev, Veldmoor and Vassel.
- **Labour / economy-state (Mognagna owner)**: the two optional Mognagna merges.

### What I need from others
- Each specialist's final slot list, checked against the budget table above; the orchestrator should reject any slot above its number for a single route.
- The personal arc's choice of a stress or family measure for `day_off`.

## 8. Open questions for the author

1. **Which way to fix the calendar?** Default: move chapter 3 into Year 1 (the prose already assumes it) and date 4.2 in September Year 2. The alternative, keeping chapter 3 in Year 2 and pushing chapter 4 into Year 3, would compress Years 3–4 and contradict the "January" references.
2. **Should the minister briefings at 1.2 stay optional?** Default: all stay optional except Fontes's Treasury briefing, which becomes required because the debt reveal is canon for chapter 1.
3. **Is chapter 7 allowed a required decision?** Default: yes, the record review at 7.1. It is short, it has a deferral option, and it gives the quiet player a reason to read their own record before the campaign.

## Review of merged proposal, draft 1

This review checks `_MERGED-PROPOSAL.md` (draft 1) against the load table above (section 2) and the slot budget (section 7). Method: I started from the walk 1 (quiet, flat budget, sanitation) and walk 2 (large settlement, mine, Avros crisis) traces. I applied every merge, new scene and required flag in section 2 of the merged plan, with each new scene's gate from `_PROPOSAL-INDEX.md` Part A evaluated against that walk's flags. These are estimates for a thorough player. Nothing was rerun, because the scenes do not exist yet.

### R1. Revised per-turn table

"Offered" = interactions a thorough player meets. "Req." = required scenes. "New" = new scene files placed in that turn on that walk. Themes: Ec economy/budget, Pa parties/Senate, Se security, Re religion, Id identity/Tekoku, Co corruption, Ed education/tech, Fo foreign, GP projects, La labour/regions, Pe personal.

| Slot | Quiet W1: offered / req / new | Busy W2: offered / req / new | Themes (W1 / added on W2) | Regions met (W1 / W2) | Verdict |
|---|---|---|---|---|---|
| 1.1 | 5 / 4 / 0 | 5 / 4 / 0 | all | all named | ok |
| 1.2 | 5 / 1 / 0 | 5 / 1 / 0 | Ec Se Co Pa Id | Tekoku | ok |
| 1.3 | 5 / 2 / 0 | 5 / 2 / 0 | Ed Co GP Pe | Ibicuí + appraisals | ok |
| 2.1 | 5 / 2 / 0 | 6 / 2 / 0 | Se Ec Pa Pe / +Fo | — | ok |
| 2.2 | 3 / 2 / 1 | 3 / 2 / 1 | Ec Pa Pe | — | ok: the family call relieves the vote turn |
| 2.3 | 4–5 / 2 / 0 | 9+ / 2 / 0 | Ec + ministries | — | **busy over** if mandates count one by one (R3.6) |
| 3.1 | 5 / 1 / 1 | 5 / 1 / 1 | Ec GP La Re Pe | Ibicuí, site region | ok |
| 3.2 | 5 / 1 / 0 | 5 / 1 / 0 | La Pe Re Fo | Mognagna | ok |
| 3.3 | 6 / 3 / 2 | 6 / 3 / 2 | Se Co Pa Id Ed GP Fo | Tekoku (Atiaiaba), Mognagna | **at the limit, and the heaviest decision turn** (cartel stance, CA's price, NF stance, GP1 award) |
| 4.1 | 5 / 2 / 0 | 5 / 2 / 0 | Pa Id Se GP | Tekoku | ok in count; **one host too long** (R3.1) |
| 4.2 | 6 / 1 / 1 | 7 / 1 / 2 | Ec Pe Re La Ed Fo / +Se | Ibicuí, Tekoku | **busy over by 1** |
| 4.3 | 4 / 1 / 0 | 5 / 1 / 1 | Ec Pe Co | — | ok |
| 5.1 | 4–5 / 1 / 1 | 4–5 / 1 / 1 | Ec Pa Co La + crisis | Mognagna, Ibicuí | ok in count; **one host too long** (R3.3) |
| 5.2 | 7 / 1 / 2 | 6 / 1 / 1 | Ec Id La Re Se | Tapira, Tekoku, Mognagna, Ibira | **quiet over by 1** |
| 5.3 | 2 / 1 / 1 | 2–3 / 1 / 1 | GP Pe (Fo if the Mondrath note plays) | Ibicuí | light, under budget |
| 6.1 | 3 / 2 / 1 | 7 / 2 / 2 | Se Ec | Ibira on W2 | **busy over by 1** |
| 6.2 | 7+ / 2 / 2 | 8+ / 2 / 2–3 | Ec Pa Pe La Id (Re, Ed if Baal) | Mognagna, Tekoku | **over on both walks**; budget was 1 new, plan has 3 |
| 6.3 | 2–3 / **0** / 0 | 5 / 1 (crisis) / 1 | Pe La + crisis | Ibicuí, Mognagna | **no required scene** on routes without a crisis |
| 7.1 | 5 / 1 / 2 | 5 / 1 / 2 | Pa Ec Id La | Tapira, Tekoku | ok |
| 7.2 | 6 / 1 / 2 | 6 / 1 / 2 | Se Pe La | Mognagna | at the limit (7–8 when an Arenza or Strawberry follow-up is live) |
| 7.3 | 4 / 1 / 0 | 5–6 / 1 / 0 | GP Pe La | Mognagna | ok; but **0 required for a player with no project** (R2) |
| 8.1 | 2 / 2 / 0 | 2 / 2 / 0 | Pa | — | light by design (the record now carries Livia's read) |
| 8.2 | 7 / 1 / 0 | 2 / 1 / 0 | Pa La Pe | three regions | ok (the campaign turn) |
| 8.3 | 3 / 3 / 0 | 2 / 2 / 0 | all (epilogue) | — | ok |

New scenes per slot against my budget (section 7): 2.2 1 vs 0 (accepted, it is relief); 3.3 2 vs 1; 4.2 2 vs 1; 5.2 2 vs 1; 6.2 3 vs 1; 7.1 3 vs 2 (one is hub-gated, fine). All other slots are within budget. The total (27 scheduled + 6 crisis-only) is close to my estimate of about 26 of room, so the problem is where they sit, not how many there are.

### R2. Turns still over or under, with the smallest fix

- **3.3 (heaviest decision turn).** Move NEW `party-nf-solano` back to its original unlisted window, chapter 3 from turn 2 (`chapter: 3, turn: 2`). It can still be played at 3.3 beside Strawberry, but a player can take it in July, where 3.2 has room. No content change.
- **4.2 (busy 7).** Make `diplomacy-veldmoor-academy` and the `power-pryce-return` hub unlisted window scenes with `chapter: 4, turn: 2`, so they stay available through 4.3, which has room (4 or 5). No gate change.
- **5.2 (quiet 7).** Move NEW `party-fff-donations` to 5.3 (`chapter: 5, turn: 3`). 5.3 is the lightest turn of the middle term (2), and its gate (`chapter == 5 && turn >= 2`) already allows it there.
- **6.1 (busy 7).** Make `term-project-site-second` the opening section of the round-two award scene, not a separate stop. The site conversation and the signature are one visit with Marne.
- **6.2 (over on both walks).** Move NEW `personal-amanda-crossroads` to 6.3 and keep it required there. This also fixes 6.3, which otherwise has **no required scene** on any route without a crisis. If Celia died at the 6.2 roll, fold the crossroads into the end of `personal-celia-farewell` (Amanda is in its cast), so 6.3 never has two heavy personal scenes. Amanda's 6.2 "course" line (merged §3, Personal course) moves with it.
- **7.3, no project.** The plan makes `term-delivery-late` required only when a project exists, so a player who reserved capital twice has no required scene in 7.3. Give it the "nothing was built" handover face (Marne files "no second appraisal", already in the great-projects dossier) and make it required always.
- **5.3 and 8.1** stay light. That is acceptable: 5.3 is a single main decision with a family beat, and 8.1 carries the nomination. Do not add to 8.1.

### R3. Host scenes too long for one sitting (name of the section to split off)

1. **`term-pec-draft` absorbing `p2-reform-push`.** Five speakers, eight benches and seven clause areas in one meeting; `p2-reform-push` alone has 13 choice lines today. Split off **the bench round** (what each bench wants and will not sign: Mertens, Livia, Lessa) as its own scene, keeping the id `p2-reform-push`, played first in 4.1. Keep **the drafting table** (clauses, Fontes on money, Salgado on powers) in `term-pec-draft`. 4.1 stays at 6.
2. **`p2-files` as the security cabinet.** It carries the families' petition, the river (the cartel stance, five choices, the chapter's security main decision), Salgado's referrals and Daur's invitation. Split off **the river** as `term-cartel-truce`, listed at 3.3 with an `order` right after `p2-files`: same room, same people, two scenes back to back. The referrals and Daur's invitation can stay.
3. **`term-midterm-allocation` hosting `term-debt-second`.** An eight-option debt decision followed by the allocation screen. Split off **"how we owe"** as its own required scene with `order` before the allocation, as the great-powers dossier wrote it. Same Treasury sitting, one map return between.
4. **`term-forum` hosting the green room and the rival's answer.** The rival's answer (`term-other-lectern`) reads the weakest sphere of `term-final-address`, so it can only play after the address. Folded into the forum, it forces forum-after-address or reads an empty address. Split off **the rival's answer** as `term-other-lectern` with `order` after the address (as the endings dossier proposed). The green room can stay.
5. **`term-record-review`.** Record claims, each bench's verdict, the Vanguard's wage floor and the Ledger's call make four sections. Keep it one scene only if the bench part is a hub with at most two conversations. Otherwise split off **the benches** as `party-benches-late` at 7.2, required, short.
6. **The 2.3 mandate loop.** "Mandate scenes loop while room is left" can push a large-budget player past nine stops. The loop must stay inside one green-folder sitting (one map interaction), not one map stop per mandate.

### R4. Themes and regions still absent for more than three turns

| Gap | Walk | Turns | Smallest fix |
|---|---|---|---|
| Security | W1 (any stance that fires no cartel crisis) | 4.2–5.3 (five turns) | Make the river-border section in the 5.2 Ibira host (`term-dry-river` / `region-ibira-landing`) present on both faces, not only with high cartel capacity. The gap shrinks to 4.2–5.1. |
| Religion | W1 (no Baal relationship) | 6.1–8.1 (six turns) | One parish line in `term-late-family` (7.2: Celia at the parish kitchen or the Tabernacle, by `celia_gift`), plus Muul as one of the bench voices offered in the 7.1 record review. |
| Education / technology | W1 (no higher-education mandate) | 4.3–8.1 | Give `term-mandate-education-late` (6.2) a basic-schooling face that always plays when the Education total was not cut; `institution-school-term` (5.2) is already conditional on either mandate. |
| Foreign | W1 when Arguedas left `np_seed` at 0 | 6.1–8.1 | Give `term-arenza` (6.3) a cold face when `np_seed == 0` ("the charter goes ahead without us"). It then plays for every player, and the 6.3 slot finally has its listed scene. |
| Labour (Ibicuí port) | W1 (no strike, no compact) | 4.2 lost | The three faces of the `region-ibicui-port-gate` host leave out the quiet case (no strike and no compact), which today plays from `done.p3-marco`. Add a fourth, plain face: the port delegates' ordinary grievance. |
| Tapira | routes without the railway | 1.3–5.1 (eleven turns) | The 4.1 drafting table's governors' section names Trembolo, since under the decision in section 0 the representation question is about Tapira's and Ibira's over-representation. Add one Tapira readable per chapter (N5). |
| Ibira | routes without the mine or river | 1.3–5.1, then 5.3–8.1 | Already improved by `term-dry-river`. Make sure the 3.3 cabinet's "river" item places a readable on the upper Ibira; keep the Ibira campaign stop. |

### R5. One-crisis rule and ending exclusivity

- **The 8.3 rule is in the wrong turn (my error, copied into the plan).** A crisis fires at a turn end and plays in the next turn. So a rule about the 8.3 turn end has no effect. The useful rule: **no non-terminal crisis fires at the 8.2 turn end** (it would play beside the count). Consider also the 6.1 turn end, so that nothing non-terminal lands on the final allocation turn.
- **Deferred crises must not set their flags.** `evaluateCrises` (`src/core/crisis.ts:72–77`) sets `crisis_<id>` and the crisis `flags` the moment the meter crosses. A crisis that waits for the next turn must keep both unset until it actually fires, or other gates will read a crisis that has not happened. Re-test the meter when it comes up: if it fell below the threshold, it does not fire.
- **Order today is file order.** "Highest meter first" needs a sort, and thresholds differ (5 to 7.5), so sort by meter ÷ threshold. Put terminal-capable crises before non-terminal ones on a tie, so that a deferral never delays an ending the player was warned about.
- **Crisis train.** Four meters open together at 5.1 (`cartel_war` or `cartel_dominance`, `nf_mobilization`, `faith_unrest`), plus the strike, impasse, Avros, legitimacy, barracks, Tarev and brain-drain meters. With one per turn, a neglectful route can get a required crisis in every turn from 5.1 to 7.2. Recommend one quiet turn after each non-terminal crisis (cooldown 1), and at most three non-terminal crises in chapters 5–7 together. Terminal crises are exempt.
- **Forced scenes.** `term-barracks-warning` and the 4.1 command warning carry `order: -15`, which makes them the forced scene and locks the map until they are played (`Game.forcedScene`, `isLocked`). At 6.2 that puts the barracks warning ahead of the final allocation. This is acceptable for a warning, but it should not combine with a deferred crisis in the same turn.
- **Ending exclusivity.** `isAvailable` already offers only the epilogue once `term_ending` is set. `evaluateCrises` keeps evaluating after an ending; add an early return when `term_ending` is set, so that no stray crisis flag lands in the epilogue's reads. I found no ending made automatic by the merge. Reachability of the coup, legitimacy and removal endings is the endings specialist's check.

### R6. Other observations

- **Amanda load.** With the crossroads moved to 6.3, Amanda has a scene in 6.3, 7.2 (`personal-amanda-office`) and 7.3 (afternoon and diary). Variant B of the crossroads ("Amanda's own job offer") overlaps `personal-amanda-office` (7.2). Check with the personal-arc owner whether variant B *is* the office scene. If it is, drop one.
- **Dates.** Section 1 of the plan matches my proposal. With 4.2 in September, the pool scenes of 4.1 now span seven months. That is fine, because they are not date-specific.
- **Ambient layer.** The plan's rule matches section 5c (N4–N5). Free actions (N6) are not mentioned; the fifteen designed actions and canon 50 still stand unaddressed.
- **Dead flags from my dossier.** `midterm_budget_reserved` still needs its reader. In the plan, `term-midterm-allocation` becomes the Treasury sitting, so the final forecast should read it.

## Review of the skeleton pass, round 2

**Verdict: satisfied with the listed fixes.** The term works, but chapter 5 is overcrowded, Mognagna still has seven late-term scenes, and the new rule that "an ignored Front reaches the square" does not hold on the quiet route.

I measured commit cd6f6fa with the harness on the quiet, market and state routes, plus a quiet player who plays only required scenes and a quiet player who skips Solano. Counts are scenes per turn for a player who opens everything offered.

**1. Too crowded or too empty**
- **5.1** has 6 on the quiet route and 9 on the state route. Fold `fiscal-revised-estimate` into the `term-debt-second` sitting. Open `term-constitution-commencement` (no choice in it writes anything) inside `term-lessa-return`. Keep the late mandates the mid-term window opens inside the green folder. Turn `region-ibicui-port-rota` into news.
- **5.2** has 6–8. Merge `region-mognagna-relocation` and `-route` into one water visit.
- **5.3** has 5–7. Make `party-capital-chairs` (writes nothing) Lucas's part of the financing hub in `term-project-second`.
- **6.2** has 6–8. `region-mognagna-arrivals` and `-coast` and `region-tekoku-library` start new business in the "what comes due" turn. Move arrivals into `region-mognagna-land-register` (6.3), the library into `term-tekoku-results` (7.1), and make the coast optional.
- **4.2** has 7 and **3.1–3.3** have 6–7, but those turns hold up. **6.1** (3) and **8.1** (2) are light, and that's acceptable.
- **Merges still not built.** Mognagna has seven scenes from 5.2 to 7.3, and `region-mognagna-route-notice` was never folded into the title report. Amanda has four scenes in three turns: fold `personal-amanda-office` into the crossroads.
- Every turn has a required scene.

**2. Chapter questions and the taper**
- Chapters 3, 4, 6 and 7–8 answer their question.
- Chapter 5 asks three: the second reading, the donations bill, then build or sell. The folds above leave build or sell as its spine.
- Chapter 6 tapers once the 6.2 regional business moves. Chapter 7 is consequences, with Amanda's scenes too dense. Chapter 8 is clean.

**3. Crises on a quiet government**
- **Too few, with warnings that never pay off.** The quiet route fires no crisis at all. The minimal quiet player gets only the port strike at 4.3, because the 4.2 port table was skipped.
- The faith meter sits at 0.85 of its threshold, brain drain at 0.77–0.92 and the strike at 0.78. A quiet player reads both warning notes for several of these crises, and none of them fires.
- **The Front rule as built is narrower than the author's words.** Skipping Solano leaves the Front's meter at 1.9 of 8. Skipping every optional scene leaves it at 0.89. The square comes only with deference to the powers and nothing done for Tekoku. A passed package that gives Tekoku revenue retention or state authority takes 3 off the meter.
- The one-crisis rule, the cooldown and the quiet turn ends are in `TUNING` and behave as intended.

**4. The three changes I would make first**
1. **Fold chapter 5's notices into the sittings that already hold those people** (as in point 1). This ties debt, project and reform together instead of adding stops.
2. **One visit per region per chapter from 5 to 7**, so each region's story is read in one place.
3. **Make the warnings honest.** Either have the Front's crisis fire for a president who never met Solano, or tell the author the rule needs more than that. Then let a government that ignores everything get exactly one more crisis in chapters 5–7, from the meter nearest its threshold. Let the 7.1 `term-record-review` name the meters that came close ("the vigils grew") and who noticed, so the warnings feed the campaign.

## How it feels now (after the simulation pass, 3 December)

The opening month is crowded with ministers, the busiest stretch runs from the first results to the tax reform, and later turns hold fewer stops and longer evenings. At most one crisis comes each turn, after map notes have warned of it. An attentive quiet government lives a calm term: keeping roads, clinics and schools it grows about 25% and wins in the first round; spending nothing it grows about 16% and wins in the second. One that ignores everything meets eight crises. A crisis is now a bad day and a mark: output and order drop when it fires and come back, and each crisis the term has met leaves order and business confidence resting a little lower. That president ends about 6% poorer (it was 16% when every crisis removed a fixed slice of the economy for good) and still loses with one vote in twenty. Still weak: the recession of the government that does not operate is now mild for what it lived through; the last year's few stops have become very long sittings.

## Problems in the night's additions (3 December)

1. At 7.2 `party-faith-count` (about 4,500 words, 16 options) follows `term-late-services` (about 1,600), so a ministry's service report turns into a sitting of about 6,000 words and makes a new decision in the chapter meant for consequences; it should be its own stop in the Sugar Bay hall.
2. At 7.1 `term-record-review` (about 5,000 words) is already the longest scene of the late game, and on the engineered route `term-treasury-late` and the required `term-emergency-orders` add about 3,700 more in the same turn, so on that route 7.1 is the heaviest turn of the term.
3. At 4.3 `household-quiet-evening` (about 1,700 words) follows `p3-year-end` (about 2,400), which already holds the firm's letter and Amanda's reading, so the midpoint "quiet evening" becomes one sitting of about 4,000 words.
4. At 8.2 the final address now carries the last interview, the rival's reply and `household-election-eve` in one evening; together with the campaign stops, the election turn is the longest sitting of chapter 8.
5. 1.1 and 6.3 only grow by one optional scene each (the first morning, and the kitchen light after Amanda's crossroads, which reads Celia's death correctly); acceptable as they are.

### After the vote and the crises were moved into the simulation (4 December)

A quiet president who takes her meetings and keeps the inherited budgets is where she was: growing a little inside the system. A president who does nothing is now clearly different. Each matter she never opens leaves the country a little less orderly and business a little less willing, and that returns only when she takes the meeting. Departments cut below what the country was used to do the same. She meets eight crises, loses about twelve points of output and almost every vote; with every department cut she loses sixteen and the officers come.
