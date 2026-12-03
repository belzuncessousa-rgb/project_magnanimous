# Mechanic test: the constitutional package (PEC)

Read-only specialist report, branch `story/first-term-backbones`, 2026-11-30. Scope: the package as a system. It covers drafting, the vote, the Lessa motion, every exit, the enacted clauses and the equal-state presidential count. `representation-parties.md` audited the same arc as a story. I build on it and do not repeat its scene-by-scene table. Every number below comes from scratch tests that drove the real engine (`runRoute`, `projectVote`, `resolveVote`, `resolveElection`). Appendix A gives the scripts.

## 1. Verdict

The package **runs end to end on every branch**. Drafting, the vote, the Lessa motion, the impasse, commencement, the clause consumers, the equal-state count and its runoff all fire in ordinary play. **As a negotiation it does not work yet.** Only four clauses move any bench. The three "powers" clauses (veto, emergency, immunity) move nobody. Apart from the presidential count, no clause costs a vote. So the best play is always "add everything". 11 of the 24 distinct packages pass with no deals from every start, and all 18 without the count clause pass for at most two favours, whatever came before. Nothing played earlier changes the count, except a small compass nudge from the 4.1 stance. **The seat arithmetic contradicts the story.** With the canon populations, a population-weighted Senate takes seats from Tekoku and gives them to Mognagna. The equal-state count raises Tekoku's weight, which is the opposite of what the NF red line says. The equal-state count is also a trap. It changed the winner in 9 of 45 sampled elections, every time from Lara to Solano. The player cannot read any of this from what people say: the 4.1 briefing describes Lessa's motion, and the package behaves differently.

## 2. How it works today

| Step | Slot / scene | Engine | What it implements, or misses |
|---|---|---|---|
| Seed | 1.2 `p1-lessa-visit` | `reform_stance` 1/2/3/4, `reform_stance_public`, `decentralisation_seed` | Lessa is the recurring face (DECISIONS topic 4). **Has no effect on the package.** The 4.1 scene overwrites `reform_stance`, and the PEC positions never read it (measured: 1.2 "open" and 1.2 "decentralise" give identical tallies). |
| Position | 4.1 `p2-reform-push` (order 11) | `reform_stance` 1 support / 2 free / 3 oppose / 4 substitute; approval ±3/−4 by region; compass ±1 | The only earlier input that reaches the package, through the compass (alignment term `TUNING.alignment.kVote` 0.03). It moves up to 10 seats via stance thresholds (§4.2). Mertens's bench count describes **Lessa's motion**, not the package (§5). |
| Draft | 4.1 `term-pec-draft` (order 12) | Representation `pec_representation` equal / population / output / independent (→ end); `pec_authority` state; `pec_finance` equalization / retention; `pec_veto` line_item; `pec_emergency` review; `pec_immunity` senate; `pec_electoral_proposed` (shown if `pec_representation == equal && (reform_stance == 3 \|\| approval@tekoku < 45)`); "File this draft" → `pec_ready` | Canon §25 wants seven areas with about three outcomes each. Live play has seven flags but only **10 non-default alternatives**, and four areas have one (§3.1). A powers clause, once added, cannot be removed. Nobody in the scene says which bench wants what. |
| Vote | 4.1 `term-pec-vote` (order 13) | 1 "Call the vote" → `[vote: term_pec]` (vote screen, `src/ui/screens.ts:149`); 2 hear Lessa → `pec_withdrawn`, `lessa_floor_position`, `[vote: term_lessa]`; 3 "Let the current rules stand" → `pec_withdrawn`, Tekoku approval −2 | One vote on the whole text, 60 of 100 needed (`politics.ts:172`, `constitutionalVote`). **The projection is visible only after the draft is filed, and the screen has no way back to the draft.** No deferral exit. |
| Count | `projectVote` (`politics.ts:176`) | position = bill base + clause `ifs` + alignment term + one deal; graded stances (`VOTE.yesShare`); `immovableParties` = OPP and NF when `pec_electoral_proposed` (`politics.ts:141`) | The red line is real and hard-coded for one clause only. Positions read flags only. They never read opinion, loyalty or promises. |
| Deals | `whipOptions` (`politics.ts:146`) | `term_pec` has no `whip_costs`, so every bench gets "favours" (1 IPI, +0.35) and "appeal" (1 PT, +0.25). The OPP gets four price levels (up to 30 FC and `opp_ministry_promised`). The independents get a swing post (1 PT, `swing_senator.term_pec`) | Prices are paid at once. `opp_ministry_promised` and `swing_senator.*` are never read. §49 says spending alone must not buy the PEC. Here it can. |
| Commencement | next turn, `advanceTermRecords` (`term.ts:137-143`), triggered by `recordTermDecision` (`term.ts:116-129`) | `constitution.<area> = pec_<area>`; `pec_electoral_effective`; Lessa motion → `constitution.representation = population` | "A clause changes later play only once enacted and in force." Implemented correctly. |
| Crisis | `impasse` (`crises.json:82`), `p3-crisis-impasse` 4.2–4.3 | +5 rejected, +4.5 displaced or status quo passed, +4.5 seat change in force, −3 state authority; threshold 7 | The only regional consequence of the seat outcome. |
| Count rule | `tally` (`term.ts:76`) | Default: per state, cubed-share × population. Equal-state: one state, one vote. Runoff when no majority, under **both** rules (`resolveElection`, `term.ts:203`) | Matches the handoff. The election return screen shows "N states" (`screens.ts:80`). |

### 2.1 Live clauses against the author's target

| Area (canon §25) | Target alternatives | Live | Missing |
|---|---|---|---|
| Senate seats | equal, population, GDP | equal, population, output (+ "stay out" → Lessa) | — |
| Presidential count | current, equal-state (gated), optional third | current, equal-state | gate is always open |
| Programme authority | federal, shared, state | state | **shared**; no way to keep federal once picked |
| Revenue sharing | current, retention, equalization | retention, equalization | — |
| Presidential veto | current, line-item, restricted | line_item | **restricted** |
| Presidential decrees | current, emergency with review, restricted | review | **restricted** |
| Immunity | existing, president, senators, both | senate | **president, both** |

Five alternatives are missing. The three powers areas are one-way switches: once added, a powers clause cannot be taken out.

## 3. Branch matrix

Reached = played in the real engine by my scratch routes (`exits.test.ts`, `consumers.test.ts`, `count.test.ts`).

