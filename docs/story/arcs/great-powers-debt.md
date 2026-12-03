# Arc audit: the great powers and the debt

Specialist report, read-only pass on branch `story/first-term-backbones` (30 Nov 2026). Scope: the Arennian Federation (Pryce), Zharan (Sadrah), the Fund (Royce), the inherited debt, the two debt decisions, foreign financing of the Great Projects, the four stances (Federation, Zharan, isolation, friend of all) and the submission rule at the election. The neighbours belong to the regional specialist.

## 1. Verdict

The arc has a good seed and a working first decision, then stops. Chapter 1 (Fontes) and chapter 2 (Royce, then `term-debt` at 2.3) introduce the debt and let the player pay down, borrow from the Fund or hold; both powers make a first approach at 3.1 and a financing request runs at 3.2. After that, neither power comes back to collect anything except Zharan through the rail equipment loan and its export slots. **The second, wider debt decision does not exist in live play.** The 6.1 `fiscal-payment-date` / 6.2 `fiscal-bank-reply` pair offers only "keep", "pay principal", "one-instalment Fund deferral" and "Senate correction"; none of the five author options (Fund again, Zharan, Federation directly, domestic bonds priced by nationalism, default/repudiation gated by conduct) is reachable. The Federation never delivers anything (no route signs a Federation loan; Pryce's trade-preference threat never fires), so the Federation stance has no reward and isolation has no cost: defiant answers are free and even lower the nationalist rival's tilt. Neither the final address nor the epilogue reads the geopolitical stance or the debt; only the Fund deferral and the rail export get epilogue lines.

## 2. The arc today

Debt engine: `src/core/world.ts:182-191`, `src/core/turn.ts:242-273`, `src/game/debt.ts`, constants in `TUNING.debt` (`src/core/tuning.ts:85`).

**Debt numbers (measured with the route harness, full term, default picks, 30 Nov):**

| Item | Value |
|---|---|
| Start balance | **1,174.3 bn** (owed to the Fund) |
| Interest | 4% of the balance per turn = **46.97 bn per turn** = 10.9% of the 429.4 bn starting revenue, and 58% of the 81.4 bn pre-debt surplus |
| Debt screen limits at 2.3 | pay-down max **8.5 bn/turn** (25% of discretionary income), borrow max **176 bn** one-off (15% of balance) |

| Policy at 2.3 (no later change) | Balance at 8.2 | Interest paid over 24 turns | Treasury cash at 8.2 | Other effects |
|---|---|---|---|---|
| Hold (`debt_policy = 3`) | 1,174.3 (unchanged) | ≈ 1,127 bn | 428.8 | none |
| Pay max (`= 1`, 8.5/turn from 2.3) | 1,021.3 (−13%) | ≈ 1,075 bn (saves ≈ 52) | 327.8 (−101 vs hold) | none read anywhere except the 6.1 notice |
| Borrow max (`= 2`, 176 bn at 2.3) | 1,350.3 (+15%) | ≈ 1,254 bn (+127) | **530.6 (+102 vs hold)** | growth "borrowing" +0.52%/turn (revenue at 8.2: 535 vs 490 on hold) and an extractive CoL drain of ≈ 0.26 per turn in every state |

No route ever goes into arrears on debt service alone. The Treasury hoards cash under every debt policy (≈ 283 bn at 6.1 on hold), so the debt is a slow drag, not a pressure.

**Scenes, by chapter.turn:**

| Slot | Scene | What happens | Flags / effects written | Read by |
|---|---|---|---|---|
| 1.2 | `p1-treasury-briefing` | Fontes explains the debt (≈ 11% of revenue, Luz loan for the sanitation works), unpaid bills, the Corvel contract. No decision on the debt. | `no_more_fund`, `projects_first`, `fontes_hole_known`, `hole_public` / `hole_quiet` / `hole_castelar`, `corvel_costed` / `corvel_held` / `corvel_to_salgado`, `alexander_ordered` | `no_more_fund` → `term-debt` (hides borrowing). `corvel_to_salgado` → `p1-planning-briefing`, `crises.json` (avros). **All others: no reader.** |
| 1.2 news | `c1t2-dispatch-fund` | Fund mission announced | — | — |
| 2.1 | `p2-fund-mission` (optional) | Royce asks for a plan or a new agreement with conditions (spending ceiling, pensions, privatisation). Tone choice. | `fund_tone` 1/2/3, `fund_terms_eased`, federation ±1, IDEN +1 on defiance, 1 EPI on tone 3 | `fund_tone` 1/2 → `submission()` (+1/−1). `done.p2-fund-mission` gates borrowing in `term-debt`. **`fund_terms_eased` and `fund_tone = 3`: no reader.** |
| 2.3 | `term-debt` (required) | Fontes: keep the schedule, direct some of the balance to principal, or draw on the Fund offer (debt screen). | `debt_policy`, `nation.amortization`, `debt_borrowed`, `debt_borrowed_amount`, `nation.debt` | `debtService`, growth `borrowing`, news `c2t1-*`, `fiscal-payment-date` |
| 2.3 news | `c2t1-ledger-debt-*`, `c2t1-clarion-fund` / `-pryce` | Borrowing is reported as "a ceiling on public spending" and "conditions written abroad" | — | **The ceiling and conditions are never applied.** |
| 3.1 | `p2-pryce` | Pryce: debt (Fund votes), Ibira minerals, Zharan. Polite threat: trade preferences review. | `pryce_tone` 1/2/3, federation ±2, zharan ±1, IDEN ±1, nf +1 | `submission()` (1 → +1, 2 → −1); `pryce_tone == 3` → `diplomacy-strawberry-terms`; `done.p2-pryce` → financing request |
| 3.1 | `p2-sadrah` (Katanaí) | Sadrah offers project financing; conditions per project (ore offtake + river port; rail equipment orders; sanitation supply contracts). | `zharan_financing`, `zharan_financing_studied`, zharan +3/+1/−1, federation −2, IDEN, nf, fontes | `submission()` (+1); financing request/return; `term-award-2-4`, `term-project-second` |
| 3.1 | `p2-contractor` | Mine: Halvard Minerals (federation +2, costs 10 FC) or Zharani partner (zharan +2, gains 10 FC). Rail: open tender (Zharani win). | `contractor`, `zharan_in_ibira`, `clean_extraction` | `zharan_in_ibira` → `submission()` (+2). Halvard is **not** counted as Federation deference. |
| 3.2 news | `c3t2-dispatch-fund` | Fund board; the Arennian representative asks for "attention" to mining policy | — | — |
| 3.2 | `diplomacy-financing-request` (conditional) | Fontes asks for a lender, schedule and rights; ask Pryce, ask Sadrah, domestic, or hold the award. | `pryce_financing_project`, `zharan_financing_project`, `project_financing_instruction`, `project1_held` | return scene |
| 3.2 | `diplomacy-financing-return` | Federation lender will not quote "until the review conditions are settled" (dead end). Zharan prices rail equipment at 12 bn. | `project_financing_followup` (smaller_quote / domestic / reserve / early_equipment) | `term-award-1-4`, `term-award-2-4`, `term-project-second` |
| 3.3 / 6.1 | `term-award-1-4` / `term-award-2-4` | Rail with the Zharani equipment loan; 12 bn added to the balance at signature | `rail_equipment_loan_signed` → `rail_equipment_loan_drawn` (`src/game/term.ts:111`) | `submission()` (+2), `term-export-order`, `term-delivery-late` |
| 3.3 | `p3-strawberry` | Dumping of Arennian and Zharani phones; protect or open | `strawberry_protected` / `strawberry_open`, both relations ±1 | education-tech arc; `diplomacy-strawberry-terms` |
| 4.x | `diplomacy-strawberry-terms` / `-reply` | Federation handset pilot (only after `pryce_tone == 3`) | `market_access_instruction`, `market_access_reply` | **`market_access_reply`: no reader.** Not counted in `submission()`. |
| 4.2 | `p3-tax-reform` | Fontes: "interest still a ninth of what we collect"; Fund likes tax direction 2 | federation +1 on direction 2 | — |
| 6.1 | `term-final-forecast` (required) | Commitments and arrears | `forecast_protect`, `forecast_handover` | **No reader.** |
| 6.1 | `fiscal-payment-date` (`when: done.term-debt`) | Keep / set principal / ask the Fund for revised dates / Senate correction | `fiscal_payment_instruction`, may set `debt_policy = 1` | `fiscal-bank-reply`, `fiscal-senate-correction`, epilogue |
| 6.2 | `fiscal-bank-reply` | Fund offers to move one principal instalment past the handover for a 1 bn fee | `fiscal_bank_instruction`; engine sets `fund_deferral_offer`, `fund_deferral_turn`, `fund_deferred_principal` (`src/game/term-story.ts:189, 252`) | `submission()` (+1), `term-final-allocation`, `term-epilogue` |
| 7.1–7.3 | `term-export-order`, `-dispatch`, `-port-clearance` | Zharani buyer wants reserved morning rail slots (cooperatives lose them) | `rail_export_order`, `rail_export_review` | `submission()` (+2/+3), `exports.ts`, epilogue |
| 8.x | `term-final-address` | Topics: projects, constitution, services. **No foreign or debt topic.** | — | — |
| 8.3 | `term-epilogue` | Fund deferral line; rail export lines. **Nothing on the balance, the creditor or the alignment.** | — | — |
| election | `submission()` (`src/game/election.ts:114`) | Degrees: pryce_tone, fund_tone, zharan_financing, deferral, zharan_in_ibira, rail loan, reserved slots | Solano tilt 0.5/degree, shared cap 4 with the CoL tilt | — |

Orphan: `content/scenes/p2/p2-budget.md` is still in the live content folder (old debt decision, reads `no_more_fund`, `seen_fund_mission`) but no longer in `content/chapters.json`; only `tests/corpus.test.ts` and the fixtures use it.

## 3. Canon and author constraints that apply

- `docs/DECISIONS.md` › **Debt (topic 2 — closed)**: all debt is owed to the Fund; ch2 decision pay / borrow (Fund only) / hold; **ch5 opens Fund again, Zharan, Federation directly, domestic bonds (cheaper the more nationalist), default/repudiation (gated by how the government was run)**; the inheritance has faces (Luz overpriced works, CP bribery).
- `docs/DECISIONS.md` › **Debt model (author correction)**: debt is a balance in FC, fixed % interest, purely arithmetic, minimal flags, constants in `TUNING.debt`.
- `docs/DECISIONS.md` › **International (topic 6 — closed)**: Federation south, arrogant, de-facto owner of the Fund, wants open market, Ibira minerals, Kunasai away from Zharan; Zharan patient, infrastructure for minerals and ports; ch2 contacts: ambassador (debt, polite threat), envoy (investment in the chosen project).
- `docs/DECISIONS.md` › **Cabinet (topic 5)**: geopolitical lines Zharan / Federation / isolationism / regional bloc / "friend of all".
- `docs/DECISIONS.md` › **Light themes & crises (topic 7)**: under cartel dominance the Federation demands cooperation (sovereignty).
- `docs/gdd/03-world/3.1-kunasai-regions-and-history/national-arcs.md` › **The debt question**: the second decision borrows "with conditions based on current relations and debt/revenue ratio".
- `docs/gdd/05-mechanics-reference/ministries-and-cabinet/treasury.md` › **Standing Themes**: same; the term-2 Sovereign Fund needs the debt fully paid (so the balance must matter to the handover).
- `docs/gdd/05-mechanics-reference/ministries-and-cabinet/exterior.md`: international play runs through other systems, not Exterior budget initiatives.
- `docs/story/NARRATIVE-CANON.md` › **34 — Foreign alignment and execution-dependent strategies**: alignment accumulates; cultivating both is possible; neutrality can succeed; attempts can fail.
- **35 — Superpower identities and demands**: both can offer genuinely beneficial agreements; Federation = alignment, sphere, resource access, restrictions on Zharan; Zharan = market access, infrastructure, strategic concessions, dumping, dependency.
- **36 — Cold war, submission and diplomatic risk**: both push for submission; repeated concessions can amount to recolonisation; prosperity and sovereignty can diverge; no open war.
- **37 — Tarev and international security cooperation**: both can offer help against the cartels, for different prices.
- **38/39 — Arenza and the multilateral alliance**: the bloc is the hardest and most valuable third way (other specialist).
- Canon block on the first budget (line 324): "Carry debt and its consequences into the legacy assessment."
- `docs/gdd/07-endings/index.md` › **4. Geopolitics & Sovereignty**: five named positions (Independent Path, Federation-leaned, Zharan-leaned, Kunasai First, Full Submission term 2 only), driven by relations with both powers, agreements, Strait, IDEN. Economy driven partly by "debt trajectory".
- `docs/story/production/TERM-FINAL-ADDRESS.md` › **neighbours**: approved address lines for bloc, Federation-leaning, Zharan-leaning, limited engagement, deep dependency (not implemented).
- `docs/story/production/TERM-DIPLOMACY.md` › **The pages the bank will sign** and **What would have to change**: manuscript for a Federation financing offer with review conditions and a two-offer conflict (not implemented).
- `docs/story/production/WRITING-EXCHANGE.md` › **election: submission to the great powers** (line 1271): degrees table; "Your scenes can add submission degrees".
- Author rules from the task: no numbers in player-facing text (money costs may be explicit; Fontes may name bn amounts), locked options hidden, map between scenes, few new chains, refusal/deferral must lead somewhere.

## 4. Gaps and defects, ranked

1. **The second debt decision is missing** (DECISIONS › Debt). No scene offers Zharan refinancing, a Federation bridge loan, domestic bonds or default/repudiation. `fiscal-payment-date` sits at 6.1, not chapter 5, and is a payment-date admin scene.
2. **Borrowing at 2.3 dominates.** 176 bn cash for ≈ 127 bn of extra interest over the term, plus a growth bonus, no arrears risk, and none of the conditions Royce and the news describe. The only cost is the extractive CoL drain. The pay-down option loses 101 bn of cash to cut the balance 13%, and nothing at the election or in the epilogue notices the lower balance.
3. **The Federation never comes back and never delivers.** No route signs a Federation loan (`diplomacy-financing-return` always says "until the review conditions are settled"; confirmed in WRITING-EXCHANGE line 143). Pryce's threat (trade preferences) never fires. Deference to Pryce costs a submission degree and earns nothing; defiance costs one relation point and lowers Solano's tilt. Canon 35 says both powers can offer genuinely beneficial agreements.
4. **Isolation has no cost and no branch.** Refusing Royce, Pryce and Sadrah is the electorally best line (submission 0, IDEN up) and costs only relation points, which barely move trade (`updateCountry` exponent `1 + relation/100`). There is no moment where a closed door costs money, a project or a market.
5. **Zharan collects only through rail.** Mine (`zharan_in_ibira`) and sanitation memoranda never produce an ore offtake, a river port or a supply contract that comes back. Zharan's ask for ports (DECISIONS › International) is never made concrete.
6. **"Friend of all" cannot be played.** Asking both lenders is possible (sadrah.test "lets Lara approach both lenders after meeting Pryce first") but nothing uses one offer to improve the other, and nothing punishes playing both. TERM-DIPLOMACY's "What would have to change" is not live.
7. **No election or epilogue read of the stance or the debt.** The final address has no foreign topic; the epilogue has no line on the balance, the creditor, or the alignment. The endings index's Geopolitics fragment and the approved TERM-FINAL-ADDRESS lines are unused.
8. **Submission scoring is lopsided.** Zharani concessions weigh 2–3; Federation concessions max 1 (only `pryce_tone`). The Halvard contract (`contractor == 2` on the mine) and the Federation handset pilot (`market_access_reply`) are not counted. A Fund loan with conditions (2.3 borrow) is not counted, though the Clarion calls it "signed away".
9. **Dead flags in this arc:** `fund_terms_eased`, `fund_tone = 3`, `projects_first`, `fontes_hole_known`, `hole_public`, `hole_quiet`, `hole_castelar`, `corvel_costed`, `corvel_held`, `alexander_ordered`, `forecast_protect`, `forecast_handover`, `market_access_reply`. `pryce_financing_project` leads only to the dead-end line. No reads without a writer found (`fund_deferral_offer` is written by the engine; `no_more_fund` by the briefing).
10. **Contradiction in the news:** `c2t1-ledger-debt-borrow` / `c2t1-clarion-fund` announce a spending ceiling and privatisations that never happen.
11. **Orphaned `p2-budget.md`** in live content (not in the calendar). Harmless but misleading for writers.
12. **Debt/revenue ratio** (national-arcs, Treasury GDD) is not used to price or gate anything.

## 5. Proposed skeleton

Six new scenes (one is the decision), four changes. Debt figures may be spoken by Fontes in bn (money costs may be explicit); rates are said in words ("half what the Fund charges"), never as formulas.

### CHANGE `term-debt` (2.3) and `p2-fund-mission` (2.1): make the Fund loan honest

- **`when`**: unchanged. Location capital, cast Fontes.
- Borrowing writes `fund_conditions = true` unless `fund_terms_eased` (the player asked Royce for a longer schedule at 2.1). Show-if lines: with conditions, Fontes says the Fund will cap new spending and wants a list of state companies for sale; with eased terms, he says the board agreed to a longer schedule but a smaller amount.
- Effects of `fund_conditions`: the mid-term window (5.1) and final allocation (6.2) cannot sign `high` tiers (Fontes: "the Fund's ceiling"); `term-debt-second` offers the privatisation clause. Submission +1 (Fund conditions accepted).
- `fund_terms_eased` (cost already 1 EPI): borrow cap is half (`borrowMaxShareOfBalance` × 0.5), no conditions. This gives `fund_tone = 3` a consumer.
- Tone: dry, Fontes explaining a contract.
- Later consumers: allocation screens, `term-debt-second`, `submission()`, the epilogue.
- Skipped (`p2-fund-mission` unplayed): the borrow option stays hidden, as today.

### NEW `power-pryce-return` — "The Review in Moreya"

- **Slot** 4.2 (19 May, Year 2), conditional, not required. **`when`**: `chapter == 4 && (done.p2-pryce || flag.zharan_financing || flag.zharan_in_ibira || flag.fund_tone == 2)`.
- Location capital (Exterior). Cast Pryce, Aroun; Fontes on the debt branch.
- **Shows** the Federation coming back to collect. Pryce opens with what Kunasai did since 3.1: Halvard chosen (`contractor == 2`), a Zharani memorandum or partner, the Fund answer. The Federation Congress's annual trade-preference review is now on his table.
- **Tone**: courteous, patronising, the threat said as a favour.
- **Choices**:
  1. *Give the Federation first refusal on the next Ibira ore contract* (`federation_ore_first = true`): federation relation +large; zharan −medium; submission +2; opens option C in `term-debt-second`; preferences kept (no trade loss).
  2. *Offer something smaller in return for the Fund vote* (show if `pryce_tone == 3` or `done.p2-sadrah`; cost 1 EPI): `pryce_bargain = true`, federation +small, submission +1; the Fund option in `term-debt-second` comes at a lower rate and without the privatisation clause. This is the friend-of-all move: Aroun names Sadrah's offer on the table.
  3. *Kunasai's trade policy is not on the agenda of your Congress* (`pryce_refused = true`): federation −medium, IDEN +1, nf opinion +1; at end of turn the preferences are cut: federation trade volume −25% (revenue loss of a few bn per turn) and `c4t3-dispatch-preferences` news. This is the honest cost of isolation.
- Later consumers: `term-debt-second`, `power-creditor-collects`, `submission()`, `foreignStance()`, the epilogue.
- **Skipped**: if not played by the end of 4.2, apply option 3's trade cut only when `pryce_tone == 2 || fund_tone == 2` (the Federation acts on what it heard); otherwise nothing.

### NEW `power-sadrah-port` — "A Berth at Katanaí"

- **Slot** 4.3 (18 December, Year 2), conditional. **`when`**: `chapter == 4 && done.p2-sadrah`.
- Location Katanaí port office. Cast Sadrah, Aroun; a port union delegate in the background.
- **Shows** Zharan asking for the strategic concession it always wanted, its form depending on the history: with `zharan_in_ibira` or `zharan_financing_project == 1`, the river port and the ore offtake; with the rail loan signed, a container terminal lease at Katanaí; with no deal yet, Sadrah instead offers to "look at the Fund loan": the seed of option B at 5.1.
- **Tone**: patient, warm, the cost hidden in the length of the lease.
- **Choices**:
  1. *Lease the terminal for thirty years* (`zharan_port = 'lease'`): zharan +large, federation −medium, submission +2; project due dates for Zharani-financed work −1 turn (never fail, faster); opens option B at its best rate.
  2. *A berth on commercial terms, open to all lines* (`zharan_port = 'berth'`, costs 1 EPI): zharan +small, submission +1; option B available at a middling rate.
  3. *Not this year* (`zharan_port = 'refused'`): zharan −medium; Zharani-financed works slip one turn (the contractor "waits for instructions"), never fail; option B still available, worst rate.
- Later consumers: `term-debt-second`, `power-creditor-collects`, `exports.ts` (a leased terminal can raise the reserved-slot order), `submission()`, epilogue, cartels arc (Tarev route).
- **Skipped**: treated as option 3 without the relation loss.

### NEW `term-debt-second` — "Five Ways to Owe" (the second debt decision)

- **Slot** 5.1 (4 February, Year 3), **required** briefing, `order: 0`, before `term-midterm-allocation`. **`when`**: `done.term-debt`.
- Location president's office. Cast Fontes; Aroun joins for B and C.
- **Shows** the Fund's loan coming up for rollover. Fontes lays the options on the desk, each with its bn cost and what it asks in return. The debt/revenue ratio decides how much any lender will offer (Fontes: "with what we owe against what we collect, they will lend us this much").
- **Tone**: the heaviest Treasury scene of the term; plain, no speeches.
- **Choices** (hidden when their gate fails; amounts scale with the balance; "refinance" moves a share of the balance from the Fund rate to a new rate, applied by a per-creditor interest rate in the engine):
  - **A. Fund rollover** (always shown unless `debt_default`): refinance up to 30% of the balance at the Fund rate, or borrow up to 6% fresh cash. Conditions: the privatisation list (`fund_privatisation = true`, unions −, CV −, market arc +) unless `pryce_bargain` or `fund_terms_eased`. Submission +1.
  - **B. Zharan refinancing** (show if `done.p2-sadrah && country.zharan.relation >= 4`): swap up to 40% of the Fund debt at half the rate; collateral = `zharan_port` lease or ore offtake (if not granted at 4.3, it is required now, `zharan_port = 'lease'`). Federation −large; trade-preference cut as in `power-pryce-return` option 3 if not already applied. Submission +3. `debt_creditor = 'zharan'`.
  - **C. Federation bridge loan** (show if `federation_ore_first || (country.federation.relation >= 6 && !flag.zharan_in_ibira)`): swap up to 30% at two-thirds of the Fund rate; conditions: no Zharani firms in Ibira or the ports for the term (if `zharan_financing_project` is open it is closed), security cooperation clause (hand-off to cartels arc). Zharan −large. Submission +2. `debt_creditor = 'federation'`.
  - **D. Domestic bonds** (always shown): sell up to 15% of the balance to Kunasaian savers; the rate falls as Lara's IDEN rises and as national approval rises, and can be **worse** than the Fund for a low-IDEN, unpopular government (Fontes says so in words). Submission −1; nf opinion +; growth −small for 3 turns (crowding out). `debt_bonds = true`.
  - **E1. Repudiate the overpriced share** (show if evidence of the overpricing exists: `corvel_costed || corvel_to_salgado || corvel_lawsuit`, **and** clean conduct: `corruption < 2`, `arrears == 0`, `exposure() == 0`): write off the Luz sanitation loan share (≈ 15% of the balance). Fund closed (`no_more_fund`), federation −large, trade-preference cut, CP popularity +, a one-time growth shock (crisis-sized), submission −2, IDEN +1. `debt_repudiated = 'odious'`.
  - **E2. Suspend payments** (show if `arrears > 0 || FC < interest due`): interest stops for the rest of the term; Fund closed; federation −large and trade cut; Zharan offers B at its worst; larger growth shock and a CoL drop; CP popularity ++; Lucas tilt +. `debt_default = true`. The failure path of a broke government.
  - **F. Hold the schedule** (always): nothing changes; Fontes notes the next government inherits the same notice.
  - **G. Pay principal** (show if `FC > 0`): reopen the debt screen.
- Later consumers: `power-creditor-collects`, `fiscal-payment-date` (6.1), allocation screens, `submission()`, `foreignStance()`, `rivalTilt()`, final address, epilogue.
- **Skipped**: required, so not skippable.

### CHANGE `fiscal-payment-date` (6.1) and `fiscal-bank-reply` (6.2)

- `when`: add `!flag.debt_default`. Option 3 (the Fund deferral) shows only if the Fund is still the main creditor (`!flag.debt_repudiated && flag.debt_creditor != 'zharan'`). Add a show-if line for the new creditor: Sadrah's bank or the Federation's Treasury sends the notice instead.

### NEW `power-creditor-collects` — "The Creditor's Visit"

- **Slot** 7.1 (19 February, Year 4), conditional, not required. **`when`**: `done.term-debt-second && (flag.debt_creditor || flag.fund_privatisation || flag.debt_bonds || flag.debt_repudiated || flag.debt_default)`.
- One scene with a branch per path (no new chain):
  - **Fund** (`fund_privatisation`): Royce's successor brings the sale list; choose the company (the port authority, the power utility, or the mining company's state share). Each sale gives FC now and costs the matching region's approval and the unions' opinion.
  - **Zharan**: the terminal opens; Katanaí dockworkers want local hiring; Sadrah asks for a customs fast lane. Grant (exports up, submission +1) or refuse (Zharani works slip a turn).
  - **Federation**: Pryce's security clause: Arennian advisers in Ibira (cartels arc hand-off). Accept (security +, sovereignty −, submission +1) or limit to training.
  - **Bonds**: the second auction. A popular government sells easily; an unpopular one pays more (Fontes reports which).
  - **Repudiation / default**: Arenza and Veldmoor react (regional arc), the Fund's lawyers file abroad; an Arennian bank freezes a Kunasaian account (FC −small). Choose to negotiate a partial settlement (restores the trade preferences, balance +small) or hold the line (IDEN +, nf +).
