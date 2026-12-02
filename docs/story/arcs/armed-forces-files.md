# Armed forces and the Military Dictatorship Files — arc dossier

Read-only specialist report, branch `story/first-term-backbones`, 2026-11-30. Scope: the armed forces as a faction (Voss, General Ernesto Cazal), the Defense minister's briefing, mandates and report, the Jaguar Guard, the palace attempts and the assassination ending, the civilian-authority crisis and the coup ending, and the dictatorship files (Rosa Delmar's petition, `p2-files`, the registry chain, the military registers, Voss's resignation).

Note on naming: `term-memorial` is **not** a dictatorship memorial. It is the death notice for the fatal ending. Nothing in the repo is a memorial to the disappeared.

## 1. Verdict

The arc has a good seed and two working terminal mechanisms, but no middle and no reckoning. Chapters 1 to 3 do what the author asked: a petition, a courtyard warning, a cabinet meeting, all quiet. After 3.3 the files never "explode". The only continuation is a registry chain at 5.1–5.2, and it only exists for the player who received Rosa in person and commissioned the study. Its one cost, Voss's resignation, has no barracks reaction behind it. The armed forces faction is effectively inert: it has no compass, so every opinion effect drifts back to −2 within about three turns, and Voss's loyalty is written fourteen times and read nowhere. The coup crisis is reachable only through one combination (Jaguars disbanded plus Defense cut plus low approval). It arrives with no warning from a character, and its "survived" branch has a condition that can never hold. The palace chain works mechanically but its first attempt has no prior warning. Of the four stances, only "open the files" has any later beat, and that beat is a resignation. "Leave the barracks alone", "buy their loyalty" and "lean on the army" get nothing after chapter 3. The families get an outcome only on the release route.

## 2. The arc today

| Slot | Scene | What happens | Flags / effects written | Read by |
|---|---|---|---|---|
| 1.1 | `p1-blue-room` | Voss introduced; old border equipment | — | — |
| 1.1 | `p1-inauguration` | If the speech skipped FORCE, Voss stands silent on the balcony | `address_skipped_force` (read here) | — |
| 1.1 | readable "The armed forces" | Officers' clubs discuss the speech; Cazal makes no comment | — | — |
| 1.2 | `p1-justice-briefing` (anteroom) | Families of the Disappeared; Rosa Delmar | `files_petition` 1/2/3; on 1: `voss loyalty −1`, `armed_forces opinion −1`, −1 STRUCT; then `delmar_acknowledged`, `delmar_time_asked`, `path_hold` | `p1-defense-jaguars`, `p2-files`, `term-archives` (only `==1`), news `c1t2-voice-families` / `-anteroom` |
| 1.2 | `p1-defense-jaguars` | Disband / trim / keep the Guard; Voss's redline on the files; border boats | `jaguars_defunded` (+ `armed_forces opinion −2`, voss −3), `jaguars_trimmed`, `jaguars_kept`, `files_promise_voss`, `seen_defense_briefing`, FORCE/STRUCT | `jaguars_defunded`: palace resolution, civilian-authority gate, news, readable. `files_promise_voss`: `p2-files`. **`jaguars_trimmed`, `jaguars_kept`, `seen_defense_briefing`: never read** |
| 1.2 | news `c1t2-clarion-jaguars` / `-tekoku` | Reaction to the Guard decision | — | — |
| 2.3 | `term-first-allocation` | Defense tier cut/low/regular/high, applied every turn | `budget.defense`; cut: voss −1, `armed_forces opinion −0.5`/turn; high: `domestic_security`, cartels capacity −2 | `budget.defense`: civilian-authority gate. **`domestic_security`: never read** |
| 2.3 | `term-mandate-defense` | Ballistics Institute or border staff | `mandate.*` → `initiative.*`; Institute writes `military_prowess` | `institution-defense-report`. **`military_prowess`: never read** |
| 3.1 | news `c3t1-clarion-generals` | "The generals are worried" | when `compass.FORCE <= -3` | — |
| 3.2 | `p2-dry-season` | Army delivers food (option) | `famine_relief = 2`, voss +1, FORCE +1 | — |
| 3.3 | `p2-files` | Salgado and Voss on the petition: study / statement / shelve | `files_study`, `files_statement`, `files_shelved`, `seen_files` | `files_study` → archive chain. **`files_statement`, `files_shelved`, `seen_files`: read only inside the scene** |
| 3.x | `p3-crisis-strikes` | "Police first, the army if necessary" | `strike_force_used`, FORCE +2 | `bills.json` only; nothing on the barracks side |
| 4.1 | `institution-defense-report` | Equipment register | `defense_report_action` | **never read** |
| 5.1 | `term-archives` | Rosa gets the registry's receipt (only if she was received in person) | `archive_reply` private/meeting | **never read** |
| 5.1 | `institution-archive-search` | Authorize the search (only after the study) | `archive_search_requested` / `_deferred` | `institution-archive-reply`. **`_deferred` never read** |
| 5.2 | `institution-archive-reply` | Registry reply; with the study, open the two cleared registers | `archive_search_reply` (**never read**), `archive_military_release_ordered` / `_held` (**`_held` never read**) | `term-story.ts:240` → next turn `archive_military_registers_open`, `voss_resigned` |
| 5.3+ | engine | Registers open; Voss resigns; `defense_office` scenes show "Acting Defense Minister" | `voss_resigned` | `game.ts:159`, `withCurrentOfficeholders`, epilogue line |
| 6.2 | `term-mandate-defense-late` | Same two initiatives | as 2.3 | as 2.3 |
| ≥5 | crisis `palace_incident` → `term-palace-incident` | First attempt, always survived | `palace_attempts`, `palace_incident_outcome`, `palace_account` (**never read**) | `term-story.ts:287` |
| ≥6 | `palace_incident_return` → `term-palace-return` | Second attempt: Guard saves (kept/trimmed) or fatal (disbanded) | `term_ending = fatal` | `term-memorial` |
| ≥7 | `palace_incident_last` → `term-palace-last-report` | Third attempt: fatal | `term_ending = fatal` | `term-memorial` |
| ≥5 | crisis `civilian_authority` → `term-civilian-authority` | "They have named an authority to act in your place" | `authority_response` (**never read**); `term_ending = removed` | `term-epilogue` (shared Salgado "removal" line) |
| 8.3 | `term-epilogue` | Amanda: registers' reading room, Voss's handover | reads `archive_military_registers_open` only | — |

