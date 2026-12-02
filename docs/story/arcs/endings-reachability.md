# Endings, election and epilogue: reachability audit

Specialist report, read-only pass on branch `story/first-term-backbones` (2026-11-30). Subject: every way the first term can end and everything said afterwards. Section 2 holds the two matrices.

## 1. Verdict

The ending structure is sound. The term ends in exactly one effective ending. A terminal flag hides every other scene (`src/game/game.ts:82`), and crisis `order` values settle simultaneous triggers: palace −20, Strait −19, command −18, hearing finding −17. Ten endings are implemented. Six are reached by route tests: reelection, defeat, retirement, failed nomination, withdrawal and runoff. Two are reached only by forcing state in a test: resignation and Senate removal. The coup and the fatal palace attempt are reached by deliberate routes. The war after the Strait crisis is implemented but no test asserts it.

What is said afterwards is much weaker. The final address does not assemble sphere fragments at all. It has three generic topics, while the approved manuscript (`TERM-FINAL-ADDRESS.md`) has six topics with tiers. The epilogue is a handover folder of administrative lines. It has nothing for cartels, the Federation, Zharan, the debt balance, corruption (except the removal lines), religion beyond the municipal kitchens, nationalism or NF, education outside the Tekoku library, the armed forces, the palace attempts, or Lara's personal direction. `path_harden`, `path_corrupt` and `path_hold` are never read after chapter 2.

The election is fair at the extremes: good and coalition governments win 100% and careless ones lose 100%. In the middle it is wrong in three places:
- One tax choice decides every "regular" government.
- The Great Project choice has no measurable effect on the vote.
- Submission to the great powers is never punished.

The ignoring stance on endings works: a player who does nothing exceptional reaches the election and the handover folder. But the coup branch carries no warning, and three terminal scenes offer choices that change nothing.

## 2. The arc today

### Matrix A — endings

"Decisions" counts the independent player decisions on the path. "Earned" means several decisions plus a state condition. "Single" means one choice causes it.