- **Tone**: the bill arriving.
- **Skipped**: the creditor acts on its default (Fund sells the first company on the list; Zharan gets the fast lane; Pryce's advisers come as trainers; settlement not offered).

### NEW `power-two-offers` — "What Would Have to Change"

- **Slot** 5.3 (12 June, Year 3), before `term-project-second`, conditional. **`when`**: `(flag.pryce_bargain || flag.federation_ore_first) && (flag.zharan_port == 'lease' || flag.zharan_port == 'berth')`.
- Implements TERM-DIPLOMACY's "What would have to change": both powers financed the same order or claimed the same port. Fontes and Marne show the overlapping pages.
- **Choices**: keep both to separate work (cost 1 EPI; both relations hold; the friend-of-all reward: the second Great Project gets foreign financing from both, cheaper); keep one and decline the other (the declined power −large); ask the existing partner to amend (it may refuse; read relation).
- **Risk**: if Lara used the leverage line twice (`pryce_bargain` and `zharan_port == 'berth'`) and either relation is below 3, both lenders withdraw their second-round offers ("you are shopping us"): the round-2 project goes domestic.
- **Skipped**: both offers stand unconfirmed; round 2 uses the domestic estimate.

### NEW `c4t3-dispatch-preferences` (news, not a scene) and readables

- Arvane Dispatch reports the trade-preference cut when it fires; the Clarion praises it; the Ledger warns about exporters. Reuses the news system, costs no scene budget.

### CHANGE `term-final-address` (8.2): add the topic "Kunasai abroad"

- `[show if: flag.final_address == 'full']`, `[once]`, `[flag: address_abroad = true]`. Lines from TERM-FINAL-ADDRESS › neighbours, chosen by a new `foreignStance(state)` returning `bloc | federation | zharan | limited | dependent | balanced` (see section 6). One debt sentence by path (held, paid down, refinanced abroad, bonds, repudiated, defaulted).

### CHANGE `term-epilogue`: debt and alignment lines

- Fontes's handover page names the balance against the inherited one in words ("less than we found", "about what we found", "more than we found") and who holds it (Fund, Zharan, the Federation, Kunasaian savers). Aroun's line per `foreignStance()`; a dependent stance gets the "terms of survival" line from the endings index, adapted to term 1.

## 6. Balance notes

- **`TUNING.debt.borrowMaxShareOfBalance`** 0.15 → **0.06** (≈ 70 bn). 176 bn is two years of surplus and makes borrowing dominant. Keep `interestRatePerTurn` 0.04.
- **Per-creditor rates**: add `TUNING.debt.creditors = { fund: 0.04, zharan: 0.02, federation: 0.027, bonds: f(IDEN, approval) in 0.025–0.05 }` and a balance split by creditor (still one total for the HUD); interest = Σ share × rate. Keep it arithmetic, per the Debt model decision.
- **Repudiation**: write-off share 0.15 of the balance; growth shock equal to one crisis shock; default: interest 0 for the rest of the term plus two crisis shocks and CoL −2 in every state.
- **Trade-preference cut**: federation `trade` ×0.75 once (Federation trade is 150 vs Zharan 90, so the cut is a real revenue loss).
- **`submission()`** additions: `fund_conditions` +1, `contractor == 2 && great_project == 1` (Halvard) +1, `market_access_reply == 'legislate'` +1, `federation_ore_first` +2, `pryce_bargain` +1, `zharan_port` lease +2 / berth +1, B +3, C +2, A +1, D −1, E1 −2. Split the Solano cap: social tilt cap 4 and foreign tilt cap 3, so a heavy submission route is read even when CoL also fell.
- **`rivalTilt()`**: add to Lucas (markets, CP) +1.5 for repudiation and +3 for default; trade-preference cut +0.5.
- **Election inputs**: the end balance against the inherited balance should enter the economy record (`termRecord`): debt above the inherited balance at the election adds a small Lucas tilt (borrow now, pay at the ballot), a lower balance a small Lara bonus (≤ 1 point). This gives paying down a payoff.
- **`foreignStance(state)`** (new, `src/game/election.ts` or a new `src/game/foreign.ts`): `dependent` if submission ≥ 7; `zharan` / `federation` if one relation exceeds the other by ≥ 4 and that side's concessions ≥ 3; `bloc` if the regional arc reached a charter (`arenza_charter_in_force`); `limited` if submission ≤ 1 and no foreign financing; else `balanced`.
- **Crisis meter (optional, reuse)**: a "creditor pressure" meter from debt/revenue ratio, arrears, federation relation and `fund_conditions`, firing a Fund letter at the 6.1 notice. Only if the econ arcs want it; the decision at 5.1 already carries most of the weight.

## 7. Cross-arc dependencies

- **Cartels and security**: the Federation bridge loan's security clause and the creditor visit's Arennian advisers hand off to that arc; Zharan's port lease touches the Tarev route (canon 37). Cartel dominance should make the Federation's demand for cooperation appear in `power-pryce-return` (DECISIONS › topic 7).
- **Religion**: none.
- **Nationalism and identity**: IDEN prices domestic bonds; submission feeds Solano; repudiation and refusals raise IDEN and NF opinion. That arc should confirm the IDEN scale used for the bond rate.
- **Corruption**: repudiation reads `corruption`, `exposure()` and the Corvel evidence flags (`corvel_costed`, `corvel_to_salgado`, `corvel_lawsuit`); it needs those flags kept. Privatisation sales are an opening for kickbacks.
- **Education and technology**: Strawberry dumping and the Federation handset pilot; `market_access_reply` should count as a Federation concession. Veldmoor research as the non-superpower alternative.
- **Regional foreign politics**: the bloc is the third way and `foreignStance() == 'bloc'` needs their charter flag. Arenza's "common positions at the Fund" (p2-arguedas) could lower the Fund rate in option A if the charter is in force. Reactions to repudiation come from Arenza and Veldmoor.
- **Great Projects**: foreign financing of round 2, Zharani works speeding or slipping (never failing), Halvard, the port lease and the rail export order.
- **Market economy path**: Fund conditions (privatisation, ceiling) align with it; repudiation and default hurt it hardest (Lucas tilt).
- **State-led economy path**: Zharan state finance and domestic bonds fit it; Fund conditions clash with high ministry tiers. That arc must agree that `fund_conditions` blocks `high` tiers.

## 8. Open questions for the author

1. **Should the debt balance count at the ballot?** The repo says to carry it into the legacy assessment but no file says the election. *Default:* a small effect (≤ 1 point for Lara on a lower balance, a small Lucas tilt on a higher one) plus the epilogue line.
2. **Is a full default allowed in the first term, or only repudiation of the overpriced Luz share?** DECISIONS says "default/repudiation". *Default:* both, with the full default shown only when the government is already in arrears (a failure path), and the targeted repudiation gated by evidence and a clean record.
3. **Does the Fund's ceiling bind the ministry tiers?** *Default:* yes, it blocks `high` tiers at 5.1 and 6.2 while `fund_conditions` holds; it ends if the Fund share is refinanced away at 5.1.

## Review of merged proposal, draft 1

Read against `_MERGED-PROPOSAL.md` (draft 1) and `_PROPOSAL-INDEX.md`, 30 Nov 2026.

### Verdict: whole, with three repairs

Every stance still has a seed (3.1 Pryce, Sadrah, Fund at 2.1), an escalation (4.2 Pryce's hub, 4.3 Sadrah's berth), a decision (5.1 Treasury sitting, all eight options), a consequence (7.1 creditor face) and a read (address `address.abroad`, epilogue). Ignoring the arc works through the skip rules below. Three merges can break a stance unless repaired.

### 1. Damage and the smallest repair

1. **7.1 `term-treasury-late`: surplus face OR creditor face (damages every debt path).** The faces are not exclusive. Most routes reach 7.1 with FC well above 150 (≈ 375 on hold, ≈ 430 after borrowing), so the surplus face nearly always wins. If it does, the 5.1 creditor never collects: no Fund privatisation, no Zharani fast lane, no Arennian advisers, no answer to repudiation. That kills the consequence step on every stance.
   *Repair:* make the creditor face take priority whenever its gate holds. Put the surplus choice inside it as its last section, "what the Treasury kept". Its "pay down" option pays whoever holds the debt (Fund, Zharan, the Federation, or savers), not "the Fund" by name. Use the surplus face alone only when no creditor gate holds: debt was held or paid down, and nothing was refinanced, issued or repudiated.
2. **4.2 `power-pryce-return` as a hub of asks.** In a hub the stance can dissolve into one yes or no per ask. Two things must survive, both cheap:
   - A closing **position** choice played once at the end: concede, bargain (`pryce_bargain`, the friend-of-all move, 1 EPI), or refuse. Refuse writes `pryce_refused` and causes the one trade-preference cut (federation trade ×0.75).
   - The skip rule: if the scene is unplayed by the end of 4.2, apply the cut only when `pryce_tone == 2 || fund_tone == 2`.
   The cut is the only cost isolation pays, so it must not be split across asks or applied twice.
3. **5.3 `power-two-offers` folded into the `term-project-second` financing hub.** Accepted, but the risk half must come with it. Show the "both powers" option only when both relations are ≥ 3, or when Lara has not used leverage twice (`pryce_bargain` and `zharan_port == 'berth'`). Otherwise both foreign options withdraw and only domestic and Brandt remain. Without this, playing the two against each other has no risk.

### 2. Two flags that must be one fact (add to section 4)

- **Federation ore first refusal (4.2) and the Tauá offtake** (`diplomacy-mine-offtake`, now inside `term-export-order` at 5.1) are the same contract.
  *Proposal:* keep `export_agreement` = `standard` / `concession`, and drop my `federation_ore_first`. The 4.2 "first refusal" choice writes `export_agreement = 'concession'` ahead of time, and the 5.1 offtake then only confirms the departures. Count it once in `submission()` at +2. Option C's gate reads `export_agreement == 'concession'`.
- **The ratings review** (economy-market S5) sets Fund conditionality on arrears. Section 4 already renames that `fund_surcharge`. Keep it distinct from `fund_conditions`: conditions come from borrowing and block `high` tiers; the surcharge only raises the rate.

### 3. Wrong or missing about the repo

- `term-midterm-allocation` is `required: false` today. Section 2 makes it required, which my 5.1 decision needs, so the front matter must change.
- `fiscal-bank-reply` (6.2) has `when: flag.fiscal_payment_instruction == 'revised_terms_requested'`. To host the ratings review it needs a second face with its own gate. Its Fund-deferral option must also stay hidden after `debt_default`, after `debt_repudiated`, or when `debt_creditor != 'fund'`.
- Repudiation and default shocks are growth effects, not crisis-meter entries. Implement them as a direct shock in `growth.ts` so they do not use up the one-crisis-per-turn slot at the 5.1 turn end.
- Unchanged and correct: "all eight options" (A Fund, B Zharan, C Federation, D bonds, E1 repudiate, E2 suspend, F hold, G pay down); bonds decided only at 5.1; `foreignStance()` as the single verdict. For the bloc branch, use foreign-regional's `partnership_stage >= 2` instead of my `arenza_charter_in_force`.

### 4. Submission, calibrated once

There are now four proposed places where submission costs votes:
- Solano's tilt (today),
- Lara's own score (endings-reachability),
- NF loyalty per turn (nationalism-identity),
- my split cap.

WRITING-EXCHANGE line 1301 already warned that this route was punished four times for one choice. Keep **one** ballot channel: Lara's own score at −0.6 per degree, capped at −4. Drop Solano's `tiltForeign`, and drop my split cap. NF loyalty may react separately, because that is Congress, not the ballot.

### 5. Measurements to rerun after implementation

- The debt table in section 2 of this dossier (hold, pay down, borrow): first at the decided `borrowMaxShareOfBalance` with `fund_conditions` applied, then each 5.1 option A–E2 on the hold route.
- FC at 7.1 on each route, to check how often the creditor face fires.
- `election-calibration`: the submission family should fall from 12/12 to the 60–70% target, and isolation routes should no longer beat the deferential ones by default.

## Review of the skeleton pass, round 2

**Verdict: satisfied with the listed fixes.** The chain is complete. The weak link is the election: it does not count what Lara concedes in chapters 4 and 5, so the balance path is read as isolation, and the Federation lean is barely reachable.

**1. Chain.** Every stance now runs from 2.1/3.1 (the Fund, Pryce, Sadrah) through 4.2 (Pryce's one position), 4.3 (the berth), 5.1 (eight ways to owe) and 5.3 (the financing hub), to 7.1, where the creditor face has priority as I asked. It then reaches the final address and the epilogue through `record.debt_holder` and `record.abroad`. Skipping either envoy has a carrier in `src/game/chapter-four.ts`. The missing link is the election input.

**2. Does each decision matter?**
- Yes for the people: each answer has someone who comes back for it (Fontes, Aroun, Sadrah, Pryce, the Fund mission, the savers, the National Front's meter).
- Yes for the compass: it moves as intended (concessions −IDEN, ore and lease −ECON, refusals +IDEN, the middle moves nothing).
- No for the ballot: `submissionParts()` (`src/game/election.ts:318`) still reads only the 3.1 tones, the deferral and the Zharani rail and mine items.

The Federation side can therefore reach at most 3 degrees, all from chapters 2–3. The ore first refusal, conceding to Pryce, full security cooperation, the technology package, the Federation loan and the Fund sale list never count. The Zharan side misses the lease, the Zharani loan, its own security cooperation and its technology package.

These must be read: `export_agreement == 'concession'` +2 Federation, `zharan_port == 'lease'` +2 Zharan, `debt_creditor` +2 to its side, `pryce_position == 'concede'` +1, `security_coop.*` full +1 per side, `tech_partner` +1 per side, `fund_privatisation` +1 Federation.

The bargain and the berth should stay at 0, because the middle is a position. Then drop the `debt_creditor` and `security_coop` terms from `nf_mobilization` in `content/crises.json`; it already reads `submission_degree`, so keeping them would count those choices twice.

**3. What is wrong**
- **The balance path is judged as isolation.** `foreignMoney()` in `src/game/record.ts:53` ignores `pryce_bargain`, the berth and limited cooperation with both powers. A friend-of-all president who bargained at 4.2 and gave a berth at 4.3 gets `limited`, not `balanced`.
- **The balance path is denied its reward at 5.3.** In `term-project-second.md`, the "Both powers" option is hidden whenever Lara both bargained with Pryce and gave Zharan the berth, even when both relations are good. The risk should apply only when a relation is below 3.
- **Two spoken promises are not in the engine.** Sadrah (4.3) and the scene notes say Zharan's 5.1 rate depends on the port answer, and Pryce (4.2) says the bargain buys "a lower charge". `applyDebtSecond()` in `src/game/chapter-five.ts:74` uses a flat Zharan saving, and the bargain only removes the sale list.
- **The Federation loan contradicts its own condition.** It asks for no Zharani firm in Ibira or the ports, but its ore-concession gate stays open after a thirty-year Zharani lease at Katanaí.

**4. First three changes**
1. **`submissionParts()`, `src/game/election.ts`:** read the new concessions listed above, remove the duplicate meter terms, then rerun `election-calibration`. The `dependentFrom: 7` threshold should be checked in the same pass.
2. **Balance path:**
   - `foreignStance()` / `foreignMoney()` in `src/game/record.ts`: a president who dealt with both powers (`pryce_bargain`, `zharan_port == 'berth'`, limited cooperation with both, `project2_financing == 'both'`) is `balanced`.
   - `term-project-second.md`, option 5: hide it only when Lara used leverage on both powers and a relation is below 3.
3. **`applyDebtSecond()`, `src/game/chapter-five.ts`:**
   - Zharan saving by the 4.3 answer: lease 0.6, berth 0.5, refused 0.35.
   - A small rate relief on the Fund rollover when `pryce_bargain` is set.
   - In `term-debt-second`, hide the Federation option while `zharan_port == 'lease'`, with one line from Aroun saying why.

**Is there a real balance path?** After these fixes, yes:
- 4.2 bargain;
- 4.3 berth;
- 5.1 Fund rollover with no sale list and a lower rate, or Zharan at a middling rate;
- 5.3 money from both powers;
- read as `balanced` at the address and in the epilogue.

Its risk is the 5.3 withdrawal when a relation sours. Today the path exists in the scenes but the engine reads it as isolation.

**5.** Satisfied with the listed fixes.

## How it feels now (after the simulation pass, 3 December)

The arc is still a few meetings with one minister and three visitors, and the debt is still felt through the Treasury's ledger: how much of every hundred goes to interest, against eleven on inauguration day. What changed is how a break with the creditors lands. Suspending payments is a shock: that turn output falls four percent and order falls in every state, with queues at the banks, and both come back. What stays is the mark on the meter, so investment, order and approval rest lower for the rest of the term and nobody lends. A repudiation and a bond issue work the same way, smaller. Signing with Zharan or with the Federation leaves the Front's opinion of her lower for good. Zharan's reserved export slots cost every state approval and household income each turn they are kept: a president who keeps them and spends nothing on people now loses narrowly, and one who funds clinics and schools with the money still wins. Still weak: the crisis is one skeleton scene, and refusing the Federation still brings no exporter to her door.

## Problems in the night's additions (3 December)

1. `term-treasury-late`, Fund beat: refusing the sale list (and the engineered door, which writes the same refusal) sets `fund_surcharge`, but nothing in `src/` or `content/` reads it, so the promised dearer Fund money never happens and `_ENGINEERED-CRISES.md` section 1 overstates the cost to the creditors.
2. `_ENGINEERED-CRISES.md` proposal 3 is buildable today: `power-sadrah-port` has no gate on the thirty-year lease after Pryce's ore first refusal or full river cooperation at 4.2, so one route can hold both, but only if the Tauá mine is a project (the ore ask is hidden otherwise); the proposal's "the Federation's loan is not offered while Zharan holds the berth" is wrong, as it is hidden only by the lease.
3. Proposal 3 should also note that this route already scores "dependent" and fills the National Front's meter, so its Strait door must fire before the rally or the two crises compete for the same turn under the one-crisis rule.


### After the vote and the crises were moved into the simulation (4 December)

Every concession to a power already moved the relation with it in its scene; the vote and the Front now read that relation. Standing closer to the Federation or to Zharan than on inauguration day is Solano's charge, and walking away from a power takes the charge from him. The president submissive to Zharan still usually loses, by a point, unless its money visibly reached clinics and schools. One limit: Zharan starts close to the top of the scale, so the game cannot tell a president who signed everything from one who only trades well.
