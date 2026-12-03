# Arc audit: cartels and public security

Read-only specialist report on branch `story/first-term-backbones` (snapshot 2026-11-30). Skeleton only, no finished prose.

## 1. Verdict

The arc is not complete on any stance. It has a good seed (the Chief of Staff's briefing at 1.1, Kesht's list at 2.1) and some ambient news in chapters 1 and 2. After that it goes silent: there is no escalation, no decision point, no regional consequence and no election or epilogue read after 2.3, apart from the Tauá road incident (4.1, only if the mine was chosen) and a three-scene assassination chain that never names the cartels. None of the four stances (ignore, concede into dominance, reduce capacity then confront, antagonise early into war) reaches a recognisable finale. The engine also undoes most of what the player does: scene effects on cartel capacity are temporary and drift back to 73 at one point per turn, so one-off "pressure" choices vanish within a few turns. The approved dominance effects (DECISIONS, topic 7) are not implemented at all, and there is no war state. The fix needs five new scenes, two new crisis meters, four scene changes, a few news items, and one small engine term each for elections and exports.

## 2. The arc today

| Slot | Scene / item | What happens | Flags and effects written | Read by |
|---|---|---|---|---|
| 1.1 | `p1-blue-room` § cartels | Livia briefs on Red Tree (rivers) and Blue Piranhas (cities), their truce, and the November leak. Four stances. | quiet: `cartels_watch_quiet`, capacity −3, suspicion +10, +1 STRUCT. loud: `cartels_watch_loud`, capacity −5, suspicion +20, Federation +1, +1 FORCE, approval +2 Tekoku/Tapira. ignore: `cartels_ignored`. soften: `cartels_softened`, capacity +5, suspicion −10, CoL −2 Ibira, −1 FORCE, `voice+1` | `cartels_watch_loud` → readables `i1-ibira-boats` / `i1-ibira-quiet` (1.1). `cartels_ignored`/`softened` → only the show-if on p2-kesht option 4. **`cartels_watch_quiet` is never read.** |
| 1.1 | readables `n1-tarev`, `i1-ibira-*` | Tarev telegram ("fight against crime"); night boats on the Ibira | — | — |
| 1.2 | `p1-justice-briefing` | Salgado pitches Judicial Strengthening (cartels or landowners) | — | — |
| 1.2 | `p1-defense-jaguars` | Optional question: "Ask Kesht what the cartels know about our patrols" | `kesht loyalty +1`, `voss −1` | — |
| 1.2 | readables `i2-piranhas-curfew`, `rep2-kesht` | Shops close at 4 pm in Katanaí; Kesht's summary says the truce holds | — | — |
| 1.3 | `p1-planning-briefing` | Marne: the rare-earth river is used by the cartels | — | — |
| 2.1 | `p2-intelligence-briefing` | Kesht's two teams (foreign / domestic) before the budget | none | — |
| 2.1 | `p2-kesht` | Three Red Tree informants (Ibira police, Justice clerk, Katanaí port deputy). Arrest publicly / use them / move them / do nothing (only if ignored or softened) | `informants` 1–4; arrest: `cartels_provoked`, capacity −3, suspicion +15, approval +2 Tekoku/Tapira | `informants==1` → readable `i4-police-post` (2.1); `informants` → `institution-kesht-referral` (4.1); `informants==2` → palace safeguard in `term-story.ts:289`. `cartels_provoked` → palace crises. |
| 2.2 | readables `i5-katanai-piranhas`, `n5-tarev` | Piranha killings and a weekly fee; Tarev protests a cross-border pursuit | — | — |
| 2.3 | `term-mandate-defense/justice/intelligence` | Funding initiatives: `border_staff` (capacity −1/turn), `judicial` (capacity −1/turn), `anticorruption` (cartel suspicion +2/turn), Defense High tier (capacity −2/turn, `domestic_security`) | `initiative.*`, `budget.*` | Per-turn effects in `ministries.json`. `domestic_security` is never read. |
| 2.3 | readable `i6-dredges` | 60 gold dredges pay the Red Tree | — | — |
| 3.1 | `p2-site-taua` § security | Tuyú: the organisation recruits; people afraid to cooperate | — | — |
| 3.1 | `p3-marco` | Marco: buses stop at dusk because of the Piranhas | — | — |
| 4.1 | `p3-project-incident` (mine only) | Red Tree burns road machines. Police (10 FC) / pause / contractor "arrangement" | police: `road_protected`, capacity −2. arrangement: `cartel_toll`, `corruption+1`, `cartels opinion +1` | `road_protected` → one readable. **`cartel_toll` is never read.** |
| 4.1 | `institution-kesht-referral` | The informant file goes to Justice | `kesht_review_action` | **never read** |
| ≥5.x | crises `palace_incident` → `_return` → `_last` | Assassination attempt chain; it never names a perpetrator | `palace_account`, `palace_incident_outcome`, `term_ending = fatal` | `term-story.ts` resolves the outcome from `informants==2`, anticorruption, Jaguars |
| 8.2 | `term-campaign-ibira`, `term-campaign-ibicui` | Regional campaign meetings | — | **no cartel read** |
| 8.3 | `term-election`, `term-epilogue` | — | — | **no cartel input in `election.ts`; no cartel lines in the epilogue** |

