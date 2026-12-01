Date: 1 December 2026
Commit reviewed: cd6f6fa (branch `story/first-term-backbones`)
Verdicts: 19 of 19 reviewers are "satisfied with the listed fixes"; none is unsatisfied and none is satisfied without fixes. The only variant wording is the religion reviewer's "satisfied, with three fixes", restated in the same section as "satisfied with the listed fixes".

# Review round 2: consolidated fix list

This file consolidates the nineteen "round 2" sections appended to the dossiers in `docs/story/arcs/`. Every item names the dossier it comes from. Nothing here was checked against the code again; file and line references are the reviewers'. Item numbers (B, T, M, N) are used by the work packages in section 7. Where a reviewer stated a defect and gave no fix, the fix column says so.

## 1. Decisions only the author can make

**D1. What replaces the non-canon "old firm" letter at 4.3, and the partnership buyback at 2.1?**
- Option A (corruption): the giver is Pelan Avros through his cousin's company, in a sealed envelope inside Amanda's folder; if Avros is gone and a contractor exists, the Corvel director makes the offer; otherwise there is no offer. The Ledger gets the document only when "the network breaks" (`avros_charged`, `avros_outcome == 3`, the cousin's firm refused, `own_file`, or Amanda as witness). The buyback becomes the sale of Lara's flat in Ibicuí.
- Option B (personal-arc): Mertens leaves an envelope from a Federation finance house (a paid advisory seat after the term, an account opened now). Reporting it costs Mertens −2. The buyback becomes a small fund from her prosecutor years, valued at 8.0. Fallback if the author does not want Mertens's contact surfaced in term 1: the Corvel Consortium through the Vila Tamarin works.
- Both keep every flag, amount and reader of `lara_offer` and `lara_benefit`. Both inventions for the 2.1 asset need the author's confirmation.
- Recommended: Option A, with the flat. It uses people already live in three scenes, returns the 1.2 envelope, and its press gate repairs the corruption reviewer's measured problem that one accepted letter leads to removal almost automatically (M9). Option B's strength, a personal face for the Federation arc and exile money from abroad, could be kept for a later term.

**D2. What becomes of Vice President Caio Mertens when Lara files for the Capital Party with Lucas as running mate?**
- Option A (representation-parties): one line in `term-nomination` › `ticket`: he stays Vice President until the January oath, then "Odel will find a ticket that needs him"; the OPP sits the campaign out if `bench_debts` were honoured and carries Avros's posters if they were broken. No new flag.
- Economy-market asks only that "Mertens gets one line"; endings-reachability and mechanics-election record the question as unwritten.
- Recommended: Option A. It answers the question with one line and makes the 6.2 bench debts return in chapter 8.

**D3. If Lara withdraws after filing for the Capital Party, who is on the ballot?**
- Option A (mechanics-election): `thirdCandidate` keeps the Movement's candidate; the ticket withdraws with her, Lucas included; the field is the Movement's candidate against Solano. Needs a `pm` face for the withdrawal line in `term-campaign` and the epilogue.
- Option B (representation-parties, endings-reachability): keep the engine's Lucas against Solano; add one clerk line ("The Movement has withdrawn its filing; its conference endorses nobody") and one epilogue line in which Lucas runs in his own name; gate the two false epilogue lines on `!flag.withdrawn`.
- The reviewers contradict each other here. Mechanics-election calls Option B's race "not acceptable as it stands": a filed candidate disappears and Lucas wins 62–38 on every measured route.
- Recommended: Option A. The player has just watched the conference file its candidate, and the author's answer 11 says the Movement fields its own name on that route. The `!flag.withdrawn` gates are needed under either option.

**D4. What counts as "actively allying" with the Faith and Family Front?**
- Today: its opinion of Lara is 0 or more. The religion reviewer shows this is reached by chapter 3 with no political act (it starts at −2; Celia's photo +1, the promise to visit +2, the Mognagna festival speech +1), while a counteroffer at 8.2 cancels the Solano reading at any opinion.
- Option A (religion): an act. The Front stays with Lara if any of `fff_endorsement_announced`, `coalition_offer.fff == 'accepted'`, `pulpit_tour`, `muul_bridge`, `fff_deal`, or a `faith_concession` not withdrawn is set; otherwise it reads Solano's name.
- Related (education-technology): Kaval's voluntary hour should be treated at the 8.2 endorsement as a half-kept promise. The author must say whether a half-kept promise counts as an act.
- Recommended: Option A, with the voluntary hour counted as a concession that lowers the endorsement's terms and does not by itself secure it. It matches the author's words ("unless Lara actively allies with them").

**D5. Does the Communist path get an ending of its own, and what does the Vanguard ask for it?**
- Finding (economy-state, endings-reachability): nothing reads `candidate == 'cv'`; no line says power changed hands; no flag seeds a second-term revolution. "Hard but powerful" is today the state line with a −7 ballot penalty.
- Option A (economy-state): at `term-nomination` Keln names the price, the Defense and Intelligence ministries; the answer writes `cv_terms = ministries | programme`; `term-epilogue` gets a `candidate == 'cv'` block and sets `legacy.vanguard`.
- Option B (endings-reachability): one closing epilogue line naming the kind of country (communist shift of power, welfare democracy, or the median government that kept the balance), keyed to existing record flags, with the same value written to `legacy.course`.
- The two do not conflict. Whether the Vanguard's price is Defense and Intelligence is a canon question.
- Recommended: both, with the author confirming the price. Option B also gives the welfare state and the median path their name at the end, which the endings reviewer found missing for all three of the author's paths.

**D6. Is never meeting Solano enough to bring the Front's rally?**
- Finding (pacing-quiet-government): the rule as built "does not hold on the quiet route" (measured detail in M1).
- Option A (pacing): make the crisis fire for a president who never met Solano.
- Option B (pacing): keep the meter and tell the author the rule needs more than that (deference to the powers and nothing done for Tekoku).
- Option C (pacing): a government that ignores everything gets exactly one more crisis in chapters 5–7, from the meter nearest its threshold.
- Nationalism-identity treats the rule as working ("with the +2.5 the rally usually fires") and only asks that an open refusal weigh +2. This contradicts the pacing measurement.
- Recommended: Option C. The author's answer 9 is about movements in general, and the pacing reviewer found the quiet route reads warnings for four meters and gets no crisis from any; one rule fixes that without retuning each meter.

**D7. Should a government that is "submissive to Zharan" lose the election?**
- Finding (mechanics-election): G12 wins its runoff with 53% on a margin of about 0.8; counting the chapter 4–5 concessions (M20) will probably flip it to a loss.
- Options: accept the loss and set the family's target at 35–55% (mechanics-election), or keep it winning and retune.
- Recommended: accept, with the 35–55% target. A result that depends on the rest of the record is easier to explain than the knife-edge the handoff already lists as weak.

**D8. How does the Strait war become reachable?**
- Finding: 0 of 40 random walks reach it; mediation succeeds on almost every route (endings-reachability); `term-strait-crisis` was never rebuilt (foreign-regional).
- Option A (endings-reachability): mediation succeeds only when the neighbours stand with Kunasai (`arenza_charter_in_force`, `vassel_member`, or `relation.vassel >= 2`), so neglecting the neighbours becomes the ordinary road to war.
- Option B (foreign-regional): rebuild the crisis scene with four choices, each shown only when an earlier decision allows it; the standoff is always available and is the only route to verification and war.
- These differ on one point: under A war can follow from neglect alone; under B it always passes through a choice the player made.
- Recommended: Option B, using A's conditions for the mediated choice. Every option then returns an earlier decision, and the war is never unwarned (B36).

**D9. Should an incoherent government be able to win comfortably?**
- Findings: state companies with a tax cut wins round 1 with 60% and concessions with a tax rise and borrowing wins with 71% (economy-market); the austerity family now wins 12 of 12 (endings-reachability, which calls this a careless line rewarded); G17 borrow-and-spend wins round 1 with 53% (mechanics-election, "unfair").
- The reviewers disagree on austerity: mechanics-election calls G16 (austerity and a tax cut, 59%) acceptable because its results were fine ("direction is not effectiveness").
- Options: put arrears into Lara's `national` term at −1 per 100, with one reason line (mechanics-election); give Lucas's 8.2 forum charge on arrears and "nothing was built" real weight (economy-market); a coherence rule (left out in the handoff as a new system).
- Recommended: the arrears term only, then rerun. It punishes the two lines that live on unpaid bills and leaves austerity with good results alone, which is the author's own principle.

**D10. Which invented personal details of Lucas and Solano stay?**
- Solano: "He is taller than he looks on a platform" (`party-nf-solano`) and "I came to read one name" (`term-families-close`), which implies a family tie to the registers (nationalism-identity).
- Lucas: "family has a physician who has looked after us for many years" (`p3-celia-ill:134`) and the address "Senator" (`:140`), to confirm against his office (personal-arc).
- Recommended: keep all four beats and mark each for the author and ChatGPT, as answer 10 already does for the rest. "I came to read one name" is the one that decides part of a past, so it needs an explicit yes.

## 2. Broken links: written and never read, or read and never written

| # | Flag or thing | What is wrong | File and beat | Fix in one line | Reviewer |
|---|---|---|---|---|---|
| B1 | `cartel_war` / `cartel_war_outcome` | A won war is recorded as ongoing: `security.ts:67` writes `cartel_war = 'won'`, the record tests `cartel_war_outcome`, which nothing writes. The epilogue says "the river is still fought over". | `src/game/record.ts:103`, `:167`; `term-epilogue`, `term-final-address` | Test `cartel_war === 'won'`; add one won-war line to the epilogue and the address. | cartels-security |
| B2 | War-won rule at the case lists | The case lists never apply it, so winning the war dismantles neither organisation. | `term-case-lists` (7.2) | No separate fix given; it belongs with B1. | cartels-security |
| B3 | `crisis_cartel_dominance` after "Take it back" | The option does not write `cartel_dominance`; if the crisis flag stays set (the reviewer found no code that clears it) the record still reads dominance, "captured" corruption and both organisations "stronger". | `term-cartel-dominance`; `record.ts:101`, `:121`, `:161` | Ignore the crisis flag when `dominance_retaken` is set. | cartels-security |
| B4 | `tarev_outcome` during a war | `diplomacy-tarev-border` is gated `!crisis_cartel_war` and `term-cartel-war` has no Tarev beat, so the border question never plays. | `diplomacy-tarev-border`, `term-cartel-war` | Open the border scene during a war as the war's second beat. | cartels-security |
| B5 | `tarev_outcome` | Written and never read, though the scene promises the Ibira traders, the creditor at 7.1 and the epilogue. | `diplomacy-tarev-border`; `term-epilogue` | One epilogue line by outcome. | foreign-regional |
| B6 | `cartel_cases_late`, `cartel_order_names` | Never read. | `term-case-lists` (7.2), `resolveCaseLists` | Late files lower the bar by `caseHelp` (Salgado says so); the eleven names raise it (Kesht). | cartels-security |
| B7 | `cartel_retracted` | Never read. | — | No fix given. | cartels-security |
| B8 | `cartel_toll_refused` | Read by the war meter (+2) with no writer; stopping the toll writes `cartels_provoked`. | `content/crises.json`; the 4.1 toll in `p3-project-incident` | No fix given; the meter and the writer must name the same flag. | cartels-security |
| B9 | `cartel_war_response` | Police or army is heard only in the news; `term-dry-river:29` says the boats come "when the army says they can" after Lara chose the police. | `term-dry-river`, `region-ibira-landing` | Split the mayor's war line by the flag. | cartels-security |
| B10 | Palace chain after a truce | `cartels_provoked` stays true and `palace_incident_last` has no cartel gate, so they can try to kill her after a deal. | the three palace-chain links, `src/game/security.ts` | Add `cartel_war != 'truce' && !cartel_accommodation` to all three. | cartels-security |
| B11 | `files_guarantee` | The note says it is read at 7.2; no reader exists. | `term-families-close` (7.2) | Rosa has heard that a letter promises no officer will be named. | armed-forces-files |
| B12 | `curated_release` | The note says it hooks the 7.3 case; no reader exists. | `term-case` (7.3) | The missing pages are one of the case's sources. | armed-forces-files |
| B13 | `jaguars_trimmed` | Dead. | `institution-defense-report`, Guard beat (4.1) | The beat reads it (the same officers without the halberds). | armed-forces-files |
| B14 | `archive_reply`, `archive_search_reply`, `archive_military_release_held` | Dead. | `term-files-reckoning` opening (6.1) | One line each (Rosa's family meeting, the traceable replies, the held order), or delete them. | armed-forces-files |
| B15 | `accountant_buried` | The cost of burying the accountant was never built. | — | No fix given. | corruption |
| B16 | Gate of the 4.3 letter | It includes `corruption >= 1`, which holds on almost every route, so the gate is always open. | `p3-year-end` › `firm-letter` | Replaced by the giver's conditions under D1. | corruption |
| B17 | `business_pact`, `confidence_ignored` | No scene reads either. | `party-capital-chairs` (5.3) | The chairs read `business_pact` (Lucas cannot charge on taxes and says so); no fix given for `confidence_ignored`. | economy-market |
| B18 | `running_mate` | Set to `lucas` whatever `bond.lucas` is, and read nowhere. | `term-nomination`; `term-epilogue` | The nomination reads `bond.lucas`; the handover line reads `running_mate` ("Vice President-elect Belzens"). | economy-market, representation-parties |
| B19 | `labor_compact` | The 4.2 port table sets `compact_partner` only; the compact registers at 6.2, eleven turns after its mandate. | `region-ibicui-port-gate` › `exemption` | Signing writes `labor_compact = true`; `term-labor-compact` becomes the fallback. | economy-state |
| B20 | `candidate == 'cv'` | Read by nothing: no epilogue line, no power, no second-term seed. | `term-nomination`, `term-epilogue` | See D5. | economy-state, endings-reachability |
| B21 | `kaval_letter` | `term-late-services` reads `== 'held'`; nothing writes it, and `institution-school-term` has no cut face. | `institution-school-term` (5.2) | The scene always plays; its cut face writes the flag and offers the restore promise. | education-technology |
| B22 | `grad_student` | The student never appears at 5.2 (the 1.3 note promises her) and the epilogue does not read the flag. | `institution-school-term`, `term-epilogue` | One student line in each. | education-technology |
| B23 | `strawberry_trade_review` | "Investigate the dumping claim" leads only to a map note; Works never answers and no meter or gate counts it. | `diplomacy-strawberry-terms` › move beat | Works opens with the investigation's finding. | education-technology |
| B24 | `curriculum_answer = voluntary` | Nothing reads the voluntary hour; Pastor Baal never comes back and the epilogue is silent. | 8.2 endorsement, `term-epilogue` | The endorsement treats it as a half-kept promise; one epilogue line. | education-technology |
| B25 | `veldmoor_terms` | The Veldmoor hub option is gated on the flag being set, which is also true after "declined". | `term-project-second` | Defect stated only; gate on acceptance. | education-technology |
| B26 | History syllabus | Once `curriculum_answer` is set, the National Front's syllabus deal (option 4) is never put to Kaval. | `party-nf-terms` (6.3), curriculum section | Reopen the curriculum section if the deal is made later. | education-technology |
| B27 | `market_access_reply` | No reader. | — | No fix given. | education-technology |
| B28 | Basic-schools epilogue line | Hidden whenever a hub or Strawberry line prints. | `term-epilogue` | Make it independent. | education-technology |
| B29 | `resignation_reason` | Written in both resignation scenes, read nowhere; the delegation route plays Salgado's hearing line. | `term-epilogue` opening | Mertens or the Senate clerk for `delegation`, Salgado for `hearing`. | endings-reachability |
| B30 | Withdrawn Capital Party ticket | Two false lines: Lucas "gone back to his party" while he may be president-elect, and "The Popular Movement ran its own name against you" when it fielded nobody. `thirdCandidate` drops the filed Movement candidate. | `term-epilogue`; `thirdCandidate` in `src/game/election.ts`; `term-campaign` › `withdrawn` | Gate both on `!flag.withdrawn`; the rest follows D3. | endings-reachability, mechanics-election, representation-parties |
| B31 | Survived crises | No epilogue line for `authority_survived`, `delegation_answer`, `palace_incident_outcome`, `crisis_nf_mobilization`, `crisis_faith_unrest`, `strait_crisis_resolved`. | `term-epilogue` | One line each. | endings-reachability |
| B32 | `tests/routes/endings.test.ts` | Asserts the Strait crisis, never `term_ending == 'war'`. | the test | Assert the war on the deliberate route. | endings-reachability |
| B33 | `strait_outcome` | Nothing writes it though `record.ts` and the 5.3 note depend on it; the scene has two choices and mediation always works (Vassel's relation is a constant 1). | `term-strait-crisis` | Each choice writes it; see D8. | foreign-regional, endings-reachability |
| B34 | `veldmoor_condition`, `veldmoor_member` | The first is never read, the second has no writer; the 7.3 accession has no Veldmoor block, and the academy has no closing line. | `diplomacy-vassel-accession` (7.3) | A Veldmoor block writes `veldmoor_member` if the condition was kept; otherwise the envoy declines and names the decision. | foreign-regional, education-technology |
| B35 | `arenza_commission_reply`, `arenza_terms = revision`, `vassel_port_instruction` | Read by nobody. | `term-story.ts:162`, `term-strait-crisis` | Weight the Arenza roll by the first two; `vassel_port_instruction` allows the rerouted choice. | foreign-regional |
| B36 | Strait war warning | Only the tension face at 5.3 warns, and Defense high can push the relation to −7 after that turn. | Strait crisis and verification | Gate the war on the standoff choice. | foreign-regional |
| B37 | `foreignMoney()` | Ignores `pryce_bargain`, the berth and limited cooperation with both powers; the balance path is read as `limited`. | `src/game/record.ts:53` | A president who dealt with both powers is `balanced`. | great-powers-debt |
| B38 | "Both powers" at 5.3 | Hidden whenever Lara bargained with Pryce and gave Zharan the berth, even when both relations are good. | `term-project-second`, option 5 | Hide it only when she used leverage on both and a relation is below 3. | great-powers-debt |
| B39 | Two spoken promises | Sadrah says Zharan's 5.1 rate depends on the port answer and Pryce says the bargain buys "a lower charge"; the engine uses a flat saving. | `applyDebtSecond()`, `src/game/chapter-five.ts:74` | Saving by the 4.3 answer and a small rate relief (M21). | great-powers-debt |
| B40 | Federation loan gate | Its condition is no Zharani firm in Ibira or the ports, yet it stays open after a thirty-year lease at Katanaí. | `term-debt-second` (5.1) | Hide it while `zharan_port == 'lease'`, with one line from Aroun. | great-powers-debt |
| B41 | `ore_on_rail` | Only the buyer desk's reopen check reads it; the cartel toll still cuts Ibira's yield, so "takes it off the cartels' river" is false. | `src/game/security.ts:43`; `term-export-order` | Skip the toll cut when `ore_on_rail == 'rail'` and add a small Ibira export bonus. | great-projects |
| B42 | `hub_ore_share` | Never read. | — | No fix given. | great-projects |
| B43 | `zharan_trade` | Pays one-time effects only; `submission()` does not count it. | `src/game/election.ts` | Count it with M20. | great-projects |
| B44 | `ibira_consent_breach` | No reader, though the note in `term-award-1-1` says the 4.1 incident uses it. | `p3-project-incident`, mine branch; `term-campaign-ibira` | Tuyú's councils stop the road; the Ibira stop reads it. | great-projects |
| B45 | `water_keys` | The cisterns' keys never come back. | `term-campaign-mognagna`; epilogue Mognagna line | The well-keeper or the estate's agent speaks. | great-projects |
| B46 | `project_delayed_r2`, `hub_supplier`, `legacy.project<id>` | Written and never read. | — | No fix given (the handoff lists the first as left out). | great-projects |
| B47 | `coronel_pact` | The title report, Arruda and the epilogue read it; nothing writes it and the Coronel never appears. | `region-mognagna-land-register` (6.3) | Add the fourth option ("leave his estate out of the docket; take his trucks"), with Porper present. | labour-movements |
| B48 | `marco_released` | Releasing all forty-one does not write the amnesty; Marco then says "nine days in the lock-up". | `p3-crisis-strikes` › force; port table `charges`; kitchen `arrested` | The release writes `strike_amnesty = true`; `charges` skips when `marco_released`. | labour-movements |
| B49 | `tapira_bailout` | Read only by news and readables. | `region-tapira-planting-estimate` (7.2), `term-campaign-tapira` | The representative's opening reads it; one worker line at the stop. | labour-movements |
| B50 | OPP "a ministry, later" on the budget bill | Paid twice: 30 FC at the vote and `bench_debt.opp = ministry`. | budget vote (2.2) | Remove the 30 FC; collect once at 6.2. | mechanics-budget |
| B51 | `bench_debt.<party> = 'appeal'` | A 1 PT personal appeal and the independents' swing post are billed as debts; breaking the list costs the OPP −4 with no promise made (against canon §49). | `src/game/politics.ts:351-356`; `party-coalition-calendar` (6.2) | Do not record appeals. | representation-parties |
| B52 | Commencement | A package passed at 4.1 takes effect at 4.2 and is announced at 5.1; one passed at the 5.2 second reading never gets a commencement scene. | `term-constitution-commencement`, `term-lessa-return` | See T19; the two reviewers' fixes differ slightly. | mechanics-pec, representation-parties |
| B53 | `transfer_safeguard`, `constitution.seats_applied` | The governors' question at commencement is never answered; no campaign stop reads either flag. | `term-campaign-tapira`, `-ibira`, `-mognagna` | One line each. | mechanics-pec |
| B54 | `lessa_unanswered` | No reader. | `term-campaign-ibicui` | Lessa's line. | mechanics-pec, representation-parties |
| B55 | `lucas-word` | Shows after one vote per state is on the paper, though his offer is "if the count stays as it is". | `term-lessa-return` (5.2) | Gate on `!flag.pec_electoral_proposed`. | mechanics-pec |
| B56 | Dead lines | They assume a Lessa motion that is not by GDP, which can no longer happen. | `term-final-address.md:69`, `term-epilogue.md:195` | Remove. | mechanics-pec |
| B57 | `nf_course` | Written by three scenes; no `nf_line` is computed and nothing reads it. | `term-story`, `term-forum` opening, epilogue Front block | Derive `nf_line` once at 8.1; one forum line and two epilogue lines. | nationalism-identity |
| B58 | `nf_meeting_missed` | Read by `term-nf-rally`, never written. | `p2-files` › `invitation` (3.3) | Write it at the end of 3.3 when Kesht passed on the invitation and the meeting was not held. | nationalism-identity |
| B59 | `rival.solano.charge = order` | Written by the 3.2 refusal, but its forum line is about police at his meetings. | `party-nf-solano`, `term-forum` | The refusal writes `refused` with its own forum line; only policing writes `order`. | nationalism-identity |
| B60 | "Leave the page with Caio" | Daur promises "the same page in March", but the scene's window closes with chapter 6. | `party-nf-terms` (6.3) | Widen to 7.1 while `nf_channel` is `open` or `tekoku`, or set `nf_channel = declined` and change the line. | nationalism-identity |
| B61 | `lucas_favour` | Tested as set, so the funeral letter thanks her for "the physician he sent" after she declined. | `personal-celia-farewell:61` | Test `== 'accepted'`. | personal-arc |
| B62 | Celia's roll | Ignores `celia_private_care_paid` and `lucas_favour == 'accepted'`. | `celiaRisk`, `src/game/celia.ts` | −1 for each. | personal-arc |
| B63 | `personal-celia-call` | Hidden at PT 0 and both answers cost 1 PT, against "personal scenes cost no PT to watch". | the scene (5.1) | Drop `PT >= 1`; add a free "Just to say hello". | personal-arc |
| B64 | `brother_permit` | The note promises the Ledger at 7.1 and a Voice or Clarion item from chapter 4; only the 7.2 lunch reads it. | news, 4.x | One Voice or Clarion item for `== 'asked'`. | personal-arc |
| B65 | `pulpit_tour` | Read only by a readable; the endorsement gate skips the pulpit path though Baal's notes say Durres "returns at the endorsement". | `party-fff-endorsement` (8.2) | Widen the gate to `pulpit_tour || muul_bridge`; Durres is in the room. | religion |
| B66 | `centre_grant_request`, `church_donations_scope`, `muul_bridge_possible`, `pastor_photo_refused`, `fff_deal = donations` | Dead (the notes claim 7.1 collects `costed`; nothing does). | — | `fff_deal` enters `faithAllied` under D4; no fix given for the others. | religion |
| B67 | `vigil_response` | Read only by the donations clause. | `term-epilogue` | One line for a cleared vigil. | religion |
| B68 | Communion opinion | Written five times, read nowhere. | `term-campaign-mognagna` | Therecio's vicar or a parish line reads it with `holy_visit` and `communion_kitchens`. | religion |
| B69 | Epilogue default faith line | "No church was given state money…" shows when parish kitchens run on municipal money, church kitchens were freed of fees, or a day of prayer was added. | `term-epilogue` | Fix the gate. | religion |
| B70 | `opinion.pm >= 3` on a Capital Party run | The Movement that runs Avros against her still counts as her blocking minority at the hearing and among the coup supports. | `term-hearing-finding.md:24`, `term-civilian-authority.md:33` | `[pm opinion -3]` on the filing (T31). | representation-parties |
| B71 | `impasse_outcome = 8` | No reader; the note names `party-capital-chairs`, which does not read it. | `party-capital-chairs` (5.3) | Build the reader. | representation-parties |
| B72 | `lucas_tempered` | The note promises the forum and the epilogue; neither reads it. | `term-forum`, green room | Lucas does not raise the count charge if he tempered his bench. | representation-parties |
| B73 | `opp_ministry_honoured`, `reform_stance_public`, `decentralisation_seed`, `swing_senator.*` | Unread. | — | No fix given; the reviewer accepts `swing_senator.*` as a minor bench. | representation-parties |
| B74 | `ca_terms = education` | Never checked against the Education tier. | — | No fix given. | representation-parties |
| B75 | `BUCKET_OF` | Has no `movement` entry, so a state decided by the grievance prints as `none`. | `tests/routes/election-fairness.test.ts` | Add it. | mechanics-election |

## 3. Fixes that tie things together

### Chapters 1–3
- T1. `p2-files` (3.3): Kesht says that Solano was never met, so the meter's never-met term comes from a person (with B58). nationalism-identity.
- T2. `party-veldra-envelopes`: widen the gate to `crisis_nf_mobilization || compass.IDEN <= -3`, so the St. Veldra question reaches a president who did not take Livia's civic route. nationalism-identity.

### Chapter 4
- T3. `institution-defense-report` (4.1): Cazal is the chief who speaks at the lunch, and Voss names him once in the quiet face, so he is in a room before he asks at 6.2. armed-forces-files.
- T4. `term-results` or a Voice item (4.1): Sena says "the housing ends this season" two turns before the lever expires. labour-movements.
- T5. `region-ibicui-port-gate` (4.2): the compact is signed at the port table and lives three years before the 7.2 contractor case, Keln's call and the strike meter read it (B19). economy-state.
- T6. `p3-crisis-avros`: one line when `lara_offer == 'accepted'`; Salgado's bank records include the transfer, so lifting immunity risks her own file (only under D1 Option A). corruption.
- T7. Commencement in the turn the package takes effect, with Livia naming the party seat changes aloud (B52). mechanics-pec.

### Chapter 5
- T8. `term-cartel-war`: the Tarev border scene becomes the war's second beat, so the seven war turns have a person between 5.1 and 7.2 (B4, B9). cartels-security.
- T9. `institution-school-term` (5.2): always plays, ties the ignore stance to Kaval's 7.2 return, and shows the student (B21, B22). education-technology.
- T10. `term-lessa-return` (5.2): Lucas gets one line on every route, read from `rival.lucas.charge`; when the package passes here, Livia names what commences next turn and how the count changes. mechanics-pec, representation-parties.
- T11. `party-capital-chairs` (5.3): it ends with Lucas's ask for the ticket, writing `bond.lucas`, so the running mate of 8.1 has an earlier beat (B17, B18, B71). economy-market, representation-parties. The pacing reviewer wants this scene folded into the financing hub of `term-project-second`; the beats can move with it.
- T12. Fold chapter 5's notices into sittings that already hold the same people (list in M3). pacing-quiet-government.

### Chapter 6
- T13. `term-files-reckoning` › `own-file` (6.1): one Salgado line keyed to `files_outcome` joins the army's file to her own ("This morning you asked the officers to accept a file. This one is yours."). armed-forces-files.
- T14. `term-barracks-warning` › `end` and the mandate twin: when `barracks_answer` is unset, Voss says on the stairs that hearing a general is not an answer; the same with the acting minister. The numbers stay. armed-forces-files.
- T15. `party-coalition-calendar` (6.2): each owed bench names the bill its debt came from (`bench_debt_bill.<party>`, written in `politics.ts:352`), so 6.2 links back to the 4.1 bench round. mechanics-pec.
- T16. `party-coalition-calendar` › `departure`: Dara's reason reads the seat schedule ("Mognagna's party has one of its nine seats for me" under output; "one of Mognagna's five new seats" under population). representation-parties.
- T17. `personal-marco-kitchen` (6.3): add `port_settlement == 'wage_floor' || control.port_authority == 'private'` to the cool "ten minutes" opening, so a market president is not greeted warmly. labour-movements.
- T18. `diplomacy-strawberry-terms` › move beat: the offer comes from a Moreyan firm, or from the dumping Arennian or Zharani brand after an open market, joining the dumping claim to the brain drain (B23, N3). education-technology.
- T19. Commencement placement. Mechanics-pec: play the lines in the turn of effect. Representation-parties: one Livia line at 5.2, without moving the scene. Pacing: open the scene inside `term-lessa-return`. These are compatible if the scene becomes a block that plays wherever the package takes effect.

### Chapters 7–8
- T20. `term-record-review` (7.1) and `term-late-services` (7.2): Dara or the acting minister names the hours cut in Mognagna and Ibira when `lean_state` is set. economy-market.
- T21. `term-record-review` (7.1): name the meters that came close ("the vigils grew") and who noticed, so unfired warnings feed the campaign. pacing-quiet-government.
- T22. `term-katanai-terms` (7.2): Brandt's opening reads the Mondrath fees, the review date, Vassel's evening calls and `strait_outcome`. foreign-regional.
- T23. `term-families-close` (7.2) and `term-case` (7.3) read the 6.1 files outcome (B11, B12). armed-forces-files.
- T24. Campaign stops answer earlier decisions: seats and the transfer safeguard (B53), Lessa at Ibicuí (B54), the cisterns' keys and the Communion at Mognagna (B45, B68), Tuyú's consent at Ibira (B44), the Tapira crews (B49). mechanics-pec, representation-parties, great-projects, religion, labour-movements. Mognagna receives three of these; they should be single conditional lines in the existing stop.
- T25. `term-campaign-ibicui` and a Voice item at 8.1 (`candidate == 'cp'`): Sena says whom the Confederation backs: Avros, unless the port deal was signed and `marco_bond == 'held'`. labour-movements.
- T26. `term-nomination`: Lucas comes onto the ticket warm or with a condition by `bond.lucas`; Mertens gets his line (D2). economy-market, representation-parties.
- T27. `term-forum` (8.2): Solano's line by `nf_line` and the `refused` charge (B57, B59); Lucas drops the count charge if `lucas_tempered` (B72); on careless lines Lucas's charge reads arrears and "nothing was built". nationalism-identity, representation-parties, economy-market.
- T28. `term-campaign`: one aide line from a runoff read (`record.runoff_read`, `record.runoff_rival`, from the existing `decideElection`). mechanics-election.
- T29. `term-election` and `term-runoff`: one line per lost-state reason (`fit`, `home`, `col`; `ticket` on a Capital Party run; `arrears` after M30). mechanics-election.
- T30. `term-epilogue`: one closing line about the kind of country, with `legacy.course`; reword the "open" personal line ("You leave these four years without having become one thing") so the median path does not read as a failure (D5). endings-reachability.
- T31. `term-nomination`, "File the Capital Party papers": `[pm opinion -3]` and `[-1 ECON]`, so the Movement's bench is an opposition bench through rules that already exist (B70). representation-parties.
- T32. `term-epilogue` 525–533: move the course sentence into Amanda's last folder, as what she wrote down (N19). personal-arc. T30 adds a closing line in the narrator's voice; it should name the country and not Lara's motives, or the two fixes work against each other.
- T33. `term-final-address`: a line for the population seat schedule. mechanics-pec.

### Whole term
- T34. One visit per region per chapter from 5 to 7, so each region's story is read in one place. pacing-quiet-government.
- T35. Compass marks where decisions carry none: own-file and press choices on STRUCT (folding the department and calling the owner toward executive control; cooperating, answering with the record and lifting immunity the other way); `term-files-reckoning` marks FORCE on the own-file beat, where it does not belong. corruption. Filings at the second reading use `pec_marked.*`, and one vote per state gets −1 STRUCT. mechanics-pec.
- T36. `record.*` describes no funded tier: the address and the epilogue read single programme flags, and `record.social` names none. mechanics-budget (stated as a thin link; no fix given).

## 4. Balance and measurement

- M1. **"An ignored Front reaches the square" does not hold on the quiet route** (pacing-quiet-government). Measured: skipping Solano leaves the Front's meter at 1.9 of 8; skipping every optional scene leaves it at 0.89. The square comes only with deference to the powers and nothing done for Tekoku; a passed package that gives Tekoku revenue retention or state authority takes 3 off the meter. Nationalism-identity says "with the +2.5 the rally usually fires", and the handoff says a quiet government sits at 0.7 of the threshold. The three statements do not agree; see D6.
- M2. Mobilization meter weights: never met +2.5, refused +1. Raise refused to +2 and keep never met at +2.5; signal at 0.6 through Kesht. nationalism-identity.
- M3. Scenes per turn for a player who opens everything (pacing-quiet-government): 5.1 has 6 (quiet) to 9 (state); 5.2 has 6–8; 5.3 has 5–7; 6.2 has 6–8; 4.2 has 7 and 3.1–3.3 have 6–7 ("those turns hold up"); 6.1 has 3 and 8.1 has 2 (acceptable). Folds proposed: `fiscal-revised-estimate` into `term-debt-second`; `term-constitution-commencement` into `term-lessa-return`; late mandates stay in the green folder; `region-ibicui-port-rota` becomes news; `region-mognagna-relocation` and `-route` become one water visit; `party-capital-chairs` becomes Lucas's part of `term-project-second`; `region-mognagna-arrivals` moves into the 6.3 land register, `region-tekoku-library` into `term-tekoku-results` (7.1), and `region-mognagna-coast` becomes optional. Chapter 5 asks three questions; the folds leave build or sell as its spine.
- M4. Mognagna has seven scenes from 5.2 to 7.3, and `region-mognagna-route-notice` was never folded into the title report. Amanda has four scenes in three turns: fold `personal-amanda-office` into the crossroads. pacing-quiet-government.
- M5. Quiet-government crises (pacing-quiet-government): the quiet route fires none; the minimal quiet player gets only the port strike at 4.3. The faith meter sits at 0.85 of its threshold, brain drain at 0.77–0.92, the strike at 0.78; the player reads both warning notes for several of these and none fires.
- M6. Strike lever: `leverTurns: 4` expires a 3.1 lever at the end of 4.2, while the port table is offered "4.2 to 5.1"; the strike signal is once-only and skipped when the meter jumps past it. Set `leverTurns` to 5 (with T4). labour-movements.
- M7. Barracks meter (armed-forces-files): a quiet route sits near 2–3 and is never warned; a cut Defense alone reaches about 5. Opening the files at 6.1 adds +3 and +1 for Voss gone and loses Voss's −1.5, reaching about 6.5 as Lara loses delegation and loyal Voss; she then needs three of the five supports still possible. The reviewer keeps the numbers (T14).
- M8. Cartel war (cartels-security): about seven turns with the army is acceptable; with police and courts it is never won. The palace chain stops once cartel capacity falls below 60 (fine); the truce gate is B10.
- M9. Corruption probes: accepting the 4.3 letter and the default "no comment" leads to removal (PM 6.6, OPP 1.1, no blocking minority); burying it needs `domestic_monitoring` or Capital Party opinion ≥ 2. Quiet amendments with the Avros bargain and no department end in an ordinary defeat (corruption 3). The department was not formed on the default budget, so the own-file branch was not exercised naturally. "10.0 a year" and "eight thousand" are writer figures. corruption.
- M10. Careless lines at the ballot (economy-market): state companies with a tax cut builds no project, carries 254 in arrears and wins round 1 with 60%; concessions with a tax rise and borrowing wins with 71%, the best of any line. The reviewer gives the arrears tilt cap as 4; mechanics-election gives Lucas's tilt cap as 5. See D9.
- M11. The measured market route (+96.9%) uses `calm` (state-paid meals at 3.1, the federal emergency programme). Replace with `p3-marco` "let the operators pay" and "state funds first"; assert GDP in 85–110 and no strike. At 4.3 the market line shows living conditions −0.6 against +5.3 on the state line. economy-market.
- M12. The measured market line keeps the Popular Movement ticket (66%), so the Capital Party ticket's 50% is not tested on a coherent market line. economy-market.
- M13. State line (economy-state): living conditions +18.8 against +18.2 on the middle line; cash at 7.3 is 106 against 217. `TUNING.control.service.col.state` is `{ rich: 0, poor: 0 }`; change to about `{ rich: 0.5, poor: 2 }` while the tier is regular or above. The measured "state" route builds the railway and the mine, has no compact and gives free meals at 3.1. Add two routes, welfare (sanitation then water, compact, PM ticket) and Vanguard (the same on the CV ticket). Pass: state leads middle by at least 3 points of living conditions, GDP 25–35%, both routes reach an ending.
- M14. Endings in 40 random walks, seeds 200–239 (endings-reachability): retirement 18, resignation at the hearing 9, removal 5, coup 5, fatal attempt 3, resignation to the delegation on seed 210, Strait war 0, Tekoku separation 0 (covered by `tekoku.test.ts`). Calibration: good 24/24; regular, coalition and hidden corruption 8/12 each; cvStrong 4/8, cv and cvCuts 0/8; cp 4/8; the Capital Party ticket with the inherited budget loses 4/8 to the Movement; austerity wins 12/12 at 59–60% (it lost 12/12 before); cuts lose 12/12 (8 to Lucas, 4 to Solano); scandal wins 1/12.
- M15. Strait war (endings-reachability): mediation succeeds whenever `relation.vassel >= 0 || mondrath_reply == 3`; war needs "verify", Mondrath relation ≤ −7 and aggressiveness ≥ 6. See D8.
- M16. Strait meter (foreign-regional): a threshold of about 5 with signals at 0.3 and 0.6, built from sixteen existing inputs; the weight table is in the foreign-regional dossier. The Arenza election is still `storyRoll < 0.5`; weight it by `arenza_terms`, `arenza_commission_reply`, `arenza_lead_claimed` and the relation.
- M17. A Tarev stance taken at the 6.1 landing can come after the crisis window opens at 5.3 ("tolerable"). foreign-regional.
- M18. Election, Capital Party race (mechanics-election). Inherited budget: first round 39 / 32 / 29 (Lara / Movement / Solano), runoff against the Movement at 45–46%, the Movement wins. Services budget: 50 / 23 / 27, Lara wins in round 1. The compass blend gains her 1 to 3 points in Tekoku, Ibicuí and Ibira and costs 6 to 10 in Mognagna and Tapira; without it the inherited record wins with 52%. The same record on a Movement run wins (57% against Lucas). Withdrawal after filing: Lucas 61–62%.
- M19. The Movement's grievance is a constant at its cap of 3 on every measured Capital Party run; at 0 the inherited routes win (55%). Compute it from Avros's forum lines: market measures (cap 2), +1 for the bench's debt broken, +1 for `avros_outcome == 2`, −1 for debts honoured, cap 3. mechanics-election.
- M20. Foreign record at the ballot. `submissionParts()` (`src/game/election.ts:318`) reads only the 3.1 tones, the deferral and the Zharani rail and mine items; the Federation side reaches at most 3 degrees, all from chapters 2–3. Both great-powers-debt and mechanics-election list the missing concessions, with differences: the creditor is +2 (great-powers-debt, `debt_creditor`) or +1 (mechanics-election, `debt_second`); `tech_partner` +1 and `fund_privatisation` +1 appear only in great-powers-debt; `creditor_answer == 'granted'` +1 and the −1 for each refusal appear only in mechanics-election. Agreed: ore concession +2 Federation, lease +2 Zharan, conceding to Pryce +1, full security cooperation +1 per side, bargain and berth 0. Mechanics-election adds: floor each power separately (`max(0, federation) + max(0, zharan)`), and let net defiance take up to 1.5 off Solano's foreign term (range −1.5..+3). Great-powers-debt adds: drop the `debt_creditor` and `security_coop` terms from `nf_mobilization` to avoid a double count, and check `dependentFrom: 7`. Great-projects adds `zharan_trade` (B43).
- M21. Second debt decision: Zharan's saving by the 4.3 answer (lease 0.6, berth 0.5, refused 0.35) and a small rate relief on the Fund rollover when `pryce_bargain` is set. great-powers-debt.
- M22. Election read and fairness (mechanics-election): the 8.1 read matches the first-round leader in 125 of 125 states and 91 of 91 called states; nothing reads the second round (the inherited Capital Party record leads round 1 and loses the runoff 45–55 unwarned). In the fairness table the closest state is decided by "standing" in 16 of 26 rows; on Capital Party routes three of five states are lost with `fit` or `home` and no line. Coherent governments win 15 of 17, careless lose 6 of 9; the campaign decides 4 of 25.
- M23. Fairness cases (mechanics-election): G5 is third with 28% because the fixture is stale (the reform no longer passes); G13 nationalist is third with 30% because `submission()` floors at 0 (unfair; M20 repairs it); G17 wins round 1 with 53% on growth +40% and living conditions +11.6 while arrears of 338 give Lucas only his cap of 5 (unfair); G14 wins 62% because the route neglects nobody in the numbers (fixture name); G16 wins 59% (acceptable); G12 wins 53% (D7). Repair for G17: arrears at −1 per 100 in Lara's `national` term (cap ±2), with an `arrears` reason line.
- M24. Rerun order after M19, M20 and M23: `election-fairness` (coherent ≥ 15/17, careless lose ≥ 7/9); `election-calibration` with `CALIBRATE=1` once, including the Capital Party family (40–60%) and the submission family; the Capital Party withdrawal route, which no test plays; the forum and lectern routes in `election-read.test.ts`. mechanics-election.
- M25. Bench list at 6.2: a flat 8.0 whatever is owed, against 200–300 unspent, so honouring is never a decision. Mechanics-budget: weight it with `DEBT_WEIGHT`, about 2.0 per appeal plus 4.0 per deal, money or ministry step (roughly 6.0 to 20.0), half through the district offices. Representation-parties: appeals should not be debts at all (B51), and the price should follow the heaviest debt. The two differ on whether an appeal costs anything.
- M26. Spare cash (mechanics-budget, not measured this round): the 5.1 and 6.2 allocations cannot use it. Make `TUNING.budget.windowHeadroom` add up (+5.0 at 5.1, +10.0 at 6.2), read `midterm_budget_reserved`, and give "What the Treasury Kept" at 7.1 a push option of about 120.0 from 250 in cash. Aim: quiet and middle lines end under about 100 unspent. Needs a rerun of `economy-shape`.
- M27. Writers' figures, judged by ratio and not measured (mechanics-budget): the thirty-year lease at 25.0 is sane (20 to 30); the port table's 12.0 and 6.0 are sane; Cazal's 6.0 is sane; the bench list's 8.0 is the one to change. The Fund's ceiling is coherent.
- M28. Great Projects (great-projects): a concession pays the state at signature, so a project is free for a market player; round-two prices have the river second cheapest though canon calls it the most expensive (deferred knowingly); rare-earth output does not depend on Ibira's stability, against `DECISIONS.md`.
- M29. Package (mechanics-pec): the +4 Capital Party opinion from Lucas's beat can open the nomination gate (`opinion.cp >= 4`), against "they move no vote" (unmeasured). Party seat changes under population (PM +3, CP −3) are never said aloud. The population schedule moves no compass axis.
- M30. Faith and Family Front opinion starts at −2 and reaches 0 by chapter 3 through personal choices alone (religion; see D4). The education tariff still raises the national trade tax, waiting for the joint tuning pass (education-technology).
- M31. Lara's published stance moves the St. Veldra council roll by only ±0.1 (`term-story.ts:102`). nationalism-identity.

## 5. Naming and canon errors

- N1. **The old firm.** Lara never had one (`NARRATIVE-CANON.md` "13–14": prosecutor, legal-aid NGO, senator). Texts that assume it: `p3-year-end` › `firm-letter`; `personal-declaration` › `holdings` ("buy back your partnership share"); `term-record-review:192`; `term-hearing-finding:22`; the `personal-amanda-crossroads` note; `term-epilogue:623` ("the buyer's payment"). The personal-arc reviewer also lists `term-files-reckoning:155`; the corruption reviewer calls that line neutral. corruption, personal-arc.
- N2. **"The Front".** It means both the Faith and Family Front and the National Front in player-facing text. Keep it for the National Front and write "Faith and Family" at `term-crisis-vigil:21`, `term-campaign:35`, `term-epilogue:359` and `:361` (line 355 is the National Front), `term-record-review:150` (heading) and `p1-panorama:145`, which teaches "the Front is its party". `term-files-reckoning:67` uses it for the National Front. religion. The Communion is a third body, and its faction's opinion is read nowhere (B68).
- N3. Works's offer to move comes from Veldmoor (`diplomacy-strawberry-terms`). In canon the drain goes to Veldra and Moreya (`tekoku.md`), and Veldmoor is the standards partner (canon §40). education-technology.
- N4. `term-cartel-truce` says "the arrests in April" and the "three names of April"; Kesht's meeting is 2.1, on 4 March. cartels-security.
- N5. `term-case-lists` has the names and folders from "the first night" and Kesht saying "you told me on the first night to leave them alone"; at 1.1 Livia gave the briefing and the names came at 2.1. cartels-security.
- N6. `term-cartel-war` is located `upper-ibira` but plays as a capital meeting (`president-office`). cartels-security.
- N7. `term-barracks-warning` and the mandate section: Cazal says "6.0 to the ministry", a bare number in player text. armed-forces-files.
- N8. The `term-families-close` note says the petition was "received at 3.3"; it was received at 1.2. armed-forces-files.
- N9. The barracks warning text is duplicated in two files (a drift risk, not a bug). armed-forces-files.
- N10. `party-fff-baal`: the tour starts "in St. Veldra", which is in Ibicuí, but the tour is Tapira and Mognagna; its notes date the endorsement 8.1, and it is 8.2. religion.
- N11. Elom Durres has no entry in `content/characters.json`. religion.
- N12. `_HANDOFF.md` §7 item 3 says the Solano threshold is "−3 or lower"; `record.ts` uses 0. religion.
- N13. Mertens says Tekoku "keeps nineteen" under GDP; it goes from 20 to 19. mechanics-pec.
- N14. `term-debt-second` is titled "Five Ways to Owe" and offers eight; the note in `term-debt.md` still calls the Fund's ceiling "reader still to build" and the second decision "planned". mechanics-budget.
- N15. `p3-crisis-impasse` still says "Congress", "In October" and "your deputies". representation-parties.
- N16. Mondrath's ruler is "the Archduke" in 11 content files and "the Duke" in the Mondrath GDD; to confirm with the author. nationalism-identity.
- N17. `term-strait-crisis` is spoken by an unnamed "Foreign Minister"; it should be Aroun. foreign-regional.
- N18. Invented personal details of Solano and Lucas (D10). nationalism-identity, personal-arc.
- N19. `term-epilogue:527–533`: the course sentences (for example "bent the rules where it served you") are a narrator's verdict on Lara's motives, against canon's direction not to impose motives or moral labels. personal-arc.
- N20. Lara's father, brother and sister speak without character entries (acceptable under canon "10–12"). personal-arc.

## 6. Proposed and not recommended

- A third Great Project slot (`project3`, `great_project3`, a new shared scene `term-award-extra`). great-projects. The author asked for extra picks for a min-max player, so this is deferred, not refused: it adds a scene and extends five engine loops, and the min-max line already reaches +114% without it.
- A mine-and-hub combination bonus and a buyer section for the river. great-projects. Each adds a mechanic; the mine with the railway (B41) is the combination the reviewer wants felt first.
- The sixteen-input Strait meter. foreign-regional. The gated choices of D8 already make each outcome return a decision; the meter can wait for the balance pass.
- A market face for the personal offer (the buyer's success fee writing `lara_benefit` in `term-katanai-terms`). corruption, marked optional. It is a second door to a road that needs its first door fixed.
- The cost of burying the accountant (`accountant_buried`). corruption. Noted as unbuilt with no proposal; D1's press gate already gives burial a price.
- The Ballistics twelve-turn milestone. education-technology. Noted as unbuilt; nothing else depends on it.
- `pastor_mandate_seeded`. religion. Noted as never built; the Front's path is already complete for every stance.
- A permanent port pay scale charged 1.0 a turn like project upkeep. mechanics-budget ("could add"). It is a new running cost on a figure the reviewer calls sane.
- An optional Avros or bench-clerk line in `term-forum` about the bench sitting with the opposition. representation-parties. T31 and T25 already carry it.
- A coherence rule punishing mixed ownership and taxes. Not proposed this round (the handoff left it out); listed because D9 could reopen it. The arrears term should be tried first.

## 7. Suggested order of work

1. **Cartel record and war.** B1, B2, B3, B4, B8, B9, B10, B6, B7; T8; M8; N4, N5, N6.
2. **One-line flag bugs.** B48, B58, B61, B62, B63, B25, B55, B56, B75, B13, B28, B69; M6 with T4.
3. **Bench debts at 6.2.** B50, B51; M25; T15, T16; B73, B74.
4. **Files and the barracks.** B11, B12, B14; T3, T13, T14, T23; M7; N7, N8, N9.
5. **Capital Party ticket and nomination** (after D2, D3). B18, B30, B70, B72; T11, T25, T26, T31; B17, B71.
6. **Epilogue and address pass** (after D5). B20, B22, B29, B31, B67; T30, T32, T33; N19.
7. **The 4.3 offer and the personal arc** (after D1). N1, B15, B16, B64; T6; M9; T35 (corruption marks); N20.
8. **Faith, the National Front and names** (after D4, D6). B65, B66, B68, B24, B26, B57, B59, B60; T1, T2, T27; M2; N2, N10, N11, N12; N18 (after D10).
9. **Foreign endpoints** (after D8). B33, B34, B35, B36, B5, B32; T22; B23, B27 and T18; M15, M17; N3, N16, N17.
10. **Package, second reading and chapter 5 folds.** B52, B53, B54; T7, T10, T19, T12; M3, M4; B21 and T9; N13, N14, N15; T35 (second-reading marks).
11. **Labour, projects and campaign readers.** B19 and T5; B47, B49, T17; B41, B42, B44, B45, B46; T20, T24; B37, B38, B39, B40, M21.
12. **Balance pass with reruns** (after D7, D9). M18, M19, M20 with B43, M22, M23, M24; T28, T29; M10, M14; M11, M12, M13; M26, M27; M1, M5 and T21; M16, M28, M29, M30, M31; T34, T36.
