# Arc audit: regional foreign politics (Kunasai and its neighbours)

Specialist report, read-only pass on branch `story/first-term-backbones`. Scope: Arenza and the Northern Partnership, Mondrath and the Strait, Vassel, Tarev, Veldmoor, the Exterior ministry (Celeste Aroun), and the context neighbours. The great powers and the Fund appear only where a neighbour's story needs them.

## 1. Verdict

The arc is **not complete on any stance**. Only one route has a full seed→escalation→decision→consequence chain, and that is the Arenza charter with Vassel's accession. Even that route needs a 50% coin flip on the Arenzan election that Lara cannot influence (`src/game/term-story.ts:141`). Nothing in the arc reaches the election, and the epilogue only reads four factual Arenza/Vassel lines. The five geopolitics outcomes and the Mondrath addendum from `docs/gdd/07-endings/index.md` §4 are not implemented anywhere.

The **Strait crisis is effectively gated on the Defense "high" tier**: aggressiveness 4 is only reachable through a formal protest plus Defense high (`content/ministries.json:9`). Once the crisis fires, "mediation" always resolves it because Vassel's relation is a constant 1, and it leaves no later trace. Skipping the Mondrath letter is strictly safer than answering it.

**Tarev and Veldmoor are names only.** They appear in two readables each plus one line in `p1-blue-room`, and nothing reads their relations. Neighbours can refuse Lara only through the Leiva coin flip and Arguedas's soft "too fast". A president who stays home, leans on a great power, or picks a fight with Tarev gets no regional story at all.

## 2. The arc today

Calendar: `content/chapters.json`. Unlisted scenes are dispatched by their own `chapter`/`turn` and `when` (see `Game.isAvailable`, `src/game/game.ts:78`). `kind: conditional` and `briefing` scenes are **optional**: the player can end the turn without them.

| Slot | Scene / item | What happens | Flags and effects written | Read by |
|---|---|---|---|---|
| 1.1 | `p1-blue-room` (exterior section) | Aroun introduces the region: Arenza "cool", Mondrath silent, both superpowers want a meeting. Voss mentions old equipment on the Tarev border. | none | — |
| 1.1 | readables `n1-arenza`, `n1-veldmoor`, `n1-mondrath`, `n1-tarev` | Congratulation notes. | none | — |
| 2.1 | readable `n4-veldmoor` | Royal Academy offers 20 research places. | none (no choice) | — |
| 2.2 | readable `n5-tarev` | Tarev protests a Kunasaian hot pursuit across the river. | none | — |
| 2.3 | readable `n6-vassel` | Vassel accepts Strait talks. | `when: flag.mondrath_reply == 3`, but that flag is written at 3.2: **never shows** | — |
| 3.2 | `p2-arguedas` (optional) | Arguedas's visit. He proposes a joint trade and customs commission. | `np_seed` 0–3, `arenza relation` −1…+2, `aroun loyalty +1`, IDEN ±1, `seen_arguedas` | `np_seed`: term-arenza, diplomacy-arenza-reply, -delegation, news `c2t3-dispatch-arenza`, readable n8. `seen_arguedas`: **nobody** |
| 3.2 | readable `n8-arenza-commission` | "Commission met last week". | `when: np_seed >= 1`, but pop-ups are chosen at `startTurn`, before the visit is played that turn: **never shows**. The text is also a contradiction, since the commission was proposed this turn. | — |
| 3.2 | `p2-mondrath` (optional) | The cold letter: pilotage fees +15%. | `mondrath_reply` 0–3. Protest: rel −1, aggressiveness rv +2, NF +1. Silence: rel −1, agg rv +1. Talks: 1 EPI, rel +1. `seen_mondrath` | `mondrath_reply`: diplomacy-strait-port, term-strait-crisis, n6. `seen_mondrath`: **nobody** |
| 3.3 | readables `n9-veldmoor`, `n9-mondrath` | Season's greetings. | none | — |
| 4.1 | news `c2t3-dispatch-arenza`, `c2t3-dispatch-mondrath` | Dispatch reports both. | — | — |
| 4.1 | `diplomacy-strait-port` (needs `mondrath_reply == 3`) | Port talks with a Mondrath delegate. | `strait_port_terms` = hold_charge_proposed / capacity_requested / current | `capacity_requested` gates the Vassel scenes. `hold_charge_proposed` and `current`: **nobody** (the Mondrath answer never comes back) |
| 5.2 | `diplomacy-arenza-reply` (needs `np_seed >= 1`) | Arguedas's campaign asks what may be said. | `arenza_commission_reply` private/public/wait | **tests only**. It does not touch the election roll. |
| 6.3 | `term-arenza` (needs `np_seed >= 1`) | Terms of the commission. | `arenza_terms` signed (+3 rel) / revision / held | signed: delegation, customs, charter, vassel-terms, `term-export-order`. `revision`: **no reader, so it behaves the same as held** |
| ch5+ | crisis `strait_escalation`, scene `term-strait-crisis` | Unnamed "other government" statement. Choices: mediation or verify. | `strait_response`, `strait_crisis_resolved`, `strait_verification_pending`, `crisis_strait_escalation` | Mediation resolves whenever `relation.vassel >= 0`, and Vassel is a constant 1. `strait_response`: **nobody**. `strait_crisis_resolved`: crises.json only. |
| after | crisis `strait_verification`, scene `term-strait-verification` | War if rel ≤ −7 and agg ≥ 6, otherwise nothing. | `term_ending = war` → `term-strait-bulletin` (a one-line radio notice as the terminal epilogue) | — |
| 7.1–7.2 | engine `prepareStoryTurn` | Arenzan election: `storyRoll < 0.5` gives Arguedas, otherwise Leiva. | `arenza_election_certified`, `arenza_government` | delegation, customs, charter |
| 7.2 | `diplomacy-arenza-delegation` | Who speaks for Arenza. | `arenza_delegation_reply` | customs |
| 7.2 | `diplomacy-arenza-charter` (Arguedas, signed, after delegation) | Charter to the Senate (`bills.json` `arenza_trade_charter`, NF −0.45). | `arenza_charter_decision`, then `arenza_charter_exchange_due` → `arenza_charter_in_force` | vassel-accession, epilogue |
| 7.2 | `diplomacy-vassel-terms` (signed + capacity_requested) | Vassel offers evening calls. | `vassel_port_instruction` | **only overwritten** in accession, never read |
| 7.3 | `diplomacy-arenza-customs` | Waiting-time pilot. | `arenza_customs_signed` → `arenza_customs_operating` | epilogue |
| 7.3 | `diplomacy-vassel-accession` (charter in force + capacity_requested) | Vassel joins. | `vassel_accession_decision` → `vassel_member` | epilogue |
| any | `term-export-order` (railway project + `arenza_terms == signed`) | Arenzan buyer on a shared rail departure. | `rail_export_order = shared` (does **not** count as submission; `reserved` does) | exports, election `submission()` |
| 8.3 | `term-epilogue` | Aroun: customs operating, charter exchanged, Vassel member, exchange pending, accession pending. Amanda: Mondrath runs the Tekoku desks if Tekoku joined Mondrath. | — | — |
| engine | `tekoku_assembly_return` (`term-story.ts:157`) | Tekoku "separation" becomes `union` when Mondrath rel ≤ −6 and military ≥ 40 (military starts at 45, so effectively always). | — | Tekoku arc |
| standing | Defense `high` tier | −0.3 Mondrath relation and +0.3 aggressiveness rv every turn | — | strait crisis |