Engine facts that shape the arc:
- `cartels` is one faction in `world.json → factions` (opinion −3, capacity 73, suspicion 15). There is no split between Red Tree and Blue Piranhas.
- `src/core/turn.ts:158`: capacity drifts back toward `base.capacity` (73, from `calibrateActor`) at `T.drift.capacity = 1` per turn. All `[cartels capacity −N]` effects are non-`rv`, so they are temporary. With one funded initiative (−1/turn) and drift (+1/turn) capacity stays near 73. Only the Defense High tier with two initiatives lowers it lasting (net about −3/turn). The parser supports `capacity_rv` (`src/scene/tokens.ts:148`), but no content uses it.
- The Ibira region flag `cartel_presence` (GDD: stability ceiling −50, +1 max gain per turn) is never read by `src/`.
- `src/game/exports.ts` does not read Ibira stability. The DECISIONS rule "mining output needs Ibira stability → you must deal with cartels" is not implemented.
- The DECISIONS combo "6 + security weakens cartels in the peripheries" is not implemented: the strikes meter reads `great_project == 6` but nothing reads security.
- `p2-budget` (which writes `judicial_target`) is not on the calendar. `judicial` therefore always applies both the cartel and the landowner effects (`ministries.json:31`).

## 3. Canon and author constraints that apply

- `docs/DECISIONS.md` › Light themes & crises (topic 7): conceding ≠ war. Conceding → DOMINANCE. Antagonising without first lowering Capacity to Act → WAR. War is too early for ch3. Crises use hidden pressure meters built from several indices and flags; the player sees only signals.
- `docs/DECISIONS.md` › topic 7, "Cartel DOMINANCE effects APPROVED": less visible violence (stability stops falling); cartels deliver votes in Ibira and the peripheries (approval floor at the election); CoL collapses; stability ceiling locked; part of regional output becomes illicit (no FC); rare earths pay a toll; corruption bar up (scandal and impeachment ammunition); Salgado angry (redline); Federation demands cooperation (sovereignty); Tarev pleased; Veldmoor cools; Ibira indigenous more exposed.
- `docs/DECISIONS.md` › Great projects (topic 3): 6 + security combo; mining output needs Ibira stability; projects never fail; avoid multiplying event chains.
- `docs/DECISIONS.md` line 110: P1 hook with four stances (quiet, loud, ignore, soften).
- `docs/story/NARRATIVE-CANON.md` › 31 Cartel identities and outcomes: Red Tree = territory, production, extraction, freedom to operate (not sovereignty). Blue Piranhas = finance, trafficking, laundering, institutional protection. Outcomes are judged per organisation (both defeated, either defeated, accommodation, failure). Cooperation with one against the other must be possible but not required. Shared authored arc, not a crime simulation.
- `NARRATIVE-CANON.md` › next section (line 128): Lara can dismantle both in term 1; that does not end crime; surviving cartels can be much stronger for the next administration; each major arc must reach a recognisable finale even when unsuccessful; assassination is a possible first-term outcome.
- `NARRATIVE-CANON.md` line 136: exile-ending companions may include a cartel leader, but not automatically after a deal.
- `NARRATIVE-CANON.md` › 37 Tarev and international security cooperation: Zharan tolerates cartel actors in Tarev but does not command them. Both superpowers can offer help (Federation: intelligence, equipment, finance investigation for military or geopolitical commitments; Zharan: pressure on Tarev for economic concessions). Help complements domestic capacity; it does not guarantee success.
- `NARRATIVE-CANON.md` › Ibira direction (line 118): cartels stay a national problem even without any Ibira investment.
- GDD `cartels.md` › Arcs: ignore or monitor → later "press for control in Ibira, loosen, or keep"; not loosening allows a purge whose result depends on capacity vs Military Prowess; conciliation → one scene that freezes, retracts or deepens; deeper conciliation → option to back the Piranhas against the Tree.
- GDD `defense.md` (Voss "conducts the cartel arc that fires regardless"; Domestic Security Deployment capacity −25); `justice-interior-and-labor.md` (Judicial Strengthening targets cartels; Anti-Corruption exposes CP–cartel links); `intelligence.md` (Kesht resigns over a government that "refuses to protect the state"; foreign shielding can expose Zharan financing).
- Manuscript already drafted but not live: `docs/story/production/TERM-GOVERNING.md` › "The case lists", "A disputed accommodation", "The files still open"; `TERM-ENDINGS.md` lines 685, 809–813 (epilogue lines for both dismantled or one surviving). Reuse them.
- Author rules from the brief: no numbers in player text; locked options hidden; map between scenes; refusal, failure and deferral each need a way forward; Great Projects never fail.