Gates (`content/crises.json`):
- `civilian_authority`: `chapter >= 5 && capacity.armed_forces >= 60 && approval < 48 && (opinion.armed_forces <= -3 || (flag.jaguars_defunded && flag.budget.defense == 'cut'))`, threshold 1, pressure `1`. No signals.
- `palace_incident`: `chapter >= 5 && cartels_provoked && capacity.cartels >= 65 && opinion.cartels <= -3 && (approval < 48 || opinion.pm < 0)`. No signals.
- Palace resolution (`term-story.ts:287–298`): `informants == 2` or `initiative.anticorruption` gives `safeguard` every time and never counts an attempt. Otherwise attempt 1 survives, attempt 2 is saved by the Guard unless disbanded, attempt 3 is fatal.

Tests: `tests/routes/endings.test.ts` covers the coup (disband + Defense cut + Health/Education cut + receive Rosa + refuse the strike) and the fatal palace route. `tests/term.test.ts:1076–1121` covers the release → resignation and the Guard save.

## 3. Canon and author constraints

- `docs/DECISIONS.md` › Facts confirmed (Jaguars quick event, −1 survival; early endings: Assassination with survival counter 2).
- `docs/DECISIONS.md` › Light themes & crises: the files are only a seed in ch1–3 (petition/news) and explode later. Crises come from hidden meters built from several indices and flags, with signals before they fire. Triggers must be rich, not one-liners.
- `docs/story/NARRATIVE-CANON.md` › 43 Armed forces: the current military leader opposes intervention. The forces want autonomy, sovereignty, budget, honour and protection on the files. They do not want a dictatorship. Antagonism is graduated. "Repeatedly threatens their interests without addressing their institutional power" leads to opposition, alignment with rivals or an independent coup unrelated to Solano. The coup is a terminal removal, not a playable regime.
- `NARRATIVE-CANON.md` › 32/41 (first-term arcs): democracy cannot end in term 1. Every major arc reaches a recognisable finale, even an unsuccessful one.
- `NARRATIVE-CANON.md` line 16 (gated choices): with loyal intelligence and military cooperation, a president could offer a deceptive alternative to genuine archive disclosure.
- `NARRATIVE-CANON.md` › 05–06: keep the Amnesty Act and the archive conflict. Military-rule nostalgia is rising. "Do not lock specific archive mechanics yet."
- `NARRATIVE-CANON.md` › Jaguar Guard benchmark clarification: two survivable attempts; disbanding removes one; the ceremonial trim keeps the protection; if the margin matters, credit the Guard with the save. No second bonus.
- `NARRATIVE-CANON.md` › 68 (early endings): risk depends on antagonised groups, their capacity, institutional support and precautions, not merely extremism.
- `docs/story/BIBLE.md` › 11: the files explode "term 1 late / term 2"; do not resolve early. › Voss: "not a putschist"; arc: files seed → explosion; the cartel deployment question. › Factions: Cazal is the one who actually commands.
- `docs/gdd/07-endings/7.2-ending-scenarios.md` › Death: counter 2; Jaguars −1; cut intelligence −1; each J&I investigation into the factions +1.
- `docs/gdd/05-mechanics-reference/ministries-and-cabinet/defense.md`: Voss's redline is opening the military-rule files. Standing themes: the petition, Mondrath meetings, and the cartel arc.
- `docs/story/production/FIRST-TERM-ROUTE-REVIEW.md` › Companion terminal checks: a survived attack returns to government. "Civilian authority and the Strait have their own effective outcomes. They cannot reuse the removal transition." The code reuses `removed`, which contradicts this.
- Author rules from the brief: no numbers in player text, locked options hidden, back to the map, no new chains where reuse works, refusal/deferral must lead somewhere, one effective ending.

## 4. Gaps and defects, ranked