| Outcome | Inputs | Reached | What it changes later |
|---|---|---|---|
| Package passes, equal seats (+ any) | draft `equal`, call vote | yes (A: 64 yes) | Impasse +4.5 ("displaced"); +1 `coalitionCount` (+1 more with retention or state authority); Livia epilogue line; `p3-year-end` Amanda line. **Passing the status quo fires pressure; failing it does not** (E). |
| Passes, population | draft `population` | yes (B: 60) | `constitution.representation = population` → impasse backlash (+4.5); news; nothing in the Senate, regions or money. **Consequence-free beyond the impasse.** |
| Passes, GDP | draft `output` | yes (C: 68) | Same as population; no reader tells them apart (`representation-parties.md` defect 2). |
| Passes with state authority | `pec_authority = state` | yes (A, D) | Impasse −3; Mognagna route option (8 FC, state water office, `region-mognagna-route.md:42`); Tekoku status "powers" route (`term-story.ts:154`); `coalitionCount`. **The best-consumed clause.** |
| Passes with retention | `pec_finance = retention` | yes (C, D) | −2 FC per turn to the federal treasury (`turn.ts:193`), about −26 FC over the rest of the term; `coalitionCount`; CP nomination platform with private districts and veto (`term-story.ts:22`); two Fontes lines. No state gains anything in return. |
| Passes with equalization | `pec_finance = equalization` | yes (enumeration) | Two Fontes lines, an optional schedule flag, an Amanda epilogue line. **No money and no regional effect.** |
| Line-item veto in force | `pec_veto` | yes (consumers: tobacco levy returned) | Only on the Sollis tobacco path (`institution-tobacco-vote.md:24`); CP platform. |
| Emergency review in force | `pec_emergency` | yes (consumers: water order went to the Senate, passed, then held) | `term-regional-water` swaps the 10 FC decree for a Senate vote. Real, and costs Lara a power. |
| Immunity in force | `pec_immunity` | in force (B); consumer not reached | One option in `institution-registrar`, gated by `accountant_review == referral && crisis_avros && !avros_charged`. Fixture-level reach. **Effectively consequence-free.** |
| Equal-state count in force | equal + count + retention + 2–3 IPI | yes (D: 65) | One-state-one-vote tally; runoff on 2-2-1. **Changed Lara's win into Solano's in D.** No line before the vote, on election night or in the epilogue says the count changed. |
| Package fails | no deals on a weak text | yes (E: 56, F: 38) | E (status quo text): impasse meter 2.6, no crisis, **the quietest route**. A failed population/GDP text: +5 (blocked). Lara loses `coalitionCount` points. E elected Solano; A, the same route with the package passed, elected Lara. |
| Let the rules stand | vote option 3 | yes (G) | Tekoku −2; impasse fires (blocked); petition and status talks follow. |
| Lessa motion, support | option 2 + support | yes (H: 61) | Population in force; impasse backlash; `term-public-record` line. Lara is not credited: `vote.term_pec` is unset, so no `coalitionCount`. |
| Lessa motion, free / oppose | option 2 | yes (I: 39; J: 33) | Blocked impasse; J's second sitting passes (`term-lessa-return`) and registers population. |
| Government stays out | draft option 4 → Lessa | yes (K: 61) | Same as H. |
| Postponed / deferred | — | **no such exit** | — |

Regional approval at 8.2 was **identical on all eleven exits** (Ibicuí/Mognagna/Tekoku/Tapira/Ibira 41/85/13/25/73, with Tekoku 11–14). The package changes regions only through the impasse.

## 4. Measurements

### 4.1 Package space, live rules (`enumerate.test.ts`)

Starts: 32 states at the opening of 4.1. Port accepted or refused × budget reduced or large × 1.2 "open" or "decentralise" × the four 4.1 stances, each played through `p2-reform-push`. At every start Lara holds **IPI 3, PT 6, FC 105**. The alignment term per bench stays within ±0.03 across starts (PM +0.08…0.10, OPP −0.10…−0.12, CP −0.24…−0.27, CV +0.20…0.24). The veto, emergency and immunity clauses move no bench, so the 192 possible drafts collapse to **24 distinct tallies**.

| Package (powers clauses irrelevant) | yes, no deals (range over 32 starts) | cheapest deals to 60 (IPI+PT) | best yes she can afford |
|---|---|---|---|
| equal seats | 50–56 | 1–2 | 83 |
| equal + equalization | 58 | 1 | 83 |
| equal + retention | 58–68 | 0–1 | 96 |
| equal + state authority | 58–64 | 0–1 | 86 |
| equal + state + equalization | 66 | 0 | 86 |
| equal + state + retention | 66–76 | 0 | 99 |
| population | 54–60 | 0–1 | 83 |
| population + any one of equalization / retention / state | 60–72 | 0 | 83–96 |
| population + state + retention | 70–80 | 0 | 99 |
| GDP (any) | 58–78 | 0–1 | 96–99 |
| equal + **equal-state count** (no retention) | 32–42 | **unreachable** | 54 |
| equal + **count** + retention (± state) | 40–52 | 2–3 (CP favours + FFF/CA/PM favours) | 67 |

Summary over 32 starts × 24 packages:
- 11 packages pass with no deals from every start.
- All 18 packages without the count clause pass for at most 2 (IPI+PT).
- The count clause passes only alongside retention, for 2–3 IPI. It never passes otherwise.
- No package fails for want of resources.

The cheapest deal is always "favours" (1 IPI) to the NF, CP, PM or FFF.

**Dominant strategy:** add state authority, add retention, then pick any representation. That passes with 66–80 votes and no deals, and also earns the most `coalitionCount`.

### 4.2 Sensitivity to each lever

| Lever | Effect on the package tally |
|---|---|
| OPP port price (accept/refuse) | 0 seats |
| Budget settlement (reduced vs large) | 0 seats; resources at 4.1 are identical |
| Lessa visit stance (1.2) | 0 seats |
| 4.1 government position | up to 10 seats. The compass nudge (+1 WELF for "oppose", −1 STRUCT for "support") pushes the CP and PM across stance thresholds, e.g. equal + retention 68 → 58 |
| Each powers clause | 0 seats |
| State authority | +8 (NF and FFF to "leaning") |
| Retention | +8 to +12 (CP from against to leaning) |
| Equalization | +2 to +6 (PM, CV) |
| Equal-state count | −16 to −24 (OPP and NF fixed against) |
| One favour / one appeal | +3 to +9 per bench through the graded share |

### 4.3 Party stances per alternative (live)

From `bills.json term_pec`, plus the alignment term at a typical start. ✗ = red line (immovable).

| Bench (seats) | base | population | GDP | state auth. | retention | equalization | veto / emergency / immunity | equal-state count |
|---|---|---|---|---|---|---|---|---|
| PM (24) | 0.16 (+0.1 align) for | 0 | 0 | 0 | 0 | +0.30 | 0 | 0 |
| OPP (20) | 0.28 (−0.1) leaning | 0 | 0 | 0 | 0 | 0 | 0 | ✗ |
| CP (17) | −0.26 (−0.24) against | 0 | +0.55 | 0 | +0.55 (not with GDP) | 0 | 0 | 0 |
| NF (12) | −0.23 leaning against | 0 | 0 | +0.40 (not with count) | 0 | 0 | 0 | ✗ |
| FFF (9) | 0 undecided | 0 | 0 | +0.22 | 0 | 0 | 0 | 0 |
| CA (8) | 0.02 undecided | +0.30 | 0 | 0 | 0 | 0 | 0 | 0 |
| CV (6) | 0.02 (+0.2) leaning | 0 | 0 | 0 | 0 | +0.27 | 0 | 0 |
| Independents (4) | 0 undecided | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

Every non-zero entry is positive, except the count red line. No bench objects to any seat change. The OPP leans *for* population and GDP. The CV does not object to GDP (canon §25 says it does). The NF does not object to a population Senate, which takes two seats from Tekoku (§4.5).

### 4.4 Exits played to the end (`exits.test.ts`)

All routes use the Tekoku builder (port accepted) and stand for the PM. "Both counts" re-resolves the 8.2 end-state under each rule.