## 4. Gaps and defects, ranked

1. **No finale on any stance.** Nothing resolves Red Tree or Blue Piranhas. The case-lists and files-still-open manuscript exists but is not live. There is no election read and no epilogue read.
2. **No war state, no dominance state.** Antagonising leads only to the palace attempt, and only under narrow conditions. Conceding leads nowhere. The approved dominance effects are entirely absent.
3. **Capacity drift erases player effort.** Every scene effect on capacity decays. "Reduce capacity patiently, then confront" cannot be expressed. The palace gate `capacity.cartels >= 65` is nearly always true by ch5 unless the player funds Defense High plus two initiatives.
4. **Dead or orphan flags.** Written, never read: `cartels_watch_quiet`, `cartel_toll`, `domestic_security`, `kesht_review_action`, `military_prowess`, `alien_intelligence` (for this arc), `seen_kesht`, region flag `cartel_presence`. Read with no live writer: `judicial_target` (its only writer, `p2-budget`, is off the calendar). `cartels_ignored` and `cartels_softened` are read only as one show-if.
5. **A minor-looking choice dominates.** The p2-kesht option "Leave them in place" (`informants == 2`) is the only non-funding safeguard against a fatal palace attempt (`term-story.ts:289`), and it has no counter-cost. Meanwhile "Arrest publicly" is the only writer of `cartels_provoked`. The loud announcement at 1.1, which canon calls antagonising, never feeds war.
6. **Ignore has no consequence.** After 2.1 the ignore and soften stances are identical to quiet: same scenes, same news.
7. **Regional life never shows the stance.** News stops at 2.3. Ibira and Ibicuí campaign stops never mention security. The mine and the river projects export regardless of the cartels.
8. **Canon split missing.** One actor for both organisations. Canon 31 needs separate fates; the minimal workable version is two outcome flags resolved at the late review, with one shared capacity meter.
9. **The palace chain is anonymous.** That is defensible (no proof), but nothing anywhere ties it back to the cartels: no Kesht read, no news.
10. **Federation cooperation demand and Tarev role.** Approved for dominance and present in canon 37, but there is no scene. `n5-tarev` is a dangling hook.

## 5. Proposed skeleton

Shared state (new flags, all written in the scenes below):
- `cartel_line`: `'pressure' | 'quiet' | 'ignore' | 'soften'` (1.1; updated at the truce scene).
- `cartel_accommodation`: `0 | 1 | 2` (1 = tacit calm, 2 = explicit deal, including backing one cartel).
- `cartel_backed`: `'piranhas' | 'tree'` (cooperation with one against the other).
- `cartel_strike`: true when Lara orders an open operation.
- `cartel_war`: `true | 'won' | 'truce'`. `cartel_dominance`: true.
- `rt_status`, `bp_status`: `'dismantled' | 'active' | 'stronger' | 'accommodated'` (written once at the case lists).
- `security_offer`: `'federation' | 'zharan' | 'both' | 'none'`.

### CHANGE `p1-blue-room` (1.1, § cartels)
- Keep the four choices. Make the quiet and loud capacity effects `capacity_rv` (−2 and −2), so they last.
- Write `cartel_line` on each choice. Loud: add `[cartels opinion −1]`. Soften: add `[cartels opinion +1]`.
- Consumers: the truce scene (show-ifs and lines), both crisis meters.
- Skip: not skippable (required scene).

### CHANGE `p2-kesht` (2.1)
- Split the list per canon 31: two Red Tree names (river police, Justice clerk) and one Piranhas contact (port deputy). The staged draft `docs/story/production/p2-kesht.md` already does this.
- Arrest publicly: keep `cartels_provoked`. Add `capacity_rv −2`.
- Use them (`informants == 2`): keep. Add a cost: Kesht's domestic monitoring later raises media suspicion if funded (already true), and `informants == 2` lowers war pressure only while `budget.intelligence != 'cut'`. That ends its free dominance as the palace safeguard.
- Do nothing: keep the show-if and add `cartel_accommodation = 1` when `cartels_softened`.
- Skip: not skippable.

