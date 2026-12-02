# Merged skeleton proposal, draft 1 (for specialist review)

> **Notice (3 December 2026).** The scene lists in the arc dossiers, in `_PROPOSAL-INDEX.md` and in `_MERGED-PROPOSAL.md` predate the revision pass (`_REVISION.md`).
> Nineteen scenes named in them were deleted and 35 now play inside another scene's meeting (`follows:`).
> The list of deleted scenes is kept in `_STATUS.md`, section "After the revision pass".

Orchestrator's merge of the nineteen dossiers in this folder. Nothing here is implemented yet. `_PROPOSAL-INDEX.md` holds every original proposal, bug, flag and conflict; this file says what will actually be built and where. Where this file is silent about a CHANGE to an existing scene that your dossier asked for, assume it is accepted as you wrote it unless a rule below overrides it.

## 0. Author decisions since the dossiers were written

1. **Merge by meeting.** Arcs are linked and scenes merged whenever the same people would meet at the same point in the story, even on different topics. One meeting carries several arcs as sections or hub options.
2. **Populations stay** (Tekoku 50, Ibicuí 100, Mognagna 70, Tapira 30, Ibira 30). The author does not see the Tekoku/Mognagna arithmetic as a problem: the representation question is about the over-representation of Ibira and Tapira.
3. **Lessa's original motion is representation by GDP** (Ibicuí 20 → 47 seats, Tekoku 19, Tapira 20, Mognagna 9, Ibira 4). Representation by population (Ibicuí 36, Mognagna 25, Tekoku 18, Tapira 11, Ibira 11) enters at 4.1 as the government's or the centre's substitute. GDP is rich against poor; population is big against small; Mognagna is the hinge.
4. **Provisional, awaiting the author:** Tekoku's grievance is money and autonomy (revenue retention, state authority), not Senate seats. The National Front red line stays as written (any text that lowers Tekoku's weight); the benches that cannot accept one vote per state are Ibicuí's (Capital Party, Civic Alliance), since it cuts Ibicuí from 36% to 20% of the presidential count.
5. The budget, the constitutional package and the election are the mechanics the author cares about most. They get rule changes, not only scenes (section 3).

## 1. Working rules for the whole term