| Exit | PEC (yes) | Lessa (yes) | in force | impasse (meter) | winner | same end-state, population / equal-state count |
|---|---|---|---|---|---|---|
| A pass: equal + state authority | passed (64) | — | equal, authority | — (4.1) | **Lara** (runoff) | runoff Lara/Lucas / **Solano 1-1-3** |
| B pass: population + all powers | passed (60) | — | population, veto, emergency, immunity | backlash (7) | Solano (runoff) | runoff Lucas/Solano / Solano |
| C pass: GDP + retention | passed (68) | — | output, retention | backlash (7) | **Lara** (runoff) | runoff Lucas/Lara / Solano |
| D pass: equal-state count | passed (65) | — | equal, authority, retention, **count** | — (4.1) | **Solano** | runoff Lara/Lucas / Solano |
| E fail: equal alone | failed (56) | — | — | — (2.6) | Solano (runoff) | runoff Lucas/Solano / Solano |
| F fail: count, no deals | failed (38) | — | — | — (2.6) | Solano (runoff) | same |
| G let the rules stand | — | — | — | blocked (7) | Solano (runoff) | same |
| H Lessa, support | — | passed (61) | population | backlash (7) | Solano (runoff) | same |
| I Lessa, free vote | — | failed (39) | — | blocked (7.2) | Solano (runoff) | same |
| J Lessa opposed, second sitting | — | failed (33), return passed | population | blocked (7.2) | Solano (runoff) | same |
| K government out, Lessa support | — | passed (61) | population | backlash (7) | Solano (runoff) | same |

Passing the package is the **strongest election lever of this arc**. A vs E differ only in the package, and they flip Solano to Lara. The `coalitionCount` contributes +1.25 per state per item (cap 3). The player is never told so.

### 4.5 Seat arithmetic (canon populations, `world.json`)

| State | population share | Senate by population (now 20) | GDP share | Senate by GDP | weight in the presidential count, population → equal-state |
|---|---|---|---|---|---|
| Ibicuí | 35.7% | **36 (+16)** | 47.5% | 48 (+28) | 35.7% → 20% |
| Mognagna | 25.0% | **25 (+5)** | 9.4% | 9 (−11) | 25.0% → 20% |
| Tekoku | 17.9% | **18 (−2)** | 18.9% | 19 (−1) | **17.9% → 20% (up)** |
| Tapira | 10.7% | 11 (−9) | 20.4% | 20 (0) | 10.7% → 20% |
| Ibira | 10.7% | 11 (−9) | 3.8% | 4 (−16) | 10.7% → 20% |

The GDD (`national-arcs.md` line 8, `tekoku.md` line 99), `p2-reform-push` and the impasse all say population and GDP weighting help Tekoku and hurt Mognagna. The table shows the reverse. The NF red line ("diminishing Tekoku's weight in the presidential count") objects to a rule that raises Tekoku's share. With **Tekoku 65M and Mognagna 55M** (total unchanged), all three statements become true: by population Tekoku gets 23 seats and Mognagna 20, and the equal-state count cuts Tekoku from 23.2% to 20%.

### 4.6 Does the equal-state count change who wins? (`count.test.ts`)

Sample: 45 election routes (5 project paths × 3 budgets × 3 tax directions, standing for the PM). Each end-state is resolved under both rules.

| | Population count | Equal-state count |
|---|---|---|
| Lara wins | 42 | 33 |
| Solano wins | 3 | **12** |
| Lucas wins | 0 | 0 |
| Runoffs | **45 of 45** | 21 of 45 |
| Winner changed | — | **9 of 45, all Lara → Solano** |

With Tekoku 65M and Mognagna 55M (population fix), the population count gives Lara 42 and Lucas 3, and the equal-state results are unchanged (12 of 45 winners change).

The equal-state count never helps Lara. It hands the NF candidate the presidency in one route in five. The NF's red line therefore blocks the one rule that elects its own leader. Under the default count every election goes to a runoff. Canon allows that (Lara's own first election was a 56–44 runoff), but the first round is never decisive.

### 4.7 Prototype of the proposed package (`proposal.test.ts`, positions overridden in a cloned bill)

Seven areas and 21 alternatives make 1,296 packages; the stance table is in §7.1. The constitutional cap is two benches on "favours".

| Start | pass, no deals | pass with deals she can afford | cannot pass | cost spread (IPI+PT) |
|---|---|---|---|---|
| typical 4.1 (IPI 3, PT 6) | 80 | 613 | 603 | 0:80, 1:167, 2:121, 3:92, 4:111, 5:85, 6:34, 7:3 |
| same, every bench 0.2 more hostile | 0 | 282 | 1,014 | 1–7 |

At the typical start, every alternative can pass in 32–67% of the packages that contain it, except GDP (39%) and the count (14%). There are no free riders and no impossible clauses. Representation outcomes:

| Outcome | passing packages | cheapest |
|---|---|---|
| Equal seats | 368 | shared authority + retention + line-item veto + senators' immunity, no deals |
| Population | 199 | shared authority + retention + review + senators' immunity, 1 IPI (PM) |
| GDP | 126 | shared authority, 2 IPI (PM, CP) |
| Equal-state count | 44 | needs retention for the CP, 2 IPI |

The hostile start closes population, GDP and the count entirely. That is the intended sensitivity: a hostile Senate leaves only the status quo. The alignment term never moves that far in measured play, though, so §7.2 adds an opinion term.

## 5. Legibility

| Decision | What a character says before | What the player sees after | Where the player guesses |
|---|---|---|---|
| 1.2 stance to Lessa | Lessa names the supporters (Ibicuí and Tekoku, CA, NF, part of the CP) and the Tapira objectors | News at 3.2 (with 4.1 wording) | Nothing. It changes nothing. |
| 4.1 government position | Livia and Mertens count **Lessa's motion**: "CA and NF for, CP split, OPP against… eleven of the PM's deputies… CV against" | Mertens's one-line reply | **They are briefing the wrong vote.** In the package the OPP leans *for* population, the PM is *for*, the CV leans *for*. "Ibicuí six senators, Tekoku three" is the old two-chamber figure. |
| Representation clause | Lessa: "Which page do you want them to take home?" | — | Who gains or loses seats, and which bench minds. Nobody says. |
| Authority / finance | Livia on governors and cost; Fontes on the treasury | Fontes lines at 5.2 and 6.1 (retention, equalization) | That the NF and FFF want authority and the CP wants retention. Only Mertens's line under retention, and only when the count is in the draft. |
| Veto / emergency / immunity | Salgado: "I can give you the limits of each clause" | Tobacco desk, water order, registrar | Every bench is indifferent, so nothing needs reading. Once added, a clause cannot be taken out. |
| Equal-state count | Lessa: "One presidential vote per state would change the count" | "N states" on the return screen | That the OPP and NF will not move. On screen they show only "Against", with no reason and no deals. That the rule helps Solano: nobody says. |
| The vote | Livia: "The Senate votes on that package as a whole" | Vote screen: stance per bench, outlook, deals | **The projection appears only after filing, and the screen cannot go back to the draft.** The summary does not list the clauses. A red line looks like an ordinary "Against". |
| Pass or fail | — | `p3-year-end` Amanda; epilogue Livia (one generic line for every package) | Why the election went better after a pass (`coalitionCount`). Why failing the status quo was calm. |

## 6. Defects, ranked

1. **The seat arithmetic inverts the story** (§4.5).
   - Evidence: `world.json` populations against `national-arcs.md` line 8, `tekoku.md` line 99, `p2-reform-push` "count"/"count-q", and the NF red line in the handoff.
   - The population schedule takes two seats from Tekoku and adds five to Mognagna.
   - The equal-state count raises Tekoku's presidential weight.
   - `representation-parties.md` §5 proposes Mertens figures ("Tekoku ~18") that carry the contradiction into prose.