Engine facts that matter:
- Relation effects are permanent: they shift `base.relation` (`src/core/effects.ts:99`).
- Only Federation and Mondrath have a compass, so only they react to Lara's compass drift. Arenza, Tarev and Veldmoor do not react to anything Lara does except scene effects.
- EPI comes from non-context country relations weighted by `weight` (`formulaEPI`, `src/core/turn.ts:204`). It has two sinks in the whole game (`p2-fund-mission`, `p2-mondrath`).
- `aroun loyalty` is written and never read.

## 3. Canon and author constraints that apply

- `docs/DECISIONS.md` "International (topic 6)": country identities; context neighbours are news/map only in v1; Arenza is **required** to start the Northern Partnership; others join through relationship or manoeuvre; success is **graded**.
- `docs/DECISIONS.md` "Light themes & crises (topic 7)": crises use rich hidden meters. Cartel DOMINANCE should leave "Tarev pleased, Veldmoor cools".
- `docs/story/NARRATIVE-CANON.md` §34: alignment is accumulated, not a route; neutrality can be an active success; attempts can fail.
- §36: no open war in regular play; a Mondrath war may be a **terminal** ending; independent foreign events may occur.
- §37: Zharan tolerates cartel actors in Tarev. The Federation and Zharan both offer anti-cartel help at a price. Tarev's regime is still TBD.
- §38: Arenza is essential. Domination stalls expansion and Arenza may withdraw. Partnership deals can cost Tapira agribusiness (cattle). Intermediate outcomes are valid.
- §39: stages I bilateral, II alliance foundation, III accession (the best first-term result). The Arenzan election storyline: the abrasive candidate can become Lara's friend; the opponent is nationalist; interference has degrees. Each member brings a contribution: Veldmoor research, Vassel maritime access, Arenza agriculture.
- §40: Veldmoor judges the actual governance record over gestures and has high standards.
- §41: Mondrath's ceiling is peaceful coexistence and modest trade. Antagonising Mondrath and weakening it are different things; intervention in Tekoku is conditional.
- §42: Strait alternatives are Tekoku ports or rail through Tarev. Preparation is rewarded without needing foreknowledge.
- §43: a crisis can be provoked on purpose (future Solano and Mondrath).
- `docs/gdd/07-endings/index.md` §4: five discrete outcomes plus the Mondrath addendum. The fragment is assembled after Corruption. "Terms of Survival" is second term only.
- `docs/story/BIBLE.md` (World): "Northern Partnership" is the regional bloc and is never the name of the Federation alignment. This **contradicts** the GDD endings table, which labels the Federation-leaned outcome "The Northern Partnership". The BIBLE is newer; rename the GDD label (proposed: "The Southern Compact" or "The Federation Partnership").
- `docs/gdd/05-mechanics-reference/ministries-and-cabinet/exterior.md`: Exterior is deferred and works transversally. Canon "Two budget allocations": "Exterior may have individual investments through diplomacy."
- Author rules from the brief: no numbers in player text; locked options hidden; avoid new chains and reuse scenes; refusal, failure and deferral each need a way forward.

## 4. Gaps and defects, ranked

1. **No geopolitics read at the election or in the epilogue.** The five outcomes and the Mondrath addendum are missing. `election.ts` reads only great-power `submission()`. The Partnership, Mondrath tension and the Strait outcome all have zero electoral weight.
2. **The Arenzan election is a coin flip** (`term-story.ts:141`). `arenza_commission_reply` is dead. Canon §39 wants Lara's conduct, including endorsement or interference, to matter. Today Lara's whole Partnership investment is cut in half by chance.
3. **The Strait crisis is effectively unreachable without Defense high,** and its meter is `expr: "1"` (it violates the rich-meter rule). Once fired, "mediation" always wins (the `relation.vassel` constant). `strait_response` and the resolved outcome are never read. The crisis has no economic cost to Katanaí/Ibicuí and no Tekoku interaction except the union check. The scene doesn't even name Mondrath or say what was announced, and the speaker is "Foreign Minister", not Aroun.
4. **Skipping is better than answering.** Skipping `p2-mondrath` makes `done.p2-mondrath` false, so the Strait crisis can never fire. Skipping `p2-arguedas` removes Arenza from the game silently. The "silence" option inside the scene is punished, but silence by skipping is not.
5. **No Mondrath escalation ladder.** Letter (3.2), then nothing, then a crisis then war. The port talks never get Mondrath's answer: `hold_charge_proposed` is dead. Nothing can lower Mondrath's aggressiveness. The WRITING-EXCHANGE note on commit 1917483 already lists "a full Mondrath escalation ladder" as not done.
6. **Tarev has no arc.** It isn't in the cartel scenes and has no compass, no effects and no crisis. The "Tarev proxy escalation" crisis is listed as not done in WRITING-EXCHANGE. The "fight Tarev over the cartels" stance does not exist, and the rail route through Tarev (§42) has no hook.
7. **Veldmoor has no arc.** The researchers offer is a readable with no choice. "Rewards democratic behaviour" and "cools with cartel dominance" are not wired. Veldmoor cannot join the Partnership.
8. **`np_seed` choices barely differ.** `np_seed = 2` ("announce a bloc now", the domination signal of §38) has no later cost to Arenza. `np_seed = 3` behaves exactly like 1. `np_seed = 0` ends Arenza forever although Arguedas says "the offer won't expire".
9. **`term-arenza` "Ask for narrower terms" (`revision`) is a dead end.** It behaves like `held`. No Tapira/CP cost exists for any Arenza deal (§38).
10. **Great-power leaning has no regional consequence.** Arguedas warns that a large Federation or Zharan agreement first leaves "nothing to discuss", but no flag reads it.
11. **Dead readables:** `n6-vassel` (2.3 reads a 3.2 flag) and `n8-arenza-commission` (selected before the visit is played).
12. **Dead flags:** `seen_arguedas`, `seen_mondrath`, `strait_response`, `vassel_port_instruction` (written twice, never read), `arenza_commission_reply`, `strait_port_terms` values other than `capacity_requested`, and `aroun loyalty`.
13. **Thin war ending.** `term-strait-bulletin` is three lines with no Lara and no aftermath. Acceptable as terminal, but it needs the address-style closing that other early endings get.
14. **Refusal and deferral paths:** Leiva's government is the only refusal, and it is chance. Vassel never refuses. `held` on the charter and on accession has no return.