| # | Ending (`term_ending`) | Trigger in code | Flags and indices read | Route test reaches it? | Decisions | Warning beforehand | Exclusive |
|---|---|---|---|---|---|---|---|
| 1 | Reelected (`reelected`) | `term-election` → `resolveElection`; `term-runoff` → `resolveRunoff` (`src/game/term.ts`, `src/game/game.ts:181-184`). Winner `lara` | `regionScores` (`src/game/election.ts`): compass fit, CoL gain (cap 6), approval gain (cap 6), GDP above 6% (cap 8), `coalitionCount` (max 3 × 1.25), `scandal()`, candidacy party, `campaign.<region>` × 0.35, rival tilt (economy, arrears, CoL, `submission()`), `popularity.cp/nf`, `pec_electoral_effective` (one vote per state) | Yes: `elections.test.ts`, `election-calibration.test.ts`, `tests/term.test.ts:190` | Earned (whole term) | None in play: no poll, forecast or adviser read of standing before 8.3 (`term-final-forecast` is fiscal only) | Yes |
| 2 | Defeated (`defeated`) | Same, winner not `lara` while `candidate && !withdrawn` | Same | Yes (cuts, austerity, scandal, cv families) | Earned, but see §4.3 on single decisive inputs | Same: none | Yes |
| 3 | Voluntary retirement (`handover`) | `term-nomination` "Finish the term without standing" → `retired` → `term-last-afternoon` (`when: !flag.candidate`) → `resolveElection` with field Lucas/Solano | `retired` | Yes: `tests/term.test.ts:190`, `nomination.test.ts` | Single, by design | Not needed (player's own choice) | Yes |
| 4 | Nomination failed (`handover`) | `term-nomination` answer refused by every party → "Let the filing deadline pass" → `nomination_closed`, `retired` | `opinion.pm/cv/cp`, `avros_outcome`, `accountant_review`, `term_districts`, `labor_compact`, `pec_veto`, `cp_nomination_platform` | Yes: `nomination.test.ts:120` | Earned (PM refusal needs Avros + referral, or PM opinion ≤ −5) | Avros's delegates line in `term-nomination`; nothing earlier names the risk | Yes |
| 5 | Withdrawal after registering (`handover`) | `term-campaign` "File the withdrawal" → `withdrawn` → `term-last-afternoon` | `withdrawn` | Yes: `walks.test.ts:170` | Single, by design | n/a | Yes |
| 6 | Campaign stopped, still on ballot (`reelected`/`defeated`) | `term-campaign` "End the appearances" → `campaign_stopped`; stops, address and interview hidden; count runs | `campaign_stopped` | Yes: `walks.test.ts:171` | Single | Aide's line on the ballot | Yes |
| 7 | Runoff (sub-route of 1/2) | First-round leader ≤ 50% in a three-way field (`resolveElection`); equal-state rule when `pec_electoral_effective` | `runoff`, `runoff_lara`, `runoff_first/second` | Yes: `tests/term.test.ts:944-966`; calibration (almost every PM route goes to a runoff) | — | `term-runoff` | Yes. Defect: a 2–2 tie with four states (Tekoku gone) goes to Lara by array order (§4.10) |
| 8 | Resignation (`resigned`) | `term-hearing` (8.1, `when: hearing_requested`) choice 2 | `hearing_requested` ← `term-case` (7.3, optional, `crisis_avros && (avros_outcome==3 \|\| corruption>=3)`) | Forced state only (`tests/term.test.ts:474`) | Earned to reach the hearing; the ending itself is one choice (fine: it is a resignation) | `term-case`, `term-hearing` clerk | Yes |
| 9 | Senate removal (`removed`) | `term-hearing-finding` (8.2): `corruption >= 5 && opinion.pm <= -2 && opinion.opp < 0` | `corruption`, `opinion.pm/opp` | Forced state only (`tests/term.test.ts:476` sets `corruption = 5`) | Earned in theory; **probably unreachable**: calibration scandal routes peak at `corruption` 3, and the main corruption sources (OPP `medium-fc`/`high` whip deals) raise OPP opinion, which blocks the condition | `term-case`, `term-hearing` | Yes |
| 10 | Assassination (`fatal`) | Crises `palace_incident` (ch ≥ 5) → `_return` (≥ 6) → `_last` (≥ 7); `recordStoryCrises` counts attempts. Attempt 1 is survived. Attempt 2 is fatal if the Jaguars were disbanded, otherwise the guard saves her. Attempt 3 is fatal. `informants == 2` or `initiative.anticorruption` turns any attempt into `safeguard` with no count | `cartels_provoked` (`p2-kesht`), `capacity.cartels >= 65`, `opinion.cartels`, `approval`, `opinion.pm`, `jaguars_defunded`, `informants`, `initiative.anticorruption` | Yes: `endings.test.ts:14` | Earned: Kesht arrests, disbanded guard, low approval, no safeguard | The survived first attempt; Jaguars news (`c1t2-clarion-jaguars`). GDD "cut intelligence −1" and "+1 per Justice investment" are only partly modelled (safeguard instead of +1) | Yes |
| 11 | Coup / civilian authority (`removed`) | Crisis `civilian_authority` (ch ≥ 5, `capacity.armed_forces >= 60 && approval < 48 && (opinion.armed_forces <= -3 \|\| (jaguars_defunded && budget.defense == 'cut'))`) → `term-civilian-authority` → removed unless `opinion.opp >= 2 \|\| (opinion.pm >= 3 && approval >= 48)` | as listed | Yes: `endings.test.ts:7` | Earned (two decisions + low approval), but **the scene's two choices produce the same result** (`authority_response` never read) | **None**: no scene reports military discontent (`institution-defense-report` 4.1 talks equipment only) | Yes. Shares `removed` with #9, so the epilogue gives Salgado's "removal took effect" for a coup |
| 12 | Strait war (`war`) | Crisis `strait_escalation` (ch ≥ 5, `done.p2-mondrath && relation.mondrath <= -5 && aggressiveness.mondrath >= 4`) → `term-strait-crisis`. Mediation resolves it if `relation.vassel >= 0 \|\| mondrath_reply == 3`. "Verify" → `strait_verification` → war if `relation <= -7 && aggressiveness >= 6` → `term-strait-bulletin` | `mondrath_reply`, the Defense `high` tier (−0.3 relation, +0.3 aggressiveness per turn, `content/ministries.json:9`), `relation.vassel` | Crisis yes (`endings.test.ts:21`); **war not asserted** | Earned (protest + high Defense for many turns + refusing mediation) | `p2-mondrath`, the Strait crisis itself. Defense `high` is a budget line that silently drives aggressiveness | Yes |
| 13 | Legitimacy death (GDD p6) | **Not implemented** | — | — | — | — | — |
| 14 | Corruption implosion (GDD p6) | Partly = #8/#9 (Avros). Cartel-capture variant **not implemented** | — | — | — | — | — |
| 15 | Theocratic drift (GDD p6) | **Not implemented**; Elom Durres undefined | — | — | — | — | — |
| 16 | Constitutional crisis (GDD p6) | **Not implemented** | — | — | — | — | — |
| 17 | Legacy endings (two terms, GDD p6) | Second term only | — | — | — | — | — |

**Recommendation for the four design-document endings with no implementation:**

| Ending | Recommendation | Reason |
|---|---|---|
| Legitimacy death | **Build for the first term**, as a resignation offered under pressure (NEW `term-senate-delegation`, §5). It does not end democracy: Mertens succeeds as vice-president. | Canon allows "removal from office" in the first term (`NARRATIVE-CANON.md` §32). It is the only collapse ending for a clean but failing government; today such a government simply loses the vote. |
| Corruption implosion | **Fold into existing endings.** Make #9 reachable (§4.4). Add the cartel-capture exposure route through the cartels dossier (`cartel_dominance` feeding `exposure()`). Add the exile-with-companion epilogue (`NARRATIVE-CANON.md` §33). | The hearing machinery exists; a separate ending would duplicate it. |
| Theocratic drift | **Drop as a first-term ending; seed for a second term.** Add one epilogue line and a `legacy.tabernacle` flag read from the religion dossier's `tabernacle_reach`. | It is a two-term category (`religion.md` §2 item 13). Its character is undefined. |
| Constitutional crisis | **Drop as a first-term ending.** Make it the "Breaking Point" tier of the Democracy fragment and a `legacy.constitution_strained` flag. | Canon §32: "democracy cannot end in the first term". |

### Matrix B — final address and epilogue

The live address is `content/scenes/term/term-final-address.md`. The live epilogue is `content/scenes/term/term-epilogue.md`, with `term-memorial` and `term-strait-bulletin` as terminal variants. The manuscript sources are `TERM-FINAL-ADDRESS.md` and `TERM-ENDINGS.md` › "National closing passages". "Reached" means some route plays it today.

**B1. Final address (GDD 7 sphere fragments vs live)**

| Sphere fragment (GDD / manuscript) | Condition (manuscript) | Live? | Reached |
|---|---|---|---|
| Economy 3×3 (direction × outcome) + "no comparable release" | Direction: policy actually changed; outcome: national output | **No.** Live has no economy topic | — |
| Democracy: strengthened / held / eroded / severe crisis survived | Procedures added; executive orders; crisis survived | **Partly.** Live "constitutional package" topic reports the PEC/Lessa result only; no tier | Yes (`done.term-pec-vote`) |
| Representation addendum (population / GDP / decentralization) | Ratified settlement | **Partly**, inside the same topic (Lessa population lines). No GDP or decentralization line | Yes for population |
| Corruption: clean / mixed / scandal / captured (+ "I will answer" option) | Safeguards, findings, public allegations | **No** | — |
| Geopolitics: bloc / Federation / Zharan / limited / dependency + Mondrath addendum | Treaties, alignment, Strait tension without war | **No** | — |
| Social: broad / limited / deterioration | Services reach | **Partly.** "Review public services" reads only `initiative.public_health` (two lines) | Yes |
| Security: gains / mixed / persistent crime / severe crisis | Cartels, local offices | **No** | — |
| Projects ("what has opened") | `project1/2_operating` | Live only (not in GDD); generic text, no project named | Yes |
| Close: ask for the vote / thank them / farewell | `registered_candidacy && public_programme_position` | **No.** Live close is one line. `registered_candidacy` and `public_programme_position` have no writer | — |
| Opponent response and correction | Topic actually addressed | **No** (manuscript "The question from the other lectern", `TERM-ENDINGS.md:218`) | — |

Dead flags in the address: `final_address`, `address_constitution`, `address_services` (written, never read). `address_projects` is read once in the epilogue.

**B2. Epilogue lines by arc**

| Arc | Live lines in `term-epilogue` (condition) | Reached | Missing |
|---|---|---|---|
| Ending opening | reelected / defeated / handover / removed / resigned (lines 19–27) | Yes (removed: forced state for Senate, route for coup) | Coup and Senate removal share one Salgado line; no fatal/war national lines (those routes skip `term-epilogue`) |
| Great Projects | Generic operating / work-in-progress (33–35); round-2 handover (37–41); address callback (43); access docket (51–53); rail export (55–61); sanitation remaining (63–65) | Yes | **No line names the project or what it changed**: mine, hub, water, river network, housing have none of their own (`great-projects.md` §4.9) |
| Personal: interview | `interview_record` (45–49) | Yes | — |
| Districts / Mertens | petition, break (67–73) | Yes | — |
| Representation / PEC / Lessa | 75–87 | Yes | No line for the equal-state presidential count actually used |
| Labour | `labor_compact` (91), unsigned compact (103) | Yes | No strikes outcome (`strike_unresolved`, Ibicuí port) |
| Religion | Communion kitchens (93–97); centre audit (99–101) | Yes on the kitchens route | No FFF/Tabernacle line; no secular-stance line; theocratic seed missing |
| Tekoku / nationalism | 105–119 | Yes | **No NF/Solano or IDEN line**; Veldra name only in `term-public-record` |
| Debt / Fund | deferral (121), arrears (123–127), reimbursement (129, 147–151) | Yes | **No line on the debt balance, the creditor, or Federation/Zharan alignment** (`great-powers-debt.md` §4.7) |
| Mognagna relief, water, land, coast | 131–181 | Yes | — |
| Ibira | tourism pause (183) | Yes | No indigenous / landing outcome line (manuscript has one) |
| Tapira | none | — | **Missing**: field report (manuscript has it) |
| Neighbours (Arenza, Vassel) | 153–161 | Yes | No line for the Arenzan friendship or for a refused bloc |
| Mondrath / Strait | none (only Tekoku–Mondrath union, 113) | — | **Missing**: tension without war, mediation accepted |
| Cartels and security | none | — | **Missing**: both dismantled / one survives / dominance (manuscript `TERM-ENDINGS.md` cartels passage) |
| Palace attempts | none | — | **Missing**: survived attempt, guard saved her, safeguard |
| Armed forces / dictatorship files | military registers open (187) | Yes | No line for a survived command crisis, held files or Voss staying |
| Education and technology | Tekoku library only (107–109) | Yes | **Missing**: basic schooling, hub, Strawberry, brain drain |
| Corruption | none except the removal/resigned openings | — | **Missing**: clean hands (anticorruption formed, `corruption == 0`), Avros case open, hidden arrangements (`corruption >= 2`, exposure 0) |
| Health / Celia | priority review (185); new-term / family branches | Yes | — |
| Personal direction (harden / corrupt / hold the line) | none | — | **Missing everywhere after 2.x**: `path_*` written in 14 p1–p3 scenes, read only in `p2-reform-vote` |
| Personal next step | departure / abroad / family / Amanda / constituency (237–339) | Yes (`departure.test.ts`) | No exile-with-companion on the corrupt route; resigned/removed travel works |
| Fatal (`term-memorial`) | broadcast, memorial, Amanda (two conditional lines) | Yes | No national passage, although the manuscript allows established ones |
| War (`term-strait-bulletin`) | one radio line | If war fires | No ending text beyond a passenger notice; no national passage |

Dead or never-read flags on the endings path: `palace_account`, `authority_response`, `hearing_counsel`, `hearing_closed`, `runoff_statement`, `handover_notice`, `final_address`, `address_constitution`, `address_services`, `amanda_epilogue_plan` and `constituency_first_work` (both read by tests only, acceptable at the end), and `strait_response` (read only inside its own scene). The address's manuscript close reads `registered_candidacy` and `public_programme_position`, which have no writer. `popularity.nf` has no writer anywhere (`nationalism-identity.md` row 8.3), and `popularity.cp` is only reduced by the CP wing split.

## 3. Canon and author constraints that apply

- Exactly one effective ending. Survived interruptions continue the term. Retirement, withdrawal, defeat, reelection, resignation and exceptional endings stay distinct (`FIRST-TERM-HANDOFF.md` › Campaign and endings).
- Democracy cannot end in the first term. Assassination, removal from office and territorial loss remain possible (`NARRATIVE-CANON.md` §32).
- The military leader opposes intervention, and Voss stays opposed. An independent coup is possible after repeated threats to the armed forces' interests (`NARRATIVE-CANON.md` §43; `TERM-ENDINGS.md` › The order from command).
- No open war in regular play. A Mondrath war may be a terminal first-term development (`NARRATIVE-CANON.md` §36).
- The speech is a political defence, not a verdict; no sphere redeems another; critical tiers need an active arc failure, not neglect alone (`docs/gdd/07-endings/index.md` › Design Philosophy). The manuscript re-voices the fragments as plain record statements with no figures (`TERM-FINAL-ADDRESS.md`), consistent with `STYLE-GUIDE.md`. Use the manuscript register, not the Notion quotes.
- Fix "Northern Partnership": the Federation is to the south (`docs/DECISIONS.md:84`).
- Impeachment's press-freedom irony (`7.2-ending-scenarios.md` › Impeachment). The live `exposure()` partly models it; there is no press-freedom input.
- Survival counter: two default survivals, minus one for disbanding the Jaguars, and the guard credited with at most one save (`TERM-ENDINGS.md` › The afternoon schedule; `DECISIONS.md:113`).
- The campaign only tips close races. A late visit has modest weight (`NARRATIVE-CANON.md` › Election design review; `src/game/election.ts` header).
- Election targets: improving regular routes about 70%, coalition similar, CV about 20–25%, cuts and scandal low (`election-calibration.test.ts` header).
- Equal-state rule: one vote per state to the local winner; a 2–2–1 split goes to a runoff (`NARRATIVE-CANON.md` › Election design review).
- Extensive personalisation of endings, such as the corrupt Lara in exile with companions, never automatic (`NARRATIVE-CANON.md` §33).
- Personal arc: keep harden / corrupt / hold the line open (`DECISIONS.md` › Lara's personal arc).
- Author rules in the brief: no numbers in player text, locked options hidden, prefer side effects through indices, every refusal or failure has a way forward.

## 4. Gaps and defects, ranked

1. **The final address is not the designed ending.** Three generic topics replace the six tiered spheres (B1). It is the one scene where the whole term should speak, and today it is interchangeable between a captured cartel state and a clean reformer.
2. **The epilogue has no national reading for most arcs** (B2): cartels, corruption, great powers and debt, Mondrath, education, armed forces, palace attempts, Tapira, NF. The manuscript text for several of these already exists in `TERM-ENDINGS.md` › National closing passages and is not live.
3. **Single decisive inputs in the election** (calibration, §6):
   - The 3.x tax reform alone decides every "regular" and "hidden" government. Lower taxes or no reform wins (58–64% in the runoff). Progressive taxes lose to Solano in the first round (12/12 consistent).
   - The health/education budget tier alone decides CP and CV candidacies (inherited: 0/8 wins; services: 8/8).
   - The Great Project choice (sanitation, rail, mine or none) gives identical vote shares in every family. The game's largest decision leaves no ballot trace in this sample.
   - Submission wins 100% with Zharani loans and reserved slots: `tiltForeign` is capped inside `tiltCap` 4 and is lost in the runoff.
4. **Senate removal is probably unreachable.** `corruption >= 5` while `opinion.opp < 0` conflicts with how corruption is earned (paying OPP). Only a forced-state test reaches it.
5. **The coup has no warning, and its terminal choice is decorative.** Both options in `term-civilian-authority` lead to the same check. Nothing before chapter 5 tells the player that the armed forces are turning. The ending also reuses `removed`, so the epilogue reports a Senate-style removal.
6. **Personal direction is never closed.** `path_*` flags stop at chapter 3 and are never read in chapters 4–8, the address, the interview or the epilogue. "What power does to an honest person" has no ending.
7. **No read of the race before the vote.** Results are bimodal: Lara either misses the runoff (0%) or wins it with 53–70%, and there is no close runoff loss. The player has no in-fiction signal of the danger before 8.3. Livia or the campaign aide never says "Solano is ahead in Tapira".
8. **Dead terminal choices:** `palace_account`, `authority_response`, `hearing_counsel`, `runoff_statement`, `handover_notice`, `final_address`. The runoff's "Make no further appearances" changes nothing, because campaign points come only from 8.2 stops.
9. **Fatal and war endings skip all national material.** `termEpilogue` routes them to one-scene terminals. The war ending is a passenger notice and nothing more.
10. **Runoff tie-break bias.** Under the equal-state rule with Tekoku gone, four states can split 2–2 in the runoff; `ranked()` keeps array order, so Lara wins ties. Use a national-total tie-break instead.
11. **Strait war is not tested, and it is driven by a budget line.** The Defense `high` tier adds aggressiveness every turn. A player buying security drifts toward war without a scene saying so.
12. **Fatal attempt modelling.** The GDD's "cut intelligence −1" and "+1 per Justice investigation" are replaced by a safeguard that cancels attempts (`informants == 2` or anticorruption). This is acceptable, but `palace_attempts` never shows the player how close the third attempt is. The survived second attempt (`guard`) is the only cue.
13. **Hearing timing.** `term-case` is optional at 7.3, so skipping it is the refusal route and the inquiry simply ends. The canon treats proceedings as continuing independently ("A filing or hearing alone does not transfer office or close an inquiry"), but no epilogue line keeps the open case on record (the registrar passage in the manuscript).

## 5. Proposed skeleton

At most six NEW scenes. The rest are CHANGEs to existing scenes and single epilogue lines.

### Engine (no scene): `sphereRecord(state)`, called once at the start of 8.2

Add it in `src/game/term-story.ts` `prepareStoryTurn` (`chapter === 8 && turn === 2`, or earlier if an early ending fires: call it inside `recordStoryCrises` before `term_ending`). It writes plain-word flags that scenes read, never numbers:

- `record.economy_direction`: `state` / `mixed` / `market` / `none`. Derive it from the policy flags (tax reform, contractor, district settlement, `initiative.*` state programmes, Zharani partner), never from the compass alone. Use `none` when no policy changed, as the manuscript requires.
- `record.economy_outcome`: `growth` (`termRecord().gdpPct >= economyReference`) / `stagnation` (0 to the reference) / `contraction` (< 0).
- `record.democracy`: `strengthened` (`civic_right_in_force` or `archive_military_registers_open` or `pec_passed` without executive emergency) / `held` (default) / `eroded` (immunity vote, `pec_emergency` executive, impasse decree) / `crisis_survived` (`crisis_civilian_authority && !term_ending`). `crisis_survived` requires an active failure, as the GDD asks.
- `record.corruption`: `clean` (`corruption == 0 && anticorruption_formed`) / `mixed` (default) / `scandal` (`exposure >= 0.5`) / `captured` (`corruption >= 4` or cartel dominance from the cartels dossier).
- `record.foreign`: `bloc` / `federation` / `zharan` / `limited` / `dependent`, plus `record.mondrath_tension`. Take these from the foreign-regional dossier's `geopoliticsOutcome()`; do not duplicate it.
- `record.social`: `broad` / `limited` / `deteriorated` from the population-weighted CoL change (`termRecord().col`) and service tiers.
- `record.security`: `gains` / `mixed` / `persistent` / `severe`, from the cartels dossier outcome, palace attempts, a survived command crisis and the Strait.
- `record.personal`: `hold` / `harden` / `corrupt`, as the largest `path_*` with ties to `hold`. Add writers in chapters 4–8 (§7).

### CHANGE `term-final-address` (8.2)

- Slot 8.2, unchanged. Location: the campaign hall (candidate) or the broadcast room (farewell). Cast: Lara, aide, volunteer.
- `when`: unchanged.
- Shows: the manuscript address. A topic hub lists only the spheres with a public record (each topic once): economy, institutions, accountability, neighbours, services, safety, and what has opened.
- Each topic reads its `record.*` flag and plays the matching manuscript line. The economy topic plays one of nine cells, or the outcome line alone when the direction is `none`. The Mondrath addendum and the representation sentence play only where they apply.
- The accountability topic on `captured` offers "Keep my remarks to the published record" or "I will answer for the decisions I authorized". The second option writes `address_owned = true` and `path_hold += 1`.
- Close: "Ask for my vote" appears only if a topic set `address_programme` (a new flag written by any topic in which Lara states a position). Otherwise "Thank them for listening". The farewell close has no request for votes.
- Tone: a sitting president defending a record; the player recognises the spin.
- Effects: none on indices. `address_programme` adds +1 to `campaign.<each region>` (small), so the address is a modest campaign act, not a verdict. Each topic writes `address.<sphere> = true` for the opponent reply and the epilogue.
- Later consumers: NEW `term-other-lectern`, the epilogue callbacks.
- If skipped: there is no address; the epilogue omits its callbacks.
- Remove the dead `final_address`, `address_constitution` and `address_services`, or read them.

### NEW 1 `term-other-lectern` — "The question from the other lectern" (manuscript `TERM-ENDINGS.md:218`)

- Slot 8.2, `order: 9` (after the address).
- `when: done.term-final-address && flag.candidate && !flag.withdrawn && (flag.address.economy || flag.address.accountability || flag.address.neighbours)`.
- Location: campaign office. Cast: campaign aide; Lucas or Solano on the radio (whichever leads Lara in more states, computed at 8.2 into `record.main_rival`).
- Shows: the rival answers the weakest sphere Lara addressed. Lucas speaks to economy and arrears; Solano to CoL, submission and Tekoku.
- Tone: brisk, adversarial, fair.
- Choices:
  - "Correct the specific factual error". Shown only when the record contradicts the rival. `campaign.<rival's best state> +1` (small).
  - "Restate what I said". No effect.
  - "Leave it unanswered". `popularity.<rival party> +0.5` (small; this gives `popularity.nf` its first writer).
- Later consumers: the election; the epilogue's "the rival's charge stood" line.
- If skipped: the rival's line is not heard; nothing changes.

### CHANGE `term-campaign` (8.2): a read of the race

- Add three conditional lines from Livia or the aide before the choices. They read `record.main_rival` and the states where Lara trails (computed at 8.2 like the other `record.*` flags): "Solano is drawing the halls in Tapira and Tekoku." This is the in-fiction warning gap §4.7 asks for, given through people, with no numbers.
- No new choices.

### NEW 2 `term-command-warning` — "The Commanders' Lunch" (warning before the coup)

- Slot: crisis-style, chapters 4–6, `order: -15`.
- `when: chapter >= 4 && !done.term-civilian-authority && capacity.armed_forces >= 55 && (opinion.armed_forces <= -2 || (flag.jaguars_defunded && flag.budget.defense == 'cut'))`. A crisis entry in `crises.json`, threshold 1, fires once.
- Location: Defense ministry. Cast: Voss, one service chief.
- Shows: Voss reports that officers are asking who still speaks for them; he opposes any intervention and says so. The chief is polite and cold.
- Tone: formal, uneasy, nobody threatens anyone.
- Choices:
  - "Restore the Defense line in the next allocation" (cost FC, medium). `opinion.armed_forces +2`; `command_assured`.
  - "Meet the chiefs myself" (cost PT). `opinion.armed_forces +1`; `path_harden += 1` if Lara sets terms, `path_hold += 1` if she listens.
  - "Our budget stands". `path_hold += 1`; nothing else.
- Later consumers: the `civilian_authority` crisis (`command_assured` raises its armed-forces threshold by 1); the epilogue.
- If skipped: none; the coup condition is unchanged, as today.

### CHANGE `term-civilian-authority` (coup)

- Make the choices matter:
  - "Ask the legislature to assemble" survives if `opinion.opp >= 2 || opinion.pm >= 3` (approval is no longer required).
  - "Ask counsel for an urgent ruling" (new; shown if `flag.constitution.authority != 'state'`, i.e. the courts keep jurisdiction) survives if `approval >= 40 || opinion.cp >= 2`.
  - "Give the clerk the responses" is the passive option and survives only if `opinion.opp >= 2`.
- On the terminal branch write `removal_kind = command` and set `term_ending = removed` as now. Add Voss's line that his office refused. Add a closing line that the Senate installed Mertens as acting president. This keeps canon §32: democracy holds and the military does not govern.
- On survival write `command_crisis_survived = true`, read by `record.democracy = crisis_survived`.

### CHANGE `term-hearing-finding` (Senate removal reachable)

- Change the condition to `flag.corruption >= 4 && opinion.pm <= -2 && (opinion.opp < 2 || flag.anticorruption_formed)`. A funded anticorruption office makes the evidence admissible, which makes the irony legible: the cleaner the institutions, the more exposed a corrupt president is (the GDD's press-freedom irony, transposed).
- Write `removal_kind = senate`.
- Add a route test from real choices: Avros bench "quietly", contractor direct, two OPP `medium-fc` deals, the anticorruption mandate, `term-case`, then answer.

### NEW 3 `term-senate-delegation` — "The Delegation from the Senate" (legitimacy death)

- Slot: crisis, chapters 6–7, `order: -16`.
- `when`: a new `legitimacy` crisis in `crises.json`, with weighted pressure, not `expr: 1`. Inputs: national approval below its start by a wide margin; `budget_outcome == 'reduced'`; `strike_unresolved`; `crisis_impasse` fired; `opinion.opp < 0`; `opinion.pm <= 0`. At least three must hold, so it is earned and never caused by one choice.
- Location: palace. Cast: Mertens (as vice-president and OPP), Avros or the PM bench clerk.
- Shows: Mertens, uncomfortable, carries the coalition's request that Lara step aside before the campaign. He says plainly that he does not want her office.
- Tone: quiet, humiliating, dignified.
- Choices:
  - "I will not resign. Tell them to bring a case if they have one." `path_harden += 1`. `popularity.nf +1` and `popularity.cp +1` (medium). The PM nomination at 8.1 needs `opinion.pm >= -2` this term. Play continues.
  - "Give me a programme they can sign." Cost IPI and FC (medium). `opinion.opp +2`, `opinion.pm +1`, `path_corrupt += 1` if paid in district money. Play continues.
  - "I'll sign the resignation." `term_ending = resigned`, `removal_kind = legitimacy`, `ending_free_to_travel`. The Mertens succession line plays in the epilogue.
- Later consumers: nomination, election, epilogue opening.
- If skipped: it cannot be skipped once fired (required crisis). If it never fires, the term continues as today.

### CHANGE `term-nomination` / `term-public-record` (8.1)

- Add one conditional line in `term-public-record`: if `hearing_requested && !term_ending`, the committee's schedule continues whatever the election brings (the registrar passage).

### CHANGE `term-runoff` (8.3)

- "Stand on the programme" gives `campaign.<two states where Lara trails> +1` (small), so the choice is real. "Make no further appearances" removes it.
- Remove `runoff_statement` if unread, or read it in the epilogue.

### CHANGE `term-epilogue` (8.3): national lines

Add one line per arc, each with a condition and a speaker, in the manuscript register. Single epilogue lines are not new scenes. Each needs its owning dossier's flag.

| Arc | Condition | Content note | Speaker / tone |
|---|---|---|---|
| Ending opening, coup | `removal_kind == 'command'` | The Senate installed Mertens; the ministries took his instructions by evening; Voss's refusal is on file. | Salgado, flat |
| Ending opening, legitimacy | `removal_kind == 'legitimacy'` | The resignation took effect; Mertens took the oath in the Senate chamber, not the palace. | Livia |
| Cartels | per the cartels dossier: `cartels_dismantled == 2` / one survives / `cartel_dominance` | Manuscript passage: witness on Tuesday / the office still taking statements / the district office has the files. | Investigator |
| Corruption, clean | `record.corruption == 'clean'` | The accountant's register stays open to the public; no minister appears in it. | Fontes, dry |
| Corruption, open case | `hearing_requested && !term_ending in (removed, resigned)` | The committee's next notice has a date; the election did not change it. | Registrar |
| Corruption, hidden | `corruption >= 2 && exposure == 0` | A filing box Amanda did not open; she asks whether it goes to the archive or home. | Amanda, uneasy |
| Great powers / debt | `record.foreign` and the debt dossier's creditor flag | The next Treasury inherits the creditor's calendar and who must consent to change it. | Fontes |
| Mondrath | `record.mondrath_tension && term_ending != 'war'` | The passenger desk keeps two notices pinned. | Aroun |
| Each Great Project | `legacy.project<id>` for ids 1–6 | One line per project naming the place and what people use (mine shift rota, hub first cohort, water trucks retired, river boats, housing keys). | Local official |
| Education | education dossier's `school_term_followup` or hub cohort | A teacher posts the next term's timetable. | Teacher |
| Labour | `strike_unresolved` / port clearance | The port rota or the unresolved dispute file. | Marco or the port clerk |
| Religion | religion dossier: secular / services / FFF-traded | The Tabernacle hall's meal sign / the parish kitchen register. Theocratic seed: `legacy.tabernacle`. | Amanda |
| NF / identity | `record.main_rival == 'solano' && election_winner == 'solano'`, or IDEN high | Solano's first statement names Tekoku. | Radio |
| Armed forces | `command_crisis_survived`, `archive_military_registers_open`, archive held | The registers' reading room / the chiefs' letter of record. | Registrar |
| Palace | `palace_incident_outcome in (survived, guard, safeguard)` | The cancelled meeting is back on the diary; the guard commander's report credits whom it can. | Official |
| Tapira | Tapira field report flag | Manuscript passage (harvest or research stage). | Agronomist |
| Personal direction | `record.personal` | Three closing images: **hold**: Amanda's notebook, the promises kept, crossed off in her hand; **harden**: Livia already has tomorrow's decisions typed and nobody asks Lara's view of them; **corrupt**: the private statement and who else holds a copy. | Amanda / Livia, no judgement |
| Exile with companion | `record.personal == 'corrupt' && personal_balance >= 12 && cartel deal survives` | The waterfront lease; a visitor from Ibira already on the terrace. | No dialogue choice |

### CHANGE `term-memorial` and `term-strait-bulletin` (terminal variants)

- Add the national lines already public at the moment of death or outbreak: projects operating, treaty in force, Tekoku status. Filter on `term_ending` so that no later action is attributed to Lara (manuscript rule).
- Give the war ending a second beat: the Foreign Minister's last confirmed notice and the successor's broadcast. It stays terminal, with no wartime play.

### NEW 4 `term-last-afternoon-archive` — "The Archive Box"

Optional. Merge it into `term-last-afternoon` if the scene budget is tight.

- Slot 8.3, after `term-last-afternoon`. `when: done.term-last-afternoon`.
- Shows: the manuscript archive box (`TERM-ENDINGS.md:480`). The aide asks which papers go home.
- Choices: "Leave it with the records" (`path_hold`) or "A copy if I'm allowed one".
- This gives retirement its own closing image.
- If skipped: none.

NEW 5 and NEW 6 stay unused, reserved for the armed-forces and cartels dossiers if they need a terminal beat.

## 6. Balance notes

**Calibration numbers** (`TRACE=1 npx vitest run tests/routes/election-calibration.test.ts`, 2026-11-30, 140 snapshots, about 104 s):

| Family | Routes | Reelected | Rate | Lara share range | Losses to Lucas / Solano |
|---|---|---|---|---|---|
| good | 24 | 24 | 100% | 53–68% | 0 / 0 |
| regular | 12 | 8 | 67% | 0–64% | 0 / 4 |
| coalition | 12 | 12 | 100% | 54–70% | 0 / 0 |
| cuts | 12 | 0 | 0% | 0–0% | 0 / 12 |
| austerity | 12 | 0 | 0% | 0–0% | 12 / 0 |
| hidden | 12 | 8 | 67% | 0–64% | 0 / 4 |
| submission | 12 | 12 | 100% | 53–54% | 0 / 0 |
| scandal | 12 | 2 | 17% | 0–60% | 2 / 8 |
| cv | 8 | 0 | 0% | 0–0% | 0 / 8 |
| cvStrong | 8 | 4 | 50% | 0–60% | 0 / 4 |
| cvCuts | 8 | 0 | 0% | 0–0% | 0 / 8 |
| cp | 8 | 4 | 50% | 43–55% | 0 / 4 |

A share of 0% means Lara missed the runoff; the test reports only the decisive round.

Row-level reading:
- In `regular` and `hidden`, every loss is a progressive-tax route and every win is a lower-tax or no-reform route.
- In `cvStrong` the split is the budget deal (`small` loses, `medium-ipi` wins).
- In `cp` the split is inherited versus services budget.
- Within every family, the four Great Project options give identical shares.

**Is the election fair?**
- Can a coherent government of each kind win? Services-led yes (100%); coalition yes (100%); market-led yes, through lower taxes (100% of regular lower-tax routes); CP run yes, with a services budget (50%); CV run only with clinics, schools and a growth budget (50% of cvStrong, 0% otherwise). That is at or above the 20–25% target for the family as a whole (4/24).
- Can a careless one lose? Yes: cuts and austerity lose 100%.
- Is any single input decisive? Yes:
  - the tax reform for average governments;
  - the health/education tier for party switchers;
  - the public hearing for corrupt governments (`scandalPublic` 8 is a cliff; it is intended, but it is one flag);
  - conversely, the Great Project and foreign submission are inert.

**Tuning proposals** (`src/game/election.ts` `ELECTION_TUNING`):
- Raise the Great Project's ballot weight. The simplest lever is a regional term `project: +2` for Lara in a state whose project is operating (`legacy.project<id>` → site region), and +1 nationally for a project that opened anywhere. Re-run calibration; a target band of 2–4 percentage points of share is enough to register.
- Find why progressive tax costs a whole first round. It is probably the ECON compass jump moving Lara away from Ibicuí/Tapira, plus Lucas's tilt. Either soften the compass effect of `p3-tax-reform` (halve its ECON shift) or give progressive taxes a CoL-side reward (transfers). Target: progressive tax should cost 3–6 share points, not qualification.
- Count submission in Lara's own score, not only as a rival tilt: `-0.6 × submission` capped at −4, so the 100% submission family drops to about 60–70%. This coordinates with the great-powers dossier.
- Runoff tie-break: break ties by national population-weighted total, not array order (`src/game/term.ts` `ranked`).
- Bimodality: consider lowering `laraOffset` −9 → −7 and `align` 1.2 → 1.0, so a weak but coherent government reaches the runoff more often and can lose it narrowly. Re-run calibration; keep the cuts and austerity families at or below 15%.
- Crisis meters: `civilian_authority`, `palace_*` and `strait_*` use `pressure: [{expr: "1"}]` with all logic in `when`. Move the inputs into weighted pressure terms, so several weak signals can add up, per the author rule on hidden meters. For the new `legitimacy` crisis, weight approval loss 0.4, reduced budget 0.2, unresolved strike 0.2, impasse 0.2, threshold 0.6.
- Defense `high`: drop its `aggressiveness_rv +0.3` per turn to +0.15. Alternatively, add one Foreign Ministry line at 4.x when aggressiveness ≥ 3, so the drift toward the Strait is told through people.

**Epilogue inputs this subject needs** (all exist already, or are named for the owning dossier): `record.*` (new engine), `legacy.project1..6` (exist), `removal_kind` (new), `command_crisis_survived` (new), `palace_incident_outcome` (exists), `path_*` (exist, need writers after chapter 3).

## 7. Cross-arc dependencies

- **cartels-security:** `cartels_dismantled` / `cartel_dominance` for `record.security`, `record.corruption = captured`, the epilogue line and the exile companion. Also wanted: a cartel input to `exposure()`.
- **corruption:** reachability of `term-hearing-finding` (my condition change); `salgado_resigned` (whether Salgado still speaks the removal line); `anticorruption_formed` as the irony lever.
- **foreign-regional and great-powers-debt:** one function, `geopoliticsOutcome()`, feeding `record.foreign` and `record.mondrath_tension`. I consume it and do not define it. Also the creditor and alignment flag for the debt epilogue line, and submission entering Lara's score.
- **great-projects:** per-project operating flags for the six named epilogue lines, and the ballot weight proposal.
- **armed-forces-files:** owns `term-command-warning` content if it proposes its own discontent scene (use theirs instead of NEW 2); archive-held flags for the epilogue.
- **religion:** `tabernacle_reach` → `legacy.tabernacle` (theocratic seed for the second term), and the secular-stance epilogue line.
- **nationalism-identity:** the first writer for `popularity.nf` (NEW 1 gives one); the Solano victory line.
- **education-technology:** a cohort or schooling flag for the epilogue line.
- **labour-movements:** `strike_unresolved` / port outcome for the epilogue line.
- **personal-arc:** writers of `path_*` in chapters 4–8 (at least four decisions), and the three closing images.
- **representation-parties:** whether the CP/CV nominations should depend on the record spheres; equal-state count line.
- **economy-market / economy-state:** the policy flags that define `record.economy_direction` (which choices count as state-led or market-led).
- **pacing-quiet-government:** a quiet government must get a full address. With `record.*` every sphere has a "held" or "limited" line, so it does.

## 8. Open questions for the author

1. **Legitimacy death in the first term.** Should a failing but clean government be able to fall before the vote, by resignation under coalition pressure? *Default: yes, as NEW 3, and it is refusable.*
2. **Who succeeds after a coup or removal?** *Default: Vice-President Mertens (OPP) as acting president, installed by the Senate, which keeps democracy intact per canon §32.*
3. **Should the address be required for a candidate?** *Default: no, it stays optional. Skipping it forfeits the small campaign bonus and the opponent exchange.*
4. **Is the corrupt exile with a cartel companion first-term content?** *Default: yes, as one epilogue line when `record.personal == 'corrupt'`, the cartel deal survives and the balance covers the lease. No extra scene.*
5. **The weight of a Great Project at the ballot.** *Default: small but visible (2–4 share points), tested by the calibration run.*

## Review of merged proposal, draft 1

Reviewed against `_MERGED-PROPOSAL.md` (sections 0–6) and `mechanics-election.md` §§1, 6, 7 on 2026-11-30. Read-only; nothing measured again.

### Verdict

The plan keeps exactly one effective ending and adopts the main fixes from this dossier: the coup as its own ending, legitimacy death as `term-senate-delegation`, theocratic drift and constitutional breakdown seeded rather than built, an address built from the spheres, an epilogue line per arc, and Livia's read of the race. Four points still need a rule before implementation:

1. The one-crisis queue can starve or delay terminal chains.
2. The coup warning is not yet a hard gate.
3. "Lara's own benefit" has no flag, so Senate removal may stay unreachable.
4. The fatal and war endings, and a market president refused by her own party, still reach an ending with no epilogue reading or no warning.

### 1. Exactly one effective ending

- **Holds** through the existing mechanism: once `term_ending` is set, `isAvailable` (`src/game/game.ts:82`) hides everything except that ending's epilogue. Scene `order` resolves same-turn collisions (palace −20, Strait −19, command −18, hearing finding −17).
- **New value `coup`:** `termEpilogue` falls through to `term-epilogue`, which is fine. Required changes:
  - add a `coup` opening line in `term-epilogue` (today only `'removed'` has one, line 25), in which the Senate installs Mertens, so canon §32 holds;
  - move `tests/routes/endings.test.ts:11` from `'removed'` to `'coup'`;
  - leave the `requests` branch as it is: a coup sets no `ending_free_to_travel`, so the personal choices stay hidden. This is correct, but give the coup route one closing image so it does not end on the clerk.
- **Two resignations share `resigned`:** the hearing and the delegation. Section 4 dropped `removal_kind`. Add `resignation_reason = hearing | delegation` so that the epilogue opening and Salgado or Mertens speak the right line. This is the only collision left in the "one fact, one flag" table.
- **One crisis per turn (§1) and exclusivity:**
  - Rule needed: a terminal crisis (`palace_*`, coup, `strait_*`, `legitimacy`) outranks every non-terminal meter in the queue, whatever its meter value.
  - Otherwise `cartel_war` or `cartel_dominance` (from 5.1) can starve the palace chain. Its gates are chapter ≥ 5, ≥ 6 and ≥ 7, so a delay of two turns pushes `palace_incident_last` past 8.2 and the fatal ending becomes unreachable on exactly the routes that provoked the cartels.
  - `term-hearing-finding` is a `when`-gated scene, not a `crises.json` entry, so the queue does not govern it. Keep it that way.
- **8.2 turn end:** a terminal crisis fired at the end of 8.2 plays in 8.3 before `term-election` (negative order) and ends the term before the count. This is exclusive but unwarned for a coup or war that had no signal in chapter 8.
  - Rule: no terminal chain may *start* in chapter 8. Only a continuation fires there: palace attempt 2 or 3, Strait verification, or the hearing finding.

### 2. A spoken warning one turn before every terminal event

| Ending | Warning in the merged plan | Status |
|---|---|---|
| Coup | 4.1 beat in `institution-defense-report`; 6.2 `term-mandate-defense-late` or a standalone `term-barracks-warning` | **Not yet guaranteed.** The coup can fire from chapter 5. If the meter step was not reached at 4.1, the standalone warning and the coup can come at consecutive turn ends with no gap. Gate the coup crisis on `barracks_warned` with `turnIndex >= barracks_warned_turn + 1`, written by whichever warning scene played. |
| Fatal attempt | The survived first attempt | Present, but nobody *says* they will try again. Add one line to `term-palace-incident` (the official: the review does not say who sent the visitor, so they must assume he was not alone). The fatal attempt is always at least the second, one chapter later. Under the new survival-counter owner, verify that a first attempt can never be fatal. |
| Strait war | `term-strait-crisis`, then verification one or more turns later | Holds. The weighted meter (§5) does not change it. |
| Senate removal | `term-case` (7.3), `term-hearing` (8.1) | Holds. Removal comes at 8.2. |
| Resignation (hearing or delegation) | It is Lara's own choice | Holds; no warning needed. |
| Legitimacy | `term-senate-delegation` is itself the warning; the ending is a choice | Holds, provided refusing it continues play (§5 NEW 3 of this dossier). |
| Nomination refused (market president, R9) | **None** | New gap. R9 raises the PM gate from −4 to 0 and costs PM opinion for market clauses. Unless the CP branch becomes reachable, a market Lara refused by her party only has "let the deadline pass": an unwarned retirement caused by policy. Fix: Avros or the PM bench clerk names the risk at 7.1 `term-record-review` ("The delegates are counting the tax reform and the veto against you"). Also make the CP invitation reachable on that route rather than deleting it. |

### 3. Removal reachable, never automatic

- §3 says removal needs "Lara's own benefit or high government corruption without a blocking coalition, with the press as a modifier". No flag records Lara's own benefit. Candidates are `personal_sale_received` on a reviewed declaration and `celia_priority_decision == 3`; corruption from `path_corrupt` choices is another source. Name one fact (`lara_benefited`) and give it writers, or the branch stays unreachable as it is today (finding §4.4).
- Add the route test from real choices proposed in §5 (CHANGE `term-hearing-finding`).
- "Never automatic": the finding has no choice, but Lara had three before it: `term-case`, answer or resign, and the earlier deals. Keep it that way.
- With `term-case` now opened "from more than one source", skipping it must not make an external case vanish. Recommended: a skipped `term-case` sends the hearing ahead without the government's records, with the same answer or resign choice. Removal is then still avoidable through a blocking coalition, never by ignoring the notice.

### 4. Endings made automatic or unreachable by the plan

- **At risk of becoming unreachable:**
  - the fatal attempt, through queue starvation (point 1);
  - Senate removal, through the missing benefit flag (point 3);
  - the Strait war is still untested: add an assertion to `endings.test.ts` once the weighted meter lands.
- **At risk of becoming automatic:**
  - nomination refusal for a market president (point 2);
  - the fatal attempt, if the armed-forces owner removes the `informants == 2` / anticorruption safeguard (`src/game/term-story.ts` `recordStoryCrises`) without an equivalent. §3 keeps `informants == 2` only as a cartel war-meter term. Then Kesht's "arrest all three" plus a disbanded guard has no defence except approval. Keep one Justice- or Intelligence-tier safeguard (R7 suggests Intelligence) and test both directions.
- **Unchanged:** reelection, defeat, retirement, withdrawal, campaign stopped, runoff, resignation, legitimacy.
- Package VF in `mechanics-election.md` keeps the win rates (coherent 17/17, careless 7/9) and adds close runoff defeats, which is the missing route of a careless government losing a runoff. Its R6 adopts this dossier's tie-break.

### 5. Every arc in the address and the epilogue

The address spheres need explicit homes for arcs the GDD did not plan:

| Arc | Address sphere | Epilogue line (owner flag) |
|---|---|---|
| Cartels (war, dominance, dismantled) | Security; dominance also Accountability `captured` | cartels-security outcome |
| Religion | Services (kitchens) and Democracy (donations clause): **not in the GDD spheres; add one sentence to each** | religion stance; `legacy.tabernacle` seed |
| Nationalism / Tekoku / NF | Democracy (representation addendum, plus a new one-vote-per-state sentence) and Security `severe` for disputed authority | Tekoku lines exist; add the NF/Solano line |
| Education and technology, hub | Services | `hub_partner`, `hub_readiness`, schooling |
| Great powers, debt, Tarev | Abroad (`address.abroad`, `foreignStance()`) and Economy | creditor, `debt_bonds`, `fund_conditions` |
| Great Projects | "What has opened" and Economy | one line per `legacy.project<id>` |
| Labour, port | Economy | `port_settlement` |
| Armed forces, files | Democracy (`strengthened` if registers open; `crisis_survived` from `authority_survived`) and Security | `files_outcome`, `authority_survived` |
| Corruption | Accountability | clean / open case / hidden |
| Personal course | none (only the "I will answer" option) | `lara_course` closing image. **§3 "Personal course" does not mention the epilogue: add it** |
| Bench debts (`bench_debts`) | Democracy, as the coalition addendum the GDD left open | honoured / broken |
| Celia (death or life), Amanda crossroads | none | existing family branches; add a `celia_died` branch |
| Election | — | `election.reason.<region>` lines (`mechanics-election.md` 7.2 item 6) |

Two remaining holes:
- **Fatal and war routes skip `term-epilogue`.** Under "a line for every arc" they still get none. Give `term-memorial` and `term-strait-bulletin` the subset that was already public (projects operating, treaties in force, Tekoku status, files outcome), as §5 of this dossier proposes.
- **`record.*` must be computed on early endings too.** Compute it when `term_ending` is set (in `recordStoryCrises` and on scene completion), not only at 8.2. Otherwise the coup, removal and resignation epilogues read empty spheres.

### 6. Chapter-8 load (for pacing)

- **8.1:** nomination, public record with Livia's read, and the hearing when eligible. That is three required scenes, at the limit.
- **8.2:** forum host (other lectern merged), up to three stops, address and interview: six for a thorough candidate, within budget. A retiring Lara has only the address and the interview, which is fine.
- **8.3:** election or last afternoon (now with the archive box), runoff and epilogue: within budget.
- No ending scene puts a turn over budget. The legitimacy crisis at 6.1 joins `term-files-reckoning`, the awards and `term-final-forecast`. Pacing should confirm that 6.1 stays under six interactions when the delegation fires.

## Review of the skeleton pass, round 2

Reviewed on 1 December 2026 at commit `cd6f6fa`, read-only.

**Verdict: satisfied with the listed fixes.** The three most important points:
1. The two resignations share one epilogue opening. Resigning to the Senate delegation reads the hearing's line about "the committee's exhibits".
2. A withdrawn Capital Party ticket prints two false lines.
3. The Strait war is reachable only by a deliberate route, and no test checks it.

**Method.**
- 40 random walks through the whole term (seeds 200–239), from a scratch vitest file kept outside the repository.
- One re-run of `tests/routes/election-calibration.test.ts` with tracing on.

Random walks play carelessly, so they measure the early endings. The calibration measures the elections.

### 1. Each ending

| Ending | Reached on an ordinary route | Warned a turn ahead | Epilogue |
|---|---|---|---|
| Reelected, Popular Movement ticket | Yes. Calibration: good 24/24, regular, coalition and hidden corruption 8/12 each | Livia's read of the states at 8.1 (`term-public-record`) | Full |
| Reelected, Communist Vanguard ticket | Only with clinics, schools and a growth budget (cvStrong 4/8); cv and cvCuts 0/8 | Same | No line names the Vanguard ticket |
| Reelected, Capital Party ticket | cp 4/8 (services budget) | Same | Lucas's vice-presidential oath line, correct |
| Defeated by Lucas or Solano | Yes (cuts, scandal, cv families) | Same | Full: state-by-state reasons and the winner named |
| Defeated by the Movement | Yes: the Capital Party ticket with the inherited budget loses 4/8 to the Movement's candidate | Same | Holds (section 4) |
| Retirement / handover | 18/40 walks | — (her own choice) | Full, with the election-night call by `bond.*` |
| Removal (Senate) | 5/40 walks | Committee request at 7.3 (`term-case`, three sources), hearing at 8.1 | Salgado's opening, distinct |
| Resignation at the hearing | 9/40 walks | Same | Correct |
| Resignation to the Senate delegation | Seed 210 | Mertens alone a turn earlier (`term-senate-warning`, `legitimacy_warned`) | **Wrong opening**: `resignation_reason` is written in both scenes and read nowhere, so the delegation route plays Salgado's hearing line |
| Coup | 5/40 walks | `barracks_warned` a turn earlier at least, never before 6.3 | Own opening in `term-civilian-authority` (Mertens installed by the Senate), distinct from removal |
| Fatal attempt | 3/40 walks | Kesht at the guard review: "they will come back… I can't promise you the second time ends like the first" | `term-memorial` with the already-public subset, as intended |
| Strait war | **0/40 walks**; `endings.test.ts` asserts only the crisis | Strait crisis, then verification at a later turn end | One radio bulletin, Aroun's beat and the public subset |
| Tekoku separation | 0/40 walks (`tekoku.test.ts` covers it) | Assembly return, then the Senate vote | Has a line. Not a term ending: the term continues and the count certifies the remaining states, as canon wants |

**No epilogue line for survived crises:**
- a coup survived (`authority_survived`, read only by `record.democracy` in the address);
- the delegation refused or settled by a programme (`delegation_answer`);
- palace attempts survived (`palace_incident_outcome` survived / guard / safeguard);
- the Front's rally (`crisis_nf_mobilization`);
- the faith vigil (`crisis_faith_unrest`);
- the Strait mediated (`strait_crisis_resolved`).

Their record otherwise survives only in the address spheres.

### 2. Unreachable, accidental or indistinguishable

- **Reachable only on purpose:** the Strait war. Mediation succeeds whenever `relation.vassel >= 0 || mondrath_reply == 3`, which holds on almost every route. War then needs the player to choose "verify" over mediation and to have pushed Mondrath to relation ≤ −7 and aggressiveness ≥ 6.
- **Indistinguishable:** the two resignations (section 1).
- **Election fairness, new since the first dossier:** the austerity family (Planning cut, lower taxes) now wins 12/12 (share 59–60%); it lost 12/12 before. A careless market line is now rewarded. The cuts family still loses 12/12 (8 to Lucas, 4 to Solano); scandal wins 1/12.

### 3. The author's three paths

- **Communist** (hard, powerful, a second-term revolution in view).
  - Present: the state-economy direction line, the wage floor, Marco's platform line, coalition offers.
  - Missing: no line says that power changed hands, none names a Vanguard ticket or a governing coalition with the Vanguard, and no flag seeds the second-term revolution.
- **Democratic welfare state.** It reads only in fragments: schools, works, files opened, and the personal "hold" line. `record.social` and `record.democracy` are spoken in the address and the record review, never in the epilogue, so the welfare state is never named at the end.
- **Median.** The "neither sold nor taken over" line works. The personal default "You leave these four years without having become one thing" reads as a failure. That contradicts the author's note that median paths are worth playing (`AUTHOR-DIRECTION-2026-11-30.md`, answer 12).

### 4. Capital Party ticket and defeat to the Movement

**Holds on a contested Capital Party run:**
- `term-election` and the epilogue say which states "stayed with the Movement";
- the return names Pelan Avros, or the bench leader when he is charged or gone;
- Avros, or the bench leader, comes up the stairs at the handover;
- the Lucas line follows the result and `bond.lucas`;
- "The Popular Movement ran its own name against you" shows only when the Movement did not win;
- the constituency option (`candidate == 'pm'`) is hidden.

**Breaks on withdrawal after a Capital Party filing.** `electionField` becomes Lucas against Solano, and `thirdCandidate` returns `cp`. Then:
- `[if: flag.candidate == 'cp' && flag.term_ending != 'reelected' …]` says Lucas "stood second on your ticket… gone back to his party" while he may be president-elect;
- "The Popular Movement ran its own name against you" prints although the Movement fielded nobody.

Fix: gate both on `!flag.withdrawn`, and add one line for a withdrawn ticket in which Lucas runs in his own name. Still unwritten, as `_HANDOFF.md` §6 notes: what becomes of Vice-President Mertens on that ticket.

### 5. The three changes I would make first

All three tie existing flags together; none is a new system.

1. **Fix the false openings.**
   - Read `resignation_reason` in the `term-epilogue` opening: Mertens or the Senate clerk for `delegation`, Salgado for `hearing`.
   - Add the `!flag.withdrawn` gates from section 4.
2. **One closing line about the kind of country.**
   - Key it to existing record flags (`record.economy_direction`, `record.social`, `record.democracy`, plus `candidate == 'cv'`, `coalition_offer.cv` or the wage floor). It names one of three images: the communist shift of power, the welfare democracy, or the median government that kept the balance.
   - Write the same value to `legacy.course` for a second term.
   - Reword the "open" personal line so it is not a failure.
   - Add the six single lines for survived crises listed in section 1.
3. **Make the Strait war earned through diplomacy.**
   - Make mediation succeed when the neighbours stand with Kunasai (`arenza_charter_in_force`, `vassel_member`, or `relation.vassel >= 2`), not by default. Neglecting the neighbours then becomes the ordinary road to war.
   - Assert `term_ending == 'war'` on the deliberate route in `tests/routes/endings.test.ts`.

## How it feels now (2 December)

The term ends at the ballot, by Lara's own hand, or cut short. She seeks a party's nomination, campaigns state by state, gives an address built from her record and waits for a count Livia has read to her; underneath, each state weighs its living conditions and her politics. A government that delivered is reelected and opens a new diary; one that cut and drifted loses to Lucas, to Solano or, on the Capital Party ticket, to her own former party. Earlier, after a warning, the Senate can remove her, its delegation can ask her to resign, the barracks can move, an assassin can succeed, or the Strait can go to war. The epilogue still reads as a ledger of single sentences rather than a last afternoon.