2. **No clause costs a vote, so the package is not a puzzle** (§4.1, §4.3).
   - Veto, emergency and immunity have no `ifs` in `term_pec`.
   - Every other term is positive. The dominant draft is "state authority + retention + anything", which passes with 66–80 votes and no deals.
   - This contradicts canon §25 ("a concession may win support for a clause they dislike"; strong objections distinct from red lines).
3. **The equal-state count is a hidden trap and its red line is self-defeating** (§4.4 D, §4.6).
   - Once in force, it changed 9 of 45 winners, all from Lara to Solano.
   - The gate is always open (Tekoku starts at 15, below the 45 gate; `term-pec-draft.md:30`).
   - Nothing warns the player.
4. **The briefing describes the wrong vote** (§5). The `p2-reform-push` counts are for `term_lessa` and contradict `term_pec`. The vote screen offers no way back to the draft (`screens.ts:149-201`), so the player cannot negotiate from the count.
5. **Earlier play does not reach the count** (§4.2).
   - Positions read only flags and compass.
   - Port, budget and the 1.2 promise to Lessa change 0 seats.
   - IPI 3 and PT 6 are identical at every start.
   - `opp_ministry_promised` and `swing_senator.term_pec` are written and never read. No price is collected later.
6. **Deals are too strong and too cheap.** With what Lara holds she can reach 83–99 votes on any package without the count. "Favours" has no limit, against canon §49.
7. **An enacted seat schedule changes nothing in the Senate or the regions.**
   - `constitution.representation` is read only by the impasse and by lines. Party seats never change (`politics.ts:178` reads `actor.seats`).
   - Regional approval at 8.2 was identical on all eleven exits.
   - GDP and population are indistinguishable downstream.
8. **Missing alternatives** (§2.1): shared authority, restricted veto, restricted decrees, presidential and blanket immunity. A powers clause cannot be removed once drafted.
9. **Inverted status-quo incentive.** A failed equal-seat package (E) leaves the impasse at 2.6, and the crisis never fires. A passed one adds +4.5. Confirms `representation-parties.md` defect 5.
10. **No deferral exit.** The package can pass, fail or be withdrawn into the Lessa motion or "let the rules stand". "Postpone" does not exist, though the author's rule asks for deferral to have a way forward.
11. **Weak consumers.**
    - Immunity needs `crisis_avros`, a referral and no charge (fixture-level reach).
    - Equalization has no money or regional effect.
    - Retention costs the treasury 2 FC per turn, and no state gains anything in return.
    - No line before the vote, at the election or in the epilogue names the equal-state count.
12. **Small.**
    - `tests/routes/walks.test.ts` walk 4 passes `ca: 'deal'` for `term_pec`, which has no `whip_costs`. The deal is silently a no-op (`projectVote` finds no deal and adds 0).
    - `term-nomination` reads the draft `pec_veto` instead of `constitution.veto` (also `representation-parties.md` defect 13).
    - Every population-count election goes to a runoff (45 of 45).

## 7. Proposals

### 7.1 Clause data (one drafting meeting, one vote)

A new block in `bills.json term_pec`, `clauses`. Each alternative carries a `ifs` delta per bench, or `red: true`. The keys are written by `term-pec-draft` as `pec_<area>`, and commencement copies them to `constitution.<area>` (existing code, `term.ts:140`). The deltas are the prototype values measured in §4.7. Red lines: OPP on any seat change and on the count (GDD: "modification of electoral systems"); NF on the count (author); CV on GDP (canon §25); CA on blanket immunity.

| Area / id | Alternative (first = keep current) | PM | OPP | CP | NF | FFF | CA | CV | Ind | Changes when in force; where the player sees it |
|---|---|---|---|---|---|---|---|---|---|---|
| `seats` | equal | | | | | | | | | — |
| | population | −0.25 | ✗ | +0.15 | +0.40 | −0.20 | +0.30 | −0.30 | | Seat deltas per party (§7.3); regional approval at commencement; impasse backlash |
| | output (GDP) | −0.40 | ✗ | +0.55 | +0.20 | −0.30 | +0.10 | ✗ | | Larger seat deltas; Ibira −large; Tapira line |
| `count` (shown only after the crisis, §7.4) | current | | | | | | | | | — |
| | equal_states | 0 | ✗ | −0.30 | ✗ | +0.20 | −0.20 | +0.20 | +0.20 | Tally and runoff (existing); Livia's state-by-state read before the vote; election-night line |
| `authority` | federal | | | | | | | | | — |
| | shared (new) | +0.10 | | +0.10 | +0.15 | +0.10 | | | | Mognagna route option at half the state cost; impasse −1.5 |
| | state | −0.10 | | +0.20 | +0.40 | +0.22 | −0.10 | −0.30 | | Existing consumers (Mognagna route, Tekoku status, impasse −3) |
| `finance` | current | | | | | | | | | — |
| | retention | −0.20 | | +0.55 | +0.30 | −0.10 | | −0.40 | | Existing −2 FC per turn; new: Tekoku, Ibicuí and Tapira approval +1 at commencement, Mognagna and Ibira CoL −0.5 per chapter |
| | equalization | +0.30 | | −0.30 | −0.40 | | | +0.27 | | New: −1 FC per turn; Mognagna and Ibira CoL +0.5 per chapter; Tekoku approval −1 |
| `veto` | current | | | | | | | | | — |
| | line_item | −0.10 | −0.30 | +0.20 | | | +0.15 | | | Existing tobacco desk; CP platform |
| | restricted (new) | | +0.20 | | −0.30 | | +0.10 | +0.10 | | New: Lara cannot return the tobacco levy; the Senate can override a returned bill (one line in the tobacco desk) |
| `decrees` | current | | | | | | | | | — |
| | review | | | | −0.30 | | +0.20 | +0.10 | | Existing water order goes to the Senate |
| | restricted (new) | | +0.10 | | −0.50 | | +0.30 | +0.20 | | New: no temporary order at all; the water delivery waits for the 5.1 ordinary allocation |
| `immunity` | current | | | | | | | | | — |
| | senators | +0.10 | +0.40 | | | | −0.50 | −0.20 | | Existing registrar option |
| | president (new) | | | | +0.10 | | −0.40 | −0.30 | | New: `exposure()` (`election.ts`) halves while in office; one Salgado line; CA opinion −1 at commencement |
| | both (new) | | +0.50 | | | | ✗ | −0.40 | | Both of the above |

Implementation notes:
- Generalise `immovableParties` (`politics.ts:140`) to read `red` entries from the bill.
- The vote-screen row then says why a bench is fixed: "Against: the seat change".
- Remove the old flat `ifs` from `term_pec`.
- Keep `term_lessa` as it is; it stays the population-only alternative.

### 7.2 Rule and tuning changes