1. **The files never explode.** After `p2-files` (3.3) the only continuation is the registry chain. It needs `files_petition == 1` (term-archives) or `files_study` (search, reply). Players who sent Salgado (2), declined (3), issued a statement or shelved it get no later beat, and no news, scene or epilogue line. Even on the release route, the "explosion" is a resignation that happens off-screen between turns. No officer, no Cazal, no press and no family reacts.
2. **The armed forces faction cannot hold a grudge.** `world.json` gives `armed_forces` no compass, so `loyaltyRV` is a fixed −2 (`alignment.ts:11` returns 0). Every `armed_forces opinion` effect (−1 Rosa, −2 Jaguars, −0.5/turn cut) decays at 0.6 per turn (`turn.ts:157`, `TUNING.drift.loyalty`). The coup gate's `opinion.armed_forces <= -3` branch is practically unreachable by chapter 5. The only live path is `jaguars_defunded && budget.defense == 'cut'`, which is one-liner logic. Opening the registers moves nothing.
3. **The coup arrives without a character warning.** `civilian_authority` has pressure `1` and threshold 1, so it fires the turn its `when` becomes true, with no signal step. The only warnings are Voss's officers'-clubs line (1.2) and the Clarion headline (3.1), both gated on `compass.FORCE <= -3`. Neither is tied to the actual trigger.
4. **The coup's survival branch is dead code in half.** The scene saves Lara if `opinion.opp >= 2 || (opinion.pm >= 3 && approval >= 48)`. The crisis only fires when `approval < 48`, so the second clause can never hold. A survived coup also writes only `authority_response`, which is never read. Nothing changes in the barracks, in Voss's position, in the press or at the election.
5. **The coup reuses `term_ending = removed`.** The impeachment (`term-hearing-finding`) uses the same value. `term-epilogue` prints the same Salgado line for both. This contradicts the route review and the corruption dossier's finding.
6. **The first palace attempt has no prior warning.** There is no signal on `palace_incident`. The second and third attempts are warned by the first, which is acceptable. But nothing before chapter 5 tells Lara that a threat is building.
7. **A minor-looking choice dominates the palace chain.** `informants == 2` (p2-kesht "use them") or the anti-corruption department returns `safeguard` on every attempt and never counts one. The GDD counter (intelligence cut −1, J&I investigations +1) is not modelled: `budget.intelligence` is not read. The cartels dossier reports the same issue.
8. **Buying loyalty buys nothing.** High Defense, kept Jaguars, `files_promise_voss` and the army relief in the drought all raise `voss loyalty`. Nothing reads `loyalty.voss`, so Voss's loyalty never opens an option, never protects against the coup and never shows at the election.
9. **Leaning on the army has no barracks consequence.** `strike_force_used`, `famine_relief == 2` and `domestic_security` do not raise the army's capacity or confidence, and are not read by any of this arc's scenes. Canon 43 implies the opposite: an army used for order gains weight.
10. **The families have an outcome on only one route.** Rosa's arc ends at 5.1 (`term-archives`) for petition 1 and nowhere else. `archive_reply`, `archive_search_reply`, `archive_search_deferred` and `archive_military_release_held` are dead.
11. **Dead flags in this arc:** `jaguars_trimmed`, `jaguars_kept`, `seen_defense_briefing`, `seen_files`, `files_statement`, `files_shelved` (outside the scene), `defense_report_action`, `military_prowess`, `domestic_security`, `archive_reply`, `archive_search_reply`, `archive_search_deferred`, `archive_military_release_held`, `palace_account`, `authority_response`. **Reads with no writer:** none found.
12. **The coup has no actor.** The broadcaster receives an anonymous statement. Cazal, the man who commands (BIBLE), appears only as a portrait face and one readable line. Canon wants an independent military coup, so the player should meet the man before his name is on the statement.
13. **The canon gated "deceptive disclosure" has no home.** The nationalism dossier proposes a Kesht-curated release (C6). That should live inside the reckoning scene proposed below, not as a third option bolted onto the registry reply.

## 5. Proposed skeleton

Design principle: one hidden meter (the barracks), one reckoning scene that every route reaches, one warning scene that the meter triggers, and changes to existing scenes. That makes **four new scenes** plus edits. Everything else reuses the palace chain, the registry chain and the epilogue.

### Engine and data changes (no scene)

**C0 — give the armed forces a memory.**
- `world.json` › `armed_forces`: add a compass (FORCE +6, STRUCT +3, IDEN +2) and a relevance concentrated on FORCE. A president who preaches against armies now has a lasting lower rest value, and one who leans on order a higher one.
- Make the structural effects persistent with `_rv`: Rosa in person `[armed_forces opinion_rv -1]`, Jaguars disbanded `[armed_forces opinion_rv -1]` (keep the extra −1 transient), registers opened `[armed_forces opinion_rv -2]`, `[cazal loyalty_rv -2]`.
- Leaning on the army raises the army's weight: `strike_force_used`, `famine_relief == 2`, Defense High and `cartel_war` via the army (cartels arc) each give `[armed_forces capacity_rv +3]` and `[armed_forces opinion +1]` (transient). Gratitude fades. Weight stays.