- **Calendar dates.** Chapter 3 moves to Year 1 (24 May, 17 July, 8 November). 4.2 becomes 16 September, Year 2. Year 1 = 1.1–3.3, Year 2 = 4.1–4.3, Year 3 = 5.1–6.3, Year 4 = 7.1–8.3.
- **Rhythm.** Three to six offered interactions per turn for a thorough player; at least one required interaction in every turn; one main decision per chapter (chapter 7: the record review).
- **One crisis per turn.** `src/core/crisis.ts` fires at most one crisis scene per turn end (highest meter over threshold first); the rest wait. No non-terminal crisis fires at the 8.3 turn end.
- **Ambient layer.** News and map readables are retimed to their listed slot and extended from 4.3 to 8.2 (four to six news items and two or three readables per turn, keyed to existing state and to each meter's low and high end, one foreign item per turn). Every crisis gets signal steps at 0.3 and 0.6 of its threshold.
- **A warning before every terminal event.** No early ending without a character having said so in a scene at least one turn earlier.
- **Ministers who can leave.** Salgado, Kaval, Voss and Livia can resign. Every scene after their earliest exit names "the acting minister" through one shared mechanism (as `acting_chief_of_staff` today). At most one further authored departure in the term.
- **Names.** `Arruda` is Bento Arruda of the Landless Workers' Front only; the Arennian envoy keeps another name (Pryce attends where possible). `Brandt` is Lucia Brandt, Katanaí Industrial Federation, and is the one business face in every economy and labour scene.
- **One fact, one flag** (section 4).

## 2. The term by turn and by meeting

NEW = new scene file. HOST = existing scene that gains sections. Bracketed names are the dossier proposals folded in. "Req." = required.

### Chapter 1 (no new scenes)
- **1.1** `p1-blue-room`: cartel choices write `cartel_line` and lasting capacity effects.
- **1.2** `p1-treasury-briefing` becomes required. `p1-lessa-visit`: the motion is by GDP; Lara's reply is remembered and reaches the 4.1 count. `p1-defense-jaguars` as armed-forces asks.
- **1.3** changes only (Avros envelope custody, Tamarin promise, project appraisals with distinct payoffs).

### Chapter 2
- **2.1** `p2-kesht`: two Red Tree names, one Piranhas contact; "leave them in place" gets a cost. `term-budget-draft`: Fontes names the four possible rooms in money. `term-port` as today.
- **2.2** `term-budget-bargain` / `term-budget-vote`: appeals and deals write `budget_debt.<party>`; deferral blocks new programmes until the vote returns at 3.1. NEW `personal-family-call` (optional, short, after the vote; the only private beat of the chapter).
- **2.3** Mandate scenes loop while room is left. `term-mandate-education` hosts Veldmoor's twenty places as a side question. `term-mandate-justice` hosts the envelope after the budget.

### Chapter 3
- **3.1** Req.: `term-results`, now with a first result for every funded programme and the returning budget vote. HOST `p3-marco` gains the third lever "let the operators pay" with Lucia Brandt [term-port-productivity]. NEW `party-communion-therecio` (Sugar Bay cathedral; the Holy Father's visit and the parish kitchens).
- **3.2** Req.: `p2-dry-season`. `p2-celia`, `p2-arguedas`, `p2-mondrath` as changed by their arcs.
- **3.3** HOST `p2-files` becomes the security cabinet (Salgado, Voss, Kesht; Livia at the door) with two items: the families' petition and the river [term-cartel-truce, all five choices kept, the "ignore" choice included] and Salgado's referrals [institution-justice-referrals]. Kesht's last item is Daur's invitation. NEW `party-nf-solano` (Atiaiaba, same trip as `p3-strawberry`). NEW `party-ca-terms` (the Civic Alliance's price for the package). Req. when eligible: the selected `term-award-1-x`.

### Chapter 4
- **4.1** HOST `term-pec-draft` absorbs `p2-reform-push`: one drafting meeting in which each person says what a bench wants and will not sign (Mertens: OPP and NF; Livia: governors and FFF; Lessa: CA and CP; Fontes: money; Salgado: powers). `term-pec-vote`: one vote, one "back to the draft", and "hold for the next sitting". HOST `institution-defense-report` gains the first officers' warning beat [term-command-warning]. `p3-project-incident` with the toll and the periphery-post options.
- **4.2** Req.: `p3-tax-reform`. NEW `power-pryce-return` "The Federation collects" (Pryce, Aroun; hub of asks: ore first refusal, security cooperation against the cartels, technology package, the Fund vote) [Federation halves of term-security-offers, diplomacy-tech-offer, diplomacy-tarev-river, diplomacy-mine-offtake]; its gate is the OR of those gates. NEW `diplomacy-veldmoor-academy` (Tekoku university; Kaval, Aroun). HOST `region-ibicui-port-gate` is the port table with three faces: after a strike (settlement), compact talks [term-compact-table], no strike with the compact [econ-port-contract, from 5.1]. `p3-celia-ill`, `party-fff-centre` as changed.
- **4.3** HOST `p3-year-end`: the quiet evening, the firm's letter [personal-consultancy-offer] and Amanda's reading. NEW `power-sadrah-port` "Zharan's berth" (Sadrah, Aroun, Katanaí; lease or berth, pressure on Tarev, technology package). HOST `institution-tax-notice` "after the reform" with two faces: the gap [fiscal-tax-gap] or the order book [econ-investment-pause, also on low business opinion]. NEW `term-bench-after-avros` (only after the Avros crisis).

### Chapter 5
- **5.1** Req.: HOST `term-midterm-allocation` as one Treasury sitting: how we owe [term-debt-second, all eight options, domestic bonds decided here and only here], then what we fund. HOST `term-export-order` covers the ore offtake as well as rail [diplomacy-mine-offtake, combo 1+4]. NEW `term-constitution-commencement` (the clerk and one governor; short). `term-palace-return` gains the guard review. First turn in which `cartel_war`, `cartel_dominance`, `nf_mobilization`, `faith_unrest` may fire (one per turn).
- **5.2** HOST `term-lessa-return` is the second reading [term-pec-second-reading]; one vote per state is offered only here and only after the impasse crisis, after Livia's state-by-state read. NEW `party-fff-donations`. Ibira visit with two faces: NEW `term-dry-river` when no mine or river project exists, otherwise HOST `region-ibira-landing` (6.1); each carries the settler camp [region-ibira-camp] and the river-border question [regional options of diplomacy-tarev-river] as sections, with the same mayor who appears if dominance fires.
- **5.3** Req.: HOST `term-project-second` with a financing hub (domestic, private co-investment with Brandt, one power, both powers) [party-business-council, power-two-offers]. `party-capital-chairs` is regated as Lucas Belzens's mid-term appearance and the first writer of his standing. NEW `personal-celia-sunday`; its face without the family is the day off [personal-day-off]. NEW `diplomacy-mondrath-note` (Aroun; the neighbours' letters).

### Chapter 6
- **6.1** Req.: NEW `term-files-reckoning` (same room and people as 3.3); when eligible Salgado stays behind [institution-salgado-own-file]; the curated release exists only here. NEW `term-project-site-second` (one branch per round-two project; the hub branch carries combo 1+2). `term-final-forecast`, awards, `fiscal-payment-date` (reads the bond, does not offer it). Crisis faces: `diplomacy-tarev-border` plays alone only without a cartel war, otherwise it is the war scene's second beat; NEW `term-senate-delegation` (legitimacy).
- **6.2** Req.: `term-final-allocation`. NEW `party-coalition-calendar` (Mertens, Odel Harvan, Livia): every bench debt comes due here, the OPP's ministry promise included [party-opp-collects, budget 7b-4]; when nothing is owed its face is the minister who asks to go [term-cabinet-departure]. Req.: NEW `personal-amanda-crossroads`. HOST `fiscal-bank-reply` carries the ratings review. HOST `term-mandate-defense-late` carries the barracks warning when the meter stands at the warning step; otherwise NEW `term-barracks-warning` fires later on its own. NEW `party-fff-baal`; `term-mandate-education-late` is the single Kaval scene answering both curriculum asks (FFF and NF).
- **6.3** NEW `party-nf-terms` (Daur, Mertens). NEW `term-project-works-second`. HOST `personal-marco-kitchen` gains the platform ask [personal-marco-platform]; if Celia has died, NEW `personal-celia-farewell` replaces it and carries the Marco beat. HOST `diplomacy-strawberry-terms` hosts the brain-drain crisis when it is due [term-strawberry-move]. `term-arenza` made reachable.

### Chapter 7
- **7.1** Req.: NEW `term-record-review` (Mertens, Livia, Fontes, Amanda): what the campaign stands on, then who stands with us [party-benches-late; the wage floor is the Vanguard's price in the Keln branch: econ-wage-floor], and the Ledger's call at the end when its gate holds [press-ledger-question]. NEW `term-treasury-late` with two faces: surplus [econ-surplus] or the creditor's visit [power-creditor-collects]. NEW `term-hub-intake` (hub routes). Results scenes as today.
- **7.2** Req.: NEW `term-case-lists` (Kesht, Salgado or the acting minister). NEW `term-families-close`. NEW `term-katanai-terms` with a face by economic line: the compact held to its terms [term-compact-breach] or the concession terms published [term-market-record]. `term-late-services` widened to every government.
- **7.3** Req. when a project exists: `term-delivery-late`. HOST `diplomacy-arenza-charter` gains the Leiva branch [diplomacy-leiva]. HOST `region-mognagna-title-report` opens with the occupation when its gate holds [region-mognagna-occupation]. `term-case` opens from more than one source.

### Chapter 8
- **8.1** `term-nomination` with real tension on the Popular Movement ticket. HOST `term-public-record` ends with Livia's read of the five states in words.
- **8.2** HOST `term-forum`: the green room before it [party-nf-endorsement] and the rival's answer after it [term-other-lectern, party-rivals-midterm's reuse of the charge]. Campaign stops read the record ("promise what is coming", the neglect line, cartel and project lines). `term-final-address` assembled from the designed spheres.
- **8.3** `term-runoff` and `term-election` explain the count state by state. `term-epilogue` gains a line for every arc. HOST `term-last-afternoon` ends with the archive box.

**Count:** 27 new scheduled scenes and 6 crisis-only scenes, against 69 proposed. New per turn: 2.2 1, 3.1 1, 3.3 2, 4.2 2, 4.3 2, 5.1 1, 5.2 2, 5.3 2, 6.1 2, 6.2 3, 6.3 2–3, 7.1 3, 7.2 3.

## 3. Rules and balance

### Budget (from `mechanics-budget.md`)
Adopt R1–R6: no new programme at the inherited tier except Intelligence; `regular` one programme, `high` all; a start cost per programme shown on the minister's page; Health and Education `high` re-priced as a real sink; mandate scenes loop; one shared `allocationRoom` for screen and engine so the Senate ceiling still binds at 5.1 and 6.2, with credit from the tax reform and from borrowing, and debit from paying down. R7: the four inert ministries get tier effects through the cartel, armed-forces and survival systems. R8: Fontes speaks the turn after the first shortfall. Start cost and R9 are tuned after the first full re-measure.

### Constitutional package (from `mechanics-pec.md`, amended by section 0)
Clause table in `content/bills.json` with per-bench stances and red lines for seven areas: seats (equal / GDP / population), presidential count (second reading only), authority (federal / shared / state), finance (current / retention / equalization), veto, decrees, immunity, plus the Civic Alliance's merit clause. Every area can be set back to "keep the current rule". Red lines: OPP on any seat change and on the count; CV on GDP; CA on blanket immunity; CP and CA on one vote per state; NF on any text lowering Tekoku's weight. Favours on at most two benches per constitutional vote; each bench's opinion reaches its stance; an enacted seat schedule changes party seats for later votes and changes approval in the regions at commencement. Passing, failing, deferring, abandoning, Lessa alone and the impasse each have a regional and electoral consequence; a failed status-quo text no longer avoids the crisis. **The seat-delta table and the per-bench deltas for GDP and population must be recomputed for the unchanged populations.**

### Election (from `mechanics-election.md`)
Adopt package VF: starting approvals count lightly, an operating Great Project counts in its state, a charged ally counts as half exposure, a rival in a runoff against Lara gains a small consolidation. Successor chosen by the term's record when Lara is out. Campaign stops read the state's record (an unsupported boast can backfire). `record.read.<region>`, `record.main_rival.<region>`, `record.first_round_risk` and `election.reason.<region>` drive Livia's read and the explanation. Popular Movement nomination can be lost by a market president. All submission penalties from the arcs are combined into one term and calibrated once, with the coalition count capped once.

### Economy
One re-measure after the budget rules land, then one joint tuning pass covering: business confidence as a live cost for the state-led line, the tax reform's sign on each line, arrears drag, the borrowing cap and fading growth from borrowing, round-two prices, cost elasticity. The three incompatible proposals on borrowing (index E3-2) and the two on cost (E3-3) are decided by measurement in that pass, not now.

### Security and endings
Cartel capacity effects from stances and funded programmes become lasting; `cartel_war` and `cartel_dominance` meters are mutually exclusive and carry the approved dominance package; `cartel_toll` lowers export yield (projects never fail). One barracks meter with a spoken warning; the coup is its own ending (`term_ending = 'coup'`), distinct from removal. Removal at the hearing needs Lara's own benefit or high government corruption without a blocking coalition, with the press as a modifier. The Avros crisis no longer carries the generic economic shock. Survival: one counter, one owner (armed-forces), read by the palace chain; the cartels keep `informants == 2` only as a war-meter term. Legitimacy death is built as `term-senate-delegation`. Theocratic drift and constitutional breakdown are seeded for a second term, not built as endings.

### Personal course
`path_hold`, `path_corrupt`, `path_harden` get writers across the term and one derived `lara_course`; "the voice" beats are gated on it; Amanda says which course she sees at 4.3 and 6.2; Celia's health follows a prepared roll with a version in which she lives.

## 4. One fact, one flag

| Fact | Name kept | Replaces |
|---|---|---|
| The port wage deal | `port_settlement` = `strike` / `compact` / `indexed` / `wage_floor` / `plain` | `port_concession`, `strike_settlement` |
| Domestic bonds | `debt_bonds` | `domestic_bond` |
| The coup | `term_ending = 'coup'`, `authority_survived` | `removal_kind = command`, `command_crisis_survived` |
| Foreign verdict | one `foreignStance()` and `address.abroad` | `geopoliticsOutcome()`, `record.foreign`, `address_neighbours`, `address.neighbours` |
| The hub's partner (player choice) | `hub_partner` = `strawberry` / `university` / `veldmoor` | the derived meaning becomes `hub_readiness` |
| Fund conditionality | `fund_conditions` (set by borrowing) | the arrears penalty becomes `fund_surcharge` |
| The periphery post | `periphery_security` = true; who runs it: `periphery_post` = `police` / `community` | value `community` on the first |
| Veldmoor | `veldmoor_exchange` (2.3 places), `veldmoor_terms` (4.2 academy) | — |
| Technology bought abroad | `tech_partner`, written once by whichever of 4.2 / 4.3 / academy is taken first | — |
| Bench debts | `bench_debt.<party>`, settled as `bench_debts` = `honoured` / `renegotiated` / `broken` | `opp_collected`, `budget_debt.*` |
| Kaval's exit | `kaval_resigned`, first trigger hides the second | — |
| Curated files | `files_outcome = curated` | `archive_curated` |

## 5. Decisions taken on conflicts between dossiers

- Veldmoor's academy stays at 4.2 (its readers come later); 4.2 is relieved instead by dissolving `term-security-offers`, `diplomacy-tech-offer` and `diplomacy-tarev-river` into other hosts.
- `party-fff-baal` stays at 6.2 (it triggers the education scene of the same turn).
- The officers' warning is `term-barracks-warning` with an early beat at 4.1.
- One vote per state moves to the second reading at 5.2; `tests/routes` walk 4 changes with it.
- Defense `high` and Mondrath: the Strait gate becomes the weighted meter from `foreign-regional.md`; the constant stays.
- The strike can fire from the end of 3.1 for a player with no lever (labour); the operators' lever lives in `p3-marco` at 3.1.
- The palace safeguard: armed-forces owns the rule.
- Mognagna: `region-mognagna-route-notice` folds into the title report, `region-mognagna-coast-terms` into the bookings.

## 6. What I need from each specialist

Answer in your session, briefly:
1. **Whole?** After these merges, is your arc or mechanic still complete on every stance, including ignoring it? Name the stance that breaks, if any.
2. **Damage.** Which merge or decision here damages your subject, and what is the smallest change that repairs it (a section, a gate, a flag, a slot)? Do not ask for your standalone scene back unless nothing smaller works.
3. **Wrong.** Anything stated here that is wrong about the repo or about your proposal.
4. **For the mechanics specialists and the two economy specialists:** given section 0, restate the numbers that change (seat deltas, bench deltas, election effects), and say which measurements must be rerun after implementation.
5. **For pacing and endings:** check sections 2 and 3 against the per-turn budget, the one-crisis rule and ending exclusivity; list any turn still over or under, and any ending that became automatic or unreachable.

Keep the reply under about 500 words and put the detail in a new section "Review of merged proposal, draft 1" appended to your own dossier.

---

# Draft 2 amendments (after the specialist review round)

All nineteen specialists reviewed draft 1; their replies are the sections "Review of merged proposal, draft 1" in each dossier. None asked for a standalone scene back. The items below override draft 1 wherever they differ. This is the build specification.

## A. Author decisions, final

- Starting rule: equal representation, 20 of 100 Senate seats per state. Populations unchanged.
- Seat schedules (sum 100). **GDP (Lessa's motion):** Ibicuí 48, Tapira 20, Tekoku 19, Mognagna 9, Ibira 4. **Population (the 4.1 substitute):** Ibicuí 35, Mognagna 25, Tekoku 18, Tapira 11, Ibira 11 (a minimum of 11 per state, which Lessa already mentions at 1.2).
- Tekoku's grievance is money and autonomy. The author left the bench details to the orchestrator; the measured table in `mechanics-pec.md` R3 is adopted:
  - National Front red line, as spoken by Mertens: "The Front will not sign a text that puts Tekoku behind Mognagna." It triggers on `seats = population` only. On GDP the Front is mildly for; on one vote per state it is for (+0.30); equalization is a strong objection (−0.50), retention a strong wish (+0.40).
  - One vote per state: OPP and CP are red lines; the Civic Alliance is a strong objection (−0.50) that Lara can buy through its merit clause, which ties `party-ca-terms` (3.3) to the 5.2 count.
  - OPP red line on any seat change; CV red line on GDP; CA red line on blanket immunity.
- Party seat changes at commencement (`mechanics-pec.md` R2): population PM +3, CP −3, FFF −1, Ind +1; GDP PM −3, OPP +1, CP +2, FFF −2, CA +3, CV −2, Ind +1.
- `term_lessa` and `term_lessa_return` are the GDP motion; commencement writes `constitution.representation = 'output'`; every reader tests the enacted value. Commencement approval and the two faces of the impasse backlash follow `representation-parties.md` R3. Text naming the National Front as a sponsor of the motion is corrected (`nationalism-identity.md` review, item 1); the Front campaigns for "Tekoku keeps what Tekoku earns".
- Tekoku separatism opens on the `nf_mobilization` crisis, fed by the package's finance and authority result, not on the seat impasse (`nationalism-identity.md` review, item 2). Impasse meter: drop the NF and Tekoku terms, read `approval@ibicui`.

## B. Crisis and ending rules

- At most one crisis fires per turn end, chosen by meter ÷ threshold; terminal-capable crises (palace chain, coup, Strait with `strait_outcome == 'standoff'`, legitimacy) outrank all others. A waiting crisis keeps its flags unset and is retested when its turn comes. One quiet turn after each non-terminal crisis; at most three non-terminal crises across chapters 5–7. No non-terminal crisis fires at the 6.1 or 8.2 turn end. No terminal chain may start in chapter 8. `evaluateCrises` returns early once `term_ending` is set.
- If `brain_drain` is over threshold and unfired at 8.1: `strawberry_status = 'leaving'`.
- Coup: gated on `barracks_warned` and `turnIndex >= barracks_warned_turn + 1`; earliest 6.3; `term_ending = 'coup'` with its own epilogue opening (the Senate installs Mertens) and one closing image. The 4.1 beat is a seed only (`command_assured` is a −1 term in the one barracks meter).
- Survival counter clamped to 1–3: the first attempt is always survived and is followed, in the same scene (`term-palace-incident`), by the guard review. One Intelligence- or Justice-tier safeguard remains; the palace gate stays cartel-driven (`cartel_war` or `cartels_provoked`, capacity ≥ 60).
- Resignations: `resignation_reason = hearing | delegation`. Removal: `lara_benefit` is the one flag for Lara's own gain; rule as in `corruption.md` (the competing rule in `endings-reachability.md` is dropped). A skipped `term-case` sends the hearing ahead without the government's records.
- `record.*` is computed whenever `term_ending` is set. `term-memorial` and `term-strait-bulletin` carry the already-public subset of the epilogue lines.
- Market president refused by her party: the risk is named at 7.1 and the Capital Party invitation is reachable on that route (accept `term_districts == 'public'` too).

## C. Budget, economy, election

- Budget build order and re-measures: the table in the `mechanics-budget.md` review. Additions: `budget_credit = Σ loans ÷ turns left at borrowing`; the paydown debit applies from the windows only, at half the principal, and never takes the room below the signed total plus one Planning step; `scheduledDebtPrincipal` is skipped while cash cannot cover it; late mandates no longer need `second_budget_signed` and are offered after a 5.1 raise; Chief of Staff `regular` gives +1 IPI per chapter; the Great Project office becomes the pace lever; `fiscal-arrears-settlement` plays the turn after the first shortfall; deferral reopens the green case at 3.1 after `term-results`; `midterm_budget_reserved` is read at 6.2. The mandate loop stays inside one sitting.
- Harness first: unaffordable whip deals must warn and vote without deals; result blocks get an unconditional "it fails"; the harness default "reduced → cut Planning" yields to a route's own `budget.first`.
- Business and unions get compasses in `content/world.json` and `growth.ts` gets a `confidence` term (coefficient in `GROWTH_TUNING`, tuned later); the order-book gate is relative to rest (`opinion.business <= -3`). Lean state is a real engine change. A clean ledger earns a lower rate (reward for restraint).
- Election: five capped buckets (`mechanics-election.md` review, section 3). Submission is one sum entering Solano's tilt only, cap 3. "Charged ally" exposure is keyed on Lara's complicity (`corruption.md` review 2a). `popularity.nf` and `popularity.cp` clamped −2..+3. One `electionRead()` serves Livia at 5.2 and 8.1. Capital Party ticket penalty halved when its platform is earned. A hidden cartel toll costs nothing at the ballot unless exposed.
- Per-project state `project.<id>` = `selected / held / awarded / operating`, read by all new gates; slots 3 and 4 (extra picks at 1.3 and 5.3) are supported. Round-two prices as in `great-projects.md`, hub priced by partner.

## D. Scene placement changes

- **3.1** `p3-marco` required. The operators' lever expires like the palliatives and costs union opinion.
- **3.2–3.3** `party-nf-solano` is an unlisted window scene from 3.2 (playable beside Strawberry at 3.3), offered on every route; a news item carries it when skipped. `p2-files` becomes required and keeps the petition, Salgado's referrals and Daur's invitation; **`term-cartel-truce` is its own required scene right after it** (same room, same people). `p2-celia` text says July.
- **4.1** `p2-reform-push` stays a scene: the bench round (Mertens, Livia, Lessa). `term-pec-draft` is the drafting table (clauses; Fontes on money; Salgado on powers), with Trembolo named among the governors. `institution-kesht-referral` names the Piranhas.
- **4.2–4.3** `power-pryce-return` and `diplomacy-veldmoor-academy` are window scenes (4.2 through 4.3). The Pryce hub ends with one position choice (concede / bargain / refuse); the single trade-preference cut applies once, also on a skip when a tone flag is hostile; Aroun says Zharan's envoy is expected next. Technology options are hidden for research presidents and once `tech_partner` is set. Security cooperation is two flags, `security_coop.federation` and `security_coop.zharan` (`full` / `limited`); "limited with both" lives in Sadrah's hub. `export_agreement = 'concession'` is written by the ore first-refusal (no `federation_ore_first`). `tarev_stance` is written once by the first host taken. Port table faces in priority: strike (floating, no chapter lock) > compact talks (registration is an option here) > contract > plain grievance. `port_settlement` = `strike_deal / compact / indexed / sectoral / wage_floor / plain / lapsed / held_out`; unset with `strike_unresolved` is the unresolved state. Tapira trial at 4.3, its record at 5.1. The Tabernacle invitation is spoken at Celia's bedside (4.2) and the visit moves to 4.3. In `p3-year-end` the firm's letter comes inside Amanda's folder before her reading; `lara_course` is recomputed every turn. `term-bench-after-avros` floats (4.1–7.1), required the turn after the Avros crisis.
- **5.1** `term-debt-second` is its own required scene ordered before `term-midterm-allocation` (required); a line there warns that the benches will collect before the final allocation. Repudiation and default are direct growth shocks, not crises. `term-export-order` stays unslotted with sections for rail, ore offtake, mine + rail (1+4) and water + rail with Sadrah (3+4).
- **5.2–5.3** The river-border section and the settler camp are in both Ibira faces, `once` across them; `term-dry-river` is gated on "no mine awarded in round one"; the Tarev envoy appears there, with the thank-you line for a government that ignored the cartels; `diplomacy-tarev-border` cannot fire in the turn the stance was written. `party-fff-donations` moves to 5.3; `party-ca-terms` names the Alliance's intention to file it. `party-capital-chairs` is regated to `seats.cp >= 2` with two faces and Lucas in the room in both; it writes `rival.lucas.charge`. `term-project-second`: pitches, then priorities, then financing per project; "both powers" only when both relations allow.
- **6.1** `term-project-site-second` opens the round-two award scene (one visit). The Salgado own-file beat keeps its own gate and is hers alone. `fiscal-payment-date` debits the room from 6.2.
- **6.2** `party-coalition-calendar` is ordered before the final allocation and required when any `bench_debt.*` is set; an honoured debt is an obligation on the case's first page; after `broken` the OPP no longer accepts "a ministry, later". The barracks warning in either host writes `barracks_warned`. `fiscal-bank-reply` gains faces for a clean ledger and for arrears. Kaval's curriculum section plays in whichever of `term-mandate-education-late` (gate widened; basic-schooling face) or `term-late-services` comes first after the ask; `party-nf-terms` reads that answer.
- **6.3** `personal-amanda-crossroads` moves here, required (folded into the end of `personal-celia-farewell` when Celia has died). `term-arenza` gains a cold face when `np_seed == 0`. `diplomacy-strawberry-terms` is the `brain_drain` crisis scene (floats 6.2–7.3). The sanitation variant of `term-project-works-second` offers the periphery post. When Celia has died, `personal-marco-kitchen` plays at 7.1 with the bus question and the platform ask.
- **7.1** `term-record-review`: Amanda attends by `amanda_status`; the bench part is a hub of at most two conversations (Muul among the voices; one line on the swing senator; Solano named where he is the main rival; the nomination risk named for a market president). `cv_price = signed / declined / warned` is the one flag for Marco's platform and Keln's wage floor; the national wage is `minimum_wage`. `term-treasury-late`: the creditor face takes priority and contains the surplus as its last section; "pay down" pays whoever holds the debt.
- **7.2–7.3** The Arenza charter stays at 7.2; the Leiva branch lives in `diplomacy-arenza-delegation` (7.2), and `arenza_freeze = bargained` lets the charter play at 7.3. `term-katanai-terms` market face gate widened. `term-late-family` carries one parish line and the absence line; Celia-dependent lines have a version without her. `term-delivery-late` is always required, with a "nothing was built" face. The title report opens on the occupation gate too and resolves the hearing in the same scene.
- **8.2** `term-other-lectern` is its own short scene after the address; the green room stays in `term-forum`. The engine writes `fff_endorses = 'solano'` at 8.2 when the endorsement was never settled and FFF opinion is negative.
- `foreignStance()` values: `bloc` (with `partnership_stage`), `federation`, `zharan`, `limited`, `dependent`, `balanced`; the quiet president gets a named position; the Mondrath addendum is a separate output.
- Departures: Voss does not leave in the "retire Cazal" branch; Salgado's exit belongs only to the own-file beat. Amanda is not covered by the acting-minister mechanism.

## D2. Author addition after draft 2: the Capital Party at the table

Lucas Belzens (party leader) negotiates the constitutional package for the Capital Party in person, with Vando Trembolo (bench leader, Tapira) beside him. This replaces Lessa or Mertens relaying the party's position, and it is Lucas's presence before chapter 8.

- **4.1 bench round (`p2-reform-push`)**: Lucas and Vando sit for the Capital Party. Their split is the party's stance on each text: GDP suits both (Ibicuí +28, Tapira keeps 20); population divides them (Lucas for, Ibicuí +15; Vando against, Tapira −9); one vote per state reverses them (Vando for, Tapira's weight doubles; Lucas will not sign, Ibicuí falls from 36% to 20%). Retention is what Vando asks for in exchange. Lessa stays as the motion's sponsor, a Capital Party senator who answers to neither of them comfortably.
- **5.2 second reading (`term-lessa-return`)**: the same pair returns if one vote per state is on the table; Lucas names it as his red line himself.
- What Lara concedes or refuses to Lucas here writes `rival.lucas.charge` and moves `popularity.cp`, so the forum at 8.2 reuses an exchange the player has seen. `party-capital-chairs` (5.3) stays Vando's agriculture scene; Lucas need not be forced into it.
- Add `belzens` and `vando` to the portraits of both scenes.

## D3. Author addition: Lucas and Solano as people the player comes to know

Lucas Belzens and Edvar Solano are the future playable presidents. The author wants the player to form an emotional link with them during Lara's term: a few social or personal encounters each, hosted in scenes that already exist, without exaggeration. Canon to respect: Lara beat Solano in the runoff (working result 56–44); both rivals have their own objectives and can cooperate with Lara on specific issues; Lucas is liberal and modernising, close to the Civic Alliance, more at home with urban interests; Solano "blames the outside" and leans to Veldran purism while Daur blames the inside. Their private lives are not yet written: each beat below carries a designer note asking the author and ChatGPT for the personal detail.

Each warm or cold choice moves one small counter, `bond.lucas` or `bond.solano` (0 to 3). Readers: the tone of the election-night call, the handover image, one epilogue line each, and one act of restraint or cooperation per rival (Lucas tempers one Capital Party objection at the second reading; Solano calls off the harder speakers at the rally). No ballot effect.

| Slot | Host scene | Lucas Belzens | Edvar Solano |
|---|---|---|---|
| 1.1 | map readables after the inauguration | A handwritten note: correct, a little dry, one sentence that is not politics. | The man she beat six weeks ago sends two lines and attends the ceremony; the handshake is the first image of him. |
| 3.2 | `p2-arguedas` (state dinner for Arenza's president) | Seated beside Lara by protocol. Same city, opposite ends of it. Optional conversation; she can be curious, formal or sharp. | — |
| 3.2–3.3 | `party-nf-solano` | — | Before Daur arrives there are ten minutes alone: what losing was like, and why he did not leave politics. Then the political meeting as specified. |
| 4.1 | `p2-reform-push` (bench round) | With Vando for the Capital Party (section D2). | — |
| 4.2 | `p3-celia-ill` | A private call: his family's physician, offered without conditions. Accept, thank and decline, or refuse curtly. An accepted kindness is remembered by both (`lucas_favour`), and the corruption arc may read it as a favour received. | — |
| 6.3 | `personal-celia-farewell` (only if Celia has died) | Sends a letter that mentions the physician if she accepted him. | Comes in person, stands at the back, speaks to Lara's father, not to her. |
| 7.2 | `term-families-close` | — | When the registers were opened or a compact made: Lara finds him there, privately. One exchange about what his own family did or lost in those years. He says in public the opposite of what his party says. |
| 8.2 | `term-forum` green room; `term-other-lectern` | The charge from the table at 4.1, in person. | The green room: the two candidates of the last runoff, alone again before the cameras. |
| 8.3 | `term-election` / `term-runoff` / `term-last-afternoon` | The call on election night, in whichever direction it goes; if he wins, he comes for the handover folder himself. | The same. If Lara retires or loses, the last image of the term includes the successor, not only the clerk. |

Each of these is optional or a short section; none adds a scene file.

## D4. Author direction on the economy (after the first budget re-measure)

The first re-measure gave the market line +38% GDP with 389 of arrears and no cash, and the state-led line +32% GDP, far higher living conditions and 499 unspent. The author rejects that shape:

1. **The market line must show clearly the strongest growth**, and it must not end insolvent by construction. Lower rates on a larger economy collect about the same: the tax cut costs revenue for a few turns and then recovers to roughly the baseline through growth. Its price is paid in living conditions, services and the poor regions, not in unpaid bills.
2. **The state-led line buys living conditions, not the same growth.** It should spend what it raises (no cash pile) and carry its cost as debt, interest and business confidence.
3. **The budget must not stop the player from playing.** On the ordinary outcome of the Senate vote (ceiling unchanged) Lara can fund at least half of the seven ministries above their inherited total. The Senate vote decides how much more, not whether anything is possible. Cash and the Great Projects are what force choices.
4. Arrears stay as a warning light for a government that overspends or borrows carelessly, heard from Fontes the turn after the first shortfall; no coherent line should live in them.

**Targets as sharpened by the author on 2026-12-01, which replace the figures in the next sentence:** a market economy played well raises GDP by about 100% over the term, with a somewhat smaller rise in living conditions than the state line; a state-controlled economy played well, by a president who wants to provide services, raises GDP by about 30%; the middle form lands between (about 50 to 70%); the quiet line stays lowest (about 15 to 20%).

Earlier working targets (superseded where they differ) for the joint tuning pass (end of term, coherent play): quiet about +15–20% GDP; state-led +25–30% GDP with the highest living conditions and cash at 7.3 under 100; market +50–60% GDP with living conditions near the quiet line, arrears near zero and revenue per turn within about 5% of the quiet line by chapter 6. No line beats another on growth, living conditions and votes together.

Ceiling steps to implement (inherited totals 23.0 a turn; one step to the next tier costs 2.0 to 5.0 per ministry). The author refined point 3: having to swap, cutting one ministry to fund another, is a legitimate situation but it is the **bad outcome of the Senate session**, the price of a president who would not compromise or took a hard line. Swapping stays allowed on every outcome.

| Senate outcome | How Lara gets it | Ceiling against inherited | What it allows |
|---|---|---|---|
| Reduced | Hard line, deals refused, benches offended | −3 | Something must be cut; any new programme is paid by a second cut |
| Unchanged | No real compromise | 0 | Nothing new without a swap |
| Increased | The ordinary result of ordinary bargaining | about +14 | At least half the ministries raised one tier |
| Increased substantially | Skilful or expensive bargaining | about +24 | Most ministries raised, or a few expanded |

So the amounts for "increased" and "increased substantially" rise (from +8 and +18), and the vote thresholds in `budgetSettlement` are retuned so that a president who makes the usual concessions lands on "increased", while "unchanged" and "reduced" need a refusal to deal. Mertens says this before the vote, in words. Re-measure with the start cost and the Great Project prices before fixing the numbers.

## D5. Author direction: the ideological compass as the test of every arc

Given by the author after the package stage. It governs all scene work from here on.

1. **Two reasons for a scene to exist.** (a) It makes the world real: novelty, how the country works, who a person is. Such a scene needs no ripples. (b) It is a political decision, and then it should move Lara on one or more compass axes (ECON, WELF, IDEN, FORCE, STRUCT, RELIG). The economy is the standing exception: it is a large part of the presidency and touches several axes anyway. Special arcs (the cartels) need not be built around an axis, though handling them moves some.
2. **Coverage test.** Count the decisions per axis and per chapter. An axis nobody can move, or a chapter where nothing moves, is a gap; a subject that takes most of the decisions is over-weighted. Measured on 2026-11-30 after the package stage: choices carrying a compass shift exist in only 27 scenes; ECON 9, WELF 11, IDEN 15, FORCE 8, STRUCT 11, RELIG 2; almost all in chapters 1 to 4 and none in chapters 5, 7 and 8. Every skeleton written from now on marks its political choices with their axis and direction, and the back half of the term and the RELIG and FORCE axes get the most new decisions.
3. **Direction is not effectiveness.** A choice moves the compass by what Lara tries to do. Whether it works is decided separately by coherence: measures that reinforce each other produce results, half measures that pull against each other do not. Not investing in an area is also a choice and leaves that axis where it was.
4. **The states answer results.** When a decision moves Lara along an axis, the states that decision affects move on the same axis, in proportion: toward her direction when they experience a good result (output, living conditions), away from it when the result is bad. A statist measure that lowers output or living conditions in a state pushes that state toward the market. This is the main channel for changing state compasses and opinions; authored events that move them directly remain possible but are the exception.
5. **Half of each axis.** From her starting point Lara can travel about one side of each important axis in one term. Some extremes are out of her reach by design; Lucas and Solano start elsewhere and will reach others.
6. **The middle must be good.** Paths that keep the axes near the centre are open to every president and will be played most, so they must be interesting in themselves.
7. **Lara's two strong paths**, both aligned with where she starts and both fully reachable:
   - **Communist**: hard to do and powerful. It must feel like a real change of who holds power in the country even though it is reached democratically, and it sets up a possible revolution in a second term.
   - **Welfare state**: strongly democratic, with wealth well distributed.
8. **Corruption** has two valid, non-exclusive roads: for personal enrichment, and as a tool to get her politics implemented.

(Budget follow-up to D4, raised by the author after the economy stage: −3 / 0 / +14 / +24 reads as either good or bad, with a 14-point jump at one vote and a worst case of a single cut. To implement after the election stage: keep the four named outcomes for what characters say, but make the amount follow the margin of the vote inside each, with a harsher floor. Working scale by yes votes: 40 or fewer −8; 43 −6; 46 −3; 47 to 52 unchanged at 0; 54 +4; 57 +7; 60 +10; 63 +13; 66 +16; 70 +19; 75 or more +22. Ordinary bargaining of two or three deals then funds three or four ministries, one deal funds one or two, a hard line forces two or three cuts, and the top needs nearly every bench and is paid for later through the bench debts collected at 6.2. Verify against cash: the top authority must not be affordable together with two Great Projects.)

(Second budget follow-up, from the author, corrected by the author the same day. **Superseded reading:** the first version of this note, and the economy dossiers, treated "state-led" as funding more programmes. That is wrong. **Funding health, education or infrastructure is not statism; any government does it.** The ECON direction is about who owns, who builds, who provides, and how much is taxed.

The model to implement:

| | State control | Mixed | Market |
|---|---|---|---|
| What it is | State companies, nationalisation, higher taxes, services delivered by public bodies | Partnerships, minority stakes, regulated concessions | Private builders and operators, privatisation, lower taxes |
| Money for the state | More, every turn (operating income, taxes) | Some | A one-time payment that is less than the income given up over the term; tax take about the same, possibly more late |
| GDP | Lower level and slower growth; because growth compounds, the gap widens over the term | Between | Higher and faster; the more of the economy is private, the more growth is amplified |
| Living conditions | From what the state spends: flat bonuses from services it funds with its larger income; a fatter state acting directly in people's lives | Both, weaker | From output, through the formula; rises later but keeps rising |
| Also buys | Control of strategic assets, jobs, leverage | — | Speed; exposure to concession terms, a foreign power or corruption |

Worked example the author gave, the rare earths: a state company (less output and slower growth, but income and control for the state), a private concession (a one-time payment smaller than the total income forgone, more output, faster growth), or a middle form. Every ownable thing gets the same three-way choice where it makes sense: each Great Project at its award, and a few inherited assets (the port, utilities, a state bank) that can be sold or kept.

The two ends can reach similar endgames by different roads; neither is the right answer. Programmes stay available to every government and move WELF or their own axis, not ECON. ECON moves with ownership, tax level and who delivers services. Diminishing returns for stacking programmes remain a sensible rule for every government, but are not what distinguishes the lines. The measurement routes in `tests/routes/economy-shape.test.ts` are redefined accordingly: the state and market routes may fund the same programmes and differ in ownership and taxes. The formulas may be retuned freely to obtain this shape.)

9. **The curve of the term (author, same day).** Compass-moving decisions belong mostly to chapters 1 to 5. Chapters 6 to 8 are progressively about tying the last threads and seeing the fruits of earlier decisions, not about changing direction: chapter 6 still decides a few things (the final allocation, the bills that come due), chapter 7 mostly shows results and closes open questions, and chapter 8 is about preparing the next term, and the epilogue while no second term exists. So the coverage target is a taper, not an even spread: the gap to fill is chapters 4 and 5 and the thin axes, and a late scene earns its place by paying something off, naming a consequence or setting up what follows.

Consequences for the build: the election and compass stage implements point 4 per axis (today the states drift only on living conditions, toward Lara or toward the best-fitting rival); the scene stage applies points 1, 2, 5, 6 and 7; a coverage table by axis and chapter is regenerated after each scene batch and kept in `docs/story/arcs/_COMPASS-COVERAGE.md`.

## F. How the skeletons are written (rules for every chapter)

The author's worry, stated on 2026-12-01: many features, no deep connection, so it may not feel good or real. The engine now has its rules. The scenes are where the game gets tied together. All eight chapters are built as skeletons in this pass; a full revision follows in another session; prose comes last, with ChatGPT.

**What a skeleton is.** A scene that plays correctly in the engine: front matter (id, slot, gate, cast, place), beats, choices with their flags, effects, costs and jumps, and every branch reaching an exit. The lines are short and plain, in the existing voice (second person, present tense), enough for a player to follow what is being decided. Above each block sits one designer note starting with `⚙️`: what the block must convey, what the people in it want, the tone in a few words, and which earlier facts it reads and which later scenes read it. No stat deltas, formulas or thresholds in player-facing text; money may be explicit. Locked options are hidden. Every hub has an exit. Approved prose is kept unless a decision makes it false.

**Three rules that tie the game together.**
1. **Every decision comes back as a person, not as a number.** When a scene reads an earlier choice, somebody who lives with it says so: the nurse in the clinic Lara funded, the foreman on the concession she signed, the senator whose vote she bought asking for his cousin's contract. Each new scene names at least one earlier decision it shows the result of, and each decision it offers names the later scene where a person answers for it.
2. **A small cast that keeps returning, each wanting something of their own.** Mertens collects for the coalition and is tired. Livia keeps the machine running and counts votes. Fontes guards the Treasury and dislikes surprises. Salgado has a conscience and a department. Kesht has files and patience. Marne wants to build. Amanda writes everything down and is the one who notices what Lara is becoming. Marco speaks for the street she came from. Celia is her mother. Lucas Belzens and Edvar Solano are rivals with their own aims who can still agree with her on a given day. When these people meet they talk about more than one thing; a meeting carries several threads as sections. New faces are introduced only where a region or an institution needs one, and then they return.
3. **Each chapter asks one question**, and its scenes serve it: 1 Who will you be? 2 What will you pay to govern? 3 What does the money do, and who notices? 4 Which rules will you change, and for whom? 5 What will you build or sell for the long run? 6 What comes due? 7 What can you stand on? 8 Who follows you?

**The compass.** A political choice moves Lara on an axis and says so with a token; a choice that only informs or only shows the world moves nothing. Economy and the special arcs (the cartels) are exceptions. Direction is not effectiveness. Decisions concentrate in chapters 1 to 5; 6 collects, 7 shows results and closes questions, 8 prepares what follows. About one side of each axis is reachable in the term. The middle paths must be interesting. The communist path (hard, powerful, a felt change of who holds power, reached democratically) and the democratic welfare state are both fully reachable, and both are built from several coherent choices, never one. Corruption has two roads that do not exclude each other: for herself, and as a tool to get her politics done. After each chapter the coverage table `docs/story/arcs/_COMPASS-COVERAGE.md` is regenerated (choices per axis and direction, per chapter).

**The rivals.** Lucas and Solano are future playable presidents (section D3). Their beats are functional skeletons with the personal detail left open: a designer note marks it "personal detail: author and ChatGPT". Do not invent their families, pasts or habits.

**Engine pieces are built with the scene that needs them**, not ahead of it: a meter with its crisis scene, a flag with its writer and its reader, an ending with its warning. If a scene needs a rule that would be a new system, do the simplest thing an existing system can carry and leave a note.

**Tests.** Every new or changed scene is reached by at least one route test and finishes on every branch (extend `tests/routes/`); `npm test` and `npm run build` stay green at every commit.

## E. Build order

1. Calendar dates, news and readable timing, crisis rules (B).
2. Harness fixes, then the budget rules in the budget specialist's order.
3. Constitutional package data, red lines, seat changes, `term_lessa` by GDP.
4. Election buckets, reads and reasons.
5. Engine state for security, debt, endings, personal course, projects, confidence.
6. Scene skeletons chapter by chapter (hosts first, then new scenes), with route tests.
7. Re-measure with the specialists' pass criteria; one joint tuning pass.