| File / constant | From | To | Measured effect |
|---|---|---|---|
| `world.json` `tekoku.population`, `mognagna.population` (author decision, Q1) | 50, 70 | 65, 55 (total 280) | Seats by population: Tekoku 23, Mognagna 20 (§4.5). Population-count winners: Lara 42, Lucas 3 (was Lara 42, Solano 3). The economy owners must re-run `gdp.test.ts` and the election calibration. |
| `politics.ts whipOptions`, constitutional bills | favours on any bench | "favours" on at most two benches per constitutional vote | The prototype in §4.7 already uses the cap. Best affordable yes falls from 99 to a contested range. |
| `politics.ts whipOptions` for `term_pec`, OPP | four price levels | "A real concession" (2 IPI) and "A ministry, later" (`opp_ministry_promised`, no FC) only | The OPP price becomes a promise; it is collected by `party-opp-collects` from the representation dossier |
| `politics.ts projectVote` | flags + alignment | + `0.03 × opinion.<party>`, constitutional bills only, capped ±0.15 | Earlier treatment of each bench reaches the package (defect 5). Not measured; the hostile row in §4.7 bounds it. |
| `term-pec-draft.md` count gate | `reform_stance == 3 \|\| approval@tekoku < 45` | moved to the second reading, `flag.crisis_impasse` (§7.4) | The count is offered only after the crisis the handoff names |
| `crises.json impasse` | no term for a failed status quo | +4 for `vote.term_pec == failed && pec_representation == equal`; +2 for `pec_deferred` | Removes the calm "lose on purpose" route (defect 9); `representation-parties.md` sizes these too |
| `term.ts advanceTermRecords` commencement | copy flags | + seat deltas (§7.3) + the commencement effects in §7.1 | Defect 7 |
| `walks.test.ts` walk 4 | `ca: 'deal'` | `ca: 'favours'` or remove | Test honesty |

### 7.3 Enacted seats change the Senate

The vote engine counts party seats, and the state table does not exist. Rather than adding a full party-by-state model, apply fixed party deltas at commencement through the existing `actor seats` effect (`effects.ts:89`). Proposed table, based on where each bench's senators sit (author or editor to confirm):

| Schedule | PM | OPP | CP | NF | FFF | CA | CV | Ind |
|---|---|---|---|---|---|---|---|---|
| population | −2 | −2 | +2 | +2 | −1 | +2 | −1 | 0 |
| GDP | −4 | −3 | +6 | +2 | −1 | +2 | −2 | 0 |

These deltas assume the population fix. Every later constitutional vote reads them: `term_lessa_return`, the Tekoku settlement or separation, and the second reading. So does the second-term handover, which gets a Livia line on the new Senate. Not measured.

### 7.4 Scene skeleton (prefer existing scenes; two new at most)