**C1 — `civilian_authority` becomes a meter (barracks pressure).** Static sum, threshold 6, `when: chapter >= 5`. Steps: at 0.5, readable `sig-barracks-clubs` (officers' clubs; retired generals on television) plus a Clarion piece. At 0.75, the warning scene `term-barracks-warning` becomes available. Fire at 1.0, and only if `done.term-barracks-warning`, which guarantees a spoken warning.

Pressure terms (weights proposed):

| Term | Weight |
|---|---|
| `flag.archive_military_registers_open` | +3 |
| `flag.files_outcome == 'opened'` after a public refusal to meet Cazal (`barracks_answer == 'refused'`) | +1.5 |
| `flag.jaguars_defunded` | +1 |
| `flag.budget.defense == 'cut'` | +2; `'low'` +0.5; `'high'` −1 |
| `flag.voss_resigned` (no buffer between barracks and palace) | +1 |
| `compass.FORCE <= -3` | +1 |
| `(capacity.armed_forces − 60) × 0.1` | (leaning on the army makes a coup *feasible*) |
| `(48 − approval) × 0.15` | (weak government invites it) |
| `-opinion.armed_forces × 0.4` | |
| `flag.cazal_retired` | −3 (civilian control asserted, see N2) |
| `flag.files_outcome == 'compact'` | −2 |
| `loyalty.voss >= 2 && !flag.voss_resigned` | −1.5 (bought loyalty finally counts) |
| `flag.authority_survived` | ends it (crisis `fired`) |

Ignoring everything (regular Defense, Guard kept, no files, normal approval) stays near 0 and never fires. Opening the files alone, at regular Defense with healthy approval, reaches about 3 to 4: enough for clubs and press, not enough for the warning. Opening plus a weak government, or disbanding plus a cut plus low approval, crosses 4.5 and then 6. This keeps the existing endings test route reachable (disband + cut + weak ≈ 6+).

**C2 — separate the coup ending.** `term_ending = 'coup'` (new value), routed to `term-epilogue` by the existing default in `termEpilogue`. Add one `coup` opening line (see N4). Update `endings.test.ts` to expect `'coup'`.

**C3 — survival counter as in the GDD.** In `recordStoryCrises`: `survival = 2 − jaguars_defunded − (budget.intelligence == 'cut') + (protection_reinforced) + (initiative.anticorruption || initiative.judicial ? 1 : 0)`, capped at 3. Each attempt counts. The outcome is `fatal` when `attempts > survival`. Otherwise it is `guard` if the Guard exists and this was the save that mattered (`attempts == survival` and not disbanded), or `safeguard`/`survived`. Remove the unconditional `informants == 2` bypass and hand it to the cartels arc as an input to the palace meter's *timing*, not as immunity.

**C4 — `palace_incident` gets a signal step.** Convert it to a meter (the cartels dossier proposes the inputs) with step 0.6 → it opens the warning branch of `institution-defense-report` (CHANGE below) if not yet played, or the readable `sig-guard-threat` (the Guard captain's memo) otherwise.

**C5 — one durable outcome flag for the families: `files_outcome`.** Values: `opened` | `compact` | `curated` | `sealed` | `waiting`. It is written by N1, or set to `waiting` by `prepareStoryTurn` at 8.1 if unset. It is read by the epilogue, `term-campaign-mognagna`, the final address and the election (section 6).

### CHANGE `p1-justice-briefing` (1.2) and `p1-defense-jaguars` (1.2)
- Keep the text. Effects: Rosa in person → `opinion_rv` as in C0. Jaguars trimmed and kept become live through N3 and the palace text. `seen_defense_briefing` can be dropped.
- Skip route: both are scheduled; no skip.

### CHANGE `p2-files` (3.3, "The Names We Carry")
- Stays a seed. Add one line by Voss in `close`, shown when `compass.FORCE <= -3 || flag.jaguars_defunded`: Cazal has asked to be "kept informed in writing". This is Cazal's name in Lara's ear before chapter 5.
- `files_statement` and `files_shelved` become live through N1's opening.
- Skip route: `required: false`. If skipped, N1 still plays (the leak), and Salgado notes that the cabinet never took a position.

### CHANGE `institution-defense-report` (4.1, "The Equipment Register") — the first palace warning and the army's voice
- `when` unchanged. Add a second beat shown if `flag.cartels_provoked || meter(palace_incident) >= 0.6`: the Guard captain (or the federal police chief if `jaguars_defunded`) reports a pattern near the Residence and asks for more people on the detail.
  1. **"Reinforce the detail."** Cost 4 FC. `protection_reinforced = true` (+1 survival, C3).
  2. **"Keep the current arrangement."** No cost; Kesht's office is told.
- Add a third beat shown if `capacity.armed_forces >= 75` (the army has been used for order): Voss notes that Cazal is "enjoying the newspapers". It is a small foreshadowing, with no choice.
- `defense_report_action` stays (equipment, institute, current) and is read by N3's opening line (the boats arrived or not).
- Skip route: if not played (no budget signed), C4 falls back to `sig-guard-threat`.

### CHANGE `term-archives` (5.1) — Rosa's reply for everyone who petitioned
- `when`: `done.p2-files && flag.files_petition`, plus a variant for `!flag.files_petition` (a registry notice).
- Opening: petition 1 → Rosa in the office (current text). 2 → Salgado reports Rosa's reaction to the letter. 3 → Rosa writes that she is still waiting.
- `archive_reply` becomes live: N1 reads `meeting` (Rosa's family meeting happened; she brings names).
- Skip route: optional. If skipped, N1's opening covers it.

### CHANGE `institution-archive-reply` (5.2)
- The registers option stays. Release now carries C0's persistent effects and the meter term. Nationalism's C6 reactions (Tekoku and Ibicuí approval small up, NF loyalty −1, Clarion headline) are adopted here.
- `archive_military_release_held` is read by N1 (the "held" opening).
- The curated release moves to N1 (see below); do not add it here.

### NEW N1 `term-files-reckoning` — "The Sergeant's Ledger" (the explosion)
- **Slot:** 6.1 (9 August, Year 3). Scheduled, `required: true`.
- **When:** `chapter >= 6` and either `archive_military_registers_open` (backlash opening) or not (leak opening). It always plays once. This is the explosion for every route.
- **Location:** the palace, the small cabinet room. **Cast:** Salgado, Voss (or the Acting Defense Minister), Kesht if intelligence is not cut, Livia at the door. Rosa appears only in the families' beat.
- **What it shows:**
  - *Leak opening* (registers closed): the Katanaí Voice publishes pages from a retired sergeant's duty ledger from Sugar Bay. Names, dates, a unit. One name is Rosa's brother. The officers' clubs call it a plot; the Clarion calls it a forgery. Voss says the ledger is probably real and that he will not say so in public.
  - *Backlash opening* (registers open): the reading room opened last month. A colonel named in the cleared register has given an interview. Cazal has spoken at a graduation about "honour that is not for sale". Voss has gone; his acting successor is out of his depth.
- **Tone:** quiet, papers on a table, everybody choosing words; it is the first meeting where nobody is sure what the others will do.
- **Choices** (decision; label intent; each costs something on both sides):
  1. **Confirm it and open the cleared registers now.** Shown on the leak opening. `files_outcome = opened`; `archive_military_release_ordered` (reuses the engine path, so Voss resigns next turn); barracks meter +3 (via C1); Rosa, CV and the Voice up (medium); Clarion and NF down (small); `armed_forces opinion_rv −2`.
  2. **Negotiate "truth without trials" with Cazal.** Shown if `loyalty.voss >= 1 || capacity.armed_forces >= 70`. The registers open with victims' fates and burial sites; officers' names stay sealed under the Amnesty Act. Cost: 1 PT plus Salgado loyalty −2 (her redline line is about impunity, not quite crossed). `files_outcome = compact`; barracks −2; Rosa gets her brother's fate but not the unit; CV −small, Voice mixed. Voss stays (he negotiated it).
  3. **Let Kesht prepare a curated release.** Shown if `informants == 2 && loyalty.kesht >= 2 && !flag.voss_resigned` (canon line 16). The files are released with chosen gaps. `files_outcome = curated`; barracks neutral; `corruption +1`; `curated_release` is an exposure hook for the corruption arc; Rosa thanks Lara (she does not know yet).
  4. **Seal it and investigate the leak.** `files_outcome = sealed`; barracks −1; Voss loyalty +2; Rosa breaks publicly with the government (Voice turns, Mognagna approval −small, CV −medium); Salgado loyalty −2 (or departure risk if she is already low). On the backlash opening this option becomes **"Defend the release and summon Cazal"**, which sets `barracks_answer = 'summoned'` and leads to N2.
  5. **Say nothing this week.** Deferral is valid: `files_outcome = waiting`; the meter takes +1 (silence reads as weakness on both sides); N1 does not return, but N2 can still be triggered by the meter.
- **Later consumers:** C1 meter, N2, N3, the epilogue, the Mognagna campaign, the final address, the election inputs.
- **If skipped:** it is required. If the turn ends on an early ending, nothing is needed.

### NEW N2 `term-barracks-warning` — "Cazal's Request" (the spoken warning and the civilian-control decision)
- **Slot:** first turn at or after 6.2 in which the barracks meter is ≥ 0.75 × threshold, or N1 choice 4 on the backlash opening. Unscheduled, `required: true`, `order: -15` (before the crisis scenes).
- **When:** `chapter >= 5 && meter(civilian_authority) >= 4.5 && !done.term-barracks-warning`.
- **Location:** the Defense ministry, a corridor and then an office. **Cast:** Voss (or the Acting Defense Minister) delivers the warning; Cazal appears in person in the second beat.
- **What it shows:** Voss, plainly: "I'm telling you because nobody else will. There are colonels who think a council could run the ministries until an election." No numbers. Then Cazal asks for three things: the Defense budget restored, a written guarantee on the files, and his own term extended.
- **Tone:** courteous and cold; nobody threatens anyone in words.
- **Choices:**
  1. **Give him what he asks.** Defense set to Regular at least (FC cost explicit), `files_guarantee = true` (if `files_outcome == opened`, the reading room stays open but no prosecutions: Rosa learns and is hurt), meter −3. `barracks_answer = 'conceded'`. Cost: CV and Voice down, path_corrupt or voice +1.
  2. **Retire Cazal and name a new Chief of Staff.** Shown if `opinion.opp >= 0 || opinion.pm >= 2 || approval >= 45` (enough civilian backing to sign it). `cazal_retired = true`, meter −3 after one turn (the order takes effect next turn: the first turn is the risky one, meter +1 this turn), FORCE −1, STRUCT +1. Voss resigns if he is still in office and has loyalty < 1. This is civilian control asserted at a price.
  3. **Tell Voss to handle it.** Shown if `!flag.voss_resigned`. If `loyalty.voss >= 2`, meter −2 and Voss stays. Otherwise nothing changes. `barracks_answer = 'delegated'`.
  4. **Refuse and say nothing.** `barracks_answer = 'refused'`, meter +1.
- **Later consumers:** C1, N3, `term-civilian-authority` survival, the epilogue.
- **If skipped:** cannot be skipped once the meter reaches it. This is the guarantee that the coup never comes without a character's warning.

### CHANGE `term-civilian-authority` (crisis, ≥ 6.3 in practice) — the coup
- Gate as C1 (requires `done.term-barracks-warning`).
- Name the council and Cazal in the broadcast statement (Cazal only if not retired; otherwise "a group of colonels" and the coup is weaker).
- **Survival** (replace the dead clause): Lara survives if at least two of: `opinion.opp >= 2`, `opinion.pm >= 3`, `!flag.voss_resigned && loyalty.voss >= 1` (Voss orders the units to stay in barracks), `flag.cazal_retired` (the plotters lost command), `approval >= 40`. Otherwise `term_ending = 'coup'`.
- **On survival:** `authority_survived = true`; `armed_forces capacity_rv −15`; Cazal (if not retired) arrested or retired; approval +small national (a rally); Voice and Ledger up. Back to the map and the ordinary calendar. An epilogue line.
- Choice labels stay (assemble the legislature / put the responses on record). `authority_response` is read by the survival text: "senate" adds +1 condition met if `opinion.opp >= 0`.

### NEW N3 `term-guard-review` — "After the Afternoon" (short, optional)
- **Slot:** the turn after `term-palace-incident` (unscheduled). `required: false`.
- **When:** `done.term-palace-incident && !flag.term_ending`.
- **Location:** the Residence garden. **Cast:** the Guard captain (or the federal police chief if disbanded), Amanda.
- **What it shows:** who stopped it, and what it looked like from the staff's side. It reads `jaguars_kept` (halberds, the ceremonial unit), `jaguars_trimmed` (the same people without the kit) and `jaguars_defunded` (federal police, a shorter account). `palace_account` sets whether the captain's name is in the papers.
- **Choices:**
  1. **Reinforce the detail** (if not done in 4.1): 4 FC, `protection_reinforced`.
  2. **Restore the Guard** (shown if `jaguars_defunded`): 6 FC, `jaguars_restored` cancels the −1 for future attempts. Voss +1, FORCE +1, Ibicuí approval −small.
  3. **Change nothing.**
- **If skipped:** C3 applies the existing counter.

### NEW N4 `term-families-close` — "The Reading Room" (Rosa's last beat; short)
- **Slot:** 7.2 (3 May, Year 4). Scheduled, `required: false`.
- **When:** `flag.files_petition || done.term-files-reckoning`.
- **Location:** depending on `files_outcome`: opened → the archive's reading room; compact → a cemetery in Sugar Bay where a burial site was identified; curated → Rosa's kitchen in Mognagna, the published box on the table; sealed → the pavement outside the palace (the families' Thursday vigil); waiting → a letter delivered by Amanda.
- **Cast:** Rosa, Amanda; Salgado if opened or compact.
- **What it shows:** what the families got. No speeches. Rosa reads one name.
- **Tone:** small and exact. The only line that may carry feeling is Rosa's.
- **Choices:**
  1. **Go.** Cost 1 PT. `families_visit = true`. Mognagna approval +small; Voice +small; a later epilogue line.
  2. **Send Amanda with a letter.** No cost.
  3. (Shown if `files_outcome == 'sealed' || 'waiting'`) **Promise the next term.** `files_next_term = true`; read by the final address and by `term-campaign-mognagna`. Voice +1. Rosa: "That's what the last one said."
- **If skipped:** the epilogue line carries the outcome alone.

### CHANGE `term-epilogue`
- Replace the single registers line with one line per `files_outcome` (5 lines), plus `families_visit`.
- Add a `coup` opening (Salgado or Mertens, from a place outside the palace; no detail of violence) and an `authority_survived` line (the colonels' trial dates; Cazal's replacement's first parade).
- Add a palace line reading `palace_incident_outcome == 'guard'` (the captain's name if `palace_account == 'public'`).
- A Voss line: resigned (his handover papers; already exists), stayed with `loyalty.voss >= 2` (he asks to retire with the term), stayed and estranged.

### CHANGE `term-memorial` (fatal)
- One conditional line: if `jaguars_defunded`, a federal police officer reads the protection log; if the Guard was kept, the Guard lines the street in green. That makes the Jaguars decision visible at the end on the fatal route.

## 6. Balance notes

- **Barracks meter** (C1): threshold 6. Expected values at 6.1: quiet president about 0–1; bought-loyalty president below 0; opener with healthy approval about 3–4 (clubs and press only); opener with weak approval about 5 (warning); disband plus cut plus weak about 6–7 (warning, then coup unless N2 answered).
- **Survival counter** (C3): base 2; −1 disband; −1 intelligence cut; +1 reinforced detail; +1 Justice investigation; cap 3. Expect most cartel-war routes to see one or two attempts and survive.
- **Election inputs** (`election.ts` drift or the campaign scenes): `files_outcome == 'opened'` → Ibicuí +1, Tekoku +1, Mognagna +1 (families), Tapira −1; CV +1. `compact` → Mognagna +1, CV −1. `sealed` → Mognagna −1, CV −2, NF +1. `authority_survived` → +2 national (a short rally). `cazal_retired` → Ibicuí +1, Tapira −1. Leaning on the army (`capacity.armed_forces >= 75`) → Tapira and Tekoku +1, Ibicuí periphery −1 (already partly in the strike option).
- **Indices:** FORCE moves through the existing choices; N2's retire option −1 FORCE +1 STRUCT. Corruption +1 on the curated release.
- **Resources:** money costs are explicit (detail 4 FC, Guard restored 6 FC, Defense restored at the tier price). PT costs 1 for the compact and 1 for the visit.
- **Tuning:** no change to `TUNING.drift.loyalty`. The compass plus `_rv` fixes the decay without touching other actors. Add `TUNING.palace = { baseSurvival: 2, maxSurvival: 3 }` and `TUNING.barracks = { threshold: 6, warnAt: 0.75 }` if the orchestrator wants them as constants.
- **Epilogue lines:** five `files_outcome`, one `coup`, one `authority_survived`, one Guard save, three Voss variants, two memorial lines.

## 7. Cross-arc dependencies

- **Cartels and security:** owns the palace meter's inputs and `cartel_war`. I need `cartel_war` via the army to add `armed_forces capacity_rv` (C0) and to feed the barracks meter through capacity. I hand over the survival counter (C3) and ask them to drop the `informants == 2` immunity in favour of a timing input. The 4.1 defense-report warning (CHANGE) serves their arc too.
- **Nationalism and identity:** their C6 reactions to the release are adopted in `institution-archive-reply`. The curated release moves from their C6 into N1 option 3. NF's `nf_pact = defense` should set `budget.defense` to at least Regular and `jaguars_restored`, which lowers the barracks meter.
- **Corruption:** `curated_release` is an exposure hook. The `coup` ending value separates their impeachment `removed` line from the military one.
- **Labour movements:** `strike_force_used` raises `armed_forces capacity_rv` (C0). If strikes run late, an army option there should do the same.
- **Representation and parties:** coup survival reads `opinion.opp` and `opinion.pm`. Their Senate model may replace this with a vote.
- **Personal arc:** Amanda in N3 and N4; the family line at the memorial already exists.
- **Great powers / foreign regional:** none required. Optional: Federation statement after a survived coup (Veldmoor cools if `curated`).
- **Endings reachability:** update `endings.test.ts` for `'coup'` and for the C1 gate (the existing route should still cross the threshold); add a test that the coup never fires without `done.term-barracks-warning`; add a test that a survived coup returns to the calendar.
- **Pacing and quiet government:** N1 is required at 6.1 on every route; a quiet president gets a full scene without a crisis.

## 8. Open questions for the author

1. Should the files explode for a president who never engaged (the leak in N1)? **Default: yes.** BIBLE says "explodes later", and a quiet government must still feel like a full presidency; the leak is the world acting, not the player.
2. Can Lara survive the coup, or should a fired coup always end the term? **Default: survivable with civilian backing**, as the current scene already intends. A failed coup is a strong recognisable finale (canon 41) and stays inside the term-1 democracy boundary (canon 32).
3. Is "truth without trials" (the compact) acceptable for Salgado without her resigning? **Default: loyalty −2, no resignation**; her redline in BIBLE is corruption left unpunished, not amnesty.
4. Does the dictatorship memorial (a monument) belong in term 1? **Default: no.** It is a term-2 item; N4's location variant (reading room, burial site) is the term-1 image.

## Review of merged proposal, draft 1

Reviewed 2026-11-30 against `_MERGED-PROPOSAL.md` (draft 1) and `_PROPOSAL-INDEX.md`. Read-only; nothing else touched.

### Verdict: whole, with two repairs needed

All four stances still get a seed, an escalation, a decision, a consequence and an end read:
- leave the barracks alone: the leak opening at 6.1, then the families at 7.2 and the epilogue;
- buy their loyalty: the compact option at 6.1 and a quiet meter;
- open the files and assert control: the release at 5.2, the backlash at 6.1, Cazal at 6.2;
- lean on the army: capacity through C0, which makes a later crossing dangerous.

Ignoring the arc still works, because `term-files-reckoning` is required at 6.1. The families get an outcome on every route through `files_outcome`, the 7.2 scene and the epilogue.

Two merge placements break the guarantees. The first is where the guard review sits, which breaks the warning before a fatal attempt. The second is where the barracks warning is hosted, which can stop the warning gate from being met on the coup route.

### Damage and the smallest repairs

1. **Guard review folded into `term-palace-return` (5.1). This is the main problem.** My N3 is the decision *between* the first and second attempts: reinforce the detail, or restore the Guard. With the Guard disbanded, the second attempt is fatal, so a review held inside `term-palace-return` comes after the death. Placing it at 5.1 is also wrong: `palace_incident_return` needs `chapter >= 6` and the first incident.
   - **Repair:** host the review as a second section of `term-palace-incident` (required; the first attempt is always survived), after the account choice. Same choices and costs: reinforce for 4 FC with `protection_reinforced`; restore the Guard for 6 FC with `jaguars_restored`; change nothing. `term-palace-return` keeps only the Kesht line (cartels) and the Guard-save text that reads `jaguars_kept` and `jaguars_trimmed`.
2. **Barracks warning hosted in `term-mandate-defense-late` (6.2).** That scene is optional and gated on `mandate_open.defense`. On the most coup-prone route (Defense cut) it may not play, or may play without Cazal, and the coup gate on `done.term-barracks-warning` would then never be met by the host.
   - **Repair:** both hosts write one flag, `barracks_warned = true`, and the coup reads that flag.
   - The host section plays only when the scene runs and the meter has reached the warning step. Otherwise `term-barracks-warning` fires at the next turn end as `required: true, order: -15`.
   - Cazal appears in either face. The acting minister speaks if Voss has resigned.
3. **4.1 `term-command-warning` beat inside `institution-defense-report`.** Fine as an early seed. Two conditions:
   - It does **not** satisfy the coup's warning gate. That needs `barracks_warned`, because the 4.1 beat comes before the files backlash.
   - `command_assured` enters the barracks meter as a term (−1) rather than as "threshold +1". That keeps one meter and one threshold.
   - The beat should also keep my palace warning (the Guard captain, `protection_reinforced`) as a second short section, gated `cartels_provoked || meter(palace_incident) >= 0.6`.
4. **Departures budget** ("at most one further authored departure"):
   - Voss's resignation on the release is existing behaviour, so it costs nothing new.
   - Drop two departures from my proposal: Voss leaving in N2's "retire Cazal" branch (he stays, with loyalty −2), and the "Salgado departure risk" in N1's seal option (loyalty −2 only). Salgado's exit stays with the corruption arc's `institution-salgado-own-file` at the same 6.1 sitting.
5. **3.3 security cabinet hosted in `p2-files`.** Acceptable. The petition item keeps its three choices and stays a seed. The host is `required: false` today, while the cartel truce was "not skippable", so the host must become required. Otherwise a skipped 3.3 leaves no files position: N1's leak opening covers that, but the cartels arc loses its midpoint. Keep Voss's Cazal line in this sitting's close.
6. **One-crisis-per-turn rule.** Compatible. With terminal-capable crises first, a palace attempt and a coup on the same turn resolve the palace attempt first and the coup at the next turn end. That is acceptable, because `barracks_warned` is already set.

### Corrections to my own proposal (found on review)

- **C3 survival floor.** `survival = 2 − disbanded − intelligence cut` can reach 0, which would make the first attempt fatal with no warning. Clamp survival to the range 1 to 3, so the first attempt is always survived. That attempt is the event warning, followed by the guard review in `term-palace-incident`.
- **Earliest coup.** The warning is now 6.2 or later, so the coup can come at 6.3 at the earliest, not chapter 5. `tests/routes/endings.test.ts` must expect `term_ending = 'coup'` at or after 6.3 on the existing disband + cut + weak route. Rerun that test and the fatal palace route after C0, C1 and C3 land.

### Wrong in the merged text

- §2 5.1 "`term-palace-return` gains the guard review": wrong slot (that crisis is chapter 6 or later) and wrong scene; see repair 1.
- §2 6.2 "otherwise NEW `term-barracks-warning` fires later on its own" is right in intent. It needs the shared flag in repair 2 to be true in code.
- §3 "Survival: one counter, one owner (armed-forces)" and the §4 flag names (`coup`, `authority_survived`, `files_outcome = curated`) match my proposal. `removal_kind` and `command_crisis_survived` from endings-reachability are correctly dropped.

## Review round 2 (skeleton pass, commit cd6f6fa)

Read-only review of the built skeleton: `p1-justice-briefing`, `p1-defense-jaguars`, `p2-files` (3.3 cabinet), `institution-defense-report` (4.1), `term-archives`, `institution-archive-*` (5.x), `term-files-reckoning` (6.1), `term-mandate-defense-late` and `term-barracks-warning` (6.2+), `term-civilian-authority`, the palace chain with `src/game/security.ts`, `src/game/chapter-six.ts`, `term-families-close` (7.2), and the end reads (campaign, address, epilogue, memorial). Checked against `crises.json` › `civilian_authority`.

**Verdict: satisfied with the listed fixes.**

### 1. The chain, end to end

The petition and the Guard (1.2) lead to the cabinet's position, where Cazal is named on the hard routes (3.3). Then come the commanders' lunch and the guard detail (4.1), the registry and the registers (5.1–5.2), the reckoning with one of five outcomes (6.1), Voss and then Cazal (6.2+), the coup or its failure (6.3–7.2), Rosa (7.2), the Mognagna stop and the address (8.2), and the epilogue, memorial and Strait bulletin lines. Every stance reaches every beat. The ignoring route gets the leak, then `waiting`, Rosa's letter and the pending-tray line.

The one weak link is a person: a quiet government first meets Cazal at the warning. His only earlier traces are two conditional mentions (3.3 if FORCE ≤ −3 or the Guard was disbanded; 4.1 if the army is heavy).

### 2. Do the decisions come back?

Mostly yes, through people:
- Voss reads his "not this year" at 6.1.
- Salgado reads the study or the statement.
- Rosa answers each outcome at 6.1 and again at 7.2.
- The opened and compact outcomes reach the address and the epilogue.
- A retired Cazal cannot sign the coup statement.
- The reinforced detail is named by Kesht at the attempt.

FORCE moves the intended way: disbanding −1, opening −1, sealing +1, conceding +1, retiring Cazal −1 with +1 STRUCT, and keeping the Guard +1. The 3.3 decision moves no axis, which is acceptable for a seed.

**Paid-off promises that are not paid:**
- `files_guarantee`: the note says it is read at 7.2, but no reader exists.
- `curated_release`: the note says it is the hook for the 7.3 case, but no reader exists.
- `jaguars_trimmed`, `archive_reply`, `archive_search_reply` and `archive_military_release_held` are still dead.

### 3. Wrong or against the rules

- `term-barracks-warning` and the mandate section: Cazal says "6.0 to the ministry". That is a bare number in player text. Write the money in words, as other scenes do.
- The `term-families-close` note says the petition was "received at 3.3". It was received at 1.2; 3.3 is the cabinet.
- The warning text is duplicated in two files ("keep the two texts in step"). This is a drift risk, not a bug.

### 4. The coup questions

- **A careful government avoids it without knowing the rules.**
  - A quiet route (Guard kept, regular Defense, ordinary approval) sits near 2–3 and is never warned.
  - A cut Defense alone reaches about 5: it is warned, and conceding, retiring Cazal or a loyal Voss's delegation each defuse it.
- **A reckless government sees it coming.** The officers'-clubs readable comes at 3, the Clarion follows, then Voss in a corridor, then Cazal asking for three things.
- **The trap is the honest files route.** Opening at 6.1 adds +3 for the registers and +1 for Voss gone, and loses Voss's −1.5. The meter reaches about 6.5 at the very moment Lara loses delegation as an answer and loyal Voss as a support. If she then picks "I've heard you, leave it with me", the coup comes at 6.3, and she needs three of the five supports still possible. That is challenging and warned, so it is defensible. But the non-committal first option reads as prudence and does nothing. Fix 2 below says so aloud, without changing the numbers.
- **The reckoning pays off 3.3.** It reads every 3.3 position and the 1.2 word to Voss. Salgado's own file at the same table is the right mirror (the law applied to the army and then to the presidency), but the two do not touch. Fix 1 connects them.

### 5. Three changes first (tie, not build)

1. **Make the 6.1 decision follow Lara into the next rooms.**
   - In `term-files-reckoning` › `own-file`, add one Salgado line keyed to `files_outcome`. Opened or compact: "This morning you asked the officers to accept a file. This one is yours." Sealed or curated: "This morning you closed one file. I'm asking you not to close this one."
   - In `term-families-close`, read `files_guarantee`: Rosa has heard that a letter promises no officer will be named.
   - In `term-case` (7.3), read `curated_release`: the missing pages are one of the case's sources.
   - Three lines and two reads; no new flag.
2. **Make "leave it with me" an answer the player can understand.** In `term-barracks-warning` › `end` and the mandate twin, when `barracks_answer` is unset, Voss says on the stairs that hearing a general is not an answer and that the colonels will read the silence. Same in the opener's variant with the acting minister. The numbers stay; the warning becomes complete.
3. **Put Cazal in a room before he asks.**
   - In `institution-defense-report` › the lunch option ("I'll listen to them myself"), Cazal is the chief who speaks.
   - In the quiet face, Voss names him once.
   - The 4.1 Guard beat reads `jaguars_trimmed` (the same officers without the halberds), so the flag goes live.
   - The dead registry flags (`archive_reply`, `archive_search_reply`, `archive_military_release_held`) should either get one line each in the 6.1 reckoning opening (Rosa's family meeting, the traceable replies, the held order) or be deleted.

## How it feels now (2 December)

Rosa Delmar asks for her brother in the first month; the security cabinet takes a position that year; two years later a leaked sergeant's ledger makes Lara open the registers, trade graves for silence with the army, let Intelligence tidy the box, or seal it. Hidden pressure from the Guard, the Defense budget and the files builds in the barracks, and Voss, then General Cazal, warn her first. It can end with Rosa reading her brother's name while a colonels' coup fails because the Senate sat; with a grave and no names and a quiet army; or with Lara leaving by the side gate after a coup she was warned of, the families back outside on Thursdays. Still weak: the registry meetings before the ledger feel like paperwork.