## 5. Proposed skeleton

Five NEW scenes, the rest CHANGES. Order of priority: 1–4 make the stances whole; 5–12 deepen them.

### Stance map (target after the changes)

| Stance | Seed | Escalation | Decision | Home consequence | Election read | Epilogue fragment |
|---|---|---|---|---|---|---|
| Stays home | 1.1 notes, Aroun; 3.2 visit declined or skipped | Arguedas's offer returns once (`term-arenza` reopen); Veldmoor academy; Mondrath note only if Tekoku is tense | Decline again / sign late | No Tapira cost, no new trade; NF neutral | none, or a small "isolated" line in the press | **Kunasai First** (+ addendum if Mondrath tense) |
| Builds Partnership | 3.2 commission | 5.2 Arenzan campaign (endorsement), 6.3 terms with cattle cost, 7.x charter vote | Sign / narrow / hold; endorse or not; Senate vote; accessions | Tapira and CP grumble; Ibicuí/Katanaí trade and port gains; NF opposes | Small Ibicuí/Mognagna approval gain; submission −1 | **The Independent Path**, graded I/II/III |
| Lets a great power manage | Federation or Zharan deals (other arc) | Arenza cools; Zharan offers to press Tarev | Accept Zharan pressure on Tarev / Federation security help | Cartel capacity down at a sovereignty price | submission ↑ (Solano) | **Federation-leaned** or **The Eastern Investment** |
| Fights Mondrath | 3.2 protest / silence / skip | 5.3 Chancellery note on Tekoku; meter → Strait crisis | Mediate / reroute / concede / ultimatum | Katanaí and Ibicuí output hit; NF up; Tekoku pressure | NF tilt; Katanaí approval swing | addendum (tense) or war ending |
| Fights Tarev | 2.2 border note; cartel arc | 4.2 river meeting; Tarev border crisis | Joint patrol / Zharan pressure / hot pursuit | Cartel capacity, Ibira stability, Zharan relation | security credit or Solano tilt | Independent Path line names Tarev only if it cooperated |

### 1. CHANGE `p2-arguedas` (3.2)
- **Choices:** keep all four, but make them differ.
  - `np_seed = 2` also writes `arenza_lead_claimed = true` (read in 4, 5 and the election-roll modifier: Arguedas trusts less).
  - `np_seed = 3` writes `arenza_scope = trade` (term-arenza offers only the customs article, no charter).
  - `np_seed = 0` keeps the door open, see 4.
- **Skip route:** engine sets `np_seed = 0` and `arenza_visit_missed = true` at the end of 3.2 if the scene was not played. Arguedas sends a cooler note (reuse `n8` text slot).
- Remove dead `seen_arguedas` or let `term-arenza` read it.

### 2. CHANGE `p2-mondrath` (3.2) + engine
- **Skip route:** on ending turn 3.2 without playing it, set `mondrath_reply = 0` and apply the "silence" effects (rel −1, agg rv +1). Skipping then equals not replying, as Aroun says.
- Change the Strait crisis `when` from `done.p2-mondrath` to `chapter >= 5` (see 9).

### 3. CHANGE readables
- `n6-vassel`: move to 3.3 (`when: flag.mondrath_reply == 3`).
- `n8-arenza-commission`: move to 3.3. Text: "first meeting next month". It keeps `when: np_seed >= 1`.
- `n4-veldmoor` stays as the seed of NEW 7.

### 4. CHANGE `term-arenza` (6.3): the cost, the narrow road and the reopening
- **When:** `(done.p2-arguedas || flag.arenza_visit_missed) && (flag.np_seed >= 1 || relation.arenza >= 0)`. With `np_seed == 0`, the opening line is Arguedas reopening the offer once ("the offer did not expire").
- **Cast:** Arguedas, Aroun; with conditional lines, the Tapira cattle growers' letter, carried by Aroun.
- **What it shows:** the price of equals. Arenza asks a cattle-quota concession in return.
- **Tone:** businesslike, the first real bargaining between rivals.
- **Choices:**
  - "Sign, with the quota." `arenza_terms = signed`. Arenza rel +3 (large); Tapira approval −small, CP opinion −small; `arenza_cattle_quota = true`.
  - "Sign customs only." `arenza_terms = narrow`. Arenza rel +1; no Tapira cost; unlocks customs, not the charter.
  - "Ask for narrower terms." `arenza_terms = revision`. Engine at 7.1: if Arenza rel ≥ 1 and not `arenza_lead_claimed`, set `narrow`, otherwise `held`. This makes `revision` real.
  - "Leave it unsigned." `held`.