- **MERGE `p2-reform-push` into `term-pec-draft` (4.1).** Same people (Lessa, Mertens, Livia; Salgado and Fontes on call), same slot, back to back.
  - The meeting opens with the government position (today's four stances) and flows into the working copy.
  - Within each area, the person who knows the bench says what it wants and what it will not sign. Mertens covers the OPP and NF, Livia the governors and the FFF, Lessa the CA and CP, Fontes the money, Salgado the powers.
  - Example: "Odel won't vote for any seat change. That's the party, not a price." "Tapira's farmers will sign if the states keep more of their receipts."
  - Every area offers "Keep the current rule", so a clause can be taken out.
  - Locked alternatives are hidden.
  - Write `reform_position` for 4.1 and leave the 1.2 `reform_stance` intact (dossier proposal).
  - Fix Mertens's seat figures to the §4.5 table.
- **CHANGE the `term_pec` vote screen.**
  - The summary lists the filed clauses in one line each.
  - A red-line row shows its reason.
  - Add one "Back to the draft" button, available once, which reopens the working copy. This turns the projection into the negotiation and keeps a single vote.
- **CHANGE `term-pec-vote` (4.1).** Add "Hold the package for the next sitting": writes `pec_deferred`, adds impasse +2, and opens the second reading. That gives deferral its way forward.
- **NEW `term-pec-second-reading` (5.2).** Specified in `representation-parties.md` §5 and reused here.
  - Entry: `!pec_passed && (pec_deferred || crisis_impasse)`.
  - The equal-state count is offered only here, and only after `crisis_impasse`.
  - Before Lara includes the count, Livia gives one state-by-state read: "Under one vote per state, Tapira and Ibira count as much as Ibicuí. Solano is strong in three states."
  - One vote. A pass sets `pec_due` (extend `recordTermDecision` to this scene id).
- **NEW `party-opp-collects` (6.2).** From the representation dossier: it reads `opp_ministry_promised`. That is how a package price is collected later.
- **CHANGE late lines** (existing scenes, one line each):
  - `term-election`: "the commission counts states, not votes" when `pec_electoral_effective`.
  - `term-epilogue`: a line per enacted area (`constitution.*`) and for the equal-state count.
  - `term-final-address`: lines for GDP and for the count.
  - Campaign stops in Mognagna and Ibira: the claim after a seat change, with or without equalization.
  - `term-nomination`: read `constitution.veto` instead of the draft.
  - Swing senator: news on `swing_senator.term_pec`.

## 8. Open questions for the author

1. **Populations against the representation story.** With Tekoku 50M and Mognagna 70M, a population Senate takes seats from Tekoku and adds them to Mognagna, and one vote per state raises Tekoku's weight. Which should change, the two numbers or the story? **Default: Tekoku 65M, Mognagna 55M.** It is the smallest edit that makes the GDD, the 4.1 briefing and the NF red line true together.
2. **Should an enacted seat schedule change party seats in later Senate votes?** **Default: yes**, with the fixed party deltas in §7.3.
3. **The equal-state count favours Solano** (it changed 9 of 45 winners, all to him), and the NF red line blocks it. Is that the intended irony, or should the count favour no one in particular? **Default: keep the arithmetic, and make it visible before the vote through Livia's state-by-state read.** The red line then reads as principle over interest ("a Tekoku vote would weigh no more than an Ibira vote").
4. **A runoff in every election under the default count** (45 of 45). Intended? **Default: yes**, as canon gives Lara's own first win as a runoff. This belongs to the election specialist; flagged only.

## Appendix A: scratch scripts (deleted after the run; paste into `tests/routes/` to make them permanent)

### A.1 Starting state at 4.1 (`helpers.ts`)

```ts
import { runRoute, type Route } from './harness';
import { ceilings } from './builders';
export const lessaVisit = { open: /i'm open to changing/i, decentral: /explore decentralization/i };
export const push = { support: /supports the motion/i, oppose: /opposes it/i, substitute: /propose an alternative/i, free: /takes no position/i };
export function startAt41(port: 'accept' | 'refuse', budget: 'reduced' | 'large', visit: keyof typeof lessaVisit) {
  const route: Route = {
    until: 3.3,
    picks: {
      'p1-panorama': [/i'm ready to decide/i, port === 'accept' ? /let the opp nominate/i : /no political appointments/i],
      'p1-lessa-visit': [/what do you need from the government/i, lessaVisit[visit]],
    },
    deals: { term_budget: budget === 'large' ? ceilings.large : {} },
  };
  return runRoute(route).game.state;
}
// then: const g = Game.fromState(content, clone(state)); play g through 'p2-reform-push' with the stance regex
```

### A.2 Package enumeration and cheapest deal set (`enumerate.test.ts`, core)

```ts
const bill = content.bills.find(b => b.id === 'term_pec')!;
// 24 distinct packages: representation × (state authority?) × finance (none/equalization/retention) × count (equal seats only)
export function withPkg(s, p) {
  const st = clone(s);
  st.flags.pec_representation = p.representation;
  if (p.authority) st.flags.pec_authority = p.authority;
  if (p.finance) st.flags.pec_finance = p.finance;
  if (p.electoral) st.flags.pec_electoral_proposed = true;
  st.flags.pec_ready = true;
  return st;
}
export function cheapest(st) { // exhaustive over every bench's deal menu; cost IPI 1, PT 1, 10 FC = 1, +1 per corrupt deal
  const parties = projectVote(st, bill, {}).parties;
  const menus = parties.map(p => [null, ...whipOptions(bill, p.party, st)]);
  let best = null;
  const idx = parties.map(() => 0);
  for (;;) {
    let yes = 0, cost = 0;
    const deals = {};
    parties.forEach((p, i) => {
      const d = menus[i][idx[i]];
      let pos = p.position;
      if (d && !p.immovable) {
        pos = Math.max(-1, Math.min(1, pos + d.delta));
        deals[p.party] = d.id;
        cost += (d.cost.IPI ?? 0) + (d.cost.PT ?? 0) + (d.cost.FC ?? 0) / 10 + (d.increments?.includes('corruption') ? 1 : 0);
      }
      yes += Math.floor(p.seats * VOTE.yesShare[p.immovable ? 'against' : stanceOf(pos)] + 1e-9);
    });
    if (yes >= 60 && (!best || cost < best.cost)) best = { deals, yes, cost, affordable: canAfford(st, dealsCost(bill, deals, st)) };
    let k = 0;
    while (k < idx.length) { idx[k]++; if (idx[k] < menus[k].length) break; idx[k] = 0; k++; }
    if (k === idx.length) break;
  }
  if (best && projectVote(st, bill, best.deals).yes !== best.yes) throw new Error('replica mismatch'); // checked against the engine
  return best;
}
```

### A.3 Exits (`exits.test.ts`, routes)

```ts
const stand = { 'term-nomination': [/seek the popular movement/i, /file the popular movement/i], 'term-campaign': [/continue with the public appearances/i] };
const pecDraft = (...re) => ({ 'term-pec-draft': [...re, /file this draft/i] });
const POWERS = [/take up presidential powers/i, /allow a veto/i, /take up presidential powers/i, /require senate review/i, /take up presidential powers/i, /protect sitting senators/i];
const EXITS = [
  ['A pass equal+state', tekokuRoute('equal', true, 'call', { deal: 'accept' })],
  ['B pass population+powers', { ...tekokuRoute('population', false, 'call'), picks: { ...tekokuRoute('population', false, 'call').picks, ...pecDraft(/by population/i, ...POWERS) } }],
  ['C pass GDP+retention', { ...tekokuRoute('output', false, 'call'), picks: { ...tekokuRoute('output', false, 'call').picks, ...pecDraft(/by gdp/i, /take up local powers/i, /retain more receipts/i) } }],
  ['D pass equal-state count', {
    ...tekokuRoute('equal', false, 'call'),
    deals: { term_pec: { pm: 'appeal', cp: 'appeal', fff: 'appeal', cv: 'appeal', ca: 'appeal', independents: 'swing' } },
    picks: { ...tekokuRoute('equal', false, 'call').picks, ...pecDraft(/keep the current distribution/i, /consider an equal vote/i, /include equal state votes/i, /take up local powers/i, /let states administer/i, /take up local powers/i, /retain more receipts/i) },
  }],
  ['E fail equal alone', tekokuRoute('equal', false, 'call')],
  ['G stand', tekokuRoute('equal', false, 'stand')],
  ['H Lessa support', tekokuRoute('equal', false, 'lessaSupport')],
  ['J Lessa opposed + second sitting', { ...tekokuRoute('equal', false, 'lessaOppose'), deals: { term_lessa_return: { fff: 'favours' } }, picks: { ...tekokuRoute('equal', false, 'lessaOppose').picks, 'p3-crisis-impasse': [/give her the new vote/i], 'term-lessa-return': [/keep the promise/i] } }],
  ['K government out', tekokuRoute('independent', false, 'lessaSupport')],
];
// each: runRoute({ ...route, picks: { ...route.picks, ...stand } }); at the 8.2 endTurn, clone the state and resolveElection
// with pec_electoral_effective false and true (delete election_*/runoff*/term_ending first)
```

### A.4 Count comparison (`count.test.ts`)

```ts
// 45 routes: investmentRoute(p1, a1, p2, 'sign', { deals: { term_budget }, picks: { ...stand, 'p3-tax-reform': [/here's what we'll propose/i, taxRe] } })
// with until: 8.2, then:
function decide(state, equal) {
  const s = clone(state);
  for (const k of Object.keys(s.flags)) if (/^election|^runoff|term_ending/.test(k)) delete s.flags[k];
  s.flags.pec_electoral_effective = equal;
  resolveElection(s);
  if (s.flags.runoff) resolveRunoff(s);
  return s.flags.election_winner;
}
// population fix: s.regions.tekoku.population = 65; s.regions.mognagna.population = 55 before deciding
```

### A.5 Proposal prototype (`proposal.test.ts`)

Clone `term_pec` and clear its `ifs`. For every non-red entry of the §7.1 table, push `{ when: "flag.pp_<area> == '<alt>'", delta }`. Collect the red lines per package and count those benches as "against". Enumerate the 1,296 packages, with the count clause only alongside equal seats. Search deals over {none, favours 1 IPI +0.35, appeal 1 PT +0.25} per bench, with favours on at most two benches and within IPI 3 / PT 6. For the hostile row, subtract `0.2 / kVote` from every actor's `alignStart`.

## Review of merged proposal, draft 1

Applies the author's section-0 decisions:
- Populations unchanged.
- Lessa's motion is by GDP.
- Population enters at 4.1 as the substitute.
- Tekoku's grievance is money and autonomy.
- CP and CA cannot accept one vote per state.

My §8 Q1 default (repopulate Tekoku and Mognagna) is withdrawn. §4.5, §7.1 and §7.3 above are superseded by this section.

Re-measured in scratch (`tests/scratch/mechanics-pec/`, deleted). The script follows §A.5 with:
- the recomputed table, eight areas, 2,592 packages;
- a typical 4.1 start with IPI 3 and PT 6;
- "favours" capped at two benches.

### R1. Seat schedules and what each state gets

Largest remainder, 100 seats:

| State | equal | GDP (Lessa) | population (substitute) | presidential weight, population count → one vote per state |
|---|---|---|---|---|
| Ibicuí | 20 | 48 | 36 | 35.7% → 20% |
| Mognagna | 20 | 9 | 25 | 25.0% → 20% |
| Tekoku | 20 | 19 | 18 | 17.9% → 20% |
| Tapira | 20 | 20 | 11 | 10.7% → 20% |
| Ibira | 20 | 4 | 10 | 10.7% → 20% |

`_MERGED-PROPOSAL.md` §0 gives GDP as 47/19/20/9/4, which sums to 99, and population as 36/25/18/11/11, which sums to 101. Use 48/19/20/9/4 and 36/25/18/11/10, or state the rounding rule, but make each table total 100.

### R2. Party seat deltas at commencement (replaces §7.3)

Derived from the GDD per-state vote shares on each party page (`docs/gdd/03-world/3.2-political-parties-and-social-factions/*.md`). Each state's delegation is shared out by those vote shares, by largest remainder. Independents take the remainder (Ibicuí's 5%). The difference from equal seats is applied to the live seat counts through the existing `actor seats` effect (`effects.ts:89`).

| Party | population | GDP |
|---|---|---|
| PM | **+3** | **−3** |
| OPP | 0 | +1 |
| CP | **−3** | +2 |
| NF | 0 | 0 |
| FFF | −1 | −2 |
| CA | 0 | **+3** |
| CV | 0 | −2 |
| Independents | +1 | +1 |

GDP is rich against poor, and the CA and CP gain from it. Population is big against small: the PM gains through Mognagna, the hinge, and the CP loses Tapira. The NF is flat under both. Its objection is Tekoku's *standing*, not its seat count.

### R3. Clause table (replaces §7.1)

Position deltas; ✗ = red line. Areas left out are unchanged from §7.1: veto, decrees, and immunity (president, both). Every area keeps "keep the current rule".