### NEW `term-cartel-truce` (3.2, 17 July Y2; the GDD "press, loosen or keep" decision)
- `when`: `done.p2-kesht` (always shown; it is the arc's mid-point decision).
- Location: capital, Ministry of Justice situation room. Cast: Salgado, Kesht, Voss; Livia at the door.
- Shows: the truce is cracking. A Piranhas fee war spills into the Katanaí port; the Tree has moved upriver near the Tauá road (if mine) or the landings (if river network). Each minister reads the same map differently. Lines change with `cartel_line`, `informants`, and which initiatives were funded (Voss can or cannot promise boats).
- Tone: a calm, procedural room discussing something that is not calm.
- Choices:
  1. "Keep building the cases. No operation yet." Sets `cartel_line = quiet`. Shown always. Small war pressure −1. Way forward: the patient path toward the case lists.
  2. "Move now, in Ibira and Katanaí." Sets `cartel_strike`, `cartels_provoked`. `capacity_rv −4`, suspicion +20, approval +small in Tekoku and Tapira, stability −small in Ibira. Cost 10 FC. Large war pressure if capacity is still high; if capacity is already low (patient path), this is the confrontation and the war meter stays below threshold.
  3. "Let the Piranhas know we won't interfere with them while they push the Tree out." Shown if `cartel_accommodation >= 1 || cartels_ignored`. Sets `cartel_accommodation = 2`, `cartel_backed = piranhas`, `corruption +1`, `voice +1`, Salgado loyalty −medium. Red Tree capacity falls (`capacity_rv −3`); Piranhas grow (recorded for the case lists).
  4. "Keep it quiet. Whatever keeps the river calm." Sets `cartel_accommodation = 2` (tacit deal). Dominance pressure +large. Kesht loyalty −medium (redline progress).
  5. "This is not where the government's attention goes this year." Sets `cartel_line = ignore`. Dominance pressure +medium.
- Retract option: if `cartels_softened`, choices 1 and 2 also clear `cartel_accommodation` (the GDD "retract").
- Later consumers: both meters, `p3-project-incident`, the security-offers scene, the case lists, campaign stops, epilogue.
- Skip route: not skippable. "Ignore" is choice 5, so ignoring stays a valid way forward.

### NEW `term-security-offers` (4.2, 19 May Y2; Federation demand and the Zharan/Tarev route)
- `when`: `cartel_strike || cartels_watch_loud || cartel_accommodation >= 1 || flag.project1_awarded == 1 || flag.great_project2 == 5` (any stance that makes the river matter to outsiders).
- Location: capital, Exterior. Cast: the Arennian envoy (Arruda), the Zharani mission chief, Livia; Kesht if foreign shielding is funded.
- Shows: two offers for the same river (canon 37). The Federation offers intelligence, equipment and financial investigation in exchange for a joint post and extradition rights. Zharan offers to lean on Tarev in exchange for port and mineral terms. Under accommodation the Federation turns the offer into a demand ("cooperate or we certify you as non-cooperating"). With foreign shielding, Kesht shows that some Tarev intermediaries take Zharani money (canon 37: tolerance, not command).
- Tone: courteous pressure; each side's help is also a claim.
- Choices:
  1. Accept the Federation: `security_offer = federation`, `capacity_rv −medium`, Federation +1, Zharan −1, Tarev −1, IDEN −1 (sovereignty), war pressure +1 if not yet weakened.
  2. Accept Zharan on Tarev: `security_offer = zharan`, Red Tree supply from Tarev cut (`capacity_rv −small`), Zharan +1, Federation −1, opens a concession flag for the great-powers arc.
  3. Limited terms with both: shown only with foreign shielding funded. Small reduction each, small cost each.
  4. Refuse both: `security_offer = none`. Under dominance, Federation −medium and a certification readable.
- Later consumers: war meter, case lists (foreign evidence makes a dismantlement more likely), great-powers and debt arcs.
- Skip route: if `when` is false, no outside offers; the arc continues on domestic capacity only.

### CHANGE `p3-project-incident` (4.1)
- Mine branch: if `cartel_accommodation == 2`, the machines are not burned. Instead Marne reports that the contractor "already pays someone". Show a single choice pair: accept the toll (`cartel_toll`) or stop it (`cartel_accommodation = 1`, war pressure +2).
- Make `cartel_toll` live: `exports.ts` reduces the mine's export rate while the toll is paid (the project never fails), and the scandal term counts it.
- Sewer branch (GP6), the 6 + security combo: add a choice "Police escort and a community office on the line" (cost 5 FC, shown when Defense High or `judicial` is funded). Sets `periphery_security = true`. That flag weakens the Piranhas (`capacity_rv −2`) and pulls the strikes meter down (−1).
- Skip route: unchanged; the scene only fires if a project was awarded.

### NEW crisis `cartel_war` → scene `term-cartel-war` (earliest 5.1, 4 February Y3)
- Meter (hidden, computed each turn from ch5; threshold about 6). Positive: `cartels_provoked` +3, `cartel_strike` +3, `cartels_watch_loud` +1, `security_offer == 'federation'` +1, `(capacity.cartels − 50) × 0.15`, `−opinion.cartels × 0.3`. Negative: Defense High −1, `initiative.border_staff` −0.5, `initiative.judicial` −0.5, `informants == 2 && budget.intelligence != 'cut'` −1.5, `cartel_accommodation` −4, `military_prowess × −0.5`.
- `when`: `chapter >= 5 && capacity.cartels >= 55 && !flag.cartel_dominance`. Antagonising early with high capacity fires it; the patient path, which pushes capacity below 55 first, never does. That matches DECISIONS (antagonise without first reducing capacity → war; not in ch3).
- Location: Ibira landing and a Katanaí terminal (two short beats). Cast: Voss, Salgado; a district officer.
- Shows: a police post overrun upriver; a bus burned in the periphery; both organisations, briefly, against the state.
- Tone: the morning after; nobody in the room raises their voice.
- Choices:
  1. "Send the army in." `cartel_war = true`, Voss capacity +medium, `capacity_rv −large` over the war, approval −small in Ibira, civilian-authority pressure +1.
  2. "Police and courts only, slower." `cartel_war = true`, smaller reduction per turn, Salgado loyalty +.
  3. "Open a channel. Ask for a truce." `cartel_war = 'truce'`, `cartel_accommodation = 2`. Moves the player toward dominance, with a scandal risk.
- While `cartel_war == true` (per-turn effects through `term-story.ts`): stability −1 Ibira, −0.5 Ibicuí; `export_disrupted.ibira` every other turn; Great Project escort cost +3 FC per turn; Federation +, Tarev − (border incidents readable). War ends as `'won'` when capacity drops below 35.
- Reuse the palace chain: change the `palace_incident` `when` to `(flag.cartel_war == true || flag.cartels_provoked) && capacity.cartels >= 60 && ...`. Add one Kesht line in `term-palace-return` tying the attempt to the river cases when foreign shielding or domestic monitoring is funded.
- Skip route: if the meter never fires, there is no war. The patient or accommodating paths continue.

### NEW crisis `cartel_dominance` → scene `term-cartel-dominance` (earliest 5.1; usually 5.2–6.1)
- Meter (threshold about 5). Positive: `cartel_accommodation` × 2, `cartels_softened` +1.5, `cartels_ignored` +1, `cartel_line == 'ignore'` +1, `informants == 4` +1, `cartel_toll` +1.5, `(capacity.cartels − 70) × 0.2`. Negative: Defense High −2, `initiative.judicial` −1, `road_protected` −1, `periphery_security` −1, `(stability@ibira − 30) × 0.05`.
- `when`: `chapter >= 5 && !flag.cartel_war && capacity.cartels >= 65`.
- Location: Ibira, a river town. Cast: the mayor, Iracema Tuyú (if met), Salgado on the phone.
- Shows: order. Boats run on time, the market is open late, nobody files complaints. The mayor thanks the government for "understanding the region". Tuyú names the families who left. Under ignore (no deal), the same quiet arrives without anyone having asked Lara.
- Tone: unsettling calm.
- Choices:
  1. "Leave it as it is." Sets `cartel_dominance = true` with the approved per-turn package (below). Salgado reaches her redline if `initiative.anticorruption` is funded.
  2. "Start taking it back, town by town." Shown with Defense regular or above. Clears `cartel_accommodation`, sets `cartel_line = quiet`, war pressure +2. This is the GDD "retract": the player re-enters the patient path late, at a price.
  3. "Ask Kesht for the names of who runs it now." Information only. Sets a flag for the case lists, so the next confrontation goes better.
- Dominance package while `cartel_dominance` (through `term-story.ts`): Ibira stability floor at its current value and ceiling locked (activate `cartel_presence`); CoL −0.5 per turn in Ibira and Ibicuí; Ibira output −10 % (illicit share, no FC); mine export rate × 0.8 (toll); `corruption +1` once and again each year; Federation −1 and a certification readable; Tarev +1; Veldmoor −0.5; Ibira indigenous opinion −; Kesht loyalty −1 per turn until his redline.
- Skip route: if the meter never fires, no dominance.

### NEW `term-case-lists` (7.1, 19 February Y4; the live version of TERM-GOVERNING › "The case lists" and "A disputed accommodation")
- `when`: always (the finale). Lines differ by state.
- Location: capital. Cast: Kesht, Salgado; the intermediary in the accommodation branch.
- Shows: two folders, one per organisation. What the cases can now prove depends on capacity, `informants`, `security_offer`, the anti-corruption department and `cartel_backed`.
- Choices (from the manuscript): back both investigations; concentrate on one; continue the accommodation (only if one exists); in the disputed-accommodation branch, take the material without a promise, keep the deal, or end it.
- Resolution (written once): each of `rt_status` and `bp_status` becomes `dismantled` if capacity is below about 40 and that organisation was targeted, `stronger` if it was backed or dominance held, `accommodated` if a deal continues, else `active`. Under war, `'won'` dismantles the targeted one. The GDD purge rule (capacity vs Military Prowess) decides the case "confront at the case lists with capacity 40–55".
- Later consumers: the campaign stops, `election.ts`, the epilogue, and the exile-companion logic (`TERM-ENDINGS.md` line 685).
- Skip route: not skippable. If the player ignored everything, the scene still runs and records both as `active` or `stronger`, which is the "failure" finale canon asks for.

### CHANGE `term-campaign-ibira`, `term-campaign-ibicui` (8.2)
- Add one `[if:]` line each, read from `rt_status`/`bp_status`, `cartel_dominance` and `cartel_war`: the reopened district office; empty benches where people stayed home; a local fixer offering to "bring the street"; a bus route that runs again.
- Under dominance add the choice "Accept the help to fill the hall" (`campaign.ibira += 2`, `corruption +1`). This is the visible delivery of votes.

### CHANGE `term-epilogue` (8.3)
- Add the drafted lines from `TERM-ENDINGS.md` lines 809–813 (both dismantled / one surviving), plus one line for dominance (an order nobody voted for) and one for war won (the river reopened, a memorial).

### News (not scenes)
Add readables at 3.2, 4.3, 5.2, 6.3 and 7.2, each gated by stance: a fee war in Katanaí (all); a quiet river (accommodation or ignore); a burned post (provoked); a Federation certification note (dominance); a Tarev border note (war); a reopened market (Piranhas weakened plus `periphery_security`). This keeps a quiet government feeling active without new event chains.

## 6. Balance notes

- **Capacity drift (main engine fix).** Either convert all sustained cartel effects in `ministries.json` and the scenes to `capacity_rv`, or give the cartels faction its own drift in `src/core/tuning.ts` (`drift.capacityByActor.cartels = 0.3`). Recommendation: use `rv` on the initiatives and the main stance choices, and keep drift 1 for everything else. Target: a patient player who funds Defense regular or above, `judicial` and `border_staff`, and keeps `informants == 2`, ends ch6 with capacity around 40–50. An idle player stays at 70–75.
- **Defense High** `[cartels capacity -2]` → `[cartels capacity_rv -1.5]`. `border_staff` and `judicial` → `capacity_rv -0.7` each. The GDD's −25 for Domestic Security Deployment is too large per turn; spread it as above.
- **Election (`src/game/election.ts` `regionScores`).** Add `cartelVotes`: +3 to Lara in Ibira and Ibicuí under `cartel_dominance` (the approved floor), but count dominance and `cartel_toll` in `scandal()` (exposure ×1.5 if the anti-corruption department exists). Add a small security reward: +1.5 in Ibira or Ibicuí when the organisation based there is `dismantled`. Under an active war in 8.x, −1 in Ibira.
- **Exports (`src/game/exports.ts`).** Read `cartel_toll` and `cartel_dominance` (rate × 0.8 for the mine) and `cartel_war` (`export_disrupted.ibira` on alternating turns). Projects never fail; only their yield moves.
- **Crisis meters:** `cartel_war` and `cartel_dominance` as in §5 (in `content/crises.json`). Keep them mutually exclusive.
- **Strikes meter:** add `periphery_security` −1 and `cartel_war` +1 (a burned bus is a strike trigger).
- **Approval:** a war gives Tekoku and Tapira a small rise, then a fall; dominance gives Ibira calm but a CoL decline, which feeds the existing CoL drift in `election.ts` (`drift.col`).
- **Ministers:** Salgado's redline is dominance plus a funded anti-corruption department. Kesht's redline is ignore or soften kept through the truce scene and a dominance acceptance (GDD Intelligence: "weak government that refuses to protect the state"). Voss gains capacity in a war (which feeds the `civilian_authority` crisis).

## 7. Cross-arc dependencies

- **Corruption:** `cartel_toll`, accommodation and campaign help add `corruption`; the anti-corruption department exposes the CP–cartel links (GDD Justice). Hand over: the scandal term reading `cartel_dominance`.
- **Great Projects:** the mine (1) and the river network (5) are in Red Tree territory; housing and sanitation (6) is in Piranhas territory. Need from them: escort costs and incident hooks; give them: `export_disrupted.ibira` and the toll.
- **Great powers and debt / regional foreign politics:** `term-security-offers` writes Federation, Zharan and Tarev relations and a concession flag. Those arcs should own the offer terms; this arc only needs `security_offer`. Tarev's `n5` border note is the shared hook.
- **Religion, nationalism and identity:** the IDEN effect of accepting a Federation post (sovereignty); NF (Solano) benefits from a war narrative; Ibira indigenous exposure under dominance (environment and indigenous chain).
- **Market economy and state-led economy paths:** the illicit output share and the export rate cut change GDP growth and FC. The state-led path's investment in Ibira infrastructure raises stability and lowers dominance pressure.
- **Education and technology:** none direct, except that Ibira education gates the rare earths (DECISIONS).
- **Jaguars and Defense:** the palace chain stays the assassination route of the war; `jaguars_defunded` keeps its current role.

## 8. Open questions for the author

1. Should "Watch them, and make it public" at 1.1 count as antagonising (war pressure)? **Default: yes, small (+1)**; only the arrests and the strike are large.
2. Earliest war: canon says "not ch3". Is chapter 4 allowed? **Default: chapter 5 (February Y3)**, so the patient path has time and the war does not collide with the 4.1 project incidents.
3. Should the player be able to back the Tree against the Piranhas, too? **Default: no in term 1**. The Tree seeks territory, not protection, so the Piranhas are the natural partner (canon 31). Keep `cartel_backed` able to hold either value for term 2.
4. Should the assassination attempt be openly attributed to a cartel? **Default: never confirmed**; at most one Kesht line when the intelligence services are funded.

## Review of merged proposal, draft 1

Verdict: **whole, with three repairs**. All four stances (ignore, concede into dominance, reduce capacity and then confront, antagonise early into war) still have a seed (1.1, 2.1), a decision (3.3), an escalation (5.1+), a finale (7.2) and campaign and epilogue reads (8.2, 8.3). The breaks below are gating and flag problems, not missing beats.

### 1. Whole?
- Ignore: whole, but only if the river item at 3.3 always plays (see 2a).
- Concede into dominance: whole. The Federation's demand now arrives too early or not at all (see 2b).
- Patient, then confront: whole, but the margin is thinner under budget rule R1 (see 2c).
- Antagonise early into war: whole. The palace chain must keep its cartel gate (see 2d).

### 2. Damage and smallest repairs
a. **`p2-files` is `required: false`** (frontmatter, `content/scenes/p2/p2-files.md`). Hosting the truce there makes the arc's mid-point decision skippable. Repair: make `p2-files` required, or play the river item on its own as a required hub entry when the files item is skipped. Add `kesht` to its portraits. Every truce choice still writes `cartel_line`, including "leave it".

b. **`term-security-offers` split across 4.2 (Pryce) and 4.3 (Sadrah).** I accept the split. Three repairs:
- Replace the single `security_offer` value with two flags, `security_coop.federation` and `security_coop.zharan` (each `full` / `limited` / unset). The war meter reads `security_coop.federation == 'full'` (+1).
- The "limited with both" option moves into Sadrah's hub at 4.3. Show it only when the Federation was already taken at 4.2 and foreign shielding is funded.
- Dominance fires at 5.1 or later, so it can never be read at 4.2. The approved "Federation demands cooperation" moves into `term-cartel-dominance`: Salgado reports the demand on the phone, and a certification readable follows the next turn unless `security_coop.federation` is set. This corrects my own dossier, which put the demand at 4.2.

c. **Budget R1 against the patient path.** Justice has no `high` tier, so at `regular` it funds one programme: `judicial` now competes with anti-corruption and the labour compact. Defense `regular` funds one programme. My estimate with `capacity_rv` (−2 at 1.1, −0.7 per turn each for `border_staff` and `judicial` from 2.3, −4 for Federation help): about 49 at 6.3 and about 46 at the 7.2 case lists. Without Defense High or Federation help the patient player arrives at 50–55, inside the purge band (capacity against Military Prowess) instead of a clean dismantlement. That is acceptable and even good, but the meters and the case lists must read `judicial_target == 1` (now written by `term-mandate-justice`, index line 292), not `initiative.judicial`. If the re-measure puts patient players above 55 at 7.2, raise the two initiatives to −1.0 `rv` each.

d. **Palace chain (section 3 "survival: one owner").** I accept that armed-forces owns the counter, but the gate must stay cartel-driven: `(flag.cartel_war == true || flag.cartels_provoked) && capacity.cartels >= 60`, as a weighted meter. Otherwise the attempt has no author. Under the one-crisis rule the palace attempt takes priority over `cartel_war` in the same turn; the war meter must survive to the next turn. Section 1 implies this, but `crisis.ts` must not clear held meters.

e. **`diplomacy-tarev-border` as the war's second beat (6.1).** If the war is active, the border crisis must still write `tarev_outcome` and must not count as a second crisis that turn.

f. **The 6 + security combo scene is gone** (`term-project-combo` is not in section 2). Acceptable if the passive term stays: index line 462 gives the strike meter −2 for `great_project == 6 && periphery_security`, plus the "reopened market" readable. Keep `periphery_post` as the merged flag table says.

### 3. Wrong
- My dossier named the Arennian envoy "Arruda". That was my error: `arruda` is Bento Arruda (`content/characters.json:773`, landless faction face, `content/world.json:655`). The merge's correction is right.
- Section 2 at 5.2 says the dominance mayor "appears if dominance fires". Dominance can fire at 5.1 or as late as 6.x, so the 5.2/6.1 Ibira visit must read `cartel_dominance` when it is set, and the crisis scene must reuse the same mayor if it fires after the visit.
- Nothing else is wrong about the repo or my proposal. Chapter 3 moving into Year 1 leaves the war at no earlier than Year 3 (5.1), which is still consistent with DECISIONS.

## Review of the skeleton pass, round 2

**Verdict: satisfied with the listed fixes.** First: a won war is recorded as an ongoing war. Second: a town taken back after dominance may still read as dominance. Third: during a war the Tarev border question never plays.

**1. Complete?** Mostly. The chain from the Blue Room (1.1), Kesht's list (2.1), the security cabinet (3.3), the war or dominance crisis (5.x) and the case lists (7.2) to the campaign stops, the address and the epilogue is closed. Three links are broken:
- **A won war reads as war.** `security.ts:67` writes `cartel_war = 'won'`, but `record.ts:103` and `:167` test `cartel_war_outcome`, which nothing writes. Once the crisis has fired, `crisis_cartel_war` keeps `record.cartels` at `'war'`, so the epilogue says "the river is still fought over" and the address speaks of an ongoing war. The case lists also never apply the war-won rule, so winning the war alone dismantles neither organisation.
- **Taking a town back may not undo dominance.** "Take it back" in `term-cartel-dominance` does not write `cartel_dominance`, but if `crisis_cartel_dominance` stays set after the crisis fires (I found no code that clears it), `record.ts` (lines 101, 121, 161) still returns dominance, a "captured" corruption record and both organisations "stronger".
- **The Tarev border question is lost during a war.** `diplomacy-tarev-border` is gated `!crisis_cartel_war`, and `term-cartel-war` has no Tarev beat, so `tarev_outcome` is never written during a war. The merged plan made it the war's second beat.

**2. Does a person come back with each decision?** Yes for the 1.1 line, the informants, the truce answers, the toll and the case lists. Several flags are not read:
- Never read: `cartel_cases_late`, `cartel_retracted` and `cartel_order_names` (Kesht's eleven names at the dominance scene).
- Read with no writer: `cartel_toll_refused` (the war meter's +2). Stopping the toll writes `cartels_provoked` instead.
- Police against army (`cartel_war_response`) is heard only in the news. On the Ibira visit, `term-dry-river:29` says the boats come "when the army says they can" even when Lara chose the police.

**3. Wrong against canon or the calendar**
- `term-cartel-truce` says "the arrests in April" and the "three names of April". Kesht's meeting is 2.1, on 4 March.
- `term-case-lists` has the names and folders coming from "the first night", and Kesht saying "you told me on the first night to leave them alone". At 1.1 Livia gave the briefing and Kesht gave no details; the names came at 2.1.
- `term-cartel-war` is located `upper-ibira` but plays as a capital meeting (background `president-office`, reports on the table).

**4. First three changes**
1. Change the war-won test at `record.ts:103` and `:167` to `cartel_war === 'won'`, and add one won-war line each to `term-epilogue` and `term-final-address` (the river reopened, the dead named). In `record.ts:101` and `:161`, ignore the crisis flag when `dominance_retaken` is set.
2. Use the late files at the case lists. `cartel_cases_late` should lower the bar in `resolveCaseLists` by `caseHelp`, with one line from Salgado (the first year's files are still thin). `cartel_order_names` should raise it the same way, read by Kesht ("the eleven names from Porto Jari"). That is question (a): Salgado at the case lists reads `cartel_cases_late`.
3. Give the war its middle beat from scenes that already exist. Open `diplomacy-tarev-border` during a war as the war's second beat; Voss and the Tarev envoy are already in Ibira. In `term-dry-river` and `region-ibira-landing`, split the mayor's war line by `cartel_war_response`. Then the seven war turns have one person between 5.1 and 7.2, not only the news.

**(b) Length of the war and the palace chain.** About seven turns with the army is acceptable: it ends near 7.2, which suits the case lists. With police and courts it is never won, as Salgado warns in the scene. The palace chain stops once cartel capacity falls below 60, so it only runs early in the war; that is fine. The real problem is after a truce: `cartels_provoked` stays true, and `palace_incident_last` has no cartel gate at all, so they can still try to kill her after she made a deal. Add `cartel_war != 'truce' && !cartel_accommodation` to all three links.

**(c) Do the three routes satisfy?** Dominance does: the mayor, Tuyú, Salgado's phone call and the campaign fixer, with its epilogue line. The patient route does: the case lists, the reopened district office, and the Friday envelope that nobody collects. The war does not yet, until fixes 1 and 3: today it has no middle and no won ending.

## How it feels now (after the simulation pass, 3 December)

The cartels still meet Lara in her first cabinet, in Kesht's windowless office over three names, and at the security cabinet late in the first year; leaning hard brings open war, leaving them alone brings a tidy town whose families have left, and patient courts break them at the last case review. The tidy town is now a condition that deepens. Each turn the cartels' order stands, for ten turns, Ibira rests lower in order, loses roads and landings nobody keeps, and its households and Ibicuí's pay the levy. Ibira's output falls because its roads and its order fall, not because a rule takes a tenth of it. If the order ends, order and household income come back; the roads do not. An expanded Defense total gives Ibira lasting order and costs its households income while the army is there. A reinforced police post at the landing lasts; clearing a camp is a day's event. Still weak: on the patient road the middle years are only newspapers, and the levy is never shown as money.