- **Consumers:** delegation, customs (`signed` or `narrow`), charter (`signed` only), `term-export-order` (`signed` or `narrow`), election (Tapira), epilogue.
- **Skip:** treated as `held`.

### 5. CHANGE `diplomacy-arenza-reply` (5.2) + engine roll: the Arenzan campaign
- **Cast:** Aroun, plus a note from **Arguedas**. Add the opponent **Inés Leiva** to `characters.json` (nationalist, isolationist; she has no entry today).
- **Choices:** keep private/public/wait and add two.
  - "Send Arguedas a personal note." Writes `arenza_personal_note`. It is shown only if `arenza_terms` is not held and np_seed ≥ 1.
  - "Endorse Arguedas publicly." Writes `arenza_endorsed`. Aroun warns about interference in a neighbour's election.
- **Engine:** replace the flat roll with `p(arguedas) = 0.5 + 0.1·[relation.arenza ≥ 3] + 0.05·[commission public] + 0.1·[arenza_terms signed or narrow] − 0.15·[arenza_lead_claimed] ± 0.15·[endorsed]`. The endorsement sign depends on a hidden backlash roll: it helps when Lara is popular abroad (EPI ≥ 5), otherwise it hurts. Clamp the result to 0.2–0.8.
- **After the result:**
  - endorsed + Arguedas wins: Arenza rel +2.
  - endorsed + Leiva wins: rel −3 and `arenza_leiva_grievance`.
- **Consumers:** NEW 6, delegation, the epilogue line about the friendship.

### 6. NEW `diplomacy-leiva` (7.3): a neighbour refuses
- **When:** `flag.arenza_government == 'leiva' && (flag.arenza_terms == 'signed' || flag.arenza_terms == 'narrow' || flag.np_seed >= 1)`.
- **Location:** capital, president office. **Cast:** Inés Leiva (a short official visit or call), Aroun.
- **Shows:** Leiva keeps existing obligations and refuses the charter. She wants the cattle quota widened and no "Kunasaian bloc". With `arenza_leiva_grievance`, she names the endorsement.
- **Tone:** cold and correct; the rival returns.
- **Choices:**
  - "Keep the commission and leave the charter." `arenza_freeze = kept`. Stage I is preserved.
  - "Widen the quota to keep the door open." Costs 1 EPI. Tapira approval −small more; `arenza_freeze = bargained`. In the engine, the charter becomes available at 8.1 (one late chance; the Senate vote is reused).
  - "Build with Vassel bilaterally." Shown if `strait_port_terms == capacity_requested`. `vassel_port_instruction = separate_agreement`, which gives `vassel_member` its bilateral equivalent `vassel_port_agreement`.
  - "Let it lapse." `arenza_freeze = lapsed`. Arenza rel −1.
- **Consumers:** epilogue outcome (stage I vs none), election.
- **Skip:** `kept`.

### 7. NEW `diplomacy-veldmoor-academy` (4.2): standards, not gestures
- **When:** `chapter == 4 && turn == 2` (optional). The opening varies with the record.
- **Location:** Tekoku (the university). **Cast:** a Veldmoor Academy envoy, Kaval (Education), Aroun.
- **Shows:** Veldmoor offers research places and a joint programme with Tekoku. The envoy names **one public decision** that troubles Veldmoor, picked from the record in this order:
  - cartel dominance (`cartel_toll` / `cartels_softened`);
  - the files shelved (`files_shelved`);
  - a press restriction flag from the corruption or press arc;
  - an environmental flag from the Great Projects arc.
  If none applies, the envoy offers more.
- **Tone:** polite, exacting, unhurried.
- **Choices:**
  - "Accept with their publishing and environmental rules." `veldmoor_terms = academy`. Veldmoor rel +2; education @tekoku +small (delayed one turn through `prepareStoryTurn`); Tekoku approval +small (the Veldran tie).
  - "Accept the researchers only." `veldmoor_terms = places`. rel +1.
  - "Answer the objection" (shown only if one was named). Lara commits to reversing or reviewing the named decision, which writes the matching flag for the owning arc (`veldmoor_condition = <arc>`). If that arc later honours it, Veldmoor rel +2.
  - "Decline." `veldmoor_terms = declined`.
- **Veldmoor refuses Lara:** if two or more objections apply, the envoy withdraws the joint programme and only the "places" choice shows.
- **Consumers:** the accession scene (12), education arc, Tekoku arc (it softens the separatism meter slightly), epilogue.
- **Skip:** nothing; the readable `n9-veldmoor` carries on.