| Area / alternative | PM | OPP | CP | NF | FFF | CA | CV | Ind |
|---|---|---|---|---|---|---|---|---|
| seats = output (GDP) | −0.40 | ✗ | +0.40 | +0.10 | −0.30 | +0.35 | ✗ | 0 |
| seats = population | +0.25 | ✗ | −0.35 | ✗ | −0.15 | +0.10 | 0 | +0.10 |
| count = equal_states (5.2 only) | −0.10 | ✗ | ✗ | +0.30 | +0.20 | **−0.50 (strong, not ✗)** | +0.20 | +0.20 |
| authority = shared | +0.10 | | +0.10 | +0.15 | +0.10 | | | |
| authority = state | −0.10 | | +0.20 | +0.40 | +0.22 | −0.10 | −0.30 | |
| finance = retention | −0.20 | | +0.55 | **+0.40** | −0.10 | +0.10 | −0.40 | |
| finance = equalization | +0.30 | | −0.30 | **−0.50** | +0.10 | | +0.27 | |
| immunity = senators | +0.10 | +0.40 | | | | −0.50 | −0.20 | |
| service = merit (CA clause) | −0.10 | −0.40 | +0.10 | | | +0.50 | | |

**The NF red line.**
- Wording for the scene: *"The Front will not sign a text that puts Tekoku behind Mognagna."* Mertens relays it in the drafting meeting.
- It triggers on `seats = population` only: Tekoku 18 against Mognagna 25.
- It does not trigger on GDP (Tekoku 19, Mognagna 9) or on one vote per state, which gives Tekoku parity with Mognagna.
- This is the true-in-numbers reading of "a text that lowers Tekoku's weight". It fits the GDD's line that Tekoku's taxes are spent on Ibira and Mognagna.
- **Literal wording** ("any text lowering Tekoku's share") would also trigger on GDP, where Tekoku drops from 20 to 19. Measured, that cuts passable GDP packages from 160 to 12 (cheapest 3 IPI/PT): the author's own motion is all but dead inside the package. Not recommended.
- Tekoku's money grievance is a strong objection to equalization (−0.50), not ✗, and it can be bought back with authority or retention.

**One vote per state.** With the merged red lines (OPP, CP and CA all ✗, 45 seats) it is **unpassable**: at most 55 seats are free to vote yes. Measured: 0 of 648 packages. Options:

| Variant | count packages passable | cheapest |
|---|---|---|
| OPP, CP, CA ✗ (merged) | 0 | — |
| **OPP and CP ✗, CA strong −0.50 (recommended)** | 70 of 648 | shared authority + merit clause, 1 IPI (PM favours); ceiling 63 |
| CP and CA ✗, OPP −0.60 (OPP price) | 319 (21 free) | free; too easy |