### 8. NEW `diplomacy-tarev-river` (4.2): the cartels' factory next door
- **When:** `chapter == 4 && turn == 2 && (flag.cartels_provoked || flag.cartels_watch_loud || flag.informants >= 2 || flag.cartels_watch_quiet)`, i.e. Lara has shown any cartel stance except ignoring them. With `cartels_ignored` or `cartels_softened`, Tarev's envoy comes instead to thank Kunasai for "calm on the river"; one choice, Tarev rel +1.
- **Location:** Ibira (the river border). **Cast:** Tarev envoy (from Chairman Morav), Salgado or Voss, Aroun. Sadrah appears only in the Zharan option.
- **Shows:** labs across the river; Tarev denies and asks for "cooperation". The `n5-tarev` hot-pursuit incident is the pretext.
- **Tone:** tense courtesy; everyone knows who is in the room without being there.
- **Choices:**
  - "Propose a joint river patrol." 1 EPI. `tarev_stance = joint`. Tarev rel +1; cartel capacity −small; Zharan rel +small.
  - "Ask Zharan to lean on Tarev." `tarev_stance = zharan`. Cartel capacity −medium; adds +1 to `submission()`; Arenza rel −1 (Arguedas's warning comes true).
  - "Ask the Federation for intelligence." `tarev_stance = federation`. Cartel capacity −small; Federation rel +1; Tarev rel −1; adds +1 submission. Coordinate with the great-powers arc.
  - "Authorise pursuit across the river." `tarev_stance = pressure`. Tarev rel −2, Tarev aggressiveness rv +2; cartel capacity −small; NF +small; Veldmoor rel −1.
  - "Leave the border as it is." `tarev_stance = none`.
- **Consumers:** cartel arc meters, NEW 10, the rail-through-Tarev alternative (12), epilogue, election.

### 9. CHANGE `term-strait-crisis` + `crises.json` `strait_escalation`: a real crisis with five outcomes
- **Meter** (threshold about 6, chapter ≥ 5, `!flag.strait_outcome`). Pressure terms:
  - `-relation.mondrath` (w 0.6);
  - `aggressiveness.mondrath` (w 0.8);
  - `flag.mondrath_reply == 2` (w 1.5);
  - `flag.mondrath_note == 'rebuke'` (w 2), from NEW 10b;
  - `20 - approval@tekoku` (w 0.1);
  - `compass.IDEN` (w 0.3);
  - `flag.tekoku_status_talks` (w 1.5);
  - `flag.strait_port_terms == 'hold_charge_proposed'` (w −2);
  - `flag.vassel_member || flag.vassel_port_agreement` (w −1.5);
  - `flag.mondrath_trade` (w −2).
  
  Signals: Dispatch items at about 50% and 80% ("Mondrath inspects Kunasai-bound ships"), already supported by the `signals` format.
- **Scene:** Aroun replaces "Foreign Minister". Mondrath announces an **inspection regime** for Kunasai-bound ships "pending consultations on the welfare of Veldrans in Tekoku". Port superintendent on the phone; NF statement read aloud.
- **Tone:** sudden, administrative and frightening; the economy is held by a channel.
- **Choices** (each writes `strait_outcome`):
  - "Accept Vassel's mediation." Shown if Vassel rel ≥ 1 or `mondrath_reply == 3`. Costs 1 EPI. `mediated`. Mondrath agg −2; Katanaí output −small for one turn.
  - "Move the sailings to the alternative route." Shown if `strait_port_terms == capacity_requested`, or `vassel_port_agreement`, or the railway project is operating with Arenza or Tarev export access. `rerouted`. Mondrath loses leverage (agg −1); Ibicuí output −small; no humiliation.
  - "Pay the inspections and keep quiet." `conceded`. Mondrath rel +1; NF +medium against Lara; Tekoku approval −small; Katanaí output protected.
  - "Answer with an ultimatum." `standoff`. NF +small for Lara; Mondrath rel −2, agg +2; Ibicuí and Mognagna output −medium until resolved. Fires `strait_verification` next turn (the existing scene becomes the war check).
  - "Ask the embassy to confirm first." Keep the existing verify path, as `standoff` without the NF gain.
- **Consumers:** the election (Ibicuí/Mognagna approval through output; NF), the epilogue addendum, the Tekoku meter (`standoff` + Tekoku separation talks raises `union` odds), and Solano's later term (§43).
- **Skip:** the crisis is required (kind crisis), so it cannot be skipped.

### 10. NEW `diplomacy-mondrath-note` (5.3): the middle rung of the ladder
- **When:** `chapter == 5 && turn == 3 && (relation.mondrath <= -5 || flag.tekoku_status_talks || compass.IDEN >= 3 || flag.mondrath_reply == 3)`.
  - Two variants by condition. **Tension:** the Chancellery comments on "the Veldrans of Tekoku". **Talks** (`mondrath_reply == 3` and rel > −5): the Chancellery finally answers the port proposal.
- **Location:** the Strait. **Cast:** Aroun, Mondrathi chargé d'affaires; Archduke Casimir III only by letter.
- **Tone:** archaic formality; the threat is in what the letter does not say.
- **Choices:**
  - **Tension variant:**
    - "A quiet assurance: Tekoku is Kunasai's and so is its welfare." `mondrath_note = assure`. rel +1; NF −small.
    - "A public rebuke." `mondrath_note = rebuke`. rel −1, agg rv +1; NF +small; Tekoku approval ±small (split).
    - "Offer a modest trade protocol through Ibicuí." 1 EPI. `mondrath_trade = true`. rel +2, Mondrath trade +small. This is the §41 ceiling.
  - **Talks variant:**
    - "Accept their review date." `strait_port_terms = hold_charge_agreed`. Mondrath agg −1; it closes the dead `hold_charge_proposed`.
    - "Ask for the fee to be withdrawn." No change.
- **Consumers:** the strait meter, epilogue addendum, Tekoku arc.
- **Skip:** no reply, treated as `rebuke` light (agg rv +0.5).
- The "pick a fight with Mondrath" seed lives here. Mondrath's ceiling is coexistence plus trade, as canon says.

### 10b. NEW `diplomacy-tarev-border` (crisis, ch6+)
- **Meter:** `tarev_stance == 'pressure'` (w 3), `aggressiveness.tarev` (w 0.5), `capacity.cartels` (w 0.04), `-stability@ibira` (w 0.03), intelligence cut flag (w 1), `tarev_stance == 'joint'` (w −2).
- **Location:** Ibira. **Cast:** Voss, Aroun, Salgado.
- **Shows:** Tarev closes the river crossings after a shooting; Ibira traders are stranded. Zharan's envoy offers to "help".
- **Tone:** a proxy squeeze, not a war (§36).
- **Choices:**
  - "Accept Zharan's good offices." `tarev_outcome = zharan`. Adds +1 submission; crossings reopen.
  - "Ask Arenza and Vassel for a regional statement." Shown if `arenza_charter_in_force` or `arenza_terms == signed`. `tarev_outcome = regional`. Arenza rel +1; crossings reopen in two turns.
  - "Hold the line." `tarev_outcome = held`. Ibira output −medium for two turns; cartel capacity −small; NF +small.
- **Consumers:** cartel arc, the election (Ibira), epilogue.

### 11. CHANGE `term-final-address` and `term-epilogue`: the geopolitics fragment
- **Engine:** add `geopoliticsOutcome(state)` in `src/game/election.ts`, called at 8.2.
  - `partnership_stage` = 3 if `vassel_member` or `veldmoor_member`; 2 if `arenza_charter_in_force`; 1 if `arenza_terms` ∈ {signed, narrow} and `arenza_freeze != 'lapsed'`; else 0.
  - **independent**: stage ≥ 1 and `submission() ≤ 2`.
  - **zharan**: `submission()` from Zharan items ≥ 3 and greater than the Federation items.
  - **federation**: the Federation items lead (split `submission()` into two sub-sums; the great-powers arc owns them).
  - **first**: stage 0 and `submission() ≤ 1`.
  - Otherwise, the larger great-power lean. "Terms of Survival" is reserved for the second term.
  - **Mondrath addendum:** `relation.mondrath <= -5 || strait_outcome ∈ {standoff, conceded}`.
- **Final address:** new topic "Talk about our neighbours", `[once]`, always shown. The five fragments become Lara's spin in today's style, with a stage I/II/III variant line for **independent**, plus the addendum. Write `address_neighbours = true`.
- **Epilogue:** keep Aroun's factual lines. Add one line each for the Veldmoor academy, Tarev patrol or closure, the Mondrath trade protocol, and the Arguedas friendship (`arenza_personal_note` and Arguedas re-elected: a handwritten note arrives).
- **War ending:** expand `term-strait-bulletin` to the bulletin plus a short Aroun/Amanda beat (the address that will not be given), like `term-memorial`.

### 12. CHANGE `diplomacy-vassel-accession` (7.3) into the accession meeting for any applicant
- **When:** `flag.arenza_charter_in_force && (flag.strait_port_terms == 'capacity_requested' || flag.veldmoor_terms == 'academy')`.
- **Shows:** one meeting per applicant, as conditional blocks (TERM-DIPLOMACY "A place at the table" already has the Veldmoor text).
  - The Vassel block is unchanged.
  - The Veldmoor block shows if `veldmoor_terms == 'academy'` and Veldmoor rel ≥ 3. Its choice "Consent with the research rules" writes `veldmoor_accession_due`, then `veldmoor_member`, which adds education +small at 8.1 through the engine (§39 contribution).
  - **Vassel can refuse:** if `strait_outcome == 'conceded'`, Vassel's assembly hesitates ("you paid Mondrath"), and only the bilateral option shows.
- Drop the `vassel_port_instruction` overwrite or read it: `separate_agreement` sets `vassel_port_agreement` in the engine one turn later.

## 6. Balance notes

- **Country data (`content/world.json`):**
  - Give Arenza a compass and relevance: IDEN −2 (w 0.6), ECON −1 (w 0.2), STRUCT −3 (w 0.3). A nationalist Lara cools Arenza.
  - Veldmoor: FORCE −5 (w 0.6), STRUCT −4 (w 0.4), IDEN −2 (w 0.2). Tarev: FORCE +4 (w 0.3), ECON +3 (w 0.3).
  - These are the drifts that let Veldmoor "judge the record" with no extra system.
  - Vassel: give it a `relation` (start 1) that `p2-mondrath` talks (+1) and `conceded` (−1) move.
- **Mondrath:**
  - Keep Defense high at −0.3/+0.3 per turn but **remove** `done.p2-mondrath` from the crisis gate.
  - Target: the Strait crisis fires on about 30–40% of nationalist or hard-security routes and under 10% of quiet routes.
  - Add aggressiveness reducers: `mondrath_trade` (rv −1) and `hold_charge_agreed` (rv −1).
  - War stays at rel ≤ −7 and agg ≥ 6, reachable only through `standoff`.
  - Tekoku `union` consent (`term-story.ts:157`): add `aggressiveness.mondrath >= 3` so a friendly Mondrath does not absorb Tekoku (§41). Today, military ≥ 40 is always true.
- **EPI:** make regional diplomacy the EPI sink (1 EPI each): Strait mediation, the Leiva bargain, the Tarev patrol, the Mondrath trade protocol, and optionally the charter (submitting it costs 1 EPI). Today EPI has two sinks and piles up.
- **Election (`src/game/election.ts`):**
  - Split `submission()` into Federation and Zharan sub-sums for the outcome.
  - Add a `regional` credit: `partnership_stage` subtracts 1 from submission at stage ≥ 2 (floor 0). This is Solano's sovereignty argument losing force.
  - Strait output losses reach Ibicuí and Mognagna approval through the existing GDP path; no new weight is needed.
  - Tapira: the cattle quota (−1 to −2 approval) is the Partnership's domestic price.
  - NF opinion moves with `rebuke`, `standoff` and `pressure` (small +), `conceded` (medium −).
- **Arenza roll:** see 5. Keep it seeded by `storyRoll` (`tests/routes/seed.test.ts`) and pass the probability as a parameter.
- **Epilogue fragments:** **independent** (with I/II/III wording), **federation**, **zharan**, **first**, plus the Mondrath addendum.

## 7. Cross-arc dependencies

- **Cartels and security:**
  - Needs: `cartels_*` stance flags and `capacity.cartels` (for 8 and 10b).
  - Hands over: `tarev_stance` and `tarev_outcome` as meter inputs (joint patrol lowers cartel capacity; pressure raises palace-attack odds slightly). Also DOMINANCE: "Tarev pleased, Veldmoor cools", which becomes Tarev rel +1 and Veldmoor rel −2 when the dominance flag is set.
- **Nationalism and identity / Tekoku:**
  - Hands over: `mondrath_note`, `strait_outcome`, Mondrath relation and aggressiveness to the Tekoku separatism meter; `veldmoor_terms = academy` as a small Tekoku mitigation.
  - Needs: `tekoku_status_talks` and Tekoku approval for the meters in 9 and 10.
  - The compass IDEN term is shared.
- **Corruption / press:** Veldmoor's objection list needs a press-restriction flag and the corruption bar flag names.
- **Education and technology:** `veldmoor_terms` and `veldmoor_member` add education @tekoku; Strawberry is untouched.
- **Great powers and debt:**
  - Needs: split `submission()` items into Federation and Zharan.
  - Hands over: `tarev_stance = zharan/federation` and `tarev_outcome = zharan` as submission degrees, and the outcome selection (11). The GDD label clash ("Northern Partnership" for the Federation lean) has to be settled there.
- **Great Projects:** the railway (project 4) is the Strait alternative and the Arenza/Tarev export route (`term-export-order`). The "rerouted" option reads project operation. Tekoku ports, if a project covers them, also count as alternative capacity.
- **Market and state-led economy paths:** trade-tax increases above 0.25 lower all non-context relations (`turn.ts:127`); the market path should know the Partnership pays for it. The cattle quota touches the agriculture path.
- **Religion:** none (Mondrath's RELIG weight 0.3 already reacts through the compass).

## 8. Open questions for the author

1. Can Lara publicly endorse a candidate in Arenza's election, with the risk of backlash? **Default:** yes, as an option in 5.2 with a visible warning from Aroun and a hidden backlash roll.
2. The Federation-leaned ending label: the GDD says "The Northern Partnership", the BIBLE forbids it. **Default:** keep "Northern Partnership" for the regional bloc and rename the Federation outcome "The Southern Compact".
3. Is Tarev eligible to join the Partnership in term one? The Independent Path speech names Tarev. **Default:** no accession in term one. Tarev cooperation (`tarev_stance = joint`, no closure) is enough to name it in the fragment.
4. Does the Strait "concede" option count as submission for Solano? **Default:** no; it moves NF opinion instead, since Mondrath is not a great power.

## Review of merged proposal, draft 1

**Verdict: damaged, and repairable with small changes.** Four stances (stays home, Partnership, great-power manager, fights Mondrath) survive the merge. The Partnership stance breaks on one slot (item 1). The fight-Tarev stance is fragile because the river decision is split over three hosts and may land after its own crisis (item 2).

### 1. Damage: the Leiva branch hosted in `diplomacy-arenza-charter` "at 7.3"
- **The repo has the charter at 7.2**, not 7.3 (frontmatter `chapter: 7, turn: 2`).
- **Moving the charter to 7.3 kills Vassel's and Veldmoor's accession.** Accession at 7.3 needs `arenza_charter_in_force`, which is set one turn after ratification (`arenza_charter_exchange_due = turnIndex + 1`). A 7.3 charter is in force only at 8.1, after the accession scene's turn has passed, so stage III becomes unreachable.
- The charter's gate requires `arenza_government == 'arguedas'`, so a Leiva branch inside it never plays unless the gate is rewritten.
- **Smallest repair:** keep the charter at 7.2 and put the Leiva branch in `diplomacy-arenza-delegation` (7.2), which already has a Leiva face and plays first that turn.
  - Branch choices: keep / widen the quota / build with Vassel / lapse.
  - "Widen the quota" sets `arenza_freeze = bargained`. The engine then lets the charter play at 7.3 with the gate `(arguedas || bargained)`. Its in-force date falls at 8.1, which is enough for the epilogue's stage II line. Accession stays out of reach on the Leiva route, as it should, since the Leiva government consents late.

### 2. Damage: `diplomacy-tarev-river` split across Pryce 4.2, Sadrah 4.3 and the Ibira visit at 5.2 or 6.1
- **The split itself is fine** (merge by meeting).
- **Defect 1: one fact, several writers.** Three hosts can each write `tarev_stance`. Rule: the first one taken writes `tarev_stance` (`federation` / `zharan` / `joint` / `pressure` / `none`); later hosts hide their Tarev option once it is set. Add `tarev_stance` to the section 4 table.
- **Defect 2: slot.** If the player has a mine or river project, the Ibira host is `region-ibira-landing` at **6.1**, the same turn the Tarev border crisis may first fire. The "pursuit" choice that feeds that crisis's meter then can't precede it.
  - Repair: gate `diplomacy-tarev-border` at `turnIndex >= (turn the stance was written) + 1`, or simply chapter ≥ 6 and turn ≥ 2.
  - Alternatively, also offer the river-border section in the 5.2 face for every route. That is preferable, since the Ibira visit is the only meeting where Tarev's envoy appears.
- **Defect 3: ignoring the cartels.** The "ignored or softened" face (Tarev thanks Kunasai, rel +1) is lost. Keep it as one line in the Ibira section; that stance needs a Tarev read.

### 3. Foreign verdict: `foreignStance()` with values bloc / federation / zharan / limited / dependent / balanced
This is accepted, provided three things stay true:
- **(a) The quiet president gets a named position.** My "first" (Kunasai First) must map to one value, `limited` or `balanced`, with its own speech fragment, not a failure tier. This follows GDD §4: positions, not grades.
- **(b) `bloc` carries `partnership_stage`** 1/2/3 for the stage wording in the address and the epilogue.
- **(c) The Mondrath addendum stays a separate output,** `address.abroad.mondrath`: `relation.mondrath <= -5 || strait_outcome in {standoff, conceded}`. It must not be folded into the stance.
- In the combined submission term, keep my −1 at `partnership_stage >= 2` and count `tarev_stance = zharan/federation` once each.

### 4. Strait under the new crisis rules
- The meter is adopted, as is the Defense constant.
- **The war needs `strait_outcome == 'standoff'`.** That choice plus the 0.3 and 0.6 signals is the required warning one turn earlier. Without the gate, "verify" could still kill the term with no warning.
- On the one-crisis tie rule, the Strait counts as terminal-capable only when `standoff` is set.

### 5. Wrong or unclear in the merged text
- **The 7.3 slot for the charter** (item 1).
- **"`term-arenza` made reachable" (6.3).** It is already listed in the calendar at 6.3 and reachable whenever `np_seed >= 1`. What it needs is my gate widening, so a quiet president hears Arguedas's reopening when `np_seed == 0 && relation.arenza >= 0`, plus the quota cost.
- **Veldmoor at 2.3 (`veldmoor_exchange`).** It is compatible: the 4.2 academy should open with the places already taken when that flag is set, and the opening objection logic is unchanged.
- **Silently accepted items** (please confirm): the `diplomacy-arenza-reply` endorsement and the weighted Arenza roll (5.2); the `p2-mondrath` skip route; the Vassel/Veldmoor accession scene; the Tekoku `union` gate `aggressiveness.mondrath >= 3`; the country compasses.

## Review of the skeleton pass, round 2

**Verdict: satisfied with the listed fixes.** The arc's openings and middles now connect. Three endpoints are still missing: the Strait crisis scene was never rebuilt, Veldmoor never gives its answer at 7.3, and Tarev's outcome is never read again.

**1. Is each chain complete?**
- **Mondrath:** the letter (3.2, the skip counts as silence), the note at 5.3 with three faces and a spoken warning, the meter, the crisis, then the address and the epilogue. **Missing link:** `term-strait-crisis` is unchanged. It still has two choices, is spoken by an unnamed "Foreign Minister", and mediation always works because Vassel's relation is a constant 1. Nothing writes `strait_outcome`, though `record.ts` and the note's ⚙️ (the "standoff") depend on it. So the addendum comes only from relation ≤ −5.
- **Veldmoor:** the places at 2.3 lead to the academy at 4.2. The academy reads the places and names one objection taken from Lara's record. This is well built. **Missing:** nothing reads `veldmoor_condition`, `veldmoor_member` has no writer, and the 7.3 accession has no Veldmoor block. "Answer the objection" is a promise nobody collects.
- **Tarev:** the stance is written once, by the first host (the Pryce or Sadrah hubs, or the Ibira visit). The border meter reads it, and the crisis scene opens with Aroun naming the bill for "pressure". **Missing:** nothing reads `tarev_outcome`, even though the scene promises the Ibira traders at the election, the creditor at 7.1 and the epilogue. If the Ibira host is the landing at 6.1, the stance can come after the crisis window opens at 5.3. That is tolerable.
- **Arenza:** reachable on every route. 6.3 has a cold face, Leiva's branch is in the delegation at 7.2, and the Tapira campaign stop reads the quota. **Missing:** the election is still `storyRoll < 0.5` (`term-story.ts:162`). `arenza_commission_reply` and `arenza_terms = revision` are still read by nobody. Leiva's "build with Vassel" choice writes `vassel_port_instruction`, which nothing reads either.

**2. Do the decisions matter?**
- The compass moves as intended: the commission, the academy and the trade protocol −1 IDEN; the protest, the rebuke and declining +1 IDEN; pursuit across the river +1 FORCE and +1 IDEN.
- A person comes back for almost every decision: Aroun, Kaval, the envoy, the Tapira producer.
- The exceptions are the Strait crisis choice, the Tarev outcome and the Arenza campaign reply.

**3. What is wrong or contradicts canon**
- **War can come without its warning.** Only the tension face at 5.3 warns, and Defense high can push the relation to −7 after that turn. Gate the war on the standoff choice.
- **`term-katanai-terms` (7.2) never mentions the Strait,** though Katanaí is the port that pays Mondrath's fees.

**4. First three changes**
1. **`term-strait-crisis`:** Aroun speaks. Each choice writes `strait_outcome`, and each is shown only when an earlier decision allows it:
   - **mediated:** needs talks with Vassel at 3.2 or the review date accepted at 5.3 (`hold_charge_agreed`).
   - **rerouted:** needs extra port capacity requested at 4.1 (`capacity_requested`), the Vassel agreement from Leiva's branch (`vassel_port_instruction`), or the railway.
   - **conceded:** always available.
   - **standoff:** always available; it is the only route to `term-strait-verification`, and so to war.
2. **`diplomacy-vassel-accession` (7.3):** add a Veldmoor block for players who took the academy. If `veldmoor_condition` was kept (the files reckoning, the case lists or the Tauá scope, depending on the objection), it writes `veldmoor_member`; if not, the envoy declines and names the decision. Add one epilogue line each for `tarev_outcome` and Veldmoor.
3. **`term-katanai-terms`:** Brandt's opening reads the fees (`mondrath_reply`), the review date, Vassel's evening calls and `strait_outcome`. Also weight the Arenza roll by decisions that already exist: `arenza_terms`, `arenza_commission_reply`, `arenza_lead_claimed` and the Arenza relation.

**Strait meter, from decisions that already exist** (a threshold of about 5, signals at 0.3 and 0.6 using the n53 Dispatch items):

| Input | Weight |
|---|---|
| Mondrath relation (negated) | 0.5 |
| Mondrath aggressiveness | 0.6 |
| `mondrath_reply`: protest | +1.5 |
| `mondrath_reply`: silence, or `mondrath_unanswered` | +0.5 |
| `mondrath_reply`: talks with Vassel | −1 |
| `mondrath_note`: rebuke | +2 |
| `mondrath_note`: unanswered | +0.5 |
| `mondrath_note`: assure | −1 |
| `mondrath_trade` | −1.5 |
| `hold_charge_agreed` | −1.5 |
| `compass.IDEN` | 0.25 |
| `crisis_nf_mobilization` | +1 |
| `tekoku_status_talks` | +1 |
| `20 − approval@tekoku` | 0.08 |
| `domestic_security` (Defense high) | +1 |
| `vassel_member` | −1 |

**5. Verdict:** satisfied with the listed fixes.

## How it feels now (after the simulation pass, 3 December)

Abroad, the player still lives through a handful of meetings with Celeste Aroun: Arguedas's dinner and his commission, the Archduke's cold letters, Veldmoor's academy, a Tarev envoy on the river, and in the last year the sittings on Arenza's charter and on who joins. Strength now deters. The Defense total builds the armed forces up or lets them run down, Mondrath's readiness to act falls or rises with that, and the Strait's meter reads it. A president who protests and rebukes after two years of an expanded Defense total meets the frigates later or not at all; the same provocations on a Defense total cut to nothing bring them sooner. An expanded total no longer counts as a provocation by itself, though it still cools the relation a little every turn. Provocations are still the letters and the speeches. Pacts with neighbours now move Tapira's opinion of her for good: the widened quota and the shared arrangements are not forgotten in a week. Still weak: Arenza's election is a coin toss, and no scene has Voss or Aroun say that the Archduke counted ships.

### After the vote and the crises were moved into the simulation (4 December)

The Strait now follows Mondrath himself. Each answer to the Archduke moves how ready he is to act and how the two countries stand, and the escalation reads those two figures, whatever letter produced them; a stronger army lowers his readiness over time. The river follows Tarev the same way. A president who leaves both letters unanswered reaches the Strait by the sixth chapter, a little earlier than before. A polite acknowledgement, the accepted review date or the trade protocol keep it far away.