Recommended: the CP (Ibicuí's bankers) stays the Ibicuí deal breaker. The CA's objection becomes the one Lara must buy, through its merit clause. That ties `party-ca-terms` to the count.

### R4. Package space with the recommended table

| | value |
|---|---|
| packages | 2,592 |
| pass with no deals | 151 (all keep equal seats) |
| passable with what Lara holds | 963 |
| cost histogram (IPI+PT) | 0: 151, 1: 313, 2: 167, 3: 138, 4: 122, 5: 63, 6: 9 |
| equal seats | 648 passable; cheapest free (retention + merit + one powers clause) |
| GDP | 160 passable, never free; cheapest shared authority, 2 IPI (PM, CP); ceiling 74 |
| population | 85 passable, never free; cheapest shared authority + retention + 2 favours (CP, FFF); ceiling 68 |
| one vote per state | 70 passable; cheapest 1 IPI |

Every other alternative passes in 26–55% of the packages that contain it: no free riders, no dead clauses. Population is the hardest outcome, because the OPP and NF fix 32 seats. That fits a substitute that needs the centre.

### R5. `term_lessa` is now the GDP motion

- Positions are the GDP row above on a base of +0.10.
- OPP and CV are ✗; independents are 0.
- Keep the floor terms (PM ±0.5 for support/oppose, CP +0.15 on support).

Measured:

| Government position | Yes votes | Result |
|---|---|---|
| support | 62 | passes |
| free vote | 44 | fails |
| oppose | 38 | fails |

Engine and content changes that follow:
- Commencement must write `constitution.representation = output`. Today `term.ts:137` hard-codes `population` for any passed motion.
- `term_lessa_return` (the second sitting) refiles GDP.
- Population exists only as the government's substitute inside `term_pec`.
- `term-public-record`, `term-final-address`, `term-epilogue` and the `c2t3-*` news must also test `output`; today they test `population` only.
- The impasse's backlash losers become Mognagna and Ibira (GDP) or Tapira and Ibira (population).

### R6. The election with unchanged populations

Already measured with these populations (§4.6; nothing changes):

| | Population count | One vote per state |
|---|---|---|
| Lara wins | 42 of 45 | 33 |
| Solano wins | 3 | 12 |
| Lucas wins | 0 | 0 |
| Runoffs | 45 of 45 | 21 of 45 |

Nine of 45 winners change, all from Lara to Solano. With the NF now **for** the count (+0.30), this is coherent: the rule that gives Tekoku parity also helps the NF candidate. Livia's state-by-state read at 5.2 must say so.

### R7. Answers to the merged proposal's §6

1. **Whole?** Yes on every stance, ignoring included, provided the CA's count objection is strong rather than a red line. With the merged red lines, the second reading's count option is dead (0 of 648 packages pass).
2. **Damage.** Only the triple red line on the count. Smallest repair: the CA becomes −0.50 (strong).
3. **Wrong in the merged proposal.**
   - The §0 seat figures do not total 100.
   - §3's "NF red line on any text lowering Tekoku's weight", read literally, also blocks GDP (Tekoku 20 → 19).
   - `term.ts:137` hard-codes `population` for the motion.
4. **Rerun after implementation.**
   - The package enumeration, on the real `bills.json`.
   - `term_lessa` at its three floor positions.
   - `tests/routes/tekoku.test.ts`: the impasse reach, and the "Lessa motion with government backing" test, whose expected `population` becomes `output`.
   - Walk 4 at 5.2 in `walks.test.ts` (also drop its no-op `ca: 'deal'`).
   - The 45-route count comparison, after election package VF lands.
   - `election-calibration`, after the seat deltas, because `coalitionCount` reads `vote.term_pec`.

## Review of the skeleton pass, round 2

**Verdict: satisfied with the listed fixes.** The package plays from start to finish, but the seat schedule, its headline clause, has the weakest consequences after 5.1. The bench debts from the package come due at 6.2 worded as budget debts. No files were changed.

**(1) Is the chain complete?** Almost. The order is: the bench round at 4.1 (Lucas and Vando in person), the drafting table, the vote with "Back to the draft" or holding the text, the second reading at 5.2, commencement in `term.ts:470-525` (seats and party seats move, approvals and money change, a drift every chapter), then readers through to the epilogue. Three links are missing:
- **Late or absent commencement scene.** A package passed at 4.1 takes effect at 4.2, but nothing tells the player until 5.1. A package passed at the 5.2 second reading never gets a commencement scene at all.
- **The transfer safeguard is never answered.** Governors Trembolo and Gaciarez ask at commencement what happens to their money; nobody comes back to say. No campaign stop reads `seats_applied` or `transfer_safeguard`.
- **`lessa_unanswered` has no reader.** The Ibicuí stop was meant to read it and doesn't.

**(2) Does each decision matter?** Most enacted clauses get a person or a number in chapters 6–8:

| Clause | Who comes back for it |
|---|---|
| Decrees | the Mognagna water convoy |
| Veto | the tobacco vote, the Capital Party nomination |
| Immunity | the registrar, Telves at 7.1, exposure halved |
| Authority | the Mognagna route, the Tekoku registry, the Front's meter |
| Retention | −2 FC a turn, Fontes, the Tekoku stop, the Front's meter, the Capital Party platform |
| Merit selection | Odel at 6.2, Telves |
| One vote per state | Livia on election night, the final address, Lucas's charge (true if the count was enacted) |

Gaps:
- **Seats after 5.1:** only the Front's rally and the epilogue mention them. The final address has no line for the population schedule. The party seat changes (PM +3 / CP −3 under population) are never said aloud, though every later vote counts them.
- **Equalization** has no voice in the Mognagna or Ibira campaign stops.
- **Compass:** nothing filed at the second reading carries a compass mark, including one vote per state. The population schedule moves nothing anywhere.

**(3) What is wrong or contradicts canon?**
- **Lucas's offer can contradict the paper.** `lucas-word` (the 5.2 gallery beat) still shows after one vote per state is on the paper, yet his offer is "if the count stays as it is".
- **Lucas is silent on the held route.** At a second reading reached by holding the text without the impasse, he speaks only if his bond is 2 or more. He names his red line only on the impasse path.
- **The +4 Capital Party opinion from Lucas's beat** can open the nomination gate (`opinion.cp >= 4`), which contradicts the handoff's "they move no vote". This is unmeasured.
- **Mertens says Tekoku "keeps nineteen"** under GDP; it goes from 20 to 19.
- **Dead lines:** `term-final-address.md:69` and `term-epilogue.md:195` assume a Lessa motion that isn't by GDP, which can no longer happen.

**(4) The three changes I'd make first:**
1. **Bring the seat schedule back in the campaign.** In `term-campaign-tapira`, `-ibira` and `-mognagna`, add one line keyed on `constitution.seats_applied` and `transfer_safeguard` that answers the governor's question. In `term-campaign-ibicui`, add Lessa's line for `lessa_unanswered`. At commencement, Livia names the party seat changes. Add a population line to the final address.
2. **Make the 6.2 calendar name the package.** In `politics.ts:352`, record which bill each debt came from (`bench_debt_bill.<party>`). In `party-coalition-calendar`, give each owed bench a package line (Vando: "the farms voted your constitution for retention").
3. **Tighten the second reading** (`term-lessa-return`):
   - Gate `lucas-word` on `!flag.pec_electoral_proposed`.
   - Give Lucas one line on every route, read from `rival.lucas.charge`.
   - Use `pec_marked.*` for the filings at the second reading, and give the count a mark (−1 STRUCT).
   - Play the commencement lines in the turn the package takes effect, not on a fixed 5.1 date.

**(5) Bench round, Lucas and the election:** Lucas, Vando and the 6.2 debts are present, but 6.2 doesn't link back to 4.1. In the election, the player clearly feels the count, retention and immunity, partly feels authority and the veto, and barely feels the seat schedule.

## Agreeability: a red line has a price (3 December)

Author: "Parties should have scores of agreeability, so even a party severely against one policy could swallow it, should the rest meet their demands (or maybe some side-demands that are not in the PEC)", and the same day, decisions must become numbers through the simulation and not through flat bonuses read from flags.

**Rule** (`src/game/politics.ts`, `AGREEABILITY`, `benchGoodwill`, `redLinePrice`, `swallows`). A red line no longer fixes a bench against the text for good. It has a price. The bench's goodwill is counted against it:

- its opinion of Lara (the party actor's loyalty, which rests where her choices put it), 0.1 a point;
- how far her compass has moved toward or away from the party's since the term began (the alignment term every vote already reads);
- every other clause of the filed text, by that bench's entry in the clause table.

The price is 1.0, 1.2 for the Vanguard's line (seats by GDP) and 1.25 for the Alliance's (immunity for both); they are written beside the red line in `content/bills.json` (`{ red, price }`). The price scales with the bench's capacity (a weakened bench holds its line less). When goodwill reaches the price the bench votes the text: the line still weighs 0.5 on its position, it never does better than "leaning for" (three quarters of its seats), and ordinary deals are offered to it again. Until then it is against and no deal is offered, as before.

**No vote reads a promise flag.** A side-demand accepted in a bench's room (`party-benches-rooms`, see representation-parties.md) raises the party's opinion rest value (six; four for a second promise; three to a bench already owed). A broken promise lowers it for good by eight (`src/game/benches.ts`). The clause deltas are unchanged.

**What is still a flat term read from a flag, and why.**
- Livia's rule at the vote screen: a bench already owed (`bench_debt.<party>`) or betrayed (`side_broken.<party>`) charges one more point of influence for a favour, deal or concession. It is a price on a choice, not a term in the count; no variable holds "is owed".
- A ministry promised in Odel's room is not offered a second time on the vote screen (`side.opp.ministry`): which options exist.
- Mertens's limit of three promises and the four colliding pairs are scene conditions.
- The 0.5 a swallowed line still costs, and the cap at "leaning for", are constants of the rule, read from no flag.

**The vote screen says why.** Each row of a constitutional vote carries one or two sentences without figures (`benchWhy`): the red line, whether a promise was made or broken, what the bench thinks of the government, which clauses it likes and dislikes, how far it is from voting the text anyway, whether a favour costs more.

**Measured tables.** With no promise taken the played routes give the same results as before. Three tests were changed, each for an intended reason. (1) The red-line tests of `pec-package.test.ts` used to set the bench's opinion to +10 and expect the line to hold; a bench that thinks that well of her now pays the price, so those tests check the line at the opinion the bench has. (2) The random walk that reaches the Senate delegation (`crisis-thresholds.test.ts`) is seed 216, not 217: the new scene adds choices and shifts the random draws; the share of random terms that reach it was not re-counted over the full range. (3) The second reading test (`pec-package.test.ts`, "one vote per state after the impasse"). Its harness bought the same favours at the failed sitting of 4.1 and again at 5.2; under Livia's rule those benches are owed at 5.2 and the set was no longer affordable. The test now strikes the deals at the second reading only (`dealsFrom`). The package-space table of 4.1 (R4) did not move: on the ordinary route no bench has the goodwill for its red line without a promise. It can move on other routes, by design: a president the OPP thinks well of, who files every clause the OPP likes, now gets a seat change past it without a promise.

**Not verified:** play time; the feel of the prices (they were set so that what each bench says in its room is true at its starting opinion, and checked on one ordinary route); the effect on the election of kept roads (infrastructure +2 in one state), which was not measured.

## How it feels now (after the simulation pass, 3 December)

In her second year Lara hears what each party wants and refuses, writes the constitution clause by clause and calls the vote; a party's refusal is not final, and promises come due before the final budget. What the text changes now lasts. The day a seat schedule takes effect the states answer as before, and that reaction fades in a few turns. Half of it stays for as long as the schedule is in force: with seats by output Ibicuí rests two points warmer, Mognagna two colder and Ibira three colder, with a point of its order, to the end of the term. One vote per state and the finance clause work the same way; the equal schedule confirmed is only the day's reaction. States that lose weight without a safeguard lose federal works and clinics chapter by chapter, about half a point of living conditions each chapter, and get them back if a safeguard or equalization comes. Still weak: one vote per state appears only after a stall; seats by population still loses the election on every measured route; the prices of the red lines were set by reasoning and one played route.
