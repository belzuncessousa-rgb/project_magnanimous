# Proposal index: specialist arc dossiers, consolidated

> **Notice (3 December 2026).** The scene lists in the arc dossiers, in `_PROPOSAL-INDEX.md` and in `_MERGED-PROPOSAL.md` predate the revision pass (`_REVISION.md`).
> Nineteen scenes named in them were deleted and 35 now play inside another scene's meeting (`follows:`).
> The list of deleted scenes is kept in `_STATUS.md`, section "After the revision pass".

Generated on 2026-11-30 from the sixteen dossiers in `docs/story/arcs/`: `armed-forces-files.md`, `cartels-security.md`, `corruption.md`, `economy-market.md`, `economy-state.md`, `education-technology.md`, `endings-reachability.md`, `foreign-regional.md`, `great-powers-debt.md`, `great-projects.md`, `labour-movements.md`, `nationalism-identity.md`, `pacing-quiet-government.md`, `personal-arc.md`, `religion.md`, `representation-parties.md`.

Method. Every dossier was read in full and its gaps, skeleton, balance, cross-dependency and open-question sections were extracted row by row (the two economy dossiers order these as sensitivity, thin spots, proposals, cross-dependencies, open questions). Ids, slots, flags and conditions are copied from the dossiers; where a dossier gives no value the cell says `n/s`. The dossier named in each row is the source. Parts A, B, C2, D, F2 and G are extraction. Part E, the conflict tables C1 and F1, the de-duplication in D1 and the estimates in H2 are this index's own reading. Calendar slots and existing casts come from `content/chapters.json` and the scene frontmatter.

Counts: 69 NEW scenes; 233 change rows on 138 existing scenes; 254 engine and data rows; 271 defect rows before de-duplication; 248 flag rows; 60 open questions.

Contents: Part A NEW scenes; Part B changes to existing scenes; Part C engine, data and tuning; Part D bugs and continuity errors; Part E merge candidates; Part F shared state; Part G open questions; Part H counts.

## Part A. NEW scenes

One row per proposed new scene file, sorted by slot (earliest slot for crisis and floating scenes), then location, then cast. The dossier's title and block label are kept beside the id.

| Slot | Proposed id | Dossier | Location | Cast | Entry condition | What it decides | Key flags written |
|---|---|---|---|---|---|---|---|
| 2.2 | personal-family-call ("Sunday Call") | personal-arc | residence (telephone) | Celia, father, brother | done.p1-first-night | Monthly visit promise or not; brother's municipal permit: ask someone / go through the office / let it pass | mother_visits_promised, brother_permit (asked/ordinary), path_corrupt +1, voice +1 (asked) |
| 3.1 | party-communion-therecio (N1, "Lunch at the Cathedral") | religion | Sugar Bay cathedral refectory | Therecio, Mertens | `flag.first_budget_signed` | How to receive the Holy Father (state guest / pastoral / not this term) and whether parish kitchens go to the municipality | `holy_visit` (state/pastoral/declined); `communion_kitchens_offered`; RELIG +2 / 0 / -1; Communion opinion; FFF opinion -2 (state) |
| 3.2 (unlisted, chapter 3 from turn 2) | party-nf-solano (N1 "The Man Who Nearly Won") | nationalism-identity | Atiaiaba, NF regional office | Solano, Daur, Kesht (go-between) | when: "true" | Lara's stance to the NF: work together on sovereignty / Tekoku ports only / oppose openly / public rebuttal (IDEN <= -3) | nf_channel (open/tekoku/refused), nf_course +1, popularity.nf +1 (refuse), nf_public_rebuttal |
| 3.2 | term-cartel-truce | cartels-security | capital, Ministry of Justice situation room | Salgado, Kesht, Voss; Livia at the door | `done.p2-kesht` (always shown; not skippable) | Mid-point stance: keep building cases, strike now, back the Piranhas, tacit deal, or ignore | `cartel_line`; `cartel_strike`; `cartels_provoked`; `cartel_accommodation` (2, or cleared on retract); `cartel_backed = piranhas`; `corruption +1`; `voice +1`; `capacity_rv -4` / `-3` |
| 3.2 (before the strike scene) | term-port-productivity ("The Wage Floor at Katanaí"; S1) | economy-market | n/s (Katanaí port implied by title) | Brandt (business), Dorival Sena, Marne | done.p3-marco && !flag.strike_palliatives && !flag.port_talks | Whether port operators fund a wage floor and shift bus in return for a five-year concession extension | port_concession = wage_floor / plain (or none); business, unions, cp opinion; strike pressure -3 or +1 |
| 3.3 | party-ca-terms ("The Alliance's Condition") | representation-parties | palace library | Roan Telves, Livia, Maria Curite (CA notable, silent) | seats.ca > 0 && !flag.pec_ready (always plays once; not skippable) | CA's price for eight package votes: merit appointments clause / fund education / refuse franchise keep talking / decline all | pec_service = merit, ca_terms (education/refused_franchise/none) |
| 4.1 | diplomacy-tech-offer | education-technology | capital, presidential office | Celeste Aroun; the envoy whose relation is higher (Federation / Zharan); a Veldmoor note if `veldmoor_exchange == accepted` | `done.p3-strawberry && !flag.knowledge_base`, or `flag.strawberry_open` | Buy technology abroad: Federation package, Zharan package, Veldmoor research agreement, or decline | `tech_partner = federation / zharan / veldmoor / none` (skipped: unset, treated as none) |
| 4.1 (crisis-style, chapters 4–6, `order: -15`, fires once) | term-command-warning ("The Commanders' Lunch") | endings-reachability | Defense ministry | Voss, one service chief | `chapter >= 4 && !done.term-civilian-authority && capacity.armed_forces >= 55 && (opinion.armed_forces <= -2 or (flag.jaguars_defunded && flag.budget.defense == 'cut'))`; crises.json entry threshold 1 | Warning before the coup: restore Defense line, meet the chiefs, or let the budget stand | `command_assured`; `path_harden += 1` / `path_hold += 1`; `opinion.armed_forces +2 / +1` |
| 4.1 | personal-consultancy-offer ("A Consultancy for the Firm") | corruption | residence | Amanda, a partner from Lara's old firm (unnamed at first) | `done.personal-declaration && (flag.contractor == 1 // flag.port_appointed == 'opp' // flag.term_districts == 'private' // flag.amendments == 2)` | Whether Lara takes a personal benefit: report to Justice, decline, accept through the firm, or let it pay Celia's care | `lara_offer` (reported/declined/accepted); `lara_benefit += 2` or `+= 1`; `personal_balance += 10`; `celia_private_care_paid` |
| 4.2 (conditional, not required) | power-pryce-return ("The Review in Moreya") | great-powers-debt | capital (Exterior) | Pryce, Aroun; Fontes on the debt branch | chapter == 4 && (done.p2-pryce or flag.zharan_financing or flag.zharan_in_ibira or flag.fund_tone == 2) | Federation collects: give ore first refusal, bargain for the Fund vote (1 EPI), or refuse and lose trade preferences | federation_ore_first = true; pryce_bargain = true; pryce_refused = true (federation trade -25%, news c4t3-dispatch-preferences) |
| 4.2 | term-compact-table | labour-movements | capital (Labour mediation room) | Salgado, Sena, Lucia Brandt (Katanaí Industrial Federation), a port delegate | `initiative.labor_compact && !flag.labor_compact` | Compact's middle, which wing is legitimised: Confederation signs alone, seat port delegates, exempt small contractors, or pause talks | `compact_partner = confederation / delegates`; `compact_exemption = true`; `compact_paused = true` |
| 4.2 | term-security-offers | cartels-security | capital, Exterior | the Arennian envoy (Arruda), the Zharani mission chief, Livia; Kesht if foreign shielding is funded | `cartel_strike // cartels_watch_loud // cartel_accommodation >= 1 // flag.project1_awarded == 1 // flag.great_project2 == 5` | Accept Federation security help, Zharan pressure on Tarev, limited terms with both, or refuse both | `security_offer` (federation/zharan/both/none); `capacity_rv`; Federation/Zharan/Tarev relations; IDEN -1; a concession flag for the great-powers arc (name n/s) |
| 4.2 | diplomacy-tarev-river | foreign-regional | Ibira (the river border) | Tarev envoy (from Chairman Morav), Salgado or Voss, Aroun; Sadrah only in the Zharan option | `chapter == 4 && turn == 2 && (flag.cartels_provoked or flag.cartels_watch_loud or flag.informants >= 2 or flag.cartels_watch_quiet)`; with `cartels_ignored` or `cartels_softened` a thank-you variant | Tarev and the cartel labs: joint patrol, Zharan pressure, Federation intelligence, hot pursuit, or leave the border | `tarev_stance = joint / zharan / federation / pressure / none` |
| 4.2 | diplomacy-veldmoor-academy | foreign-regional | Tekoku (the university) | a Veldmoor Academy envoy, Kaval, Aroun | `chapter == 4 && turn == 2` (optional); opening varies with the record | Veldmoor research offer judged on the record: academy with rules, researchers only, answer the objection, or decline | `veldmoor_terms = academy / places / declined`; `veldmoor_condition = <arc>` |
| 4.3 | term-bench-after-avros ("The Bench Without Its Leader") | corruption | Congress | Livia, a PM deputy (the Statist heir), Avros himself if outcome 2 | `flag.crisis_avros` (required once the crisis has fired) | The PM bench's price after the Avros crisis: back reformer or Statists; grant or refuse Avros's favour; confirm heir or vote | `bench_leader` (reformer/statist); `corruption +1`; `shielded_avros` |
| 4.3 (conditional) | power-sadrah-port ("A Berth at Katanaí") | great-powers-debt | Katanaí port office | Sadrah, Aroun; a port union delegate in the background | chapter == 4 && done.p2-sadrah | Zharan's strategic concession: thirty-year terminal lease, open commercial berth (1 EPI), or not this year | zharan_port = 'lease' / 'berth' / 'refused' |
| 4.3 (after the reform) | econ-investment-pause ("The Order Book") | economy-state | n/s | Brandt (business sector), Fontes, Livia | flag.tax_reformed == 1 or opinion.business <= -4 (second condition needs T1) | Answer to frozen business investment: five-year no-new-tax rule, state bank lending (15 FC), or ignore | business_pact = true; public_credit = true; confidence_ignored = true |
| 4.3 | fiscal-tax-gap ("What the Lower Rates Cost"; S2) | economy-market | n/s | Fontes, Livia | flag.tax_reformed == 2 | How to finance the tax cut's revenue shortfall: lean state, sell minority stakes (+40 FC), or carry it | lean_state = true (costPerCapita x 0.96); stakes_sold = true; tax_gap_carried = true |
| 5.1 (crisis nf_mobilization, "chapter 5 or 6, fires when full"; meter from chapter 4) | term-nf-rally (N2 "Count the North") | nationalism-identity | Atiaiaba cathedral square | Solano, Monsoon's camera crew, a Lessa staffer, counter-group of Ondaran-descended workers | crisis nf_mobilization meter over threshold (about 6) | Answer the rally: go in person (6 FC regional fund) / national many-origins speech / police firmly / let it pass | crisis_nf_mobilization, nf_rally_response, nf_course +-1, popularity.nf +-1, path_harden (police) |
| 5.1 (crisis `faith_unrest`, earliest: chapter >= 5, once; calibrated to fire by 6.2 on ignore route) | term-crisis-vigil (N3, "Wednesday on the Esplanade") | religion | capital, Federal Esplanade at night | Muul, Baal (on a sound truck), Kesht or Voss, a Communion priest handing out water | `faith_unrest` meter at threshold (about 7), `from_chapter: 5` | Response to prayer vigil: meet Muul without Baal, grant a concession, let it run, or have police clear it | `muul_bridge`; `fff_baal_hostile`; `faith_concession = holiday/kitchens`; FORCE +1 / +2; STRUCT +1; RELIG +1 |
| 5.1 | econ-port-contract ("The Port Contract") | economy-state | Ibicuí (port gate) | Marco, Sena (unions), the port operator, Salgado | flag.initiative.labor_compact && !flag.crisis_strikes | Port wage settlement for a strike-free government: sectoral agreement, raises tied to throughput, or leave to the compact | port_settlement = signed / indexed / compact |
| 5.1 (crisis `cartel_war`, earliest) | term-cartel-war | cartels-security | Ibira landing and a Katanaí terminal (two short beats) | Voss, Salgado; a district officer | meter threshold about 6; `chapter >= 5 && capacity.cartels >= 55 && !flag.cartel_dominance` | War response: send the army, police and courts only, or ask for a truce | `cartel_war` (true / 'truce'; later 'won'); `cartel_accommodation = 2` (truce); `capacity_rv -large` |
| 5.1 (crisis `cartel_dominance`, earliest; usually 5.2-6.1) | term-cartel-dominance | cartels-security | Ibira, a river town | the mayor, Iracema Tuyú (if met), Salgado on the phone | meter threshold about 5; `chapter >= 5 && !flag.cartel_war && capacity.cartels >= 65` | Accept cartel order (dominance), start taking it back, or ask Kesht for names | `cartel_dominance`; clears `cartel_accommodation`; `cartel_line = quiet`; a flag for the case lists (name n/s) |
| 5.1 (from 5.1) | diplomacy-mine-offtake ("The Buyer for Tauá"; S3) | economy-market | n/s | Pryce, Aroun | project1_operating == 1 or project2_operating == 1, or awarded with contractor == 2 | Federation rare-earth offtake: standard terms, exclusive concession, or sell on the open market later | export_agreement = standard / concession; export_order = signed; federation relation +1 / +3; concession adds a submission point |
| 5.1 (required, order: 0, before term-midterm-allocation) | term-debt-second ("Five Ways to Owe") | great-powers-debt | president's office | Fontes; Aroun joins for B and C | done.term-debt | Second debt decision: Fund rollover, Zharan refinancing, Federation bridge loan, domestic bonds, repudiate, suspend, hold, or pay principal | fund_privatisation = true; debt_creditor = 'zharan' / 'federation'; debt_bonds = true; debt_repudiated = 'odious'; debt_default = true; zharan_port = 'lease' (if B without 4.3 grant); no_more_fund |
| 5.1 | term-constitution-commencement ("The Seat Schedule") | representation-parties | Senate clerk's office, then phone call with a governor | Livia, the clerk, one governor by branch: Porper (Mognagna) / Gaciarez (Ibira) / Matel (Ibicuí, OPP) / Trembolo (Tapira) | flag.pec_passed or flag.lessa_motion_due or flag.crisis_impasse or flag.pec_withdrawn | What the enacted rule does in the states; transfer safeguards (1 IPI) or as written; status quo: reply to Lessa or not | transfer_safeguard (true/false), lessa_unanswered |
| 5.1 (unscheduled; the turn after `term-palace-incident`; crisis earliest ch>=5; required: false) | term-guard-review (N3, "After the Afternoon") | armed-forces-files | the Residence garden | the Guard captain (or the federal police chief if disbanded), Amanda | `done.term-palace-incident && !flag.term_ending` | After first palace attempt: reinforce the detail (4 FC), restore the Guard (6 FC), or change nothing | `protection_reinforced`; `jaguars_restored` |
| 5.2 | party-business-council ("The Chamber's Dinner"; S4) | economy-market | n/s | Brandt, Lucas Belzens | opinion.business >= 1 or flag.tax_reformed == 2 or flag.contractor == 3 | Accept private co-investment for the second award, fund a public-private training fund (10 FC), or keep arm's length | private_coinvestment = true (6.1 award -20 FC; round-2 project under concession) |
| 5.2 | party-fff-donations (N2, "The Donations Clause") | religion | Senate committee room | Kaval or a CA senator, Muul, Fontes | `chapter == 5 && turn >= 2` (always offered) | Position on CA amendment taxing large church donations: back it, registers only, withdraw for FFF votes, or leave to Senate | bill `church_donations` (`vote.church_donations`); `church_donations_scope = register`; `fff_deal = donations`; RELIG -2 / -1 / +1 |
| 5.2 | term-pec-second-reading ("One Vote per State") | representation-parties | Senate gallery anteroom | Lessa, Mertens, Livia; Daur passes in the corridor | !flag.pec_passed && (flag.pec_second_reading or flag.impasse_outcome == 2 or flag.pec_deferred) | Second shorter package: include equal-state presidential count (crisis entry only) / smaller package / call vote / let lapse | pec_electoral_proposed = true, vote term_pec, pec_due, pec_second_lapsed |
| 5.2 (unlisted, chapter 5 turn 2, optional) | term-dry-river ("The Ibira at the Pier") | pacing-quiet-government | Upper Ibira river pier | a river-town mayor, an indigenous community health agent, Defence or Justice liaison (when informants or cartel capacity flag high) | flag.project1_awarded != 1 && flag.project1_awarded != 5 && flag.great_project2 != 1 && flag.great_project2 != 5 | One Ibira request: fund clinic boat (small FC) / reinforce police post / defer to final allocation / leave | ibira_river_service (funded/policing/deferred/none) |
| 5.3 (unlisted, chapter 5 turn 3, kind personal, required false) | personal-day-off ("Saturday Without the Folder") | pacing-quiet-government | by history: Mognagna festival grounds (done.p2-festival) / Vila Tamarin with Celia (done.p1-tamarin) / Sugar Bay market | Amanda; Celia if health allows; one ordinary citizen | !flag.term_ending && !flag.crisis_strikes_active | A few hours off: stay until evening / allow the photograph / go back when Mertens calls | day_off (taken/public/cut_short) |
| 5.3 (before term-project-second, conditional) | power-two-offers ("What Would Have to Change") | great-powers-debt | n/s | Fontes, Marne | (flag.pryce_bargain or flag.federation_ore_first) && (flag.zharan_port == 'lease' or flag.zharan_port == 'berth') | Both powers claim the same order or port: keep both separate (1 EPI), keep one, or ask the partner to amend | n/s (outcome: round-2 foreign financing from both / one / withdrawn so round 2 goes domestic) |
| 5.3 | diplomacy-mondrath-note | foreign-regional | the Strait | Aroun, Mondrathi chargé d'affaires; Archduke Casimir III only by letter | `chapter == 5 && turn == 3 && (relation.mondrath <= -5 or flag.tekoku_status_talks or compass.IDEN >= 3 or flag.mondrath_reply == 3)` | Middle rung of the Mondrath ladder: assure, rebuke, or offer a trade protocol; talks variant accepts review date | `mondrath_note = assure / rebuke`; `mondrath_trade = true`; `strait_port_terms = hold_charge_agreed` |
| 5.3 | personal-celia-sunday ("Second Sunday") | personal-arc | Vila Tamarin | Celia, father, sister; Ivone in the doorway; Marco if marco_kitchen_help or done.p3-marco | !flag.celia_died && (done.p2-celia or done.p3-celia-ill or flag.mother_visits_promised) | Mid-term family beat: Celia's gift (church/kitchen/none); Lara's money to help sister or brother; stay the evening (1 PT) | celia_gift (church/kitchen/none), family_helped, personal_balance -2, celia_visits += 1 |
| 6.1 (crisis, ch6+, earliest) | diplomacy-tarev-border | foreign-regional | Ibira | Voss, Aroun, Salgado (Zharan's envoy offers to "help") | Tarev border crisis meter (see C) | Tarev closes the river crossings: accept Zharan's good offices, ask Arenza and Vassel for a regional statement, or hold the line | `tarev_outcome = zharan / regional / held` |
| 6.1 (unscheduled pool, chapter >= 6, once per pair) | term-project-combo (E) | great-projects | n/s | by pair: Kaval and the Strawberry director (1+2); Marne and Aroun (1+4); Sadrah (3+4); Salgado and Marco (6+security) | two operating projects form an approved pair, or 6 operating with a security flag from the cartel arc | How the pair is used: national vs open ore line; ore departure on rail; Zharani produce buyer; who keeps the periphery post | combo_12 = national / open; export_agreement = standard / concession; zharan_trade = mognagna; periphery_security = community; path_harden |
| 6.1 (crisis, chapters 6–7, `order: -16`) | term-senate-delegation ("The Delegation from the Senate") | endings-reachability | palace | Mertens; Avros or the PM bench clerk | new `legitimacy` crisis in crises.json with weighted pressure; at least three inputs must hold | Legitimacy death: refuse to resign, buy a programme the coalition signs, or sign the resignation | `term_ending = resigned`, `removal_kind = legitimacy`, `ending_free_to_travel`; `path_harden += 1`; `path_corrupt += 1`; `popularity.nf +1`, `popularity.cp +1` |
| 6.1 | institution-salgado-own-file ("Her Own Department") | corruption | president's office | Salgado alone | `flag.anticorruption_formed && !flag.salgado_resigned && (flag.lara_benefit > 0 // flag.corruption >= 3 // flag.accountant_review == 'receipt' // flag.celia_priority_decision == 1)` (required when eligible) | Salgado's department opens a file on the presidency: cooperate, ask her to wait, or fold the department | `own_file` (cooperate/pending/suppressed); `salgado_resigned`; `corruption +1`; `initiative.anticorruption = false` |
| 6.1 (scheduled, required: true; plays once on every route) | term-files-reckoning (N1, "The Sergeant's Ledger") | armed-forces-files | the palace, the small cabinet room | Salgado, Voss (or the Acting Defense Minister), Kesht if intelligence is not cut, Livia at the door; Rosa only in the families' beat | `chapter >= 6`; backlash opening if `archive_military_registers_open`, else leak opening; always plays once | Fate of the dictatorship files: open registers, compact with Cazal, Kesht-curated release, seal, or say nothing | `files_outcome` (opened/compact/curated/sealed/waiting); `archive_military_release_ordered`; `curated_release`; `corruption +1` (curated); `barracks_answer = 'summoned'` (backlash opt 4); `armed_forces opinion_rv -2` |
| 6.1 | region-ibira-camp | labour-movements | upper-ibira | Arruda, a council member of the Ibira Peoples' Council, the federal land officer | `flag.project1_awarded == 1 or flag.project2_awarded == 5 or flag.project2_awarded == 1 or chapter >= 6` | Settler camp on public land by the new road: title plots after consultation, move the camp, or leave it | `ibira_camp = titled / cleared / left` |
| 6.1 (order before the awards) | term-project-site-second (C) | great-projects | varies by branch: Tekoku, Atiaiaba campus (hub); Mognagna coast and sertão (water); mine routes to region-taua-second-scope; river routes to region-ibira-landing | by branch: Kaval, a Strawberry director, the rector (hub); a district engineer, a coronel's agent, a well-keepers' association (water); n/s for rail/sanitation short versions | flag.great_project2 or flag.great_project4; one branch per selected id with no round-1 site visit | Who runs the hub / who holds the cistern keys / short alignment or Corvel choice for round-2 rail or sanitation | hub_partner = strawberry / university / veldmoor; water_keys = municipal / state / estates (estates: corruption +1); rail_route; contractor_r2 |
| 6.2 | personal-amanda-crossroads ("The Grey Notebooks") | personal-arc | Amanda's office, evening | Amanda | done.p1-first-night (variant A if lara_course corrupt/harden, or amanda_record == 'partial', or celia_priority_decision == 1, or lara_benefit > 0, or press_story == 'held'; else variant B) | A: what Amanda does with requested diary/notebooks (all / diary only / lose pages / her call). B: Amanda's own job offer (take / stay) | amanda_status (witness/shield/resigned/estranged/her_call/moved_on/stayed), amanda_asked_back, path_hold +1, voice +1, path_corrupt +1, lara_course_locked = corrupt |
| 6.2 | term-ratings-review ("The Bank's Reading"; S5) | economy-market | n/s | Fontes, a Fund officer | flag.debt_policy == 1 && !flag.arrears; alternatively flag.arrears > 150 | Two faces: clean ledger earns lower rate; arrears bring a surcharge or supervision condition (choices n/s) | interestRatePerTurn -0.5 point rest of term and federation relation +1; or fund_conditions (flag the great-powers arc reads) |
| 6.2 | party-fff-baal (N4, "Pastor Baal's Offer") | religion | Tapira, the Tabernacle's broadcast studio | Baal, Elom Durres, Muul at the edge | `(flag.fff_negotiating_relationship // flag.tabernacle_visit_status == 2 // compass.RELIG >= 2) && !flag.fff_baal_hostile` | Whether to accept Baal's pulpit tour in exchange for a curriculum "family hour" or a national holiday | `pulpit_tour`; `faith_concession = curriculum/holiday`; `muul_bridge_possible`; `fff_baal_hostile`; `campaign.tapira += 2` / `+= 1`; `campaign.mognagna += 1`; RELIG +2 / +1 |
| 6.2 (unscheduled; first turn at or after 6.2 with barracks meter >= 0.75 x threshold, or N1 choice 4 on backlash opening; required: true; order: -15) | term-barracks-warning (N2, "Cazal's Request") | armed-forces-files | the Defense ministry, a corridor then an office | Voss (or the Acting Defense Minister), Cazal in person in second beat | `chapter >= 5 && meter(civilian_authority) >= 4.5 && !done.term-barracks-warning` | Spoken coup warning; concede Cazal's three demands, retire Cazal, delegate to Voss, or refuse | `barracks_answer` (conceded/delegated/refused); `files_guarantee`; `cazal_retired`; Defense set to Regular at least (opt 1); FORCE -1, STRUCT +1 (retire) |
| 6.2 | party-opp-collects ("Odel's Calendar") | representation-parties | the VP's office | Mertens, Odel Harvan; Livia if still Chief of Staff | seats.opp > 0 && (flag.opp_ministry_promised or flag.impasse_outcome == 4 or flag.opp_package_price == 'ministry' or flag.opp_price_1 == 4) | OPP collects its promises: honour with an appointment / renegotiate 15 FC / break it / reopen port talks | opp_collected (honoured/renegotiated/broken), opp_trust = upfront, corruption +1 (renegotiated) |
| 6.3 | personal-celia-farewell ("Katanaí, in the Rain") | personal-arc | Katanaí, the church and the house | father, sister, brother, Amanda, Marco, Ivone; Pastor Ezequiel if pastor_photo or promised_tabernacle_visit | flag.celia_died (set by celia_health roll at 6.2; requires celia_ill) | Celia's funeral: private or open; Lara pays (personal_balance -3) or family shares | funeral (private/public), funeral_shared, personal_balance -3 |
| 6.3 | term-project-works-second (D) | great-projects | n/s (per project site) | n/s (variant 3 names Salgado; variant 5 Blue Piranhas; variant 2 Federation customs / Tarev) | a round-2 award is signed and not yet operating (requires round-2 base pace 1 -> 2 turns) | One incident per project id: pay to fix, stop and investigate, or quiet deal | project_delayed_r2; corruption +1; cartel_toll; submission +1 (hub, Federation-approved supplier); cartel opinion and capacity |
| 6.3 (crisis `brain_drain`, earliest 6.3, latest 7.3) | term-strawberry-move | education-technology | Strawberry factory (Atiaiaba) | Works, Kaval | crisis `brain_drain` fires (threshold about 5.5, `from_chapter: 6`) | Strawberry relocates or a foreign brand HQ arrives: retention package, let go and court newcomer, or smaller package tied to university places | `strawberry_status = retained / relocated / shrunk` (never fires: `stayed`) |
| 6.3 (unlisted, chapter 6 turn 3, optional) | term-cabinet-departure ("A Minister Asks to Go") | pacing-quiet-government | the minister's office at the year-end reception | one minister chosen by state (dept cut/held at 6.2, else most completed mandate work); Mertens briefly | !flag.term_ending && !flag.voss_resigned && !flag.acting_chief_of_staff | The one late reshuffle: release the minister / keep until election / take coalition partner's nominee | cabinet_departure (released/kept/coalition) |
| 6.3 (unlisted) | party-nf-terms (N3 "Daur's List") | nationalism-identity | the palace | Daur, Mertens (Solano absent on purpose) | (flag.nf_channel == 'open' or flag.nf_channel == 'tekoku') && opinion.nf >= 0 && !flag.tekoku_external_jurisdiction | Price of an NF governing pact (12 Senate seats): Tekoku port/strait alternative, defense+Guard restored, NF history curriculum, or decline | nf_pact (tekoku/defense/curriculum), nf_channel = declined, nf_course +-1 |
| 7.1 | term-hub-intake | education-technology | Atiaiaba, a converted monastery wing | Kaval, Marne, a placement officer; Works if `hub_partner` starts with strawberry | `flag.project2_awarded == 2 or flag.project1_awarded == 2` | GP2 follow-up, first hub intake: pay to clear equipment, open smaller, or use Veldmoor returnees to teach | `hub_intake = full / reduced / returnees` (unplayed: `reduced`) |
| 7.1 | term-case-lists | cartels-security | capital | Kesht, Salgado; the intermediary in the accommodation branch | always (the finale; not skippable) | Finale: back both investigations, concentrate on one, or continue/keep/end the accommodation; resolves each cartel's fate | `rt_status`, `bp_status` (dismantled/active/stronger/accommodated) |
| 7.1 | press-ledger-question ("The Ledger's Question") | corruption | capital | Livia, a Ledger reporter by phone | `(flag.accountant_review == 'receipt' // flag.trench_hushed // flag.cartel_toll // flag.lara_benefit > 0 // flag.own_file == 'suppressed' // (flag.port_appointed == 'opp' && flag.informants == 1)) && !flag.press_story_closed` | Press holds an independent document: answer with the record, no comment, or ask the owner to hold it | `press_story` (published/held); `press_pressured` |
| 7.1 (conditional, not required) | power-creditor-collects ("The Creditor's Visit") | great-powers-debt | n/s | by branch: Royce's successor (Fund); Sadrah and Katanaí dockworkers (Zharan); Pryce (Federation); Fontes (bonds); Fund's lawyers / Arenza and Veldmoor reactions (repudiation/default) | done.term-debt-second && (flag.debt_creditor or flag.fund_privatisation or flag.debt_bonds or flag.debt_repudiated or flag.debt_default) | The bill arrives by path: which company to sell; customs fast lane; Arennian advisers; second bond auction; settle or hold | n/s (effects: FC, region approval, unions opinion, exports, submission +1, IDEN, nf) |
| 7.1 | econ-surplus ("What the Treasury Kept") | economy-state | n/s | Fontes, Dara, Marne | FC >= 150 && chapter == 7 | Use of the surplus: pay the Fund down (debt -60), housing and clinics push (60 FC), or leave a reserve | legacy.reserve = true; debt -60 and fund_conditions ends |
| 7.1 (listed, required: true, kind briefing) | term-record-review ("What We Can Stand On") | pacing-quiet-government | president's office, evening | Mertens, Livia, Fontes; Amanda (by phone unless done.personal-amanda-office) | !flag.term_ending | Chapter 7 main decision: which record the campaign runs on (services/works/reforms/honest/undecided) | record_focus (services/works/reforms/honest/undecided) |
| 7.2 (scheduled, required: false) | term-families-close (N4, "The Reading Room") | armed-forces-files | by `files_outcome`: opened -> archive reading room; compact -> cemetery in Sugar Bay; curated -> Rosa's kitchen in Mognagna; sealed -> pavement outside the palace (Thursday vigil); waiting -> letter delivered by Amanda | Rosa, Amanda; Salgado if opened or compact | `flag.files_petition // done.term-files-reckoning` | Rosa's last beat: go in person (1 PT), send Amanda with a letter, or promise the next term | `families_visit`; `files_next_term` |
| 7.2 | term-compact-breach | labour-movements | katanai | Salgado, an inspector, Brandt or the delegate | `flag.labor_compact` | Holding both sides to the compact: fine contractor and register walkout, fine and discipline, or settle quietly | `compact_enforced = both / employers_first / waived` |
| 7.2 | region-mognagna-occupation | labour-movements | mognagna-sertao | Arruda, the justice officer, a police commander; the Coronel's foreman on the phone | `flag.mognagna_title == 'held' or flag.coronel_pact or (done.p2-dry-season && !done.region-mognagna-land-register)` | Landless occupation of estate corner: evict, open registry hearing, buy the parcel for settlement, or leave to state police | `occupation = evicted / hearing / settled / left`; `mognagna_title_resolution = heard` (next turn); `path_harden` |
| 7.2 | econ-wage-floor ("The Minimum Wage") | economy-state | n/s | Ziara Keln (CV), Sena, Fontes | flag.labor_compact or opinion.cv >= 4 | National wage floor before the election: raise now, raise with productivity, or not before the election | n/s (opinion effects only: CV +2/+1/-2, business -2/-1; CV -2 can close the CV invitation at 8.1) |
| 7.2 | term-market-record (the late-term account; S6) | economy-market | n/s (Marco's neighbourhood and the Chamber) | Marco, Brandt (same week), Amanda's diary | tax_reformed == 2 or port_concession or export_agreement or private_coinvestment | Publish the concession terms or keep them private | concession_terms_public = true (adds to coalition count); corruption += 0.5 if kept private and port_concession == plain |
| 7.2 | party-benches-late ("Before the Conventions") | representation-parties | palace terrace | Mertens, Livia or her successor; one leader in person: Keln / Telves / Muul / Trembolo | always (required, short; not skippable) | Each bench's verdict on the term; pick at most two benches to approach for next term | coalition_offer.<party> (accepted/declined) |
| 7.3 | diplomacy-leiva | foreign-regional | capital, president office | Inés Leiva (short official visit or call), Aroun | `flag.arenza_government == 'leiva' && (flag.arenza_terms == 'signed' or flag.arenza_terms == 'narrow' or flag.np_seed >= 1)` | A neighbour refuses the charter: keep commission, widen the quota, build with Vassel bilaterally, or let it lapse | `arenza_freeze = kept / bargained / lapsed`; `vassel_port_instruction = separate_agreement` → `vassel_port_agreement` |
| 7.3 | personal-marco-platform | labour-movements | vila-tamarin | Marco; Ziara Keln if `opinion.cv >= 2` | `done.personal-marco-kitchen or done.p3-marco` | Marco asks Lara to sign the Vanguard's workers' and landless clauses: sign, decline, or warn him off | `marco_platform = signed / declined / warned`; `path_harden`; `+1 WELF` |
| 8.1 (unlisted, after term-nomination) | party-nf-endorsement (N5 "The Other Lectern") | nationalism-identity | television studio green room | Solano, Monsoon | flag.campaign_active or flag.nomination_approved | Pre-forum talk with Solano: keep Tekoku out of campaign / beat him on his ground / handshake only | popularity.nf +-1, campaign.tekoku +1/+2 |
| 8.2 (`order: 9`, after the address) | term-other-lectern ("The question from the other lectern") | endings-reachability | campaign office | campaign aide; Lucas or Solano on the radio (per `record.main_rival`) | `done.term-final-address && flag.candidate && !flag.withdrawn && (flag.address.economy or flag.address.accountability or flag.address.neighbours)` | Rival answers Lara's weakest addressed sphere: correct the factual error, restate, or leave unanswered | `campaign.<rival's best state> +1`; `popularity.<rival party> +0.5` (first writer of `popularity.nf`) |
| 8.3 (after `term-last-afternoon`) | term-last-afternoon-archive ("The Archive Box") | endings-reachability | n/s | aide (Lara) | `done.term-last-afternoon` | Optional retirement closing image: which papers go home (leave with records or take a copy) | `path_hold` |

## Part B. CHANGES to existing scenes

One row per (existing scene, dossier), sorted by scene id, so a scene touched by several dossiers shows as adjacent rows (the count is in the first column). Slot is the calendar slot when `content/chapters.json` lists the scene, otherwise the frontmatter slot. Some rows come from a dossier naming the scene as a consumer of a new flag (a line to add) and not from a block marked CHANGE.

| Existing scene | Slot today | Cast in frontmatter | Dossier | Change wanted |
|---|---|---|---|---|
| `diplomacy-arenza-charter` | 7.2 (frontmatter, unlisted) | aroun | foreign-regional | `signed` only; late chance at 8.1 if `arenza_freeze = bargained` (Senate vote reused); optionally submitting it costs 1 EPI. |
| `diplomacy-arenza-customs` | 7.3 (frontmatter, unlisted) | aroun | foreign-regional | Available on `arenza_terms` `signed` or `narrow`. |
| `diplomacy-arenza-delegation` | 7.2 (frontmatter, unlisted) | aroun | foreign-regional | Consumer of new `arenza_terms` values and the weighted Arenzan election result. |
| `diplomacy-arenza-reply` | 5.2 (frontmatter, unlisted) | aroun | foreign-regional | Add Arguedas note and opponent Inés Leiva; two new choices: personal note (`arenza_personal_note`) and public endorsement (`arenza_endorsed`); feeds weighted election roll. |
| `diplomacy-financing-request` | 3.2 (frontmatter, unlisted) | fontes, marne, aroun | great-projects | Extend Pryce/Sadrah financing to great_project2 (round 2); hub "Pryce terms" option currently unreachable |
| `diplomacy-financing-return` | 3.2 (frontmatter, unlisted) | fontes, marne | great-powers-debt | (Defect, no explicit CHANGE block) Federation lender always dead-ends "until the review conditions are settled"; option C / two-offers supply the Federation deal |
| `diplomacy-strait-port` | 4.1 (frontmatter, unlisted) | aroun | foreign-regional | Its dead `hold_charge_proposed` result gets an answer via `diplomacy-mondrath-note` talks variant (`hold_charge_agreed`) and a −2 meter weight. |
| `diplomacy-strawberry-terms` | 6.2 (frontmatter, unlisted) | aroun, works, kaval | education-technology | Widen `when` to `flag.strawberry_research or flag.tech_partner == 'federation'`, drop `pryce_tone == 3`; front matter says 6.2, calendar says 6.3. |
| `diplomacy-vassel-accession` | 7.3 (frontmatter, unlisted) | aroun | foreign-regional | Becomes accession meeting for any applicant: new `when`; Veldmoor block (`veldmoor_accession_due` → `veldmoor_member`); Vassel can refuse if `strait_outcome == 'conceded'`; drop or read `vassel_port_instruction`. |
| `diplomacy-vassel-terms` | 7.2 (frontmatter, unlisted) | aroun | foreign-regional | `vassel_port_instruction` currently only overwritten in accession; `separate_agreement` now sets `vassel_port_agreement` one turn later. |
| `fiscal-bank-reply` | 6.2 (frontmatter, unlisted) | fontes | great-powers-debt | Same change as fiscal-payment-date: gated on !debt_default, Fund deferral only when !debt_repudiated && debt_creditor != 'zharan'; new-creditor line |
| `fiscal-payment-date` (2 dossiers) | 6.1 (frontmatter, unlisted) | fontes | great-powers-debt | when adds !flag.debt_default; Fund deferral option only if Fund still main creditor; show-if line for the new creditor sending the notice |
| `fiscal-payment-date` (2 dossiers) | 6.1 (frontmatter, unlisted) | fontes | nationalism-identity | C5: new option national savings bond (shown if compass.IDEN >= 1 or flag.nf_pact or flag.strawberry_protected); Fontes explains; sets domestic_bond. |
| `institution-accountant` | 4.3 (frontmatter, unlisted) | salgado | corruption | Speaker "the acting Justice minister" when `salgado_resigned`; receipt-only option adds `[salgado loyalty -2]` and sets `accountant_buried = true`. |
| `institution-archive-reply` (2 dossiers) | 5.2 (frontmatter, unlisted) | salgado | armed-forces-files | Release carries C0 persistent effects and meter term; adopt nationalism C6 reactions here; `archive_military_release_held` read by N1; do not add curated release here. |
| `institution-archive-reply` (2 dossiers) | 5.2 (frontmatter, unlisted) | salgado | nationalism-identity | C6: release branch gets reactions (armed forces -medium, Tekoku/Ibicui up, NF -1, nf_course +1); held: Voss +1; new gated curated-release option (archive_curated). |
| `institution-defense-report` (2 dossiers) | 4.1 (frontmatter, unlisted) | voss | armed-forces-files | Add Guard-captain warning beat if `flag.cartels_provoked // meter(palace_incident) >= 0.6` (reinforce detail 4 FC, `protection_reinforced`); Cazal foreshadow beat if `capacity.armed_forces >= 75`. |
| `institution-defense-report` (2 dossiers) | 4.1 (frontmatter, unlisted) | voss | education-technology | Tie to Ballistics twelve-turn milestone (`ballistics_due`, `ballistics_milestone`) set in engine; `defense_report_action` currently dead. |
| `institution-justice-referrals` | 3.3 (frontmatter, unlisted) | salgado | corruption | Speaker becomes "the acting Justice minister" when `salgado_resigned`. |
| `institution-kesht-referral` | 4.1 (frontmatter, unlisted) | kesht, salgado | corruption | Acting minister when resigned; add port-deputy branch (`port_director_moved`/`port_director_kept`) and, if `domestic_monitoring`, Kesht's private Avros file (`kesht_avros_file`, `corruption +1`). |
| `institution-registrar` | 6.1 (frontmatter, unlisted) | salgado | corruption | Speaker becomes "the acting Justice minister" when `salgado_resigned`; fix "Senator Avros" (he leads the PM's 24 deputies). |
| `institution-school-term` | 5.2 (frontmatter, unlisted) | kaval | education-technology | Drop `when` so it always plays at 5.2; basic / higher / cut variants; cut variant adds `kaval_letter = held` and `education_restore_promise` choice; `school_term_followup` gets readers. |
| `p1-avros-bench` | 1.3 (calendar) | avros | representation-parties | Point at reform_stance with its 1.2 meanings (after reform_position split). |
| `p1-blue-room` | 1.1 (calendar) | livia, mertens, fontes, marne, dara, kaval, salgado, voss, kesht, aroun | cartels-security | Keep four choices; quiet/loud capacity effects become `capacity_rv` (-2 and -2); write `cartel_line` on each; loud adds `[cartels opinion -1]`, soften `[cartels opinion +1]`. |
| `p1-defense-jaguars` | 1.2 (calendar) | voss | armed-forces-files | Keep text. Jaguars disbanded `[armed_forces opinion_rv -1]` plus transient -1; `jaguars_trimmed`/`jaguars_kept` become live via N3 and palace text; drop `seen_defense_briefing`. |
| `p1-education-briefing` | 1.3 (calendar) | kaval | education-technology | Kaval seeds hub for second round if research runs; student gets role-name; speech writes `grad_student = asked_stay / come_back / floor_first`. |
| `p1-great-project` | 1.3 (calendar) | marne, fontes | great-projects | Add optional "Prepare a second order" writing great_project3 (remaining two of 1, 4, 6) |
| `p1-justice-briefing` (2 dossiers) | 1.2 (calendar) | salgado, delmar | armed-forces-files | Keep text. Rosa in person writes `[armed_forces opinion_rv -1]` (persistent, per C0). |
| `p1-justice-briefing` (2 dossiers) | 1.2 (calendar) | salgado, delmar | personal-arc | Voice line after "envelope closed". |
| `p1-panorama` | 1.1 (calendar) | mertens, livia | religion | `q-fff`: add one exchange; Mertens on Archbishop and FFF not sharing a room; Livia names Baal as party leader, Muul as bench leader. No flags. |
| `p1-tamarin` | 1.3 (calendar) | celia, marco, amanda | personal-arc | Drop voice from "It's your money"; Celia mid-sixties, savings "from my pension and what your father put aside"; father present/at market; voice line trigger only if a 1.2-1.3 compromise was taken. |
| `p1-treasury-briefing` | 1.2 (calendar) | fontes | pacing-quiet-government | Set required: true (debt reveal is canon for chapter 1; 1.2 otherwise has no required scene). |
| `p2-arguedas` | 3.2 (calendar) | arguedas, aroun | foreign-regional | Differentiate choices: `np_seed = 2` writes `arenza_lead_claimed`; `np_seed = 3` writes `arenza_scope = trade`; skip route sets `np_seed = 0` and `arenza_visit_missed`; remove or read `seen_arguedas`. |
| `p2-celia` (2 dossiers) | 3.2 (calendar) | celia, marco, amanda | personal-arc | Drop path_harden from "Leave before dinner" and path_hold from "August appointment"; "a Sunday in July"; replace widow line about father; celia_doctor and mother_asked_to_move gain readers. |
| `p2-celia` (2 dossiers) | 3.2 (calendar) | celia, marco, amanda | religion | Pastor beat: keep three choices; `pastor_photo_refused` gets reader (Celia line in N4/epilogue); add `-1 RELIG` to "Please don't"; N1 mentions it. |
| `p2-contractor` (3 dossiers) | 3.1 (calendar) | marne, fontes | corruption | Keep option 1 at `corruption +1` (no change; confirm only). |
| `p2-contractor` (3 dossiers) | 3.1 (calendar) | marne, fontes | great-projects | Mine contractor text vs engine pace contradiction fixed (see C); unreachable none branch |
| `p2-contractor` (3 dossiers) | 3.1 (calendar) | marne, fontes | personal-arc | Voice line after "pay their prices". |
| `p2-dry-season` | 3.2 (calendar) | dara, porper | pacing-quiet-government | Set required: true (gates most ch5-7 regional life); existing "do nothing" branch is the refusal route. |
| `p2-files` (2 dossiers) | 3.3 (calendar) | salgado, voss, delmar | armed-forces-files | Stays a seed; add Voss line in `close` naming Cazal when `compass.FORCE <= -3 // flag.jaguars_defunded`; `files_statement`/`files_shelved` read by N1 opening; `required: false`. |
| `p2-files` (2 dossiers) | 3.3 (calendar) | salgado, voss, delmar | nationalism-identity | C6: files_shelved / files_statement get epilogue lines (Rosa Delmar's letter in the handover). |
| `p2-fund-mission` | 2.1 (calendar) | royce, fontes | great-powers-debt | fund_terms_eased / fund_tone = 3 gain a consumer: halves borrow cap and removes conditions at term-debt |
| `p2-kesht` | 2.1 (calendar) | kesht | cartels-security | Split list per canon 31 (two Red Tree, one Piranhas; staged draft exists); arrest adds `capacity_rv -2`; `informants == 2` helps only while `budget.intelligence != 'cut'`; do-nothing sets `cartel_accommodation = 1` when `cartels_softened`. |
| `p2-mondrath` | 3.2 (calendar) | aroun | foreign-regional | Skip route: ending 3.2 unplayed sets `mondrath_reply = 0` and applies silence effects (rel −1, agg rv +1). |
| `p2-reform-push` | 4.1 (calendar) | mertens, lessa, livia | representation-parties | Fix seat numbers (population/GDP tables), remove "July"; write new reform_position instead of overwriting reform_stance; stance 4 sets decentralisation_seed; Mertens line on Tapira/CP. |
| `p2-reform-vote` | 2.3 (frontmatter, unlisted) | mertens, livia, lessa, amanda | personal-arc | Dead scene: reuse its approved Amanda "totals" passage (three variants by course) inside p3-year-end. |
| `p2-site-taua` | 3.1 (calendar) | tuyu, marne | great-projects | Option 1 (consult) writes taua_consulted = true |
| `p3-celia-ill` (2 dossiers) | 4.2 (calendar) | celia, amanda, dara | pacing-quiet-government | Check month words after calendar fix (4.2 becomes September). |
| `p3-celia-ill` (2 dossiers) | 4.2 (calendar) | celia, amanda, dara | personal-arc | Read mother_asked_to_move (Celia: "You asked me in July. The answer is still no."). |
| `p3-crisis-avros` | 3.x (frontmatter, unlisted) | salgado, avros, livia | corruption | Exempt from generic growth shock; outcome 1 writes lasting `clean_case = true`; later scenes read `salgado_resigned`. |
| `p3-crisis-impasse` | 3.x (frontmatter, unlisted) | mertens, livia, lessa | representation-parties | Terms Senate/senators/"this season"; impasse_outcome read downstream (2, 4, 5, 7); new blocked-branch option equal seats + one vote per state (impasse_outcome = 8, pec_second_reading). |
| `p3-crisis-strikes` (2 dossiers) | 3.x (frontmatter, unlisted) | sena, marco, salgado, mertens, voss | labour-movements | Every exit writes `strike_outcome`; decree writes `strike_decree_due`; force writes `marco_arrested`; replace unreachable `strike_force_used` CV term; drop "by Christmas"/"into December"; engine sets `strike_followup_due`. |
| `p3-crisis-strikes` (2 dossiers) | 3.x (frontmatter, unlisted) | sena, marco, salgado, mertens, voss | personal-arc | Option 3 (strike_force_used) writes path_harden +1; Marco should appear in the aftermath (via labour-movements). |
| `p3-marco` | 3.1 (calendar) | marco, sena | labour-movements | Lines reading `marco_deadline`, `tamarin_names`; talks cost 1 PT and weigh −1 not −1.5; palliatives write `strike_palliatives_until`, `'meals'`/`'housing'`; refusal writes `marco_stance = 'refused'`. |
| `p3-project-incident` (5 dossiers) | 4.1 (calendar) | marne, salgado | cartels-security | Mine: if `cartel_accommodation == 2`, toll choice (`cartel_toll` or `cartel_accommodation = 1`, war pressure +2). Sewer (GP6): escort + community office (5 FC) sets `periphery_security`. |
| `p3-project-incident` (5 dossiers) | 4.1 (calendar) | marne, salgado | corruption | Option: let it repeat for round 2 as contractor/irregularity hook (alternative to adding national-firm option to round-2 awards; see Great Projects). |
| `p3-project-incident` (5 dossiers) | 4.1 (calendar) | marne, salgado | education-technology | Mine branch rare-earth gate: higher_ed or `tech_partner == 'veldmoor'` lowers incident cost; Federation/Zharan partner staffs it and writes `mine_concession = <power>`; else full cost. |
| `p3-project-incident` (5 dossiers) | 4.1 (calendar) | marne, salgado | great-projects | Forced Tauá stance raises chance of Red Tree variant; fix that it can fire the same turn the project opens; unreachable none branch |
| `p3-project-incident` (5 dossiers) | 4.1 (calendar) | marne, salgado | personal-arc | Voice line after "keep it quiet". |
| `p3-strawberry` | 3.3 (calendar) | works, kaval | education-technology | Add "Investigate the dumping claim first" (`strawberry_trade_review`); tariff replaces `tax trade +1%` with `strawberry_protected` and relation changes; partnership shows if higher_ed or ballistics_institute. |
| `p3-tax-reform` (2 dossiers) | 4.2 (calendar) | fontes, mertens, livia | economy-market | T2: "lower and simpler" applied effects domestic -3% / trade -2% -> -2% / -1% (watered -1.5% -> -1%); carries new lean-state clause (T3) |
| `p3-tax-reform` (2 dossiers) | 4.2 (calendar) | fontes, mertens, livia | economy-state | T6: applied (direction 1 or 3) sets budget_credit += 6 (+3 if watered); result blocks should end with an unconditional "It fails" fallback |
| `p3-year-end` (2 dossiers) | 4.3 (calendar) | amanda, mertens | pacing-quiet-government | Check month words after calendar fix. |
| `p3-year-end` (2 dossiers) | 4.3 (calendar) | amanda, mertens | personal-arc | New hub option "What have you written down?" [once]: Amanda reads the year by lara_course (reuse p2-reform-vote totals passage); writes amanda_record; drop or read midpoint_record. |
| `party-capital-chairs` | 5.3 (frontmatter, unlisted) | vando | religion | Fix precedence at line 28: `flag.fff_cp_offer // flag.fff_bill_position == 'submitted' && seats.fff > 0` should be `(a // b) && c`. |
| `party-fff-centre` | 4.2 (frontmatter, unlisted) | muul, salgado, livia | religion | Widen `when`; give `centre_grant_request` readers (`fff_grant_due`); Muul line + `fff opinion -2` after Communion approval; submit/revise differ (`fff_deal`); community-centre location; name Therecio's vicar; Communion line `initiative.transfers // communion_kitchens_offered`. |
| `party-fff-endorsement` | 8.2 (frontmatter, unlisted) | muul | religion | Widen `when` (`fff_negotiating_relationship // pulpit_tour // muul_bridge`); terms depend on history; counteroffer works via Muul; declined/unreached with `opinion.fff < 0` sets `fff_endorses = solano`; promise read in epilogue. |
| `party-fff-service-reply` | 5.1 (frontmatter, unlisted) | muul | religion | No explicit CHANGE block; defect noted: "Keep under review" skips the FFF ask entirely (n/s fix). |
| `party-livia-conference` | 7.3 (frontmatter, unlisted) | livia | representation-parties | livia_opp_endorsement should gain a reader (party-opp-collects / party-benches-late). |
| `party-tabernacle-rescheduled` | 4.3 (frontmatter, unlisted) | (none in frontmatter) | religion | Merged into `party-tabernacle-visit`; status 1 at second attempt becomes status 3 ("the pastor stops asking"). |
| `party-tabernacle-visit` | 4.2 (frontmatter, unlisted) | (none in frontmatter) | religion | Merge with `-rescheduled` into one scene with `[if]` for second attempt; status 2 gives `tabernacle_reach` -1; status 2/3 get Celia line; drop duplicate `turn == 2`. |
| `party-veldra-envelopes` | 4.3 (frontmatter, unlisted) | (none in frontmatter) | nationalism-identity | C3: when also opens if flag.crisis_nf_mobilization or compass.IDEN <= -3; published stance: support -1 IDEN, oppose +1 IDEN. |
| `personal-amanda-afternoon` | 7.3 (frontmatter, unlisted) | amanda | personal-arc | amanda_lunch only if friendship survives (reads amanda_status). |
| `personal-amanda-diary` | 7.3 (frontmatter, unlisted) | amanda | personal-arc | Same: gated by amanda_status; successor variant. |
| `personal-amanda-office` | 7.2 (frontmatter, unlisted) | amanda | personal-arc | Does not play (or plays with successor; diary changes cost 1 PT more) if amanda_status resigned/estranged/moved_on. |
| `personal-celia-call` (2 dossiers) | 5.1 (frontmatter, unlisted) | celia, amanda | personal-arc | Add free third option "Just to say hello." (no PT, celia_call_status = 2); drop PT >= 1 from when; keep 1 PT options as longer call. |
| `personal-celia-call` (2 dossiers) | 5.1 (frontmatter, unlisted) | celia, amanda | religion | Add Celia line reading `tabernacle_visit_status` 2 or 3 (here or the next Celia visit). |
| `personal-declaration` (2 dossiers) | 2.1 (frontmatter, unlisted) | (none in frontmatter) | corruption | Gains meaning: accepted payment must be hidden on the private page; `personal_declaration == review` is where it hides (flag becomes read). |
| `personal-declaration` (2 dossiers) | 2.1 (frontmatter, unlisted) | (none in frontmatter) | personal-arc | "review the private page first" writes voice +1 only if a hidden payment exists (corruption dossier). |
| `personal-marco-kitchen` | 6.3 (frontmatter, unlisted) | marco | labour-movements | Opening branches on `marco_arrested`, `strike_amnesty`, `strike_settlement == 'lapsed'`, `marco_stance`; new "bond" question writing `marco_bond = broken / strained / held`; keep bus thread. |
| `personal-regional-interview` | floating / unlisted | (none in frontmatter) | pacing-quiet-government | Lower visit threshold from three to two; region = the one visited most; no new flag. |
| `personal-specialist-appointment` | floating / unlisted | dara | personal-arc | Tag "Keep Celia's earlier date" path_corrupt +1, voice +1; "send the record to Renata" path_hold +1; voice line after keeping the earlier date. |
| `region-ibicui-port-gate` | 4.2 (frontmatter, unlisted) | (none in frontmatter) | labour-movements | Becomes the strike's middle: new `when`, remove `chapter: 4`; openings per strike outcome; five new choices writing `strike_settlement`, `strike_amnesty`, `compact_partner`; cast adds Sena, Marco. |
| `region-ibicui-port-rota` | 5.1 (frontmatter, unlisted) | (none in frontmatter) | labour-movements | Strike's end: 5.1 becomes `turnIndex >= strike_followup_due + 1`; opening line per `strike_settlement`; writes `strike_settled = true` under agreement or compact. |
| `region-ibira-landing` | 6.1 (frontmatter, unlisted) | (none in frontmatter) | great-projects | Widen when to include great_project4 == 5 |
| `region-mognagna-bookings` | 7.2 (frontmatter, unlisted) | (none in frontmatter) | pacing-quiet-government | Optional merge host for region-mognagna-coast-terms. |
| `region-mognagna-coast-terms` | 6.3 (frontmatter, unlisted) | (none in frontmatter) | pacing-quiet-government | Optional merge: fold (6.3) into region-mognagna-bookings (7.2). |
| `region-mognagna-land-register` | 6.3 (frontmatter, unlisted) | (none in frontmatter) | labour-movements | Name sides (Bento Arruda's Landless Workers' Front; a Coronel); add fourth option `coronel_pact = true`; hearings write `coronel_challenged = true`; hearings cost 12 → 8 FC if `judicial_target == 2`. |
| `region-mognagna-route-notice` | 7.1 (frontmatter, unlisted) | (none in frontmatter) | pacing-quiet-government | Optional merge: fold (7.1) into region-mognagna-title-report (7.3) as opening [if] paragraph. |
| `region-mognagna-title-report` (2 dossiers) | 7.3 (frontmatter, unlisted) | (none in frontmatter) | labour-movements | Consumer: adds a line for `occupation` and reads `coronel_pact` / `coronel_challenged`. |
| `region-mognagna-title-report` (2 dossiers) | 7.3 (frontmatter, unlisted) | (none in frontmatter) | pacing-quiet-government | Optional merge host for region-mognagna-route-notice. |
| `region-tapira-planting-estimate` | 7.2 (frontmatter, unlisted) | (none in frontmatter) | labour-movements | Read `tapira_bailout`; add choice making intake repairs conditional on posting crews' pay date (`tapira_crews_posted`); `tapira_intake_repairs` gets a reader. |
| `region-tapira-trial` | 7.1 (frontmatter, unlisted) | (none in frontmatter) | education-technology | Move to 4.2; `when` becomes higher_ed or strawberry_research or `tech_partner` or `veldmoor_exchange == 'accepted'` (drop `done.term-tapira`); "Senate" becomes "Congress". |
| `region-tapira-trial-record` | 7.2 (frontmatter, unlisted) | (none in frontmatter) | education-technology | Move to 5.1; writes `tapira_trial_recorded`, now read by `term-tapira`. |
| `region-taua-second-scope` | floating / unlisted | marne | great-projects | Kept; new term-project-site-second mine branch routes to it; consulted round-1 road scope reaches the full yard through it |
| `region-tekoku-library` | 6.2 (frontmatter, unlisted) | (none in frontmatter) | nationalism-identity | C2: festival nf_course -1, cultural_power +1; museum education small; new 14 FC national-history room option (tekoku_heritage = national); held feeds meter +0.5. |
| `region-tekoku-library-report` | 7.2 (frontmatter, unlisted) | (none in frontmatter) | nationalism-identity | C2: add a line for tekoku_heritage = national. |
| `region-tekoku-representation-petition` | 5.1 (frontmatter, unlisted) | (none in frontmatter) | nationalism-identity | C1: when replace flag.crisis_impasse with (flag.crisis_impasse or flag.crisis_nf_mobilization); keep approval gates; opening line conditioned on source. |
| `region-tekoku-status` | 6.1 (frontmatter, unlisted) | (none in frontmatter) | nationalism-identity | C1: same gate change; source-conditioned opening line; if separation shown and relation.mondrath <= -6 governor mentions Mondrath consulate offer (read only). |
| `term-archives` | 5.1 (calendar) | salgado, delmar | armed-forces-files | `when`: `done.p2-files && flag.files_petition` plus `!flag.files_petition` registry-notice variant; openings per petition 1/2/3; `archive_reply` read by N1. |
| `term-arenza` (2 dossiers) | 6.3 (calendar) | (none in frontmatter) | economy-market | (Cross-dep, unmeasured idea) moving term-arenza earlier (6.3 -> 5.2) would add up to three export turns |
| `term-arenza` (2 dossiers) | 6.3 (calendar) | (none in frontmatter) | foreign-regional | New `when` with reopening for `np_seed == 0`; cast Arguedas, Aroun; cattle-quota price; add "Sign customs only" (`narrow`); make `revision` resolve at 7.1; write `arenza_cattle_quota`. |
| `term-award-1-1` (2 dossiers) | 3.3 (calendar) | marne, fontes | great-projects | when becomes "flag.great_project == 1 && !flag.project1_held"; three [if] openings by stance (parallel / consulted / forced) with stance-specific sign options |
| `term-award-1-1` (2 dossiers) | 3.3 (calendar) | marne, fontes | pacing-quiet-government | Selected GP1 award (term-award-1-x, 3.3) required: true when its when holds; coordinate with great-projects (it changes term-award-1-1). |
| `term-award-1-4` | 3.3 (calendar) | marne, fontes | pacing-quiet-government | Same: required: true when selected. |
| `term-award-1-6` | 3.3 (calendar) | marne, fontes | pacing-quiet-government | Same: required: true when selected. |
| `term-award-2-1` (3 dossiers) | 6.1 (calendar) | marne, fontes | corruption | Round-2 award scenes (term-award-2-1 to 2-6): add the national-firm contractor option (alternative to repeating `p3-project-incident`). |
| `term-award-2-1` (3 dossiers) | 6.1 (calendar) | marne, fontes | education-technology | Same rare-earth gate as `p3-project-incident` mine branch: one prose variant and one cost change per branch; detail handed to Great Projects arc. |
| `term-award-2-1` (3 dossiers) | 6.1 (calendar) | marne, fontes | great-projects | Round-2 prices reordered (Mine 65); award writes award_signed = <id>; richer than one line |
| `term-award-2-2` (2 dossiers) | 6.1 (calendar) | marne, fontes | education-technology | Cost by `hub_partner` (50 / 55 / 60 FC); new [once] choice paid placements (`hub_scope = industry`) or keep public (`hub_scope = public`). |
| `term-award-2-2` (2 dossiers) | 6.1 (calendar) | marne, fontes | great-projects | Round-2 price Hub 50; award writes award_signed = <id> |
| `term-award-2-3` | 6.1 (calendar) | marne, fontes | great-projects | Round-2 price Water 43 -> 48; award writes award_signed = <id> |
| `term-award-2-4` | 6.1 (calendar) | marne, fontes | great-projects | Round-2 price Rail 68; award writes award_signed = <id> |
| `term-award-2-5` | 6.1 (calendar) | marne, fontes | great-projects | Round-2 price River 40 -> 72; award writes award_signed = <id> |
| `term-award-2-6` | 6.1 (calendar) | marne, fontes | great-projects | Round-2 price Sanitation 36; award writes award_signed = <id> |
| `term-budget-bargain` | 2.2 (calendar) | avros, mertens | corruption | `kesht_avros_file` lets Lara discipline the bench here (PM +) (or in `term-bench-after-avros`). |
| `term-campaign` (3 dossiers) | 8.2 (calendar) | (none in frontmatter) | corruption | Lucas can be attacked with the inherited CP port scandal only if Lara's own `exposure()` is 0. |
| `term-campaign` (3 dossiers) | 8.2 (calendar) | (none in frontmatter) | endings-reachability | Add three conditional lines from Livia or the aide reading `record.main_rival` and states where Lara trails; no new choices. |
| `term-campaign` (3 dossiers) | 8.2 (calendar) | (none in frontmatter) | pacing-quiet-government | Opens with record_focus claim as default appearance; reads late_service_public (one claim); former minister campaigns for/against (cabinet_departure released). |
| `term-campaign-ibicui` (5 dossiers) | 8.2 (calendar) | (none in frontmatter) | cartels-security | Add one `[if:]` line read from `rt_status`/`bp_status`, `cartel_dominance` and `cartel_war`. |
| `term-campaign-ibicui` (5 dossiers) | 8.2 (calendar) | (none in frontmatter) | economy-state | Consume econ-wage-floor outcome |
| `term-campaign-ibicui` (5 dossiers) | 8.2 (calendar) | (none in frontmatter) | labour-movements | One resident line and at most one +2 option reading `strike_settlement`, `compact_enforced`, `marco_platform` (Marco on stage; +2 signed and bond held, −2 warned). |
| `term-campaign-ibicui` (5 dossiers) | 8.2 (calendar) | (none in frontmatter) | personal-arc | One line if celia_died (campaign Ibicuí stop). |
| `term-campaign-ibicui` (5 dossiers) | 8.2 (calendar) | (none in frontmatter) | representation-parties | Same conditional line as Tekoku (record claim / damage control). |
| `term-campaign-ibira` (4 dossiers) | 8.2 (calendar) | (none in frontmatter) | cartels-security | Add `[if:]` line from `rt_status`/`bp_status`, `cartel_dominance`, `cartel_war`; under dominance add choice "Accept the help to fill the hall" (`campaign.ibira += 2`, `corruption +1`). |
| `term-campaign-ibira` (4 dossiers) | 8.2 (calendar) | (none in frontmatter) | labour-movements | One resident line and at most one +2 option reading `ibira_camp`. |
| `term-campaign-ibira` (4 dossiers) | 8.2 (calendar) | (none in frontmatter) | pacing-quiet-government | Mayor from term-dry-river is local host or critic per ibira_river_service (none reading if skipped). |
| `term-campaign-ibira` (4 dossiers) | 8.2 (calendar) | (none in frontmatter) | representation-parties | Reverse line (seat loss), plus claim for transfer_safeguard or equalization. |
| `term-campaign-mognagna` (5 dossiers) | 8.2 (calendar) | (none in frontmatter) | armed-forces-files | Read `files_outcome` and `files_next_term` (listed as consumer in C5 and N4). |
| `term-campaign-mognagna` (5 dossiers) | 8.2 (calendar) | (none in frontmatter) | education-technology | Add teacher line if `initiative.basic_education` (+2 option, "the posts that are filled"). |
| `term-campaign-mognagna` (5 dossiers) | 8.2 (calendar) | (none in frontmatter) | labour-movements | One resident line and at most one +2 option reading `occupation`, `coronel_pact`. |
| `term-campaign-mognagna` (5 dossiers) | 8.2 (calendar) | (none in frontmatter) | religion | Add one campaign line reading Communion faction opinion (and `holy_visit`); `campaign.mognagna` added on the pulpit path. |
| `term-campaign-mognagna` (5 dossiers) | 8.2 (calendar) | (none in frontmatter) | representation-parties | Reverse line (seat loss), plus claim for transfer_safeguard or equalization. |
| `term-campaign-tapira` | 8.2 (calendar) | (none in frontmatter) | labour-movements | One worker line and at most one +2 option reading `tapira_bailout`, `tapira_crews_posted`; "the intake is open" reads `tapira_intake_repairs`. |
| `term-campaign-tekoku` (3 dossiers) | 8.2 (calendar) | (none in frontmatter) | education-technology | Add promised university question varying by `strawberry_status`, `hub_intake`, `ballistics_milestone`, `grad_student`; option 1 also for `strawberry_status == retained` with `campaign.tekoku += 3`. |
| `term-campaign-tekoku` (3 dossiers) | 8.2 (calendar) | (none in frontmatter) | nationalism-identity | N2 consumer: campaign-tekoku lines read nf_rally_response / crisis_nf_mobilization. |
| `term-campaign-tekoku` (3 dossiers) | 8.2 (calendar) | (none in frontmatter) | representation-parties | One conditional line: honest-record claim if population/GDP enacted; damage control if lessa_unanswered or impasse waited out; each-state-counts-once reminder under pec_electoral_effective. |
| `term-case` | 7.3 (calendar) | livia | corruption | Widen `when` to also open on `own_file == 'cooperate'`/`'pending'` or published press story with `lara_benefit > 0`; opening lines per source; `avros_envelope == 3` exhibit. |
| `term-civilian-authority` (3 dossiers) | floating / unlisted | livia, voss | armed-forces-files | Gate per C1 (needs `done.term-barracks-warning`); name council and Cazal; survival = two of five conditions; else `term_ending = 'coup'`; survival writes `authority_survived`, `armed_forces capacity_rv -15`. |
| `term-civilian-authority` (3 dossiers) | floating / unlisted | livia, voss | endings-reachability | Make choices matter (legislature / counsel ruling / passive, each own survival test); write `removal_kind = command`, `command_crisis_survived`; Voss refusal and Mertens acting-president lines. |
| `term-civilian-authority` (3 dossiers) | floating / unlisted | livia, voss | personal-arc | Set ending_free_to_travel and ending_private_contact_available on removal so that ending gets personal options. |
| `term-debt` | 2.3 (calendar) | fontes | great-powers-debt | Borrowing writes fund_conditions = true unless fund_terms_eased; show-if lines on Fund cap and sale list; eased terms halve the borrow cap, no conditions |
| `term-delivery-late` (3 dossiers) | 7.3 (calendar) | marne | economy-state | Must read cash or legacy.reserve: no "the next Treasury inherits the bill" line when the reserve covers the second project |
| `term-delivery-late` (3 dossiers) | 7.3 (calendar) | marne | great-projects | New when: any slot selected (great_project or great_project2 or great_project3 or great_project4); one line per awarded-not-operating or held slot; "no second appraisal" line |
| `term-delivery-late` (3 dossiers) | 7.3 (calendar) | marne | pacing-quiet-government | required: true (7.3) once great-projects widens its when to any selected project. |
| `term-election` | 8.3 (calendar) | (none in frontmatter) | representation-parties | One clerk line when pec_electoral_effective. |
| `term-epilogue` (16 dossiers) | 8.3 (calendar) | livia, mertens, salgado, amanda | armed-forces-files | One line per `files_outcome` (5) plus `families_visit`; `coup` opening; `authority_survived` line; palace Guard-save line; three Voss variants. |
| `term-epilogue` (16 dossiers) | 8.3 (calendar) | livia, mertens, salgado, amanda | cartels-security | Add drafted lines from `TERM-ENDINGS.md` 809-813 (both dismantled / one surviving) plus one dominance line and one war-won line. |
| `term-epilogue` (16 dossiers) | 8.3 (calendar) | livia, mertens, salgado, amanda | corruption | Acting minister when resigned; lines: Avros's trial or still in office; department surviving or folded; Amanda's notebook; exile companions; Celia's private care or reported queue jump. |
| `term-epilogue` (16 dossiers) | 8.3 (calendar) | livia, mertens, salgado, amanda | economy-market | Two new epilogue lines (tax reform; concessions); also read port_concession from S1 and concession operation from S4 |
| `term-epilogue` (16 dossiers) | 8.3 (calendar) | livia, mertens, salgado, amanda | economy-state | Lines for port_settlement, surplus/reserve, wage floor; handover line must not say next Treasury inherits the bill when cash covers it |
| `term-epilogue` (16 dossiers) | 8.3 (calendar) | livia, mertens, salgado, amanda | education-technology | Eight one-sentence Amanda lines: hub (`hub_intake`), basic schools, `strawberry_status`, trial, Veldmoor returnees, `grad_student`, Kaval resigned, Ballistics cohort. |
| `term-epilogue` (16 dossiers) | 8.3 (calendar) | livia, mertens, salgado, amanda | endings-reachability | Add one national line per arc (18-row table): coup/legitimacy openings, cartels, corruption x3, great powers/debt, Mondrath, each Great Project, education, labour, religion, NF, armed forces, palace, Tapira, personal direction, exile. |
| `term-epilogue` (16 dossiers) | 8.3 (calendar) | livia, mertens, salgado, amanda | foreign-regional | Keep Aroun's lines; add one line each for Veldmoor academy, Tarev patrol or closure, Mondrath trade protocol, Arguedas friendship (`arenza_personal_note`). |
| `term-epilogue` (16 dossiers) | 8.3 (calendar) | livia, mertens, salgado, amanda | great-powers-debt | Fontes's handover names the balance vs inherited in words and who holds it; Aroun's line per foreignStance(); dependent stance "terms of survival" line |
| `term-epilogue` (16 dossiers) | 8.3 (calendar) | livia, mertens, salgado, amanda | great-projects | One line per operating project id saying what people use; one line per combo flag; read legacy.project<id> or drop the flag |
| `term-epilogue` (16 dossiers) | 8.3 (calendar) | livia, mertens, salgado, amanda | labour-movements | Amanda lines for `strike_settlement` (or unresolved), `compact_enforced`, `occupation`, `coronel_pact`, `tapira_bailout`, `ibira_camp`; Marco note only if `marco_bond == 'held'`, else Voice clipping. |
| `term-epilogue` (16 dossiers) | 8.3 (calendar) | livia, mertens, salgado, amanda | nationalism-identity | N6 block "The Front after the term" (nf_line, nf_pact, Solano winner, Tekoku transferred, indigenous line); lines for tekoku_heritage national, Veldra name, bond holders, archive held/curated/shelved. |
| `term-epilogue` (16 dossiers) | 8.3 (calendar) | livia, mertens, salgado, amanda | pacing-quiet-government | One line each for record_focus, day_off, cabinet_departure, ibira_river_service, late_service_public. |
| `term-epilogue` (16 dossiers) | 8.3 (calendar) | livia, mertens, salgado, amanda | personal-arc | requests block on every non-terminal ending incl. removed and reelected ("first weekend"); new record beat by amanda_status and lara_course; lease needs lara_benefit; celia_died variants; sister_application reader. |
| `term-epilogue` (16 dossiers) | 8.3 (calendar) | livia, mertens, salgado, amanda | religion | Add 5-7 one-line reads: donations register; Celia at parish kitchen; Kaval's resignation or unchanged timetable; holiday; unfiled appropriation; Durres on platform; Holy Father photograph. |
| `term-epilogue` (16 dossiers) | 8.3 (calendar) | livia, mertens, salgado, amanda | representation-parties | Lines for vote.term_lessa == 'passed', representation == 'output', pec_electoral_effective, passed status quo, impasse_outcome == 5, opp_collected, constitution.service == 'merit', next-term coalition. |
| `term-export-order` | floating / unlisted | aroun, marne | foreign-regional | Available on `arenza_terms` `signed` or `narrow`. |
| `term-export-port-clearance` | floating / unlisted | marne | labour-movements | Stays the only exit for an unresolved strike when the port-gate follow-up is skipped; epilogue says so. |
| `term-final-address` (11 dossiers) | 8.2 (calendar) | (none in frontmatter) | armed-forces-files | Read `files_outcome` and `files_next_term` (listed as consumer in C5 and N4). |
| `term-final-address` (11 dossiers) | 8.2 (calendar) | (none in frontmatter) | corruption | Wire manuscript fragment "decisions still before institutions" to `hearing_closed` / `own_file`. |
| `term-final-address` (11 dossiers) | 8.2 (calendar) | (none in frontmatter) | economy-market | Consume S6 flags (tax reform, concessions) as a later consumer |
| `term-final-address` (11 dossiers) | 8.2 (calendar) | (none in frontmatter) | economy-state | Consume econ-investment-pause and econ-surplus outcomes |
| `term-final-address` (11 dossiers) | 8.2 (calendar) | (none in frontmatter) | education-technology | One line (no new topic) reading `strawberry_status`. |
| `term-final-address` (11 dossiers) | 8.2 (calendar) | (none in frontmatter) | endings-reachability | Replace three generic topics with manuscript topic hub reading `record.*` (economy, institutions, accountability, neighbours, services, safety, what has opened); close options; write `address.<sphere>`, `address_programme`, `address_owned`. |
| `term-final-address` (11 dossiers) | 8.2 (calendar) | (none in frontmatter) | foreign-regional | New [once] topic "Talk about our neighbours", always shown; five fragments with stage I/II/III variant plus Mondrath addendum; writes `address_neighbours = true`. |
| `term-final-address` (11 dossiers) | 8.2 (calendar) | (none in frontmatter) | great-powers-debt | Add topic "Kunasai abroad" ([show if: flag.final_address == 'full'], [once], address_abroad = true); lines by foreignStance(); one debt sentence by path |
| `term-final-address` (11 dossiers) | 8.2 (calendar) | (none in frontmatter) | great-projects | "Tell them what has opened" gets per-id variant lines |
| `term-final-address` (11 dossiers) | 8.2 (calendar) | (none in frontmatter) | pacing-quiet-government | Offer the paragraph matching record_focus first. |
| `term-final-address` (11 dossiers) | 8.2 (calendar) | (none in frontmatter) | representation-parties | Add lines for output (GDP) representation and pec_electoral_effective. |
| `term-final-allocation` (4 dossiers) | 6.2 (calendar) | fontes | economy-state | With T3, offer Health and Education high tiers; fund_conditions blocks high tiers |
| `term-final-allocation` (4 dossiers) | 6.2 (calendar) | fontes | education-technology | Reads `education_restore_promise` as a Kaval line. |
| `term-final-allocation` (4 dossiers) | 6.2 (calendar) | fontes | great-powers-debt | While fund_conditions holds, high tiers cannot be signed |
| `term-final-allocation` (4 dossiers) | 6.2 (calendar) | fontes | pacing-quiet-government | Show ibira_river_service = deferred as an eligible line. |
| `term-final-forecast` | 6.1 (calendar) | fontes | pacing-quiet-government | Read midterm_budget_reserved in one line. |
| `term-forum` | 8.2 (frontmatter, unlisted) | lucas, solano | nationalism-identity | N5: give Solano a second line varied by nf_line; read forum_authority there or drop it. |
| `term-hearing` | 8.1 (calendar) | (none in frontmatter) | personal-arc | "Sign the resignation" gets no tag; reads amanda_status / amanda_witness (corruption dossier consumer). |
| `term-hearing-finding` (3 dossiers) | 8.2 (frontmatter, unlisted) | (none in frontmatter) | corruption | Replace removal rule: (`lara_benefit >= 2` or `corruption >= 4` without `hearing_counsel`) and no PM/OPP blocking minority; press modifiers; read `hearing_counsel`, `hearing_closed`. |
| `term-hearing-finding` (3 dossiers) | 8.2 (frontmatter, unlisted) | (none in frontmatter) | endings-reachability | Condition to `flag.corruption >= 4 && opinion.pm <= -2 && (opinion.opp < 2 or flag.anticorruption_formed)`; write `removal_kind = senate`. |
| `term-hearing-finding` (3 dossiers) | 8.2 (frontmatter, unlisted) | (none in frontmatter) | personal-arc | Consumer of amanda_status (witness notes as exhibit, with corruption dossier). |
| `term-labor-compact` (2 dossiers) | 6.2 (frontmatter, unlisted) | salgado | economy-state | Move from 6.2 to 4.3, or open it 4 turns after the mandate; quote the port deal (port_settlement) |
| `term-labor-compact` (2 dossiers) | 6.2 (frontmatter, unlisted) | salgado | labour-movements | Remove `chapter: 6`; new `when` allowing 5.2 if `compact_partner == 'confederation'`, blocked by `compact_paused`; reads `compact_partner`, `compact_exemption`; registration clears `strike_unresolved` if `strike_settlement == 'compact'`. |
| `term-last-afternoon` | 8.3 (frontmatter, unlisted) | livia | endings-reachability | Optionally absorb NEW 4 "The Archive Box" (merge if the scene budget is tight). |
| `term-last-interview` (2 dossiers) | 8.2 (frontmatter, unlisted) | (none in frontmatter) | economy-market | Consume S6 flags as a later consumer |
| `term-last-interview` (2 dossiers) | 8.2 (frontmatter, unlisted) | (none in frontmatter) | pacing-quiet-government | Asks about the honest line (record_focus = honest) and "the Saturday in the photograph" (day_off; unset = never took one). |
| `term-late-family` (2 dossiers) | 7.2 (calendar) | celia | pacing-quiet-government | One line from Celia or Amanda reading day_off. |
| `term-late-family` (2 dossiers) | 7.2 (calendar) | celia | personal-arc | when adds flag.mother_visits_promised or done.personal-family-call; celia_died variant (father hosts); absence line; reads brother_permit, family_helped, celia_gift, sister_application, celia_visits; knows the scare. |
| `term-late-services` (2 dossiers) | 7.2 (calendar) | dara | education-technology | Widen `when` to transfers or basic_education or higher_ed or `kaval_letter`; education variant reads `school_term_followup`; Kaval may resign (`kaval_resigned = true`) unless promise kept. |
| `term-late-services` (2 dossiers) | 7.2 (calendar) | dara | pacing-quiet-government | Widen when from flag.initiative.transfers to flag.first_budget_signed; one ministry reports last run; rename flags late_service_public / late_service_followup with readers. |
| `term-lessa-return` | floating / unlisted | mertens, lessa | representation-parties | Bill term_lessa_return: independents position 0 (data change); remains the promised second sitting. |
| `term-mandate-education` | 2.3 (calendar) | (none in frontmatter) | education-technology | Fix title "Nadia Daes" to Helena Kaval and "the host" reply; remember `education_floor_first`; new [once] Veldmoor twenty-places question writing `veldmoor_exchange = accepted / declined`. |
| `term-mandate-education-late` (2 dossiers) | 6.2 (calendar) | (none in frontmatter) | education-technology | Same title fix; no Veldmoor question; Kaval states no hub effect ("it helps the next government more than this one"). |
| `term-mandate-education-late` (2 dossiers) | 6.2 (calendar) | (none in frontmatter) | religion | N5 branch when `faith_concession == 'curriculum'`: Kaval asks to withdraw "family hour" or accept resignation; withdraw / keep (`kaval_resigned`) / voluntary hour compromise. |
| `term-mandate-justice` (2 dossiers) | 2.3 (calendar) | (none in frontmatter) | corruption | `[if: flag.avros_envelope == 2]` Salgado returns to sealed envelope: open now (`avros_envelope = 1`) or keep sealed (`envelope_sealed_after_budget = true`, Salgado -). |
| `term-mandate-justice` (2 dossiers) | 2.3 (calendar) | (none in frontmatter) | labour-movements | Split "Strengthen judicial capacity" into cartels vs land fraud in Mognagna and Tapira, writing `judicial_target = 1 / 2` (revives dead flag; shared with cartels-security). |
| `term-mandate-justice-late` | 6.2 (calendar) | (none in frontmatter) | labour-movements | Same split writing `judicial_target = 1 / 2`. |
| `term-mandate-planning` | 2.3 (calendar) | (none in frontmatter) | great-projects | "Staff the Great Project office" made meaningful (due-date slip without it; one free oversight action per chapter with it) or dropped |
| `term-mandate-planning-late` | 6.2 (calendar) | (none in frontmatter) | great-projects | Same as term-mandate-planning (the 6.2 instance of the dead "Staff the Great Project office" choice) |
| `term-memorial` (3 dossiers) | floating / unlisted | (none in frontmatter) | armed-forces-files | One conditional line: federal police officer reads protection log if `jaguars_defunded`; Guard lines the street in green if kept. |
| `term-memorial` (3 dossiers) | floating / unlisted | (none in frontmatter) | endings-reachability | Add national lines already public at the moment of death (projects operating, treaty in force, Tekoku status), filtered on `term_ending`. |
| `term-memorial` (3 dossiers) | floating / unlisted | (none in frontmatter) | personal-arc | Add family lines (father, siblings; Celia if alive) and Amanda per amanda_status; keep to three lines; reads the record beat. |
| `term-midterm-allocation` (3 dossiers) | 5.1 (calendar) | fontes | economy-state | With T3, offer Health and Education high tiers (cash-only check stays); fund_conditions blocks high tiers |
| `term-midterm-allocation` (3 dossiers) | 5.1 (calendar) | fontes | great-powers-debt | While fund_conditions holds, high tiers cannot be signed (Fontes: "the Fund's ceiling"); term-debt-second runs before it |
| `term-midterm-allocation` (3 dossiers) | 5.1 (calendar) | fontes | pacing-quiet-government | Set required: true (5.1); "keep the balance" is refusal route; midterm_budget_reserved gets readers (news, one line in term-final-forecast). |
| `term-nomination` (7 dossiers) | 8.1 (calendar) | avros, livia | corruption | Delegate lines per `bench_leader`; CA/CP lines reading `own_file`. |
| `term-nomination` (7 dossiers) | 8.1 (calendar) | avros, livia | economy-market | Add one line from Livia or Mertens before the CP option: the PM base will not follow her onto that ticket (better: apply T6) |
| `term-nomination` (7 dossiers) | 8.1 (calendar) | avros, livia | economy-state | CV invitation text reads the wage-floor answer and port_settlement |
| `term-nomination` (7 dossiers) | 8.1 (calendar) | avros, livia | endings-reachability | Named with `term-public-record` in the 8.1 CHANGE; PM nomination needs `opinion.pm >= -2` this term after refusing the Senate delegation. |
| `term-nomination` (7 dossiers) | 8.1 (calendar) | avros, livia | labour-movements | Widen CV invitation gate (`strike_settlement == 'agreement'`, `marco_platform == 'signed'`), hide if `occupation == 'evicted' && marco_bond == 'broken'`; Keln lines; PM line on Sena's delegates abstaining. |
| `term-nomination` (7 dossiers) | 8.1 (calendar) | avros, livia | pacing-quiet-government | Livia refers to record_focus; partner remembers cabinet_departure = coalition. |
| `term-nomination` (7 dossiers) | 8.1 (calendar) | avros, livia | representation-parties | Replace flag.pec_veto == 'line_item' with flag.constitution.veto == 'line_item'; accepted CV/CP coalition_offer can replace opinion checks for the invitation. |
| `term-palace-incident` | floating / unlisted | (none in frontmatter) | nationalism-identity | C6: read jaguars_trimmed and jaguars_kept in the palace-incident text, or drop the flags. |
| `term-palace-return` | floating / unlisted | (none in frontmatter) | cartels-security | Add one Kesht line tying the attempt to the river cases when foreign shielding or domestic monitoring is funded. |
| `term-pec-draft` | 4.1 (calendar) | lessa, mertens, livia, salgado | representation-parties | Read reform_position; add OPP price block (opp_package_price); add CA merit clause (pec_service); remove equal-state option (moves to term-pec-second-reading); Mertens names red lines. |
| `term-pec-vote` | 4.1 (calendar) | livia, lessa | representation-parties | Keep "let the current rules stand"; add deferral "Hold the package for the next sitting" (pec_deferred = true, impasse +2, opens second reading). |
| `term-project-second` (2 dossiers) | 5.3 (calendar) | marne, fontes | education-technology | Hub option `[show if: flag.project1_awarded != 2 && flag.knowledge_base]`; Marne line varies by `hub_partner`; Marne explains when hub is not offered. |
| `term-project-second` (2 dossiers) | 5.3 (calendar) | marne, fontes | great-projects | Becomes a model-room hub (Marne, Fontes; Kaval for the hub) pitching river, water, hub; optional "Add a second priority" writes great_project4 |
| `term-public-record` (3 dossiers) | 8.1 (calendar) | livia | economy-state | Consume econ-investment-pause outcome |
| `term-public-record` (3 dossiers) | 8.1 (calendar) | livia | endings-reachability | One conditional line: if `hearing_requested && !term_ending`, the committee's schedule continues whatever the election brings (registrar passage). |
| `term-public-record` (3 dossiers) | 8.1 (calendar) | livia | representation-parties | Consumer of commencement outcomes (currently only reads population). |
| `term-runoff` (2 dossiers) | 8.3 (calendar) | (none in frontmatter) | endings-reachability | "Stand on the programme" gives `campaign.<two states where Lara trails> +1`; "Make no further appearances" removes it; remove or read `runoff_statement`. |
| `term-runoff` (2 dossiers) | 8.3 (calendar) | (none in frontmatter) | representation-parties | Read runoff_statement in the epilogue, or delete it. |
| `term-strait-bulletin` (2 dossiers) | floating / unlisted | (none in frontmatter) | endings-reachability | Add national lines public at outbreak; second beat: Foreign Minister's last confirmed notice and the successor's broadcast; stays terminal. |
| `term-strait-bulletin` (2 dossiers) | floating / unlisted | (none in frontmatter) | foreign-regional | Expand to the bulletin plus a short Aroun/Amanda beat (the address that will not be given), like `term-memorial`. |
| `term-strait-crisis` | floating / unlisted | (none in frontmatter) | foreign-regional | Aroun replaces "Foreign Minister"; names Mondrath inspection regime; five choices each writing `strait_outcome` (mediated / rerouted / conceded / standoff; verify as standoff without NF gain). |
| `term-strait-verification` | floating / unlisted | (none in frontmatter) | foreign-regional | Existing scene becomes the war check fired next turn after `standoff`. |
| `term-tapira` (2 dossiers) | 5.2 (calendar) | (none in frontmatter) | education-technology | If `tapira_trial_recorded`, planting measure costs 5 FC instead of 9 and grower mentions trial plots; `tapira_trial_held` read as one line. |
| `term-tapira` (2 dossiers) | 5.2 (calendar) | (none in frontmatter) | labour-movements | Reframe as GDD drought and bailout: growers' association and crew foreman; choices bailout 15 FC, bailout crews first, existing planting measure, no bailout; writes `tapira_bailout`. |

Scenes touched by four or more dossiers: `term-epilogue` (16); `term-final-address` (11); `term-nomination` (7); `term-campaign-mognagna` (5); `term-campaign-ibicui` (5); `p3-project-incident` (5); `term-final-allocation` (4); `term-campaign-ibira` (4).

## Part C. Engine, data and tuning changes

### C1. Conflicts: two or more dossiers on the same constant or rule

The rows below are this index's reading of Part C2; each cites the dossiers involved. "Incompatible" means the two changes cannot both be applied as written; "stacking" means they can, but nobody has measured the sum.

| # | File and rule | Dossiers and what each wants | Kind |
|---|---|---|---|
| C1-1 | `content/ministries.json`, Defense `high` (line 9), Mondrath aggressiveness | endings-reachability: `aggressiveness_rv` +0.3 to +0.15 per turn. foreign-regional: keep -0.3 relation / +0.3 aggressiveness | Incompatible |
| C1-2 | `content/ministries.json`, Defense `high`, other effects on the same line | cartels-security: `[cartels capacity -2]` to `[cartels capacity_rv -1.5]`. armed-forces-files: add `[armed_forces capacity_rv +3]` and `[armed_forces opinion +1]`. armed-forces-files barracks meter reads `budget.defense` high as -1; cartels war meter -1, dominance meter -2 | Stacking (four dossiers edit one tier) |
| C1-3 | `src/core/tuning.ts` `TUNING.debt.borrowMaxShareOfBalance` and the borrowing growth term | great-powers-debt: 0.15 to 0.06 (about 70 bn), x 0.5 with `fund_terms_eased`. economy-market: leave the cap; T9 arrears drag -0.002% per turn per bn; T10 borrowing growth lasts six turns. economy-state: route S relies on the 176 bn draw; T4 splits `extractiveCol` so borrowing costs 0 CoL while Health and Education are regular or better | Incompatible as a set; one borrowing model must be chosen |
| C1-4 | `src/core/tuning.ts` `resources.costElasticity` vs the tax cut | economy-state T2: 1 to 1.1 (market arrears 412 to 670). economy-market T2: cut domestic -3% / trade -2% to -2% / -1%; T3: `costPerCapita x 0.96` when `tax_reformed = 2` (arrears 574 to 175) | Pull in opposite directions on the market line; economy-state asks to "agree on one" |
| C1-5 | `content/crises.json` strikes, `strike_palliatives` | economy-market T5: weight -4 to -3. labour-movements: keep -4, expire after four turns (`strike_palliatives_until`) | Incompatible on the weight; the expiry is compatible with either |
| C1-6 | `content/crises.json` strikes, other terms | labour-movements: `port_talks` -1.5 to -1; `strike_settled` -4; `compact_paused` +1; signal `at` 0.6 to 0.8. economy-market: `port_concession = wage_floor` -3, `plain` +1. economy-state: `port_settlement` -1.5. cartels-security: `periphery_security` -1, `cartel_war` +1. great-projects: passive combo 6+security -2; replace `!(great_project == 6)` with the award flags (labour-movements adopts this). personal-arc: restore `marco_deadline` as a small negative weight, or delete the flag | Stacking on a threshold of 7.5. `periphery_security` is -1 in one dossier and -2 in another. The port deal has two flags with different weights (Part F) |
| C1-7 | `content/crises.json` `civilian_authority` | armed-forces-files: static-sum barracks meter, threshold 6, warn at 0.75, fires only if `done.term-barracks-warning`. endings-reachability: move inputs into weighted pressure terms; a separate entry for `term-command-warning` (threshold 1, chapters 4-6); `command_assured` raises the threshold by 1 | Same direction, different numbers and a duplicate warning scene (E2-1) |
| C1-8 | `content/crises.json` `palace_incident` and `src/game/term-story.ts:287-298` | armed-forces-files: meter with step 0.6; survival counter base 2, cap 3; remove the `informants == 2` bypass. cartels-security: change `when` to `(flag.cartel_war == true or flag.cartels_provoked) && capacity.cartels >= 60`; keep `informants == 2` as a -1.5 war-meter term | Compatible if one owner writes both; armed-forces-files hands the inputs to cartels-security |
| C1-9 | `content/crises.json` `strait_escalation` | foreign-regional: weighted meter, threshold about 6, drop `done.p2-mondrath` from the gate. endings-reachability: same request in general terms | Compatible; foreign-regional has the numbers |
| C1-10 | New crisis entries | cartels-security `cartel_war`, `cartel_dominance`; religion `faith_unrest`; nationalism-identity `nf_mobilization`; education-technology `brain_drain`; foreign-regional Tarev border; endings-reachability `legitimacy` and the command-warning entry; great-powers-debt optional creditor-pressure meter. pacing-quiet-government: `crisisMaxPerTurn: 1` in `src/core/crisis.ts` | Eight or nine new meters; all depend on pacing's cap. Orders collide: `term-barracks-warning` and `term-command-warning` both use -15 |
| C1-11 | `src/game/growth.ts` crisis shock | corruption: exempt `avros` (`economic: false`). education-technology: `brain_drain` shares `crisisShock` / `crisisDrag`. great-powers-debt: repudiation = one crisis shock, default = two | Compatible; the per-crisis `economic` field should be set for every new crisis |
| C1-12 | `src/game/election.ts` `submission()` | great-powers-debt: full list of weights (`fund_conditions` +1, `federation_ore_first` +2, `zharan_port` lease +2 / berth +1, B +3, C +2, A +1, D -1, E1 -2, ...). foreign-regional: split into Federation and Zharan sub-sums; `tarev_stance` and `tarev_outcome` +1; -1 at `partnership_stage >= 2`. economy-market: `export_agreement = concession` +1. great-projects: `zharan_trade == 'mognagna'` +1, not `hub_partner == 'veldmoor'`. nationalism-identity: `domestic_bond` -1 | Stacking. The ore deal can be counted twice (`federation_ore_first` +2 and `export_agreement = concession` +1); the bond is -1 in two dossiers under two flag names |
| C1-13 | `src/game/election.ts` tilt and offsets | endings-reachability: submission in Lara's own score (-0.6 x, cap -4); `laraOffset` -9 to -7; `align` 1.2 to 1.0. great-powers-debt: split the cap (social 4, foreign 3). nationalism-identity: `tiltForeign` 0.5 to 0.7; NF loyalty -0.5 per submission degree per turn (`turn.ts:146`) | Stacking: four penalties for the same submission degree |
| C1-14 | `src/game/election.ts` `coalitionCount` | nationalism-identity: `nf_pact` (cap 3). labour-movements: `strike_settlement == 'agreement' or compact_enforced == 'both'` (cap 3). representation-parties: `opp_collected == 'honoured'` and accepted `coalition_offer.*` (+1 each, cap 2). economy-market: `concession_terms_public`. corruption: keep `port_appointed` and `term_districts` | Stacking under a cap that two dossiers state differently (3 and 2) |
| C1-15 | `src/game/election.ts` candidacy and popularity | economy-market T6: `candidacy.cp` -8 to -4 (`cpBlend` 0.5 to 0.3 optional). labour-movements: `candidacy.cv` -7 stays. `popularity.nf` writers: nationalism-identity (N1, N2, C3, C4, N5; keep within -2..+3) and endings-reachability (`term-other-lectern`, `term-senate-delegation`) | Compatible; the `popularity.nf` range guard must count the endings writers |
| C1-16 | `src/game/election.ts` `scandal()` and `exposure()` | corruption: `(corruption + 2 x lara_benefit) x scandalPerCorruption x exposure + scandalPublic`; `press_story == 'published'` 0.5; `own_file` 1. cartels-security: count `cartel_dominance` and `cartel_toll` in `scandal()`, exposure x 1.5 with the department. endings-reachability: wants a cartel input to `exposure()` | Compatible; one formula must be written |
| C1-17 | Foreign verdict function | foreign-regional: `geopoliticsOutcome()` in `election.ts` (independent / federation / zharan / first). great-powers-debt: `foreignStance()` (bloc / federation / zharan / limited / dependent / balanced). endings-reachability: `record.foreign` (bloc / federation / zharan / limited / dependent), "I consume it and do not define it" | Two functions and three value sets for one output (Part F) |
| C1-18 | `src/game/term.ts` project pace and due dates | great-projects: round-2 base 1 to 2 turns, pace from `contractor_r2`; mine contractor Zharani -1, Halvard +1, national -1; slip one turn without `great_project_works`. great-powers-debt: `zharan_port` lease -1 turn on Zharani-financed work, refused +1. cartels-security: war adds escort cost +3 FC per turn | Stacking on `project2_due` |
| C1-19 | Round-2 award prices | great-projects: River 72, Rail 68, Mine 65, Hub 50, Water 48, Sanitation 36. education-technology: hub 50 / 55 / 60 by partner. economy-market: `private_coinvestment` -20 FC on the 6.1 award. Both economy dossiers measured at today's prices (river 43 or 40, mine 65) | The economy measurements need a re-run after the price change |
| C1-20 | `src/game/growth.ts` project terms | great-projects: mine local 0.9 x clamp((stability@ibira - 40) / 30, 0.2, 1); river spillover 0.2 to 0.25, local 0.6 to 0.4; passive combos. education-technology: `projects[2].local` 0.4 to 0.6, spillover 0.15 to 0.2. cartels-security: mine export rate x 0.8 under dominance | Compatible; three dossiers edit the same table |
| C1-21 | `content/ministries.json` tiers | economy-state T3: high tiers for Health (12 FC/turn) and Education (9 FC/turn). great-powers-debt and economy-state: `fund_conditions` blocks high tiers at 5.1 and 6.2. corruption: remove `corruption += 0.2` from Planning `high`. representation-parties: `ca_terms == 'education'` needs Education at regular or better at 6.2 | Compatible |
| C1-22 | `content/world.json` compasses | armed-forces-files: `armed_forces` FORCE +6, STRUCT +3, IDEN +2. economy-state: business ECON -6, WELF -3; unions ECON 5, WELF 6, FORCE -2, STRUCT -4. foreign-regional: Arenza, Veldmoor, Tarev compasses; Vassel relation. religion: start writing Communion opinion | Compatible; alignment drift should be re-measured once |
| C1-23 | `src/game/debt.ts` domestic bonds | great-powers-debt: bonds share up to 15%, rate f(IDEN, approval) in 0.025-0.05. nationalism-identity: `domestic_bond` tranche, rate = `interestRatePerTurn - 0.012 x clamp(IDEN,0,6)/6`, max issue about 20% | Two rate formulas and two caps for one instrument |
| C1-24 | `content/chapters.json` moves | pacing-quiet-government: date fix; `term-record-review` listed at 7.1; news relisting. education-technology: `region-tapira-trial` to 4.2, `-trial-record` to 5.1 (pacing: use 5.1 if 4.2 is full). labour-movements: `region-ibicui-port-gate` and `-rota` float; `term-labor-compact` 5.2 or 6.2. representation-parties: equal-state count from 4.1 to 5.2, commencement lands at 5.3 | Compatible except the Tapira trial slot |
| C1-25 | Personal money | personal-arc: `leaseCost` 12 to 24, salary +1 per chapter from 3, clean total 20. corruption: `personal_balance += 10` on the consultancy; `lara_benefit` x 2 in `scandal()`. personal-arc: `lara_benefit` x 2 in `lara_course` and "do not double-count" | Compatible; the x 2 appears in two formulas by design |

### C2. All proposed changes, grouped by file

#### `src/core/crisis.ts`

| Target as the dossier names it | Change | Dossier | Measured number |
|---|---|---|---|
| src/core/crisis.ts | one crisis per turn: after first fires, hold others and fire at next turn end (highest meter first; tie priority: terminal-capable crises palace/civilian authority/Strait first); suppress non-terminal crises at the 8.3 turn end | pacing-quiet-government | max 1 |

#### `src/core/tuning.ts`

| Target as the dossier names it | Change | Dossier | Measured number |
|---|---|---|---|
| src/core/tuning.ts | No change to `TUNING.drift.loyalty`; optionally add `TUNING.palace = { baseSurvival: 2, maxSurvival: 3 }` and `TUNING.barracks = { threshold: 6, warnAt: 0.75 }` | armed-forces-files | as listed |
| src/core/tuning.ts | Alternative (not recommended): per-actor drift `drift.capacityByActor.cartels = 0.3`; recommendation is `rv` on initiatives and main stance choices, keep drift 1 | cartels-security | 0.3 vs 1; target patient player capacity ~40-50 end ch6; idle 70-75 |
| src/core/tuning.ts resources.costElasticity | T2: 1 -> 1.1 | economy-state | S FC at 7.3 587 -> 474; S without tax reform: arrears 22; quiet 262 -> 208; market arrears 412 -> 670 |
| src/core/tuning.ts TUNING.debt.borrowMaxShareOfBalance | 0.15 -> 0.06 (about 70 bn); keep interestRatePerTurn 0.04 | great-powers-debt | 176 bn today = two years of surplus; borrow max: +102 cash vs hold, +127 interest, growth +0.52%/turn |
| src/core/tuning.ts TUNING.debt | fund_terms_eased: borrowMaxShareOfBalance x 0.5, no conditions | great-powers-debt | n/s |
| src/core/tuning.ts TUNING.debt.creditors (new) + src/game/debt.ts | Per-creditor rates { fund: 0.04, zharan: 0.02, federation: 0.027, bonds: f(IDEN, approval) in 0.025-0.05 }; balance split by creditor (one HUD total); interest = sum of share x rate | great-powers-debt | n/s |
| src/core/tuning.ts | add crisisMaxPerTurn: 1 to TUNING; no change to requiredKinds (tuning.ts:121) | pacing-quiet-government | 1 |
| src/core/tuning.ts | NEW TUNING.personal: salaryPerChapter: 1, rentalCost: 5, leaseCost: 24 (from 12), celiaRisk (floor ~5%, ceiling ~35%) | personal-arc | 1; 5; 12 -> 24; 5%-35% |
| src/core/tuning.ts | Leave `TUNING.alignment.kVote` unchanged (0.03) | religion | 0.03 |

#### `src/core/turn.ts`

| Target as the dossier names it | Change | Dossier | Measured number |
|---|---|---|---|
| src/core/turn.ts scheduledDebtPrincipal | Skip principal when cash cannot cover it (or refuse policy 1 when arrears > 0) instead of paying principal even at FC 0 | economy-market | paydown today: arrears +101 for debt -153 |
| src/core/turn.ts (NF loyalty, turn.ts:146) | NF red line: per-turn loyalty push of -0.5 per submission degree (alternative: only via nf_mobilization meter); no hard coalition break | nationalism-identity | -0.5 |

#### `src/game/debt.ts`

| Target as the dossier names it | Change | Dossier | Measured number |
|---|---|---|---|
| src/game/debt.ts / turn.ts | Refinance shares: A up to 30% at Fund rate or 6% fresh cash; B up to 40% at half rate; C up to 30% at two-thirds rate; D up to 15% as bonds; debt/revenue ratio sets how much any lender offers | great-powers-debt | n/s |
| src/game/debt.ts | Repudiation: write-off share 0.15 of balance, growth shock = one crisis shock; default: interest 0 rest of term + two crisis shocks + CoL -2 in every state | great-powers-debt | n/s |
| src/game/debt.ts + TUNING.debt | second tranche flags.domestic_bond with balance; rate = interestRatePerTurn - bondDiscount x clamp(IDEN,0,6)/6; bondDiscount = 0.012; max issue about 20% of balance | nationalism-identity | 0.012; 20% |

#### `src/game/election.ts`

| Target as the dossier names it | Change | Dossier | Measured number |
|---|---|---|---|
| src/game/election.ts (drift or campaign scenes) | Election inputs: `files_outcome == 'opened'` -> Ibicuí +1, Tekoku +1, Mognagna +1, Tapira -1, CV +1; `compact` -> Mognagna +1, CV -1; `sealed` -> Mognagna -1, CV -2, NF +1; `authority_survived` -> +2 national; `cazal_retired` -> Ibicuí +1, Tapira -1; `capacity.armed_forces >= 75` -> Tapira and Tekoku +1, Ibicuí periphery -1 | armed-forces-files | as listed |
| src/game/election.ts (regionScores, scandal()) | `cartelVotes`: +3 to Lara in Ibira and Ibicuí under `cartel_dominance`; count dominance and `cartel_toll` in `scandal()` (exposure x1.5 if anti-corruption department exists); +1.5 in Ibira or Ibicuí when the organisation based there is `dismantled`; active war in 8.x -1 in Ibira | cartels-security | +3; x1.5; +1.5; -1 |
| src/game/election.ts | `exposure()`: `press_story == 'published'` gives 0.5; `own_file` gives 1 once a hearing exists | corruption | 0.5; 1 |
| src/game/election.ts | `scandal()` -> `(corruption + 2 x lara_benefit) x scandalPerCorruption x exposure + scandalPublic`; keep coefficients (today `corruption x 3 x exposure + 8` if hearing) | corruption | x2 lara_benefit |
| src/game/election.ts | `clean_case`: +1 in Tekoku and Ibicuí; -1 in Mognagna; keep `port_appointed` and `term_districts` in `coalitionCount` | corruption | +1 / -1 |
| src/game/election.ts ELECTION_TUNING.candidacy.cp (when cp_nomination_platform) | T6: -8 -> -4 (cpBlend 0.5 -> 0.3 optional) | economy-market | CP run 141.6 / 138.4 -> 163.1 / 116.9 (with blend 0.3: 172.7 / 107.3) |
| src/game/election.ts submission() | S3 concession variant (export_agreement = concession) must add a submission point | economy-market | n/s |
| src/game/election.ts (coalition count) | concession_terms_public adds to the coalition count (S6) | economy-market | n/s |
| src/game/election.ts (cp_nomination_platform) | CP platform should not require term_districts = private (flagged for corruption arc) | economy-market | n/s |
| src/game/election.ts | No new constant; expected arc effect research+hub +3 to +5 points in Tekoku; ignoring −3 to −5; basic schooling +2 to +3 in Mognagna and Ibira via CoL | education-technology | +3..+5 / −3..−5 / +2..+3 |
| src/game/election.ts (`ELECTION_TUNING`) | Great Project ballot weight: regional term `project: +2` for Lara in a state whose project is operating (`legacy.project<id>`), +1 nationally for a project opened anywhere | endings-reachability | +2 regional, +1 national; target 2–4 share points |
| src/game/election.ts / content/scenes/p3/p3-tax-reform.md | Progressive tax should cost 3–6 share points, not qualification: halve the ECON compass shift of `p3-tax-reform` or give progressive taxes a CoL-side reward (transfers) | endings-reachability | regular 8/12 (67%); progressive-tax routes lose 12/12 consistent |
| src/game/election.ts (`ELECTION_TUNING`) | Count submission in Lara's own score: `-0.6 × submission` capped at −4 (today only rival tilt `tiltForeign` inside `tiltCap` 4, lost in runoff) | endings-reachability | submission family 12/12 100% → target about 60–70% |
| src/game/election.ts (`ELECTION_TUNING`) | Bimodality: consider `laraOffset` −9 → −7 and `align` 1.2 → 1.0; keep cuts and austerity families at or below 15% | endings-reachability | −9 → −7; 1.2 → 1.0 |
| src/game/election.ts / term scenes | `address_programme` adds +1 to `campaign.<each region>`; `term-other-lectern` correction `campaign +1`; unanswered `popularity.<rival party> +0.5` | endings-reachability | +1; +0.5 |
| src/game/election.ts | NEW `geopoliticsOutcome(state)` called at 8.2: `partnership_stage` 3 / 2 / 1 / 0; outcomes independent (stage ≥ 1 and `submission() ≤ 2`), zharan (Zharan items ≥ 3 and greater than Federation), federation, first (stage 0 and `submission() ≤ 1`), otherwise larger great-power lean; Mondrath addendum `relation.mondrath <= -5 or strait_outcome ∈ {standoff, conceded}` | foreign-regional | thresholds as listed |
| src/game/election.ts (`submission()`) | Split into Federation and Zharan sub-sums; `tarev_stance = zharan / federation` and `tarev_outcome = zharan` each add +1 submission; `regional` credit: `partnership_stage` ≥ 2 subtracts 1 from submission (floor 0) | foreign-regional | +1 each; −1 at stage ≥ 2 |
| src/game/election.ts | Tapira cattle quota −1 to −2 approval; NF opinion small + with `rebuke`, `standoff`, `pressure`, medium − with `conceded`; Strait output losses reach Ibicuí and Mognagna approval via existing GDP path (no new weight) | foreign-regional | −1 to −2 |
| src/game/election.ts submission() | Add: fund_conditions +1; contractor == 2 && great_project == 1 (Halvard) +1; market_access_reply == 'legislate' +1; federation_ore_first +2; pryce_bargain +1; zharan_port lease +2 / berth +1; B +3; C +2; A +1; D -1; E1 -2 | great-powers-debt | today 0.5/degree to Solano, shared cap 4 with CoL tilt |
| src/game/election.ts (Solano tilt cap) | Split the cap: social tilt cap 4 and foreign tilt cap 3 | great-powers-debt | n/s |
| src/game/election.ts rivalTilt() | Lucas +1.5 for repudiation, +3 for default; trade-preference cut +0.5 | great-powers-debt | n/s |
| src/game/election.ts termRecord | End balance vs inherited balance enters the economy record: higher balance small Lucas tilt; lower balance small Lara bonus (<= 1 point) | great-powers-debt | n/s |
| src/game/election.ts or new src/game/foreign.ts | New foreignStance(state): dependent if submission >= 7; zharan / federation if one relation exceeds the other by >= 4 and that side's concessions >= 3; bloc if arenza_charter_in_force; limited if submission <= 1 and no foreign financing; else balanced | great-powers-debt | n/s |
| src/game/election.ts submission() | Read zharan_trade == 'mognagna' (+1); do NOT read hub_partner == 'veldmoor' | great-projects | n/s |
| src/game/election.ts (campaign) | A combo gives one extra campaign line in each of its states; campaign.<state> +5 unchanged | great-projects | n/s |
| src/game/election.ts | `ELECTION_TUNING.candidacy.cv` (−7) stays; add `strike_settlement == 'agreement' or compact_enforced == 'both'` as one entry in `coalitionCount` (still capped at 3); no new formula | labour-movements | −7; cap 3 |
| src/game/election.ts | coalitionCount: add f.nf_pact (cap stays 3) | nationalism-identity | cap 3 |
| src/game/election.ts | submission(): domestic_bond counts -1; raise tiltForeign from 0.5 to 0.7 once NF loyalty also reacts to submission | nationalism-identity | 0.5 -> 0.7 |
| src/game/election.ts | popularity.nf (election.ts:191) gets writers (N1, N2, C3, C4, N5); with ELECTION_TUNING.popularity = 1.5 that is -3..+4.5 points per state vs tiltCap 4 | nationalism-identity | 1.5; tiltCap 4 |
| src/game/election.ts (campaign tilt) | record_focus adds small regional campaign tilt (campaign.<region> += 1 or equivalent) only if claim true; ibira_river_service = funded small Ibira approval rest-value; cabinet_departure = coalition small coalition-points bump at nomination; none larger than one campaign appearance | pacing-quiet-government | +1 |
| src/game/election.ts (ElectionTuning) | New input `faithEndorsement` about 1.5 points added to Solano in Tapira and Mognagna when `fff_endorses == 'solano'`; keep `campaign.tapira += 2`; add `campaign.mognagna` on pulpit path | religion | ~1.5 |
| src/game/election.ts (coalitionCount) | add opp_collected == 'honoured' and accepted coalition_offer.* (+1 each, cap 2); remove nothing | representation-parties | cap 2 |

#### `src/game/exports.ts`

| Target as the dossier names it | Change | Dossier | Measured number |
|---|---|---|---|
| src/game/exports.ts | Read `cartel_toll` and `cartel_dominance` (mine rate x 0.8) and `cartel_war` (`export_disrupted.ibira` alternating turns); projects never fail | cartels-security | x 0.8 |
| src/game/exports.ts + new scene S3 | T4: a scene sets export_agreement = 'standard', export_order = 'signed' once the mine operates (today no scene sets export_agreement / export_order / export_terms) | economy-market | mine-first market: export turns 0 -> 11; GDP 28.0% -> 42.7%; result 142.8 -> 152.3 |
| src/game/exports.ts | A leased terminal can raise the reserved-slot order | great-powers-debt | n/s |
| src/game/exports.ts:31 | Same slot-loop generalisation | great-projects | n/s |

#### `src/game/growth.ts`

| Target as the dossier names it | Change | Dossier | Measured number |
|---|---|---|---|
| src/game/growth.ts | Exempt `avros` (and any future scandal crisis) from generic crisis growth shock (`GROWTH_TUNING.crisisShock` / `crisisDrag`); via per-crisis `economic: false` field in crises.json or skip by id | corruption | probe: term growth 13.5% -> 10.0% (about 3.5 points), flips election |
| src/game/growth.ts (new crises part) | T9: arrears drag on output 0 -> -0.002% per turn per bn of arrears | economy-market | market 30.1% -> 20.1% and lost; incoherent 53.2% -> 42.2%; M-best unchanged |
| src/game/growth.ts GROWTH_TUNING.borrowing | T10: borrowing growth term permanent -> lasts six turns after the loan (reference debt catches up) | economy-market | incoherent GDP 53.2% -> 43.9%; with T9 -> 33.5% |
| src/game/growth.ts | T1: new growth part confidence: 0.05 (% per turn per point of business opinion below its start) | economy-state | GDP S 44.5 -> 38.9; quiet 17.4 -> 14.7; market 118 -> 115; S still wins (182.5) |
| src/game/growth.ts | T3: health.high 0.15, education.high 0.2 | economy-state | as above |
| src/game/growth.ts extractiveCol | T4: split into taxCutCol (0.5) and borrowingCol (0.25); borrowingCol = 0 while Health and Education >= regular | economy-state | upper bound (both 0): S dCoL 16.8 -> 21.6, votes 185 -> 203.5; market dCoL -4.9 -> +1.9 |
| src/game/growth.ts | public_credit: growth +0.1%/turn for 6 turns; wage floor "raise it now": growth -0.1%/turn for 4 turns | economy-state | n/s |
| src/game/growth.ts | Raise `projects[2].local` 0.4 → 0.6 (spillover 0.15 → 0.2); `educationGain 0.03` and `education.cut −0.1` unchanged; brain_drain shares `crisisShock`/`crisisDrag` | education-technology | 0.4 → 0.6; spillover 0.2 |
| src/game/growth.ts | Domestic bonds: growth -small for 3 turns (crowding out) | great-powers-debt | n/s |
| src/game/growth.ts:90,116 | Same slot-loop generalisation | great-projects | n/s |
| src/game/growth.ts GROWTH_TUNING.projects | Mine local = 0.9 x clamp((stability@ibira - 40) / 30, 0.2, 1) | great-projects | today flat local: 0.9 |
| src/game/growth.ts GROWTH_TUNING.projects | River spillover 0.2 -> 0.25 across Tapira, Ibicuí, Tekoku; local 0.6 -> 0.4 | great-projects | n/s |
| src/game/growth.ts / exports.ts (passive combos) | 1+2: Tekoku local +0.2, Ibira local +0.1; 1+4: Ibira enters exportProducers through the rail order even without export_agreement; 3+4: Mognagna local +0.2; 6+security: strike meter -2, Ibicuí cartel recruitment pressure down | great-projects | n/s |
| src/game/growth.ts | `strikeUnresolvedDrag` 0.2 stays (now has an exit) | labour-movements | 0.2 |

#### `src/game/politics.ts`

| Target as the dossier names it | Change | Dossier | Measured number |
|---|---|---|---|
| src/game/politics.ts | NF red line on the count (politics.ts:141) kept as is | nationalism-identity | n/s |
| src/game/politics.ts (whipOptions) | noted: medium-fc and high whip deals are the only live writers of voice / path_corrupt after ch4 (no change stated) | personal-arc | n/s |
| src/game/politics.ts (whipOptions / constitutionalVote) | cap generic favours at two benches for constitutional bills; keep 60 threshold; opp_trust == 'upfront' hides "a ministry, later" option; NF red line politics.ts:141 kept | representation-parties | 2 benches; 60 |

#### `src/game/term-story.ts`

| Target as the dossier names it | Change | Dossier | Measured number |
|---|---|---|---|
| src/game/term-story.ts (termEpilogue) + content/scenes/term/term-civilian-authority.md | C2: new `term_ending = 'coup'` value routed to `term-epilogue` by existing default; one `coup` opening line | armed-forces-files | n/s |
| src/game/term-story.ts (recordStoryCrises, lines 287-298) | C3: survival counter per GDD: `survival = 2 - jaguars_defunded - (budget.intelligence == 'cut') + (protection_reinforced) + (initiative.anticorruption // initiative.judicial ? 1 : 0)`, cap 3; each attempt counts; `fatal` when `attempts > survival`; else `guard`/`safeguard`/`survived`; remove unconditional `informants == 2` bypass (becomes a timing input owned by cartels arc); `jaguars_restored` cancels the -1 | armed-forces-files | base 2, cap 3 |
| src/game/term-story.ts (prepareStoryTurn) | C5: `files_outcome` set to `waiting` at 8.1 if unset | armed-forces-files | n/s |
| src/game/term-story.ts | Per-turn war effects while `cartel_war == true`: stability -1 Ibira, -0.5 Ibicuí; `export_disrupted.ibira` every other turn; Great Project escort cost +3 FC per turn; Federation +, Tarev -; war ends `'won'` when capacity < 35 | cartels-security | -1; -0.5; +3 FC/turn; <35 |
| src/game/term-story.ts | Dominance package while `cartel_dominance`: Ibira stability floor at current value and ceiling locked (activate `cartel_presence`); CoL -0.5/turn Ibira and Ibicuí; Ibira output -10 %; mine export rate x 0.8; `corruption +1` once and each year; Federation -1 + certification readable; Tarev +1; Veldmoor -0.5; Ibira indigenous opinion -; Kesht loyalty -1/turn until redline | cartels-security | as listed |
| src/game/term-story.ts (`prepareStoryTurn`) | Set derived flag `knowledge_base` (higher_ed started by end of chapter 3, OR ballistics_institute started by then AND `veldmoor_exchange == 'accepted'`); only gate for the hub | education-technology | n/s |
| src/game/term-story.ts (`prepareStoryTurn`) | Set derived flag `hub_partner` = strawberry / strawberry_small / foreign / none; sets hub size and cost, not availability | education-technology | n/s |
| src/game/term-story.ts (`prepareStoryTurn`) | Ballistics milestone: when `initiative.ballistics_institute.started` first seen set `ballistics_due = turnIndex + 12`; on arrival `ballistics_milestone = true` | education-technology | 12 turns; funded 2.3 lands about 6.3 |
| src/game/term-story.ts | Defaults when scenes unplayed: `hub_intake = reduced`; `strawberry_status = stayed` if crisis never fires; unset `veldmoor_exchange` treated as declined | education-technology | n/s |
| src/game/term-story.ts (`prepareStoryTurn`, `recordStoryCrises`) | NEW `sphereRecord(state)` called once at start of 8.2 (or inside `recordStoryCrises` before `term_ending` on early ending); writes `record.economy_direction`, `record.economy_outcome`, `record.democracy`, `record.corruption`, `record.foreign`, `record.mondrath_tension`, `record.social`, `record.security`, `record.personal`, plus `record.main_rival` and trailing states | endings-reachability | n/s |
| src/game/term-story.ts (line 141, `prepareStoryTurn`) | Replace flat Arenzan election roll `storyRoll < 0.5` with `p(arguedas) = 0.5 + 0.1·[relation.arenza ≥ 3] + 0.05·[commission public] + 0.1·[arenza_terms signed or narrow] − 0.15·[arenza_lead_claimed] ± 0.15·[endorsed]` (sign by hidden backlash roll: helps when EPI ≥ 5), clamp 0.2–0.8; keep seeded by `storyRoll`, pass probability as parameter | foreign-regional | 0.5 base; clamp 0.2–0.8 |
| src/game/term-story.ts | After Arenzan result: endorsed + Arguedas wins → Arenza rel +2; endorsed + Leiva wins → rel −3 and `arenza_leiva_grievance` | foreign-regional | +2 / −3 |
| src/game/term-story.ts | Skip hooks at end of 3.2: `p2-arguedas` unplayed → `np_seed = 0`, `arenza_visit_missed = true`; `p2-mondrath` unplayed → `mondrath_reply = 0` plus silence effects (rel −1, agg rv +1) | foreign-regional | n/s |
| src/game/term-story.ts | At 7.1: `arenza_terms == revision` resolves to `narrow` if Arenza rel ≥ 1 and not `arenza_lead_claimed`, otherwise `held` | foreign-regional | n/s |
| src/game/term-story.ts | `arenza_freeze = bargained` makes the charter available at 8.1; `separate_agreement` sets `vassel_port_agreement` one turn later; `veldmoor_accession_due` → `veldmoor_member` adds education +small at 8.1; `veldmoor_terms = academy` education @tekoku +small delayed one turn | foreign-regional | n/s |
| src/game/term-story.ts (line 157, `tekoku_assembly_return`) | Tekoku `union` consent: add `aggressiveness.mondrath >= 3` (today military ≥ 40 is always true; military starts at 45) | foreign-regional | ≥ 3 |
| src/game/term-story.ts (record hook) | After `p3-crisis-strikes`: `strike_followup_due = turnIndex + 1`; decree: `strike_decree_due = turnIndex + 2`; palliatives: `strike_palliatives_until = turnIndex + 4` | labour-movements | +1 / +2 / +4 |
| src/game/term-story.ts | `occupation = hearing` sets `mognagna_title_resolution` to `heard` on the next turn; PM opinion −1 applied at 7.3 if `strike_outcome == 3 && !strike_amnesty`; registration clears `strike_unresolved` when `strike_settlement == 'compact'` | labour-movements | −1 PM |
| src/game/term-story.ts | C4: chapter 7, if region-tekoku-status was available but not played set tekoku_status_talks = 'services' (or 'rejected' if the "sustained" gate holds) | nationalism-identity | n/s |
| src/game/term-story.ts | C4: at 7.3 compute nf_line from nf_course: >= 2 patriot, <= -2 veldran, else split | nationalism-identity | +-2 |
| src/game/term-story.ts | C4: at 8.1 write popularity.nf once: patriot +1, veldran +2; -1 if tekoku_external_jurisdiction; -1 if nf_pact | nationalism-identity | keep popularity.nf within -2..+3 |
| src/game/term-story.ts | C3: Veldra roll: Lara's published stance influence from +-0.1 to +-0.2; on veldra_name_effective: Tekoku approval -small, popularity.nf +1, nf_course -1, Mondrath statement (relation -1) if hostile; on failed: Ibicui approval -small | nationalism-identity | 0.1 -> 0.2 |
| src/game/term-story.ts (prepareStoryTurn) | ENGINE lara_course: at start of chapters 3, 5, 7 compute from hold = path_hold, harden = path_harden, corrupt = path_corrupt + lara_benefit*2; leader by 2 or more else 'open'; lara_course_locked at 7.1 if lead >= 3 or by points of no return; never shown | personal-arc | lead 2; lock 3; lara_benefit x2 |
| src/game/term-story.ts (prepareStoryTurn) | ENGINE celia_health meter at 6.2: budget.health == 'cut' +2; celia_specialist_priority_status == 3 +1; no celia_ride_arrangement and no residence stay +1; !initiative.public_health +1; celia_doctor -1; celia_private_care_intent or celia_move_offer_status == 3 -1; celia_visits >= 2 -1; storyRoll(state,'celia_health'); sets celia_died (never before chapter 6; requires celia_ill) | personal-arc | chance about 5% floor to about 35% top |
| src/game/term-story.ts (prepareStoryTurn) | New hidden counter `tabernacle_reach` (int): +1 per chapter from chapter 3; +1 if `budget.education == 'cut'` or `!initiative.basic_education`; +1 if Mognagna or Tapira CoL fell this chapter; -1 per chapter while `initiative.basic_education` funded | religion | +1 / +1 / +1 / -1 per chapter |
| src/game/term-story.ts / engine | `fff_grant_due` appropriation created at 7.1 from `centre_grant_request == costed` (2 units of the services appropriation, recurring through the arrears ledger); donations tax small positive FC per turn from next budget; Holy Father state visit one-off small FC | religion | 2 units |
| src/game/term-story.ts / epilogue | `pastor_mandate_seeded = true` when all hold: `pulpit_tour`, `faith_concession` set, `fff_endorsement_announced`, `RELIG >= 4`; one epilogue line; no new ending | religion | RELIG >= 4 |
| src/game/term-story.ts or scene effects | impasse_outcome 5: Mognagna and Ibira CoL +small at 5.1; impasse_outcome 7: court ruling line at 5.1 | representation-parties | n/s |

#### `src/game/term.ts`

| Target as the dossier names it | Change | Dossier | Measured number |
|---|---|---|---|
| src/game/term.ts ministryCeiling / p3-tax-reform applied | T6: budget_credit += 6 (+3 if watered) on tax direction 1 or 3 | economy-state | not run separately |
| src/game/term.ts (allocation) | Agree with great-powers arc: fund_conditions blocks high tiers | economy-state | n/s |
| src/game/term.ts (`PROJECT_PAYOFFS`) | Keep Tekoku +3, Ibicuí +1; add `hub_intake = full` → Tekoku approval +2 once | education-technology | +2 once |
| src/game/term.ts (`ranked`) | Runoff tie-break by national population-weighted total, not array order | endings-reachability | n/s |
| src/game/term.ts (`termEpilogue`) | Fatal and war endings routed to one-scene terminals skip all national material; add filtered national lines | endings-reachability | n/s |
| src/game/term.ts (allocation screens) | fund_conditions blocks high tiers at 5.1 and 6.2; ends if Fund share refinanced away at 5.1 | great-powers-debt | n/s |
| src/game/term.ts (project due dates) | zharan_port lease: Zharani-financed work due -1 turn; refused: slips one turn (never fail) | great-powers-debt | n/s |
| src/game/term.ts (recordTermDecision, advanceTermRecords, PROJECT_UPKEEP loop) | Generalise slot loops [1, 2] -> [1, 2, 3, 4]; slots 3 and 4 awarded in the 3.3 and 6.1 windows; award scenes write award_signed = <id>, mapped to the slot holding that id | great-projects | n/s |
| src/game/term.ts (round-2 pace) | Round-2 base 1 -> 2 turns; pace reads contractor_r2 for round 2 (today uses the round-1 contractor flag) | great-projects | n/s |
| src/game/term.ts (mine contractor pace) | Zharani = -1 (fast), Halvard = +1 (slow), national = -1 | great-projects | today contractor 3 is one turn slower, 2 neutral |
| src/game/term.ts (initiative.great_project_works) | Without it an awarded project's due date slips one turn; with it one oversight free action per chapter is free; otherwise drop the option | great-projects | n/s |
| src/game/term.ts PROJECT_UPKEEP | Water 1 -> 2; River 1 -> 2 | great-projects | n/s |
| src/game/term.ts PROJECT_PAYOFFS | Water: approval@mognagna +1 when water_keys == municipal; -1 Mognagna stability when estates at opening; Hub: Tekoku stability +1 | great-projects | n/s |
| src/game/term.ts (advanceTermRecords / commencement) | commencement effects: population: Ibicuí and Tekoku approval +medium, Mognagna and Ibira -medium; output: Ibicuí, Tapira, Tekoku +medium, Mognagna -medium, Ibira -large and stability -small; without transfer_safeguard or equalization Mognagna and Ibira CoL -small per chapter; status quo passed: Mognagna and Ibira +small, Tekoku -small; constitution.service from pec_service | representation-parties | n/s (sizes in words) |
| src/game/term.ts (recordTermDecision) | extend pec_due hook to term-pec-second-reading; commencement lands at 5.3 | representation-parties | n/s |

#### `src/ui/project-files.ts`

| Target as the dossier names it | Change | Dossier | Measured number |
|---|---|---|---|
| src/ui/project-files.ts | Slot loop; yellow folder adds contractor, financing (loan or none), next milestone (as a season, never a number), combo line; stop showing great_project for round 1 after a hold | great-projects | n/s |

#### `src/** (file not named)`

| Target as the dossier names it | Change | Dossier | Measured number |
|---|---|---|---|
| src (nation.costPerCapita; via reform / S2) | T3: lean-state clause: nation.costPerCapita x 0.96 when tax_reformed = 2 | economy-market | with T2: arrears 574 -> 175; with T2 + port window + meals: arrears 140, GDP +45.8%, CoL +5.6, re-elected 151.9 / 128.1 |
| src/core (interestRatePerTurn) | S5: clean ledger lowers interestRatePerTurn by 0.5 point for the rest of the term | economy-market | n/s |
| src/core (arrears ledger) | port_settlement = signed costs 2 FC/turn through the arrears ledger | economy-state | n/s |
| src/ (dead stat) | `military_prowess`: hand to security / great-powers arcs as deterrence input, or delete | education-technology | n/s |
| src/game (exposure()) | Wanted: a cartel input to `exposure()` (`cartel_dominance`), via cartels dossier; no press-freedom input exists | endings-reachability | n/s |
| cartels cross-effects (engine) | DOMINANCE flag set → Tarev rel +1, Veldmoor rel −2; joint patrol lowers cartel capacity; pressure raises palace-attack odds slightly | foreign-regional | +1 / −2 |
| src (country federation trade) | Trade-preference cut: federation trade x0.75 once (Federation trade 150 vs Zharan 90) | great-powers-debt | n/s |
| engine (end of 4.2, skipped power-pryce-return) | If unplayed, apply the trade cut only when pryce_tone == 2 or fund_tone == 2 | great-powers-debt | n/s |
| src/game (personal money) | personal_balance salary +1 at start of each chapter from 3 (about +6 over term); uses: rides -2, family help -2, funeral -3, donation -2, campaign donation -3; clean total 6 + 8 + 6 = 20 < 24; lara_benefit +10 (corruption dossier) | personal-arc | 20 vs 24 |

#### `content/crises.json`

| Target as the dossier names it | Change | Dossier | Measured number |
|---|---|---|---|
| content/crises.json | C1: `civilian_authority` becomes a static-sum meter (barracks pressure), threshold 6, `when: chapter >= 5`; step 0.5 -> readable `sig-barracks-clubs` + Clarion piece; 0.75 -> `term-barracks-warning`; fires at 1.0 only if `done.term-barracks-warning`. Terms: `archive_military_registers_open` +3; `files_outcome == 'opened'` with `barracks_answer == 'refused'` +1.5; `jaguars_defunded` +1; `budget.defense` cut +2 / low +0.5 / high -1; `voss_resigned` +1; `compass.FORCE <= -3` +1; `(capacity.armed_forces - 60) x 0.1`; `(48 - approval) x 0.15`; `-opinion.armed_forces x 0.4`; `cazal_retired` -3; `files_outcome == 'compact'` -2; `loyalty.voss >= 2 && !voss_resigned` -1.5; `authority_survived` ends it | armed-forces-files | threshold 6; warn at 4.5; expected at 6.1: quiet 0-1, bought loyalty <0, opener healthy 3-4, opener weak ~5, disband+cut+weak 6-7 |
| content/crises.json | C4: `palace_incident` becomes a meter (inputs from cartels dossier) with step 0.6 -> opens warning branch of `institution-defense-report`, or readable `sig-guard-threat` if that scene not played | armed-forces-files | step 0.6 |
| content/crises.json | New crisis `cartel_war` -> `term-cartel-war`: hidden meter from ch5, threshold about 6. Positive: `cartels_provoked` +3, `cartel_strike` +3, `cartels_watch_loud` +1, `security_offer == 'federation'` +1, `(capacity.cartels - 50) x 0.15`, `-opinion.cartels x 0.3`. Negative: Defense High -1, `initiative.border_staff` -0.5, `initiative.judicial` -0.5, `informants == 2 && budget.intelligence != 'cut'` -1.5, `cartel_accommodation` -4, `military_prowess x -0.5`. `when`: `chapter >= 5 && capacity.cartels >= 55 && !flag.cartel_dominance` | cartels-security | threshold ~6 |
| content/crises.json | New crisis `cartel_dominance` -> `term-cartel-dominance`: threshold about 5. Positive: `cartel_accommodation` x 2, `cartels_softened` +1.5, `cartels_ignored` +1, `cartel_line == 'ignore'` +1, `informants == 4` +1, `cartel_toll` +1.5, `(capacity.cartels - 70) x 0.2`. Negative: Defense High -2, `initiative.judicial` -1, `road_protected` -1, `periphery_security` -1, `(stability@ibira - 30) x 0.05`. `when`: `chapter >= 5 && !flag.cartel_war && capacity.cartels >= 65`. Mutually exclusive with war | cartels-security | threshold ~5 |
| content/crises.json | `palace_incident` `when` changed to `(flag.cartel_war == true // flag.cartels_provoked) && capacity.cartels >= 60 && ...` | cartels-security | capacity gate 65 -> 60 |
| content/crises.json (strikes meter) | Add `periphery_security` -1 and `cartel_war` +1 | cartels-security | -1 / +1 |
| content/crises.json | Avros crisis entry: add `economic: false`; keep threshold 9 and department gate; add `flag.lara_benefit` weight 1 and `flag.accountant_buried` weight 1 | corruption | threshold 9; weights 1, 1 |
| content/crises.json (strikes) | T5: weight of flag.strike_palliatives -4 -> -3 (not -2: at -2 the strike fires even with meals on the market line); pair with S1 | economy-market | n/s |
| content/crises.json (strikes) | New terms from S1: port_concession = wage_floor strike pressure -3; port_concession = plain strike pressure +1 | economy-market | n/s |
| content/crises.json (strikes) | port_settlement: strike meter weight -1.5 | economy-state | n/s |
| content/crises.json | NEW crisis `brain_drain` computed like `strikes`: threshold about 5.5, `from_chapter: 6`, one signal readable at 0.6; weights: base 3; education cut +2; `!higher_ed` +2; `strawberry_open` +1.5; `strawberry_protected` −1; `strawberry_research` −1.5; `project1_awarded == 2 or project2_awarded == 2` −3; `veldmoor_exchange == 'accepted'` −0.5; `tekoku_heritage_delivered` −0.5; `ballistics_institute` −0.5; `35 - approval@tekoku` ×0.05 | education-technology | ignore/cut ≈ 8.5–9 fires; basic+tariff ≈ 4.5–5; research ≈ 2.5; buy-abroad ≈ 7.5 |
| content/crises.json | `civilian_authority`, `palace_*`, `strait_*` use `pressure: [{expr: "1"}]` with all logic in `when`; move inputs into weighted pressure terms | endings-reachability | n/s |
| content/crises.json | NEW `legitimacy` crisis (chapters 6–7, `order: -16`): weights approval loss 0.4, reduced budget 0.2, unresolved strike 0.2, impasse 0.2, threshold 0.6; inputs also `opinion.opp < 0`, `opinion.pm <= 0`; at least three must hold | endings-reachability | 0.4 / 0.2 / 0.2 / 0.2; threshold 0.6 |
| content/crises.json | NEW crisis entry for `term-command-warning`: threshold 1, fires once, `order: -15`, chapters 4–6 | endings-reachability | threshold 1 |
| content/crises.json (`civilian_authority`) | `command_assured` raises its armed-forces threshold by 1 | endings-reachability | +1 |
| content/crises.json (`strait_escalation`) | Replace `expr: "1"` meter: threshold about 6, chapter ≥ 5, `!flag.strait_outcome`; terms `-relation.mondrath` 0.6; `aggressiveness.mondrath` 0.8; `mondrath_reply == 2` 1.5; `mondrath_note == 'rebuke'` 2; `20 - approval@tekoku` 0.1; `compass.IDEN` 0.3; `tekoku_status_talks` 1.5; `strait_port_terms == 'hold_charge_proposed'` −2; `vassel_member or vassel_port_agreement` −1.5; `mondrath_trade` −2; Dispatch signals at about 50% and 80% | foreign-regional | threshold about 6 |
| content/crises.json (`strait_escalation`) | Remove `done.p2-mondrath` from the crisis gate (change `when` to `chapter >= 5`); target fire rate about 30–40% of nationalist or hard-security routes, under 10% of quiet routes | foreign-regional | 30–40% / <10% |
| content/crises.json (`strait_verification`) | Fires next turn after `standoff`; war stays at rel ≤ −7 and agg ≥ 6, reachable only through `standoff` | foreign-regional | rel ≤ −7, agg ≥ 6 |
| content/crises.json | NEW Tarev border crisis (ch6+) for `diplomacy-tarev-border`: `tarev_stance == 'pressure'` 3; `aggressiveness.tarev` 0.5; `capacity.cartels` 0.04; `-stability@ibira` 0.03; intelligence cut flag 1; `tarev_stance == 'joint'` −2 | foreign-regional | threshold n/s |
| content/crises.json (optional) | "Creditor pressure" meter from debt/revenue ratio, arrears, federation relation, fund_conditions; fires a Fund letter at the 6.1 notice; only if the econ arcs want it | great-powers-debt | n/s |
| content/crises.json (strikes) | Replace !(flag.great_project == 6) (w 2) with !(flag.project1_awarded == 6 or flag.project2_awarded == 6 or ...slots) (w 2); keep operating 6 at -1 | great-projects | n/s |
| content/crises.json (`strikes`) | `port_talks` weight −1.5 → −1 (talks alone no longer avert; baseline about 8.9 vs threshold 7.5, today lands about 7.4) | labour-movements | −1.5 → −1; 8.9 / 7.5 / 7.4 |
| content/crises.json (`strikes`) | `strike_palliatives` −4 only while `flag.strike_palliatives && turnIndex < flag.strike_palliatives_until` (expiry after 4 turns) | labour-movements | −4; +4 turns |
| content/crises.json (`strikes`) | Add `strike_settled` −4; add `compact_paused` +1 (compact term goes back to 3) | labour-movements | −4; +1 |
| content/crises.json (`strikes`) | Adopt great-projects' replacement for `!(great_project == 6)`; `project1_awarded == 6` (−1) cannot help at 3.1 evaluation (award at 3.3) | labour-movements | n/s |
| content/crises.json / readables (`sig-strikes-vote`) | Raise signal to `at: 0.8` (today 0.6 × 7.5 = 4.5, the baseline, so it always shows) | labour-movements | 0.6 → 0.8 |
| content/crises.json (`strikes`) target | Ignore → fires end of 3.1; one lever → averted until about 5.1; two levers or the compact → averted for the term | labour-movements | n/s |
| content/crises.json | NEW crisis nf_mobilization, threshold about 6, from chapter 4; terms: submission() degree x0.8; (20 - approval@tekoku) x0.15; veldra_name_effective +2; relation.mondrath <= -5 +1.5 OR strawberry_open +1; tekoku_heritage == 'held' +0.5; nf_channel == 'refused' +1; -opinion.nf x0.2; Tekoku investment (project*_awarded == 2 or port alternative) -2; nf_pact -3 | nationalism-identity | threshold ~6 |
| content/crises.json | impasse keeps its -opinion.nf x0.3 term (no change) | nationalism-identity | 0.3 |
| content/crises.json | strikes meter: restore marco_deadline as a small negative weight, or delete the flag | personal-arc | n/s |
| content/crises.json | New crisis `faith_unrest` (accumulating meter, `from_chapter: 5`, threshold about 7) -> `term-crisis-vigil`. Inputs: `tabernacle_reach` (w 0.6); `vote.church_donations == 'passed'` +3, `== 'watered'` +1.5; `holy_visit == 'state'` +1.5; `communion_service_operating` +0.5; `-opinion.fff` (w 0.3); `fff_endorsement_declined` +1; `faith_concession` set -2; `muul_bridge` -2; `initiative.basic_education` -1. Signal at 0.6 -> Voice news item (Wednesday prayer vigils outside municipal offices) | religion | threshold ~7; signal 0.6; should fire by 6.2 on "ignore + education cut + southern CoL falling"; never with basic education + Muul bridge |
| content/crises.json (impasse) | add +4 for vote.term_pec == 'failed' && pec_representation == 'equal'; -2 for constitution.finance == 'equalization' on backlash routes; +2 for pec_deferred; keep threshold 7; target fires on about two thirds of 64 rows | representation-parties | today 57 of 64 rows; threshold 7 |

#### `content/ministries.json`

| Target as the dossier names it | Change | Dossier | Measured number |
|---|---|---|---|
| content/ministries.json | Defense High `[cartels capacity -2]` -> `[cartels capacity_rv -1.5]`; `border_staff` and `judicial` -> `capacity_rv -0.7` each | cartels-security | -1.5; -0.7 |
| content/ministries.json | Remove `[flag: corruption += 0.2]` from Planning `high`; if wanted, write `project_irregularities += 0.2` read only by accountant `when` and incident | corruption | +0.2/turn x ~18 turns = +3.6 |
| content/ministries.json (tiers) | T3: add high tiers for Health (12 FC/turn) and Education (9 FC/turn) | economy-state | S with high from 5.1: GDP +49.6%, dCoL +21.1, FC 519; S without reform cannot keep them (FC 0, arrears 5.7) |
| content/ministries.json (Defense `high`, line 9) | Drop `aggressiveness_rv +0.3` per turn to +0.15; alternatively add one Foreign Ministry line at 4.x when aggressiveness ≥ 3 | endings-reachability | +0.3 → +0.15 |
| content/ministries.json (Defense `high`, line 9) | KEEP at −0.3 Mondrath relation / +0.3 aggressiveness per turn | foreign-regional | −0.3 / +0.3 |
| content/ministries.json | (Dependency) no security initiative exists to pair with 6+security; e.g. a Justice "periphery policing" initiative or the cartel arc's stance flag | great-projects | n/s |

#### `content/bills.json`

| Target as the dossier names it | Change | Dossier | Measured number |
|---|---|---|---|
| content/bills.json (`strike_package`) | Replace unreachable `strike_force_used` CV term (−1.2) with `flag.warned_marco` (−0.3) | labour-movements | −1.2 → −0.3 |
| content/bills.json | New bill `church_donations` (large church donations as taxable income + registers). Positions: FFF -0.9, CA +0.9, CP -0.2, OPP 0, PM +0.2, CV +0.4, NF -0.3. Passed: `-2 RELIG`, small FC per turn, FFF loyalty -3, `faith_unrest` +3. N2 opt 3 gives the next bill a free FFF `deal` | religion | positions as listed |
| content/bills.json (term_pec) | zero-sum positions: PM -0.3 if population or output, +0.3 offset by equalization; FFF -0.3 if population or output; CV -0.5 if output; OPP immovable (immovableParties adds opp) on population or output; NF +0.5 and CA +0.3 if population; CP +0.15 if population (+0.55 output exists); independents 0, +0.2 if pec_authority == 'state' | representation-parties | today: no clauses 58 yes (60 needed); population alone 62, GDP alone 71, equalization alone 67 |
| content/bills.json (term_pec) | clause objections: immunity OPP +0.3, CA -0.4, CV -0.2; line-item veto CP +0.2, OPP -0.2; emergency review CA +0.2, NF -0.2; CA +large / OPP -medium on pec_service = merit; OPP -0.3 if opp_package_price = refused; CA +medium if ca_terms = education | representation-parties | as listed |
| content/bills.json (term_pec) | explicit whip_costs = none (only generic favours and appeal remain); new 8th area pec_service | representation-parties | n/s |
| content/bills.json (term_lessa, term_lessa_return) | independents position 0 | representation-parties | today term_lessa: support 65, free 42, oppose 36; term_lessa_return exactly 60 |
| content/bills.json (senate_reform, decentralisation_pact) | dead bills; senate_reform text says "three per state" (stale) | representation-parties | n/s |

#### `content/world.json`

| Target as the dossier names it | Change | Dossier | Measured number |
|---|---|---|---|
| content/world.json | C0: give `armed_forces` a compass (FORCE +6, STRUCT +3, IDEN +2) and relevance concentrated on FORCE | armed-forces-files | FORCE +6, STRUCT +3, IDEN +2; today loyaltyRV fixed -2, decay 0.6/turn |
| content/world.json / engine | Activate Ibira region flag `cartel_presence` (stability ceiling) under dominance; keep single `cartels` actor with two outcome flags | cartels-security | n/s |
| content/world.json (factions business, unions) | T1: give business a compass ECON -6, WELF -3 (relevance ECON 1, WELF 0.5); unions ECON 5, WELF 6, FORCE -2, STRUCT -4 (relevance .7/.7/.2/.3) | economy-state | Business ends -6.1 on S, -3.4 quiet, -2.1 market |
| content/world.json | Arenza compass: IDEN −2 (w 0.6), ECON −1 (w 0.2), STRUCT −3 (w 0.3); Veldmoor: FORCE −5 (w 0.6), STRUCT −4 (w 0.4), IDEN −2 (w 0.2); Tarev: FORCE +4 (w 0.3), ECON +3 (w 0.3) | foreign-regional | as listed |
| content/world.json | Vassel: give it a `relation` (start 1) moved by `p2-mondrath` talks (+1) and `conceded` (−1) (today constant 1) | foreign-regional | start 1 |
| content/world.json / engine | Mondrath aggressiveness reducers: `mondrath_trade` (rv −1), `hold_charge_agreed` (rv −1) | foreign-regional | rv −1 each |
| content/world.json / scenes | Start writing Communion faction opinion (N1, centre, N3); read in one Mognagna campaign line and the epilogue | religion | N1: +3 / +1 / -1 |

#### `content/characters.json`

| Target as the dossier names it | Change | Dossier | Measured number |
|---|---|---|---|
| content/characters.json | Add Inés Leiva (nationalist, isolationist; no entry today) | foreign-regional | n/s |
| content characters | Define Elom Durres (young Tabernacle televangelist); put `baal` and `therecio` on stage; name Communion representative as Therecio's vicar | religion | n/s |

#### `content/chapters.json`

| Target as the dossier names it | Change | Dossier | Measured number |
|---|---|---|---|
| content/chapters.json | Calendar dates: ch4 turns 1-2 (21 Feb, 19 May Year 2) fall before ch3 turn 1 (24 May Year 2); ch3 starts a year after ch2 (handed to orchestrator) | corruption | n/s |
| content/chapters.json | Confirm whether `p2-reform-vote` is scheduled anywhere (only reader of `path_hold`, `path_corrupt`, `path_harden`) | corruption | n/s |
| content/chapters.json / frontmatter | Move `region-tapira-trial` to 4.2 and `region-tapira-trial-record` to 5.1; `institution-school-term` always at 5.2; `diplomacy-strawberry-terms` 6.2 vs calendar 6.3 | education-technology | n/s |
| content/chapters.json (dates) | Calendar dates run backwards: chapter 3 "May–November Year 2", chapter 4 "February–December Year 2"; fix order | labour-movements | n/s |
| content/chapters.json / frontmatter | `region-ibicui-port-gate` unlocked from chapter 4 (remove `chapter: 4`, `turn` unset); `region-ibicui-port-rota` floats; `term-labor-compact` 5.2 or 6.2 | labour-movements | n/s |
| content/chapters.json | dates: 3.1 -> "24 May · Year 1", 3.2 -> "17 July · Year 1", 3.3 -> "8 November · Year 1"; 4.2 -> "16 September · Year 2"; 4.1 stays 21 February Year 2, 4.3 stays 18 December Year 2 (Y1 = 1.1-3.3, Y2 = 4.1-4.3, Y3 = 5.1-6.3, Y4 = 7.1-8.3) | pacing-quiet-government | n/s |
| content/chapters.json | list NEW term-record-review at 7.1 (required) | pacing-quiet-government | n/s |
| content/chapters.json (news listings) | move c3t3-*-year (five items) from 4.3 to 3.3; c2t3-voice-march stays at 4.1; 4.3 needs own midpoint edition | pacing-quiet-government | 5 items |
| content/chapters.json | Chapter 3 dated May-Nov Year 2 and chapter 4 Feb-Dec Year 2 (ch3 after ch4 in calendar order); for orchestrator | religion | n/s |

#### `content/free-actions.json`

| Target as the dossier names it | Change | Dossier | Measured number |
|---|---|---|---|
| content/free-actions.json | N6: add "Request a trade meeting" (EPI), "Sound out a caucus" (IPI or PT), "Authorize a temporary response" (FC), "Contribute to a local cause" (personal funds); mechanical results, at most one authored callback each | pacing-quiet-government | 4 live vs 15 designed |
| content/free-actions.json | NEW free action "Visit Vila Tamarin" (1 PT, chapters 3-7, enabled by mother_visits_promised; celia_visits += 1; small Ibicuí approval, cap 2) | personal-arc | 1 PT; cap 2 |
| content/free-actions.json | NEW free action donation to Marco's kitchen or Celia's church (-2 personal_balance, chapters 4-7, small unions or FFF opinion); campaign donation -3 (small boost to one campaign stop) | personal-arc | -2; -3 |

#### `content/readables.json`

| Target as the dossier names it | Change | Dossier | Measured number |
|---|---|---|---|
| content readables | Certification readable when refusing both offers under dominance; border incidents readable during war | cartels-security | n/s |
| content/readables (Veldmoor 3.3 letter, `n9-veldmoor`) | Gate the "first twenty researchers selected" readable on `flag.veldmoor_exchange == 'accepted'`; add sibling decline readable (polite note) | education-technology | n/s |
| content/readables | `n6-vassel`: move to 3.3 (`when: flag.mondrath_reply == 3`); `n8-arenza-commission`: move to 3.3, text "first meeting next month", keep `when: np_seed >= 1`; reuse `n8` text slot for Arguedas's cooler note on missed visit; `n4-veldmoor` stays as seed of `diplomacy-veldmoor-academy` | foreign-regional | n/s |
| content/readables.json | dead readable i7-atiaiaba-protest replaced by N2 (crisis + scene) | nationalism-identity | n/s |
| content/readables.json | retarget: i5-atiaiaba-rally 2.2 -> 3.3; i5-sertao-departures 2.2 -> 3.2; i6-strait-ships 2.3 -> 3.2; i7-night-buses 3.1 -> 4.2; i9-port 3.3 -> 4.3; i7-atiaiaba-protest 3.1 -> 4.2 | pacing-quiet-government | n/s |
| content/readables.json | N5: NEW map readables for 4.1-8.2, two or three per turn keyed to hidden meters (strike, impasse, cartel capacity, drought, Mondrath aggressiveness, Tekoku approval) + one foreign note per chapter (Veldmoor, Tarev, Vassel); crisis signals with at steps 0.3 and 0.6 for every crisis | pacing-quiet-government | 2-3 per turn; 0.3 / 0.6 |
| content/readables.json | r8-katanai-hospital and r8-katanai-military sit at 3.2 but p3-celia-ill plays at 4.2 (retime); celia_privileged has no writer; r9-tamarin-pipe should read project1_operating == 6 or project2_operating == 6 instead of great_project == 6 | personal-arc | n/s |

#### `content/news/**`

| Target as the dossier names it | Change | Dossier | Measured number |
|---|---|---|---|
| content readables/news | New readables `sig-barracks-clubs` (officers' clubs; retired generals on television) + a Clarion piece; `sig-guard-threat` (Guard captain's memo) | armed-forces-files | n/s |
| content readables/news | New readables at 3.2, 4.3, 5.2, 6.3, 7.2 gated by stance: fee war in Katanaí (all); quiet river (accommodation or ignore); burned post (provoked); Federation certification note (dominance); Tarev border note (war); reopened market (Piranhas weakened + `periphery_security`) | cartels-security | n/s |
| content news | When `anticorruption_formed`, add 5.2 news item: CP-era port case reaches court (`popularity.cp -1`, reads `vando`) | corruption | -1 |
| content news (chapters.json) | Fix `c3t2-ledger-avros`: front matter 3.2 but listed under 4.3 news | corruption | n/s |
| content (news) | Ledger news consumes econ-investment-pause outcome | economy-state | n/s |
| content/news (Canopy Review) | Five `when`-gated editions: 3.3 "Twenty researchers to Veldmoor" or "Academy places go unused"; 4.2 trial plot debate; 5.3 hub appraisal or "no hub this round"; about 6.3 brain-drain signal (the meter's readable); 7.3 Ballistics cohort or hub first intake | education-technology | 5 editions |
| content/news (`c3t1-clarion-strawberry`) | Gate on the Strawberry choice, not on tax reform | education-technology | n/s |
| content/news (Dispatch) | Strait signal items at about 50% and 80% ("Mondrath inspects Kunasai-bound ships") | foreign-regional | 50% / 80% |
| content news | New news c4t3-dispatch-preferences (Arvane Dispatch reports the trade-preference cut; Clarion praises; Ledger warns) and readables | great-powers-debt | n/s |
| content news c2t1-ledger-debt-borrow / c2t1-clarion-fund | Made true by fund_conditions (today they announce a ceiling and privatisations that never happen) | great-powers-debt | n/s |
| content/news (Katanaí Voice) | Twelve items, each reading one flag: `strike_settlement` (four variants); `compact_partner`; `compact_enforced == waived`; `marco_arrested`; `marco_platform == warned`; `occupation` (evicted / settled); `tapira_bailout == plain`; `ibira_camp == cleared`; quiet-term `!crisis_strikes && strike_palliatives` | labour-movements | 12 items |
| content/news (clarion) | N4: six to eight clarion items for 5.1, 5.3, 6.1, 6.3, 7.1, 7.3, 8.1, 8.2 conditioned on nf_line, nf_rally_response, submission, veldra_name_effective, archive_military_registers_open, tekoku_status_talks, nf_pact, domestic_bond; Clarion headline if N1 skipped ("she would not even receive us"); Clarion reads nf_public_rebuttal in 4.x; Clarion headline 6.x on archive release | nationalism-identity | 6-8 items |
| content/news/* | remove chapter/turn frontmatter from every news file chapters.json lists (or set to listed slot) so items print only at listed slot | pacing-quiet-government | 52 of 86 items listed in a different slot |
| content/news/* | N4: NEW editions for 4.3 and 5.1-8.2, four to six items per turn, one per paper, keyed to existing state (hooks per slot listed in dossier; one foreign item per turn 6.1-6.2; one security and one religion item per chapter in ch7) | pacing-quiet-government | 4-6 per turn |
| content/news | Clarion or Voice item on brother_permit == 'asked' from 4.x (small media and PM cost; corruption-arc press question); Tabernacle newsletter on celia_gift = church | personal-arc | n/s |
| content news | Voice news item at meter 0.6 (vigils); news item "visit postponed" if N1 skipped | religion | n/s |
| content/news | retarget c2t2-ledger-reform-* (3.2) to reform_stance_public and 1.2 meanings; neutral "Lessa met the President" item otherwise; point c1t2 news at reform_stance | representation-parties | n/s |
| content/news | rename c2t3-ledger-vote-watered to ...-vote-states, slot 5.3 | representation-parties | n/s |
| content/news | one news item per bill where swing_senator.<bill> is set; name the independent swing senator (Ibira or Ibicuí, online following) | representation-parties | n/s |

#### `content/scenes/** (effects, costs, frontmatter)`

| Target as the dossier names it | Change | Dossier | Measured number |
|---|---|---|---|
| content/scenes (effects) | C0: persistent `_rv` effects: Rosa in person `[armed_forces opinion_rv -1]`; Jaguars disbanded `[armed_forces opinion_rv -1]`; registers opened `[armed_forces opinion_rv -2]`, `[cazal loyalty_rv -2]` | armed-forces-files | as listed |
| content/scenes + content/ministries.json (effects) | C0: `strike_force_used`, `famine_relief == 2`, Defense High and `cartel_war` via the army each give `[armed_forces capacity_rv +3]` and `[armed_forces opinion +1]` (transient) | armed-forces-files | capacity_rv +3 each |
| content/scenes (effects) | Stance choices use `capacity_rv`: blue-room quiet/loud -2 each; kesht arrest -2; truce strike -4; back Piranhas -3; periphery_security -2 | cartels-security | as listed |
| content/scenes/term/term-hearing-finding.md (rule) | Removal rule replaced (see B); `press_pressured` raises corruption bar by 1; `press_story == 'published'` lowers it by 1; blocking minority = PM loyalty >= 3 and OPP loyalty >= 2 | corruption | target ~1 in 4 deliberately corrupt routes (department, free press, broken coalition) removed; near zero without personal benefit |
| content/scenes/p3/p3-tax-reform.md (applied effects) | T2: lower-and-simpler cut domestic -3%/trade -2% -> -2%/-1% (watered -1.5% -> -1%) | economy-market | market arrears 574 -> 362; GDP 30.1% -> 28.5%; result unchanged |
| content/scenes/p3/p3-tax-reform.md (and other vote result blocks) | End result blocks with an unconditional "It fails" fallback | economy-state | n/s |
| content/scenes/term/term-award-2-2.md (cost) / src/game/term.ts | Hub cost by partner: Strawberry 50 FC; Strawberry small or foreign 55; none 60 | education-technology | 50 / 55 / 60 FC |
| content/scenes/p3/p3-strawberry.md (effect) | Remove national `tax trade +1%` from the tariff option; replace with `strawberry_protected` flag plus small Federation and Zharan relation changes, `approval @tekoku +medium` | education-technology | n/s |
| content/scenes/term/term-tapira.md (cost) | Planting measure 9 FC → 5 FC if `tapira_trial_recorded` | education-technology | 9 → 5 FC |
| money (scene effects) | Retention package −large (about 20 FC); Zharan tech package about −5 FC | education-technology | about 20 FC; about 5 FC |
| content/scenes (dead flags) | Remove or read `final_address`, `address_constitution`, `address_services`, `runoff_statement` | endings-reachability | n/s |
| EPI sinks (scene costs) | 1 EPI each: Strait mediation, the Leiva bargain, the Tarev patrol, the Mondrath trade protocol, optionally submitting the charter | foreign-regional | 1 EPI each; today two sinks (`p2-fund-mission`, `p2-mondrath`) |
| content/scenes/p2/p2-budget.md; tests/corpus.test.ts | Orphan scene in live content (not in calendar); only tests and fixtures use it | great-powers-debt | n/s |
| content/scenes/term/term-award-2-*.md ([cost:] tokens) | Round-2 prices reordered to canon: River 72, Rail 68, Mine 65, Hub 50, Water 48, Sanitation 36; round 1 unchanged | great-projects | today 65 / 50 / 43 / 68 (47 with loan) / 40 / 36 |
| content/scenes/p3/p3-marco.md | Talks option costs 1 PT (today free) | labour-movements | 1 PT |
| indices (scene / engine effects) | Ibicuí CoL: agreement +1 once; compact +0.5 per turn (exists). Ibicuí stability: force +5 once (exists), then −1 per turn for three turns. Mognagna CoL rest value: settled +1, coronel_pact −1. Tapira output rest value: no bailout −1. Ibira CoL rest value: titled +0.5 | labour-movements | as listed |
| factions (conditions) | `unions` read by meter plus −2 floor blocking CV invitation text; `landless` read by nomination CV gate as `opinion.landless >= 0` (OR); `business` read by `term-compact-breach` openings | labour-movements | −2 floor |
| money (scene costs) | Port-gate settlement 6 FC (decree case); occupation hearing 6 FC; parcel purchase 10 FC; Tapira bailout 15 FC; planting measure 9 FC (5 FC if `tapira_trial_recorded`); Ibira titling 8 FC; land-register hearings 12 → 8 FC if `judicial_target == 2` | labour-movements | 6 / 6 / 10 / 15 / 9 (5) / 8 / 12→8 FC |
| scene frontmatter (several) | required: true on p1-treasury-briefing, p2-dry-season, term-award-1-x (selected), term-midterm-allocation, term-delivery-late | pacing-quiet-government | 7 of 24 turns have no required scene today |
| content/scenes/term/party-capital-chairs.md:28 | Precedence fix `(flag.fff_cp_offer // flag.fff_bill_position == 'submitted') && seats.fff > 0` | religion | n/s |

#### `tests/**`

| Target as the dossier names it | Change | Dossier | Measured number |
|---|---|---|---|
| tests/routes/endings.test.ts | C2/§7: expect `'coup'`; keep existing route crossing C1 gate; add test that coup never fires without `done.term-barracks-warning`; add test that a survived coup returns to the calendar | armed-forces-files | n/s |
| tests/routes | Add a route test for a corruption removal and a resignation | corruption | n/s |
| tests/routes (new permanent test) | Assert market() with T2+T3 and S1 ends with arrears < 50, GDP between quiet baseline and min-max anchor, CP run result within 10% of PM run | economy-market | n/s |
| tests/routes/harness.ts | Harness should warn and vote without deals when the deals cost more than it holds (unaffordable whip deal -> resolveVote returns null) | economy-state | IPI is 3 on every turn of every route |
| tests/routes (new permanent test) | Orchestrator can turn the scratch script (routes S, D, E, tuning overrides) into a permanent test | economy-state | n/s |
| tests/routes/investment.test.ts | Only hub route covered (line 92); no test covers refused hub, basic-only route or open-market route (implied additions) | education-technology | n/s |
| tests/routes (new) | Route test for Senate removal from real choices: Avros bench "quietly", contractor direct, two OPP `medium-fc` deals, anticorruption mandate, `term-case`, then answer | endings-reachability | today forced state `tests/term.test.ts:476` sets `corruption = 5` |
| tests/routes/endings.test.ts | Strait war implemented but not asserted (crisis reached at `endings.test.ts:21`); add assertion | endings-reachability | n/s |
| tests/routes/election-calibration.test.ts | Re-run after tuning; measured 2026-11-30, 140 snapshots, about 104 s: good 24/24 100% (53–68%); regular 8/12 67%; coalition 12/12 100% (54–70%); cuts 0/12; austerity 0/12; hidden 8/12 67%; submission 12/12 100% (53–54%); scandal 2/12 17%; cv 0/8; cvStrong 4/8 50%; cvCuts 0/8; cp 4/8 50% (43–55%) | endings-reachability | as listed |
| tests/routes/seed.test.ts | Keep Arenza roll seeded by `storyRoll`; `arenza_commission_reply` currently read by tests only | foreign-regional | n/s |
| tests/routes/binding.test.ts | Extra test after the river price change: a frugal player can fund three projects across two rounds; a balanced player two | great-projects | n/s |
| tests/routes/tekoku.test.ts | add one route: mobilization without impasse | nationalism-identity | n/s |
| tests/routes/election-calibration.test.ts | calibrate popularity.nf so Solano wins only on low CoL, submission or purist mobilization routes; check IDEN drift with CALIBRATE=1 (borrowing president about +3 to +4, fighting about -4) | nationalism-identity | +3..+4 / -4 |
| tests/routes/religion.test.ts | New: one route test per stance (next to `communion.test.ts`) | religion | n/s |
| tests/routes (walk 4; tekoku.test.ts) | walk 4 moves its package step from 4.1 to 5.2 | representation-parties | n/s |

#### `docs/**`

| Target as the dossier names it | Change | Dossier | Measured number |
|---|---|---|---|
| docs/gdd/07-endings | Fix "Northern Partnership" label: the Federation is to the south (`docs/DECISIONS.md:84`) | endings-reachability | n/s |
| docs/gdd/07-endings/index.md | Rename Federation-leaned outcome label "The Northern Partnership" (proposed "The Southern Compact" or "The Federation Partnership") | foreign-regional | n/s |

#### `other / not tied to one file`

| Target as the dossier names it | Change | Dossier | Measured number |
|---|---|---|---|
| (tested, NOT recommended) | T7 arrears accruing 4%/turn; T8 smaller tiltArrears: neither changes any result (tilt already at cap 4) | economy-market | no change |
| (tested, NOT recommended) | T1 lean allocation (cutting ministries to pay for the cut): loses IPI, the tax vote and the election | economy-market | Solano 150.1; ministry cuts save at most about 18 bn/turn |
| (package) | T5 = T1 + T2 + T3 | economy-state | S: GDP +43.9%, dCoL +20.5, FC 384, no arrears, won 185.6; S without reform: arrears 24, dCoL 14.2, 177.5 votes, Lucas 42.7; S without borrowing: GDP +25.6%, dCoL +21.1; quiet +14.7%; market arrears 664 |
| corruption counter | water_keys == estates, river contractor toll, round-2 quiet deals each corruption += 1 (feeds avros/impeachment meter) | great-projects | n/s |

## Part D. Confirmed bugs and continuity errors

D1 and D2 are defects of the game as it is today that need a fix whatever new content is written. D3 consolidates the dead-flag lists. D4 keeps, for reference, the rows the dossiers list as defects but which are design gaps answered by their own proposals (Parts A to C). The split between D2 and D4 is a first sort made for this index, not a dossier's classification.

### D1. Reported by more than one dossier

| # | Defect | Evidence | Reported by |
|---|---|---|---|
| D1-1 | Calendar dates run backwards: chapter 3 is dated 24 May, 17 July and 8 November Year 2, chapter 4 starts on 21 February Year 2; Year 1 has nothing after 2 April. Scene prose already assumes chapter 3 is in Year 1 (the strike text says "by Christmas" and "into December") | `content/chapters.json` dates; `p3-crisis-strikes` text | corruption; labour-movements; pacing-quiet-government; personal-arc; religion (pacing gives the fix: chapter 3 into Year 1, 4.2 on 16 September Year 2) |
| D1-2 | `p2-celia` (3.2, dated 17 July) opens "It is a Sunday in May" | `p2-celia` text vs `content/chapters.json` 3.2 | personal-arc; religion |
| D1-3 | The coup and the Senate removal both write `term_ending = removed`; the epilogue prints Salgado's "removal took effect" line for a coup | `term-civilian-authority`, `term-hearing-finding`, `term-epilogue` lines 19-27 | armed-forces-files; corruption; endings-reachability |
| D1-4 | `p2-reform-vote` is unreachable (chapter 2 frontmatter, needs `seen_reform_push` from 4.1, `scheduled: true` and not listed in `chapters.json`) and it is the only reader of `path_hold`, `path_harden`, `path_corrupt`; those counters are written in 14 p1-p3 scenes and by whip deals and never read in live play. `voice` is read only at `p1-tamarin` | `content/scenes/p2/p2-reform-vote.md`; `content/chapters.json`; `src/game/politics.ts` whipOptions | corruption; endings-reachability; nationalism-identity; personal-arc |
| D1-5 | `p2-budget.md` is an orphan in live content (not in the calendar; only tests and fixtures use it) and it is the only writer of `judicial_target`, so the `judicial` initiative always applies both the cartel and the landowner effects | `content/scenes/p2/p2-budget.md`; `content/ministries.json:31`; `tests/corpus.test.ts` | cartels-security; economy-market; great-powers-debt; labour-movements |
| D1-6 | `popularity.nf` is read by the election and has no writer anywhere (`popularity.cp` is only reduced by the CP wing split) | `src/game/election.ts:191` | endings-reachability; nationalism-identity |
| D1-7 | No scene writes `export_agreement`, `export_order` or `export_terms`, so the mine and the river never export (a mine-first route gets 0 export turns) | `src/game/exports.ts` | economy-market; great-projects (inside its row on combinations, kept in D4) |
| D1-8 | Palace attempts: `informants == 2` or `initiative.anticorruption` returns `safeguard` on every attempt and never counts one; the GDD survival counter is not modelled and `budget.intelligence` is not read. It is the only non-funding safeguard and has no cost | `src/game/term-story.ts:287-298` (line 289) | armed-forces-files; cartels-security; endings-reachability (partly: `palace_attempts` never shown) |
| D1-9 | Senate removal is practically unreachable from play: it needs `corruption >= 5 && opinion.pm <= -2 && opinion.opp < 0`, but corrupt choices raise PM and OPP opinion and calibration scandal routes peak at corruption 3. Resignation and removal are reached only by forced state in tests | `term-hearing-finding`; `tests/term.test.ts:474`, `:476`; `tests/routes/endings.test.ts` | corruption; endings-reachability |
| D1-10 | Coup survival is dead: the clause `(opinion.pm >= 3 && approval >= 48)` can never hold because the crisis only fires when `approval < 48`; both choices in `term-civilian-authority` lead to the same check and `authority_response` is never read | `term-civilian-authority`; `content/crises.json` `civilian_authority` gate | armed-forces-files; endings-reachability |
| D1-11 | The coup fires with no warning: `civilian_authority` has pressure `1` and threshold 1, no signal step, and no scene reports military discontent (`institution-defense-report` at 4.1 talks equipment only) | `content/crises.json` `civilian_authority`; news `c3t1-clarion-generals` | armed-forces-files; endings-reachability |
| D1-12 | The strikes meter term `!(flag.great_project == 6)` (weight 2) rewards the priority, not the award: it counts even if the project is held and never credits round-2 sanitation | `content/crises.json` strikes | great-projects; labour-movements |
| D1-13 | The GDD endings table labels the Federation-leaned outcome "The Northern Partnership"; the Federation is to the south and the BIBLE reserves the name for the regional bloc | `docs/gdd/07-endings/index.md` section 4; `docs/DECISIONS.md:84`; `docs/story/BIBLE.md` | endings-reachability; foreign-regional |
| D1-14 | `region-tapira-trial` text says "Senate" (education-technology: "though Congress is unicameral for every vote") | `region-tapira-trial` text | education-technology; labour-movements |
| D1-15 | The business faction is read by nothing: `opinion.business` moves in three scenes and drifts back to -1; business and unions have no compass in `world.json` | `content/world.json`; `opinion.business`; portrait `brandt` | economy-market; economy-state |
| D1-16 | Round-2 pace uses the round-1 `contractor` flag (a round-1 Corvel choice speeds up a Mognagna water plant) | `src/game/term.ts` `recordTermDecision`, `project2_due` | great-projects; education-technology (asks whether intended) |
| D1-17 | The Strait war is driven silently by the Defense `high` tier (+0.3 aggressiveness per turn) because the `strait_escalation` meter is `expr: "1"` with all logic in `when`; no test asserts the war | `content/ministries.json:9`; `content/crises.json` `strait_escalation`; `tests/routes/endings.test.ts:21` | endings-reachability; foreign-regional |
| D1-18 | Skipping `p2-arguedas` removes the whole Arenza thread silently: `term-arenza` (6.3) needs `np_seed >= 1` and is unreachable on all four pacing walks. Skipping `p2-mondrath` leaves `done.p2-mondrath` false so the Strait crisis can never fire | `term-arenza` `when`; crisis `when: done.p2-mondrath`; `tests/routes/walks.test.ts` | foreign-regional; pacing-quiet-government |
| D1-19 | No news after chapter 4: no news files exist past `c3t3`; the Clarion publishes nothing after 4.3, the Katanaí Voice nothing after chapter 4, and no edition or map readable is scheduled from 5.1 to 8.3 | `content/news/`; `content/chapters.json`; `content/readables.json` | labour-movements; nationalism-identity; pacing-quiet-government |
| D1-20 | Clean money buys the long lease abroad: `personal_balance` reaches 6 + 8 = 14 against a cost of 12, so the rich-exile ending is reachable with no personal gain, and Lara has no way to receive one | `term-epilogue` departure costs 5 / 12; `personal_balance` | corruption; personal-arc |
| D1-21 | No second debt decision exists (DECISIONS promises one in chapter 5): no second borrowing window, no Zharan or Federation refinancing, no domestic bonds, no default or repudiation; `fiscal-payment-date` at 6.1 is an admin scene | `fiscal-payment-date`, `fiscal-bank-reply`; `src/game/debt.ts`; `TUNING.debt` | great-powers-debt; economy-state; nationalism-identity |

### D2. Reported by one dossier: broken gates, missing writers, unreachable content, wrong dates and text

| Defect | Evidence | Dossier |
|---|---|---|
| Salgado keeps working after resigning: `salgado_resigned` never read; she appears in later scenes | `institution-justice-referrals` (3.3), `institution-kesht-referral` (4.1), `institution-accountant` (4.3), `institution-registrar` (6.1), `term-epilogue` | corruption |
| News `c3t2-ledger-avros` marked 3.2 in front matter but listed under 4.3 news | `content/chapters.json` news | corruption |
| Avros crisis carries the generic economic growth shock; flips winning routes to defeat even on the clean option with zero exposure | `src/game/growth.ts`; avros-entry trace (13.5% -> 10.0%) | corruption |
| Planning `high` adds `corruption += 0.2` every turn, silently opening accountant (2) and case (3) | `content/ministries.json` | corruption |
| `institution-registrar` calls him "Senator Avros" but `p1-avros-bench` makes him leader of the PM's 24 deputies | `institution-registrar`, `p1-avros-bench` | corruption |
| Paying principal while in arrears: scheduledDebtPrincipal keeps charging through the arrears ledger at FC 0 (debt -153 bn, arrears +101 bn) | src/core/turn.ts scheduledDebtPrincipal | economy-market |
| fiscal-payment-date hides "Set a principal payment" at FC 0 (needs FC > 0) | fiscal-payment-date (6.1) | economy-market |
| Vote fall-through: if a whip deal is unaffordable, resolveVote returns null and writes no vote.<bill> flag; p3-tax-reform result block has no visible option, runner skips it and falls into applied: the reform passes for free | src/scene/runner.ts around line 195; resolveVote; flag vote.tax_reform | economy-state |
| Inconsistent handover: term-delivery-late "Attach the outstanding payments" and epilogue "The next Treasury inherits the bill" play with 587 bn in the Treasury | term-delivery-late; term-epilogue (does not read cash) | economy-state |
| Strawberry choice at 3.3 silently hard-gates the hub at 5.3 (option hidden, no explanation); contradicts `TERM-GOVERNING.md` | `term-project-second` hub option needs `initiative.higher_ed && strawberry_research` | education-technology |
| Veldmoor exchange has no acceptance decision but the 3.3 letter says "The first twenty researchers selected" unconditionally | readable `n4-veldmoor` (2.1) and Veldmoor 3.3 season's greetings readable | education-technology |
| Market access dead end: `market_access_reply = legislate / original / reciprocity` leads to no vote and no effect | `diplomacy-strawberry-reply`; flag `market_access_reply` | education-technology |
| Mandate title says "Nadia Daes" (name found nowhere else) in both mandate scenes | `term-mandate-education`, `term-mandate-education-late` titles | education-technology |
| Higher-ed mandate reply says "the host" (copied from Ballistics) | `term-mandate-education` | education-technology |
| `diplomacy-strawberry-terms` front matter is 6.2, the calendar says 6.3 | scene frontmatter vs calendar | education-technology |
| Clarion `c3t1-clarion-strawberry` ("Strawberry: Kunasai's own") is conditioned on tax reform, not on the Strawberry choice | news `c3t1-clarion-strawberry` | education-technology |
| Transgenic trial (7.1) comes after the drought response (5.2); `tapira_trial_recorded` dead so "drought much cheaper" cannot happen | `region-tapira-trial` 7.1; `term-tapira` 5.2; flag `tapira_trial_recorded` | education-technology |
| Strawberry tariff applies national `tax trade +1%`, suppressing trade with every partner via `updateCountry` | `p3-strawberry` tariff option | education-technology |
| `school_term_followup` dead; 8.2 Tekoku meeting promises a university question and never asks it; epilogue has no education line | `institution-school-term`; `term-campaign-tekoku` preamble; `term-epilogue` :107, :109 library only | education-technology |
| Address manuscript close reads `registered_candidacy` and `public_programme_position`, which have no writer | flags `registered_candidacy`, `public_programme_position` | endings-reachability |
| Runoff tie-break bias: with Tekoku gone, a 2–2 split of four states goes to Lara by array order | `ranked()` in `src/game/term.ts` | endings-reachability |
| Crisis meters `civilian_authority`, `palace_*`, `strait_*` use `pressure: [{expr: "1"}]` (violates hidden-meter rule) | `content/crises.json` | endings-reachability |
| `term-case` optional at 7.3: skipping ends the inquiry; no epilogue line keeps the open case on record | `term-case`, `term-epilogue` | endings-reachability |
| Strait "mediation" always resolves: `relation.vassel >= 0` and Vassel is a constant 1; `strait_response` and resolved outcome never read | `term-strait-crisis` | foreign-regional |
| Readable `n6-vassel` (2.3) reads `mondrath_reply == 3`, written at 3.2: never shows | readable `n6-vassel` | foreign-regional |
| Readable `n8-arenza-commission` (3.2) never shows (pop-ups chosen at `startTurn` before the visit); text also contradicts (commission proposed this turn) | readable `n8-arenza-commission` | foreign-regional |
| `np_seed` choices barely differ: 2 has no later cost; 3 behaves like 1; 0 ends Arenza forever although Arguedas says "the offer won't expire" | `p2-arguedas` | foreign-regional |
| Tekoku "separation" becomes `union` effectively always when Mondrath rel ≤ −6 (military ≥ 40 always true, starts at 45) | `src/game/term-story.ts:157` | foreign-regional |
| Inés Leiva has no entry in characters | `content/characters.json` | foreign-regional |
| `term-arenza` "Ask for narrower terms" (`revision`) has no reader, behaves like `held`; no Tapira/CP cost for any Arenza deal | `term-arenza`; flag `arenza_terms` | foreign-regional |
| Federation never delivers: diplomacy-financing-return always says "until the review conditions are settled"; Pryce's trade-preference threat never fires; deference costs a submission degree and earns nothing | diplomacy-financing-return; WRITING-EXCHANGE line 143; flag pryce_financing_project leads only to the dead end | great-powers-debt |
| News contradiction: c2t1-ledger-debt-borrow / c2t1-clarion-fund announce a spending ceiling and privatisations that never happen | news ids | great-powers-debt |
| Round-1 mine cannot be awarded under two of three Tauá stances: term-award-1-1 requires flag.taua_parallel_review; consult writes no flag; force writes taua_forced (no reader); no project1_held, no incident, "held" line in term-project-second never fires | term-award-1-1 when; p2-site-taua | great-projects |
| Read with no writer: taua_consulted (named only in the gear note) | p2-site-taua | great-projects |
| Hub "Pryce terms" option in diplomacy-financing-request unreachable (round 1 cannot be 2) | diplomacy-financing-request | great-projects |
| Mine contractor text contradicts engine: contractor 3 (Zharani) "They'll build the road fast" but one turn slower; contractor 2 (Halvard) "slower to negotiate" but neutral | p2-contractor; recordTermDecision pace | great-projects |
| River network price contradicts canon: 40 FC (second cheapest) though canon's most expensive; dominant round-2 pick | term-award-2-5 | great-projects |
| none branches in p2-contractor and p3-project-incident unreachable | those scenes | great-projects |
| p3-project-incident at 4.1 can fire the same turn the round-1 project opens (contractor 1 + Planning high: due 4.1) | p3-project-incident | great-projects |
| term-delivery-late only fires when great_project2 is non-zero: unopened round-1 project or no round-2 choice gets no handover scene | term-delivery-late when | great-projects |
| `strike_outcome` (1 package, 2 decree, 3 force, 4 unresolved) has no reader; decree's "ninety days, then Congress" never returns | `p3-crisis-strikes`; flag `strike_outcome` | labour-movements |
| Unresolved strike keeps `strike_unresolved` forever (growth drag, rail suspension) with no ending scene unless a rail export exists | `growth.ts` `strikeUnresolvedDrag`; `term-export-port-clearance` | labour-movements |
| `region-ibicui-port-gate` never mentions the strike and is locked to chapter 4, so a strike firing in chapter 5 or later gets no follow-up | `region-ibicui-port-gate` frontmatter `chapter: 4` | labour-movements |
| `sig-strikes-vote` shown at meter ≥ 4.5 (0.6 × 7.5), which is the baseline, so it always shows | readable `sig-strikes-vote`; `content/crises.json` | labour-movements |
| Meter term `project1_awarded == 6` (−1) cannot help at the 3.1 evaluation, since the award is at 3.3 | `content/crises.json` › strikes | labour-movements |
| `strike_force_used` CV −1.2 term in `strike_package` unreachable (force never leads to the vote) | `content/bills.json` `strike_package` | labour-movements |
| Marco's loyalty moved in eight places, read nowhere; `marco_charged`, `marco_released`, `lara_at_gates`, `marco_deadline`, `tamarin_names` have no reader; Marco welcomes Lara warmly at 6.3 after arrest | `personal-marco-kitchen`, `term-epilogue`; flags as listed | labour-movements |
| reform_result read by readable i7-atiaiaba-protest but no longer written (only by dead p2-reform-vote), so it always shows | content/readables.json i7-atiaiaba-protest; flag reform_result | nationalism-identity |
| Canon contradiction: GDD gives purism to Daur, NARRATIVE-CANON says Solano drifts to Veldran purism | docs (GDD nf-national-front.md vs NARRATIVE-CANON) | nationalism-identity |
| Unlisted Tekoku scenes show only in their own chapter (src/game/game.ts:97): skipping region-tekoku-status in ch6 leaves tekoku_status_talks unset and the assembly-return branch never runs | src/game/game.ts:97 | nationalism-identity |
| p3-tax-reform (4.2) says "It is September" while its slot is 19 May; p2-dry-season (3.2) and p3-marco (3.1) refer to "January" as the recent address; c3t3-*-year news listed at 4.3 (December Year 2) | scene text vs content/chapters.json | pacing-quiet-government |
| News prints at old prototype slot: Game.collectEdition prints any timed item at its own frontmatter slot regardless of chapters.json; 52 of 86 items listed in a different slot; when:"true" items print early (e.g. "Thirty Thousand in Sugar Bay" listed 4.1 prints at 2.3; "Mercury Found in Fish", "Night Buses Withdrawn" listed 4.2 print at 3.1; five year-end items listed 4.3 print at 3.3) | src/game/game.ts:256-264 | pacing-quiet-government |
| Crises can stack: evaluateCrises fires every meter over threshold in the same turn end, no cap | src/core/crisis.ts | pacing-quiet-government |
| Unlisted pool scenes vanish silently at chapter change (e.g. anything left at 4.3) | src/game/game.ts isAvailable 79-102 | pacing-quiet-government |
| personal-regional-interview never reached (needs three regional visits; no walk takes a free action) | personal-regional-interview when | pacing-quiet-government |
| Readables all timed 1.1-3.3 by prototype slots ("Rally for the Lessa motion" appears March Year 1, a year before the motion) | src/game/game.ts:225 selectPopups; content/readables.json | pacing-quiet-government |
| loyalty.amanda < 7 line in personal-amanda-office unreachable (starts at 9, nothing lowers it) | personal-amanda-office | personal-arc |
| personal-celia-call charges PT to watch: both options cost 1 PT and when hides the scene at PT < 1 | personal-celia-call when | personal-arc |
| term-late-family never appears if all family scenes skipped; epilogue "home for lunch" hidden; nobody notes the absence | term-late-family when | personal-arc |
| Readables r8-katanai-hospital, r8-katanai-military at 3.2 while p3-celia-ill plays at 4.2; celia_privileged has no writer; r9-tamarin-pipe reads prototype great_project == 6 | content/readables.json | personal-arc |
| Family continuity: p1-tamarin gives Celia 74 and savings "from my pension and from your father", p2-celia "talks about your father for the first time in years" (widow) vs living father and siblings in p1-first-night, p3-celia-ill, personal-celia-call, personal-celia-rides, term-late-family (canon 10-12) | p1-tamarin, p2-celia text | personal-arc |
| Removal by term-civilian-authority sets neither ending_free_to_travel nor ending_private_contact_available: no personal epilogue options; term-memorial one Amanda line; term-strait-bulletin none | term-civilian-authority; term-epilogue requests block | personal-arc |
| Fragile single door: `party-fff-centre` `when` needs `first_budget_signed && (budget.health != 'cut' // centre_audit_substantiated)`; health cut without department closes the whole arc | `party-fff-centre` frontmatter | religion |
| Precedence bug: `flag.fff_cp_offer // flag.fff_bill_position == 'submitted' && seats.fff > 0` parses as `a // (b && c)` | `party-capital-chairs.md:28` (open since `WRITING-EXCHANGE.md:911`, `:1134`) | religion |
| Duplicated scenes: `party-tabernacle-visit` and `party-tabernacle-rescheduled` near-identical; status 1 at 4.3 leaves a permanent open promise; `turn == 2` in `when` duplicates frontmatter | scene files | religion |
| `party-fff-centre` is `location: capital` with office background but text is set in a community centre | `party-fff-centre` frontmatter | religion |
| `party-fff-service-reply`: "Keep under review" skips the FFF ask entirely | `party-fff-service-reply` | religion |
| Equal-state count gate always open: pec_representation == 'equal' && (reform_stance == 3 or approval@tekoku < 45); Tekoku starts at 15; offered at 4.1 before the impasse | term-pec-draft gate | representation-parties |
| Status-quo incentive inverted: failed status-quo package adds no pressure; passed adds +4.5 and fires impasse; "let the current rules stand" fires it | content/crises.json impasse | representation-parties |
| decentralisation_seed and stance 4 lead nowhere; decentralisation_pact and senate_reform bills dead because p2-reform-vote left the calendar; reform_bench_freed read only by retired senate_reform | content/bills.json | representation-parties |
| Stale numbers/terms: p2-reform-push "Ibicuí would get about six senators and Tekoku three", Lessa "I'll lose in July"; bills.json senate_reform "three per state"; p3-crisis-impasse "Congress", "deputies", "In October" (canon: single 100-seat Senate, 20 per state) | scene text; content/bills.json | representation-parties |
| term-nomination reads the draft not the law: CP invitation accepts pec_veto == 'line_item' even when package failed (should read constitution.veto) | term-nomination when | representation-parties |
| News c2t3-ledger-vote-watered misnamed (constitutional votes cannot be watered) | content/news | representation-parties |
| reform_stance changes meaning: 1.2 value 2 = sceptical, 4.1 value 2 = free vote (p2-reform-push overwrites); news c2t2-ledger-reform-* at 3.2 uses 4.1 wording before a position exists and ignores reform_stance_public | flag reform_stance; content/news c2t2-ledger-reform-* | representation-parties |

### D3. Dead flags (written and never read, or read and never written)

Consolidated from the dossiers' dead-flag lists; a flag named by several dossiers shows all of them. Entries starting with `~` are list items that are not a plain flag name.

| Flag | Reported by |
|---|---|
| `3` | religion |
| `address_constitution` | endings-reachability, representation-parties |
| `address_services` | endings-reachability |
| `alexander_ordered` | great-powers-debt |
| `alien_intelligence` | cartels-security |
| `amanda_epilogue_plan` | personal-arc |
| `archive_military_release_held` | armed-forces-files, nationalism-identity |
| `archive_reply` | armed-forces-files, nationalism-identity |
| `archive_search_deferred` | armed-forces-files |
| `archive_search_reply` | armed-forces-files, nationalism-identity |
| `arenza_commission_reply` | foreign-regional |
| `aroun loyalty` | foreign-regional |
| `authority_response` | armed-forces-files, endings-reachability |
| `brain_drain` | education-technology |
| `budget_deferred` | representation-parties |
| `cartel_presence` | cartels-security |
| `cartel_toll` | cartels-security, corruption, great-projects |
| `cartels_watch_quiet` | cartels-security |
| `celia / marco loyalty` | personal-arc |
| `celia_doctor` | personal-arc, religion |
| `celia_savings 1` | personal-arc |
| `centre_grant_request` | religion |
| `clean_extraction` | great-projects |
| `Communion faction opinion` | religion |
| `corvel_costed` | corruption, great-powers-debt |
| `corvel_held` | corruption, great-powers-debt |
| `corvel_lawsuit` | corruption, great-projects |
| `decentralisation_seed` | representation-parties |
| `defense_report_action` | armed-forces-files, education-technology |
| `domestic_monitoring` | corruption |
| `domestic_security` | armed-forces-files, cartels-security |
| `education_floor_first` | education-technology |
| `famine_pressure` | labour-movements |
| `fff_campaign_appropriation_promised` | religion |
| `fff_endorsement_announced` | religion |
| `fff_endorsement_counteroffer` | religion |
| `fff_endorsement_declined` | religion |
| `files_shelved` | armed-forces-files, nationalism-identity |
| `files_statement` | armed-forces-files, nationalism-identity |
| `final_address` | endings-reachability |
| `first_night_activity` | personal-arc |
| `fontes_hole_known` | great-powers-debt |
| `forecast_handover` | economy-state, great-powers-debt |
| `forecast_protect` | economy-state, great-powers-debt |
| `forum_authority` | nationalism-identity |
| `fund_terms_eased` | economy-state, great-powers-debt |
| `fund_tone = 3` | great-powers-debt |
| `handover_notice` | endings-reachability, personal-arc |
| `hearing_closed` | corruption, endings-reachability |
| `hearing_counsel` | corruption, endings-reachability |
| `hole_castelar` | great-powers-debt |
| `hole_public` | great-powers-debt |
| `hole_quiet` | great-powers-debt |
| `ibira_tourism` | great-projects |
| `impasse_outcome` | corruption, nationalism-identity, representation-parties |
| `jaguars_kept` | armed-forces-files, nationalism-identity |
| `jaguars_trimmed` | armed-forces-files, nationalism-identity |
| `justice_referral_action` | corruption |
| `kaval loyalty` | education-technology |
| `kesht_review_action` | cartels-security, corruption |
| `labor_compact_status` | economy-state, labour-movements |
| `legacy.project<id>` | great-projects |
| `livia_opp_endorsement` | representation-parties |
| `luz_works_resumed` | great-projects |
| `marco_deadline` | personal-arc |
| `market_access_reply` | education-technology, great-powers-debt |
| `midpoint_record` | personal-arc |
| `midterm_budget_reserved` | economy-state, great-projects, pacing-quiet-government |
| `military_prowess` | armed-forces-files, cartels-security, education-technology |
| `mother_asked_to_move` | personal-arc |
| `mother_invited_residence` | personal-arc |
| `mother_visits_promised` | personal-arc |
| `opp_ministry_promised` | representation-parties |
| `palace_account` | armed-forces-files, endings-reachability |
| `pastor_photo_refused` | personal-arc, religion |
| `personal_declaration` | corruption, personal-arc |
| `planting_wait` | labour-movements |
| `project<n>_accelerated` | great-projects |
| `projects_first` | great-powers-debt |
| `reform_bench_freed` | representation-parties |
| `reform_stance_public` | representation-parties |
| `registrar_followup` | corruption |
| `research` | education-technology |
| `results_review` | economy-state |
| `runoff_statement` | endings-reachability, representation-parties |
| `salgado_resigned` | corruption |
| `school_term_followup` | education-technology |
| `seen_arguedas` | foreign-regional |
| `seen_celia_ill` | personal-arc |
| `seen_celia_may` | personal-arc |
| `seen_contractor` | great-projects |
| `seen_crisis_strikes` | labour-movements |
| `seen_defense_briefing` | armed-forces-files |
| `seen_education_briefing` | education-technology |
| `seen_files` | armed-forces-files |
| `seen_first_night` | personal-arc |
| `seen_kesht` | cartels-security |
| `seen_marco` | labour-movements, personal-arc |
| `seen_mondrath` | foreign-regional |
| `seen_planning_briefing` | great-projects |
| `seen_project_incident` | great-projects |
| `seen_strawberry` | education-technology |
| `seen_tamarin` | personal-arc |
| `sister_application` | personal-arc |
| `site_acceleration_requested` | great-projects |
| `site_audit` | great-projects |
| `stayed_for_dinner` | personal-arc |
| `stayed_with_celia` | personal-arc |
| `strait_port_terms` | foreign-regional |
| `strait_response` | foreign-regional |
| `strawberry_open` | education-technology |
| `strawberry_protected` | education-technology |
| `swing_senator.*` | representation-parties |
| `tabernacle_visit_status 2` | religion |
| `tamarin_names` | personal-arc |
| `tapira_trial_held` | education-technology |
| `tapira_trial_recorded` | education-technology |
| `tapira_water_notice` | great-projects |
| `taua_forced` | great-projects |
| `tekoku_notice` | nationalism-identity |
| `transfers_followup` | economy-state, pacing-quiet-government |
| `transfers_public` | economy-state, pacing-quiet-government |
| `trench_hushed` | corruption, great-projects |
| `vassel_port_instruction` | foreign-regional |
| `works loyalty` | education-technology |
| ~ mandate.great_project_works / initiative.great_project_works / project_progress / project_started | great-projects |
| ~ runoff's "Make no further appearances" | endings-reachability |

### D4. Design gaps the dossiers list as defects (answered by their proposals)

| Gap | Evidence | Dossier |
|---|---|---|
| Files never explode: after `p2-files` (3.3) only the registry chain continues, gated on `files_petition == 1` or `files_study`; other routes get no later beat | `term-archives`, `institution-archive-search`, `institution-archive-reply` gates | armed-forces-files |
| First palace attempt has no prior warning (no signal on `palace_incident`) | `content/crises.json` `palace_incident` | armed-forces-files |
| `loyalty.voss` written fourteen times and read nowhere | flag `loyalty.voss` | armed-forces-files |
| `strike_force_used`, `famine_relief == 2`, `domestic_security` have no barracks consequence / not read by this arc | flags | armed-forces-files |
| Families have an outcome on only one route: Rosa's arc ends at 5.1 for petition 1 only | `term-archives` (`files_petition == 1`) | armed-forces-files |
| Coup has no actor: anonymous statement; Cazal appears only as a portrait face and one readable line | `term-civilian-authority` | armed-forces-files |
| `term-memorial` is the fatal-ending death notice, not a dictatorship memorial (naming note, not a bug) | `term-memorial` | armed-forces-files |
| Armed forces faction cannot hold a grudge: no compass in `world.json`, `loyaltyRV` fixed -2; opinion effects decay 0.6/turn; coup gate branch `opinion.armed_forces <= -3` practically unreachable by ch5 | `alignment.ts:11`; `turn.ts:157`; `TUNING.drift.loyalty` | armed-forces-files |
| Scene effects on cartel capacity are non-`rv` and drift back to 73 at 1/turn; "reduce capacity then confront" cannot be expressed; palace gate `capacity.cartels >= 65` nearly always true by ch5 | `src/core/turn.ts:158`; `T.drift.capacity = 1`; `src/scene/tokens.ts:148` (`capacity_rv` supported, unused) | cartels-security |
| No war state, no dominance state; approved dominance effects (DECISIONS topic 7) not implemented | absence in `content/crises.json`, `src/` | cartels-security |
| `cartels_ignored` and `cartels_softened` read only as one show-if (p2-kesht option 4); ignore/soften identical to quiet after 2.1 | flags | cartels-security |
| `exports.ts` does not read Ibira stability (DECISIONS rule "mining output needs Ibira stability" not implemented) | `src/game/exports.ts` | cartels-security |
| DECISIONS combo "6 + security weakens cartels in the peripheries" not implemented: strikes meter reads `great_project == 6` but nothing reads security | `content/crises.json` | cartels-security |
| No cartel input in `election.ts`; no cartel lines in epilogue or in `term-campaign-ibira`/`term-campaign-ibicui`; news stops at 2.3 | `src/game/election.ts`; scenes | cartels-security |
| Palace chain never names/ties to the cartels (no Kesht read, no news) | `term-palace-incident`, `-return`, `-last-report` | cartels-security |
| `n5-tarev` is a dangling hook; Federation cooperation demand has no scene | readable `n5-tarev` | cartels-security |
| One `cartels` actor for both organisations; canon 31 needs separate fates | `content/world.json` factions | cartels-security |
| Burying costs nothing: accountant "acknowledge receipt only", closed envelope, `corvel_held`, `trench_hushed`, `cartel_toll` have no later reader | flags | corruption |
| Clean outcome has no aftermath: `avros_outcome = 1` / `avros_charged` read only for nomination absence and registrar gate; +3 approval decays | `term-nomination`, `institution-registrar` | corruption |
| Inherited CP bribery scandal is one line in `p1-panorama`; department's per-turn `vando suspicion +3` feeds no scene | `p1-panorama`; `vando suspicion` | corruption |
| Patronage has only upside: `port_appointed = opp` and `term_districts = private` each add a coalition point; no appointee is ever tested | `election.ts` `coalitionCount` | corruption |
| Without the anti-corruption department `crisis_avros` never fires, so `term-case` and hearing never play (guaranteed immunity) | `p3-crisis-avros` gate; `term-case` `when` | corruption |
| Envelope custody undeveloped: `avros_envelope = 2` never returns after the budget; `= 3` never read as liability | flag `avros_envelope` | corruption |
| Second-project award unaffordable after the tax cut with no warning at term-project-second (5.3); returned for revision at 6.1 | term-award-2-1 at cash 0 | economy-market |
| debt_policy = 1 and a falling debt balance are read by nothing (no relation, election or growth term) | flag debt_policy | economy-market |
| party-capital-chairs and party-capital-register gated on tobacco and agriculture threads, not on the economic line | scene when-gates | economy-market |
| Scenes with no mechanical effect: fiscal-accounts, fiscal-revised-estimate, term-final-forecast set instruction flags read only by later prose; term-results (keep) does nothing | those scene files | economy-market |
| No epilogue line mentions the tax reform, debt paid down, the arrears or business | term-epilogue | economy-market |
| Arrears cost nothing beyond a capped 4-point tilt to Lucas; borrowing growth term never decays (growth.ts: debt above the inherited balance) | src/game/growth.ts; tiltArrears cap 4 | economy-market |
| CP nomination is an unannounced trap: -8 candidacy and Lara judged halfway to CP compass; delegate's line reads as endorsement | ELECTION_TUNING.candidacy.cp; term-nomination | economy-market |
| CP nomination platform requires term_districts = private (the patronage the market line rejects) | cp_nomination_platform | economy-market |
| 264 bn left unspent on quiet baseline with no reward | measured | economy-market |
| CP opinion read only by the CP nomination | opinion.cp | economy-state |
| Borrowing scored as extractive even when spent on services (state-led borrower loses 4.8 CoL nationally; no character says so) | src/game/growth.ts: extractive = max(0, taxes) + borrowing | economy-state |
| Progressive tax reform is strictly worse in-engine (no reform: GDP +52.0%, 193.6 votes vs +44.5%, 185.0) | measured sensitivity table | economy-state |
| Large ceiling bought free via CP and NF personal appeals (1 PT each, no flag, no later consequence) | term-budget-vote whip deals | economy-state |
| Scenes with no mechanical effect: term-results, term-late-services, term-final-forecast, "keep the existing rules" branch of term-labor-compact | scene files | economy-state |
| IPI flat at 3 on every route (coalition office +1 once; loyalty and capacity drift back) | measured | economy-state |
| Money never binds on the state line (587 bn unspent); no use for a surplus except principal pay-down at 6.1 capped at 25% of income | measured; rawFC costElasticity: 1 in src/core/turn.ts | economy-state |
| Fund draw has no in-term consequence; Fund never returns | fund_terms_eased read nowhere | economy-state |
| Compact mandated at 2.3 but term-labor-compact only exists at 6.2 (11 turns); a strike-free government never meets the port settlement | term-labor-compact slot; p3-crisis-strikes never fires | economy-state |
| Silent stretches: 4.3 admin only (fiscal-accounts, institution-tax-notice); 5.2 small spends only; all of Chapter 7 has no economic decision | calendar | economy-state |
| Final and mid-term allocations check only cash, not the Senate ceiling (2.2 ceiling binds only eight turns) | commitMinistryTotals(..., final=true): extra x turnsLeft <= availableFC | economy-state |
| `strawberry_open` dead; buy-abroad stance has no route; only foreign tech thread needs opposite-stance flags | `diplomacy-strawberry-terms` requires `strawberry_research && higher_ed && pryce_tone == 3` | education-technology |
| Hub has no follow-up event (award straight to operating) | `p3-project-incident` covers only round 1; `term-project-access-reply` covers 6, 4 and 1 | education-technology |
| Rare-earth education gate missing: mine never reads `initiative.higher_ed` | GP1 option 1 / GP2 option 1; `p1-planning-briefing` promise | education-technology |
| Ballistics Institute has no twelve-turn milestone; `military_prowess` and `defense_report_action` dead | `content/ministries.json` (ballistics); `institution-defense-report` | education-technology |
| No Canopy Review edition (11 exist) is about education, research, brain drain, Strawberry or Veldmoor | `content/news` Canopy items | education-technology |
| World flag `brain_drain` never read; higher ed's "slows the departure of graduates" does nothing; physics student never returns | `content/world.json:46` | education-technology |
| Final address is not the designed ending: three generic topics instead of six tiered spheres; no economy, corruption, geopolitics or security topic | `content/scenes/term/term-final-address.md` vs `TERM-FINAL-ADDRESS.md` | endings-reachability |
| Epilogue has no national line for cartels, corruption, great powers/debt, Mondrath, education, armed forces, palace attempts, Tapira, NF | `term-epilogue` (Matrix B2) | endings-reachability |
| Election: 3.x tax reform alone decides every "regular" and "hidden" government (progressive loses 12/12 in first round) | `tests/routes/election-calibration.test.ts`; `p3-tax-reform` | endings-reachability |
| Election: health/education budget tier alone decides CP and CV candidacies (inherited 0/8; services 8/8) | calibration run | endings-reachability |
| Election: Great Project choice gives identical vote shares in every family | calibration run | endings-reachability |
| Election: submission wins 100% with Zharani loans and reserved slots; `tiltForeign` capped inside `tiltCap` 4 and lost in the runoff | `src/game/election.ts` | endings-reachability |
| No in-fiction read of the race before 8.3 (`term-final-forecast` is fiscal only); results bimodal, no close runoff loss | `term-campaign`, `term-final-forecast` | endings-reachability |
| `strait_response` read only inside its own scene | flag `strait_response` | endings-reachability |
| Fatal and war endings skip all national material; war ending is one radio line / passenger notice | `termEpilogue`; `term-memorial`, `term-strait-bulletin` | endings-reachability |
| GDD endings not implemented: legitimacy death, cartel-capture corruption implosion, theocratic drift (Elom Durres undefined), constitutional crisis | `docs/gdd` p6 | endings-reachability |
| `palace_attempts` never shows the player how close the third attempt is; GDD "cut intelligence −1" / "+1 per Justice investment" only partly modelled (safeguard) | `recordStoryCrises`; flags `informants`, `initiative.anticorruption` | endings-reachability |
| No geopolitics read at election or epilogue: five outcomes and Mondrath addendum not implemented; `election.ts` reads only great-power `submission()` | `docs/gdd/07-endings/index.md` §4; `src/game/election.ts` | foreign-regional |
| `term-strait-crisis` does not name Mondrath or say what was announced; speaker is "Foreign Minister", not Aroun | `term-strait-crisis` | foreign-regional |
| No Mondrath escalation ladder; port talks never get Mondrath's answer (`hold_charge_proposed` dead); nothing lowers Mondrath aggressiveness | `diplomacy-strait-port`; flag `strait_port_terms` | foreign-regional |
| Tarev has no arc: not in cartel scenes, no compass, no effects, no crisis | `content/world.json`; readables `n1-tarev`, `n5-tarev` | foreign-regional |
| Veldmoor has no arc: researchers offer is a readable with no choice; cannot join the Partnership | readable `n4-veldmoor` | foreign-regional |
| Great-power leaning has no regional consequence (Arguedas's warning read by no flag) | `p2-arguedas` | foreign-regional |
| Thin war ending: `term-strait-bulletin` is three lines with no Lara and no aftermath | `term-strait-bulletin` | foreign-regional |
| Refusal and deferral paths: Leiva's government is the only refusal and it is chance; Vassel never refuses; `held` on charter and accession has no return | `diplomacy-arenza-charter`, `diplomacy-vassel-accession` | foreign-regional |
| EPI has only two sinks in the whole game and piles up | `p2-fund-mission`, `p2-mondrath`; `formulaEPI` `src/core/turn.ts:204` | foreign-regional |
| Only Federation and Mondrath have a compass; Arenza, Tarev and Veldmoor react to nothing but scene effects | `content/world.json` | foreign-regional |
| Arenzan election is a flat 50% coin flip Lara cannot influence; `arenza_commission_reply` dead | `src/game/term-story.ts:141` | foreign-regional |
| Borrowing at 2.3 dominates: 176 bn for about 127 bn extra interest plus growth bonus, no conditions; pay-down loses 101 bn cash and nothing reads the lower balance | term-debt; measured table | great-powers-debt |
| Isolation has no cost: refusing Royce, Pryce, Sadrah is electorally best (submission 0, IDEN up); relation barely moves trade | updateCountry exponent 1 + relation/100 | great-powers-debt |
| Zharan collects only through rail; mine (zharan_in_ibira) and sanitation memoranda never produce ore offtake, river port or supply contract | flags zharan_in_ibira, zharan_financing | great-powers-debt |
| "Friend of all" cannot be played: nothing uses one offer to improve the other or punishes playing both | TERM-DIPLOMACY "What would have to change" not live | great-powers-debt |
| No election or epilogue read of stance or debt; final address has no foreign topic; approved TERM-FINAL-ADDRESS neighbour lines unused | term-final-address; term-epilogue | great-powers-debt |
| Submission scoring lopsided: Zharani concessions 2-3, Federation max 1; Halvard (contractor == 2 on mine), handset pilot (market_access_reply) and the Fund loan not counted | src/game/election.ts:114 submission() | great-powers-debt |
| Debt/revenue ratio (national-arcs, Treasury GDD) not used to price or gate anything | n/s | great-powers-debt |
| No route goes into arrears on debt service alone; Treasury hoards cash under every debt policy (about 283 bn at 6.1 on hold) | measured | great-powers-debt |
| Round-2 projects thin: hub, water, river have no appraisal, site, contractor, incident; carried-over 4 and 6 get no contractor or incident (6 leaves Corvel unresolved and contractor undefined); every round-2 award page is one line | term-award-2-*; term-project-second | great-projects |
| Round 2 opens one turn after award (6.1 -> 6.2): no work-in-progress phase | engine project2_due = award + 1 | great-projects |
| Epilogue and final address do not say which project opened; only the railway export has its own lines | term-epilogue; term-final-address | great-projects |
| Yellow folder lacks canon fields (contractor, financing, instalments, next milestone); shows great_project for round 1 even after a hold | src/ui/project-files.ts | great-projects |
| Engine has two project slots (loops over [1, 2]); three or four projects impossible, against national-arcs.md and canon 53 | term.ts, growth.ts, exports.ts, project-files.ts | great-projects |
| No approved combination exists (1+2, 1+4, 3+4, 6+security); export_agreement / export_order / export_terms have no writer so mine and river never export; no security initiative in ministries.json; "mining output needs Ibira stability" not modelled (flat local: 0.9) | src/game/exports.ts; content/ministries.json; growth.ts | great-projects |
| Compact has no middle and no enforcement: talks at 2.3, next scene registration at 6.2 | `term-mandate-justice`, `term-labor-compact` | labour-movements |
| Free choice dominates: `p3-marco` "Renata opens wage talks" costs nothing, −1.5 takes baseline about 8.9 to about 7.4 under threshold 7.5; nothing reads `port_talks` afterwards | `content/crises.json` › strikes; `p3-marco` | labour-movements |
| Palliatives never expire: `strike_palliatives` (−4) permanent, so 10 FC of meals buys four years of social peace | `content/crises.json` › strikes | labour-movements |
| Pro-employer / pro-Coronel choices (port gate "existing agreement", Mognagna route "current", title "held") change nothing; Coronéis appear only as anonymous "estate representative" | `region-ibicui-port-gate`, `region-mognagna-route`, `region-mognagna-land-register` | labour-movements |
| `landless` faction opinion written once (`initiative.judicial` +1), never read | `characters.json` (Bento Arruda); `term-mandate-justice` | labour-movements |
| Tapira's 7.2 workers' representative question has no consequence; `tapira_intake_repairs` unread; `term-tapira` has no drought, landlords or bailout framing; Ibira has no labour/land scene | `region-tapira-planting-estimate`, `term-tapira` | labour-movements |
| Nomination/election read the arc thinly: PM side never reacts; Ibicuí campaign does not read the strike; epilogue has no line for strike, outcome or Marco's arrest | `term-nomination`, `term-campaign-ibicui`, `term-epilogue` | labour-movements |
| NF red line "any international submission" not implemented: submission() only tilts Solano's vote, never NF loyalty; coalitionCount ignores NF | src/game/election.ts | nationalism-identity |
| St. Veldra renaming decided by storyRoll; stance +-0.1 only if statement published; no ripple; debate exists only if Livia's civic pilot ran; outcome read only at 8.1 term-public-record | src/game/term-story.ts; party-veldra-envelopes | nationalism-identity |
| region-tekoku-library festival vs museum differ only in cost and follow-up line (no identity effect) | region-tekoku-library | nationalism-identity |
| p3-crisis-impasse "Offer a constitutional commission" (2 IPI) dominates: keeps Tekoku out of separation gate, no downside read later | p3-crisis-impasse; impasse_outcome | nationalism-identity |
| Separatism reachable only via impasse: region-tekoku-representation-petition and region-tekoku-status both require flag.crisis_impasse (contradicts NF GDD trigger and canon 42) | scene when clauses | nationalism-identity |
| IDEN has no writer from 4.1 to 8.3 (last: 3.x diplomacy, p3-strawberry, border_staff initiative) | compass.IDEN writers | nationalism-identity |
| No diplomacy-* scene plays on walks 1, 2, 3, 5; foreign affairs disappear after 3.3; Veldmoor, Orvane, Selvara, Cabral, Torreval in no scene; Tarev one line in p1-blue-room | tests/routes/walks.test.ts walks | pacing-quiet-government |
| Chapter 7 has no main decision; no required scene in 1.2, 3.2, 3.3, 5.1, 7.1, 7.2, 7.3 (minimal player); 1.2 lets the player skip Fontes's debt reveal | content/chapters.json; TUNING.requiredKinds src/core/tuning.ts:121 | pacing-quiet-government |
| Free actions: four live (regional_visit, bench_calls, send_envoy, project_oversight) vs fifteen designed; IPI has no free action | content/free-actions.json | pacing-quiet-government |
| Near-empty turns: 5.3 one scene on every walk; 6.1 two on walks 1 and 5; 8.1 two; overload 2.3 (nine listed, seven term-mandate-* wrote no state on most walks), 4.1 (six heavy), 8.2 (seven) | load table | pacing-quiet-government |
| Regional imbalance ch5-7: Mognagna seven scenes on every walk (a chain); Ibira none unless mine or river network; skipping optional p2-dry-season removes term-regional-water, region-mognagna-relocation/-route and five more Mognagna scenes; skipping p2-arguedas removes Arenza thread silently | walks; scene when clauses | pacing-quiet-government |
| Security disappears after 4.1 and religion after 4.2 on all four walks (party-fff-service-reply 5.1 and party-fff-endorsement 8.2 never reached) | walks | pacing-quiet-government |
| Celia cannot die: no scene, flag or meter | n/s | personal-arc |
| Forced moral labels: p2-celia "Leave before dinner" writes path_harden; "August appointment" writes path_hold; p1-tamarin "It's your money" writes voice | scene choice lines | personal-arc |
| No private scene in chapter 2 (2.2, 2.3) nor 3.3; none guaranteed in chapters 5 and 6; no Amanda scene between 4.3 and 7.2 | calendar | personal-arc |
| No secular route: RELIG only ever moves up (+1 twice); no choice lowers RELIG or regulates/taxes churches | `p1-inauguration`, `p2-celia` | religion |
| No escalation/meter between 4.2 and 8.2; no church-state crisis; Tabernacle growth not modelled | `content/crises.json` (no religion crisis); `WRITING-EXCHANGE.md:1557` | religion |
| Endorsement dominates and is free: submit or revise both set `fff_negotiating_relationship` -> `campaign.tapira += 2` at 8.2; promised appropriation never collected; submit and revise identical downstream | `party-fff-centre`, `party-fff-endorsement`; `election.ts:174` | religion |
| Promises with no payoff: Muul will "report its decision after the senators have read the bill" but no bill reads `fff_bill_position`; withdrawn visit tells Lara to explain to Celia but no Celia scene reads it | `party-fff-centre`; `party-tabernacle-visit` | religion |
| FFF redline ignored: approving Communion kitchens causes no FFF reaction; FFF ask hidden until Communion decision | `party-fff-centre` | religion |
| Rivalry absent: `baal` and `therecio` defined but never on stage; Communion speaks through unnamed "Representative"; Baal/Muul split has no consequence | characters | religion |
| Canon gap: FFF canon page base Mognagna and Ibicuí vs vote table Tapira 22% / Mognagna 18% and BIBLE Tabernacles in Tapira; live endorsement pays only Tapira | `fff-faith-and-family-front.md`; BIBLE | religion |
| `term-nomination` offers PM, CV and CP papers only; no FFF route | `term-nomination.md` | religion |
| Elom Durres undefined; "Theocratic drift" ending unreachable (two-term category) | GDD `p6-wheights-of-legacy.md` | religion |
| term_pec far easier than the motion it contains: positions ignore the zero-sum fight; one clause passes the whole package (population 62, GDP 71, equalization 67 of 60); OPP votes for (+0.28) while in term_lessa PM -0.2, OPP -0.7, FFF -0.2 | content/bills.json term_pec; src/game/politics.ts | representation-parties |
| GDP weighting has no consequence: constitution.representation == 'output' read only by impasse meter; term-final-address and term-epilogue test == 'population' | term-final-address, term-epilogue | representation-parties |
| Enacted seat changes do nothing in the regions (only the 4.1 stance line, before the vote) | commencement in src/game/term.ts | representation-parties |
| Impasse near-automatic: fires on 57 of 64 draft x floor x port rows; petition and status talks follow every firing (Tekoku approval starts 15; gates <= 20, <= 30) | TRACE=1 tests/routes/tekoku.test.ts | representation-parties |
| impasse_outcome never read (only a test fixture): commission (2 IPI), OPP Ports ministry, regional fund (20 FC), courts have no later effect | flag impasse_outcome | representation-parties |
| OPP never collects after chapter 2: opp_ministry_promised (UI tooltip only) and impasse option 4 promise never called in; OPP asks no price for the package | flag opp_ministry_promised | representation-parties |
| CA and independents only vote counts; swing_senator.<bill> has no name, scene or reader; term_pec and term_lessa give independents no position | src/game/politics.ts whip; content/bills.json | representation-parties |
| Election/epilogue read the issue thinly: no campaign stop reads the constitution; no epilogue line for Lessa motion passed at 4.1, equal-state count, GDP, defended status quo; election night under equal-state count has no line | term-campaign-*, term-epilogue, term-election | representation-parties |
| Veto, emergency and immunity clauses move no bench | content/bills.json term_pec | representation-parties |
| term-public-record reads only population ("Lessa's amendment is in force") | term-public-record | representation-parties |

## Part E. Merge candidates

How to read this part. Each cluster names the NEW scenes (dossier in brackets), the shared cast and place, one proposed host, and what the merge would cost. "Host" means the scene file that stays; the others become a section, a hub option or a route-dependent face of it. Existing scenes are marked (existing). Confidence is my judgement, not a dossier's: **high** = same people, same room, same or adjacent turn; **medium** = same people but the gates or the turn need work; **low** = shared place or theme only. Slots are the dossiers' own; where `pacing-quiet-government` asks for a move, that is noted, not applied.

Turns 1.1, 1.2, 1.3 and 2.1, 2.3 receive no NEW scene from any dossier (only CHANGEs, see Part B).

### E1. Clusters by calendar turn

#### 2.2

| # | Scenes | Shared cast and place | Proposed host | Lost by merging | Conf. |
|---|---|---|---|---|---|
| 2.2-a | `personal-family-call` [personal-arc] | Celia, father, brother by telephone; the same family as `p1-tamarin` (existing, 1.3: Celia, Marco, Amanda, Vila Tamarin) and `p2-celia` (existing, 3.2) | `p1-tamarin` (existing) as a closing section for the visits promise and the brother's permit; or leave it as a short call after `term-budget-vote` | The only private beat in chapter 2 (personal-arc lists "no private scene in chapter 2" as a defect). Pacing allows 0 new scenes at 2.2, so standing alone contradicts pacing | low |

#### 3.1

| # | Scenes | Shared cast and place | Proposed host | Lost by merging | Conf. |
|---|---|---|---|---|---|
| 3.1-a | `party-communion-therecio` [religion] | Therecio, Mertens; Sugar Bay cathedral. No existing 3.1 scene has this cast; `institution-health-hours` (existing, 3.2) is also in Sugar Bay with Dara | None: keep standalone (pacing agrees). Link only: the kitchens offer feeds `party-fff-centre` (existing, 4.2) | Nothing | n/a |
| 3.1-b | `term-port-productivity` [economy-market, slot 3.2] with `p3-marco` (existing, 3.1: Marco, Sena) | Sena and the port wage question. S1's gate is `done.p3-marco && !flag.strike_palliatives && !flag.port_talks`, i.e. the player who refused both of Marco's levers | `p3-marco` (existing): add "let the operators pay for it" as a third lever, Brandt joining | Brandt's first standalone appearance; Marne. Also resolves a timing conflict: labour-movements retunes the strike to fire at the end of 3.1 for a player with no lever, which leaves no 3.2 turn for S1 "before the strike scene" | medium |

#### 3.2 and 3.3

| # | Scenes | Shared cast and place | Proposed host | Lost by merging | Conf. |
|---|---|---|---|---|---|
| 3.2-a | `term-cartel-truce` [cartels-security, 3.2] with `p2-files` (existing, 3.3: Salgado, Voss, Delmar) and `institution-justice-referrals` (existing, 3.3: Salgado) | Salgado, Voss, Kesht, Livia in a ministry room in the capital, one turn apart | One "security cabinet" sitting: `p2-files` as host with two agenda items (the files, the cartels), or `term-cartel-truce` as host at 3.2 with the files item moved up | `term-cartel-truce` is "always shown; not skippable" at 3.2 and its gated readables start at 3.2; `p2-files` loses its single subject. The same four people meet again in `term-files-reckoning` (6.1), so the room becomes a recurring place | high |
| 3.2-b | `party-nf-solano` [nationalism-identity, 3.2] with `p3-strawberry` (existing, 3.3: Works, Kaval, Atiaiaba) | Atiaiaba, adjacent turns; different cast. Kesht is the go-between and is already in 3.2-a | One Atiaiaba trip at 3.3: the factory, then the NF regional office, as two sections (pacing already asks to move Solano to 3.3 if the truce stays at 3.2). Link: Kesht raises the invitation as the last item of 3.2-a | Little. Gain: `strawberry_open` is an input of the `nf_mobilization` meter, so Solano can react to the factory decision in the same visit | medium |
| 3.3-a | `party-ca-terms` [representation-parties, 3.3] with `term-pec-draft` (existing, 4.1: Lessa, Mertens, Livia, Salgado) | Livia; the CA's price for the package. representation-parties already puts the OPP's price in a `term-pec-draft` block (`opp_package_price`) and a CA clause there (`pec_service`) | Alternative host `term-pec-draft` as a "bench prices" hub. Recommended: keep `party-ca-terms` standalone at 3.3 | 4.1 is the most overloaded turn (pacing budget 0, "six heavy"); the gate `!flag.pec_ready` needs the CA meeting before the draft | low |

#### 4.1

| # | Scenes | Shared cast and place | Proposed host | Lost by merging | Conf. |
|---|---|---|---|---|---|
| 4.1-a | `term-command-warning` [endings-reachability, ch 4-6] with `institution-defense-report` (existing, 4.1: Voss) and `term-barracks-warning` [armed-forces-files, 6.2+] | Voss at the Defense ministry, a service chief or Cazal. Same scene under two names (see E2-1) | Chapter 4: a warning beat inside `institution-defense-report` (armed-forces-files already adds one there, `protection_reinforced`). Chapter 5 onward: `term-barracks-warning` is the one warning scene | endings' `command_assured` and its chapter-4 entry (threshold 1) are replaced by the barracks meter (warn at 4.5 of 6, from chapter 5): a defunded-Guard, Defense-cut route gets its warning one chapter later unless the 4.1 beat is written to cover it | high |
| 4.1-b | `personal-consultancy-offer` [corruption, 4.1] with `p3-year-end` (existing, 4.3: Amanda, Mertens) | Amanda brings the offer; personal-arc already hosts "the Amanda reading" as a hub option of `p3-year-end` (`amanda_record`) | `p3-year-end` hub: the firm's letter, then the record. Pacing asks to move the offer to 4.3 anyway; option 4 needs `done.p3-celia-ill` (4.2), which 4.3 satisfies on every route | The offer's privacy (Mertens is in `p3-year-end`); the partner from the old firm must come to the palace or stay a letter | medium |
| 4.1-c | `diplomacy-tech-offer` [education-technology, 4.1] | Aroun plus a Federation or Zharan envoy; a Veldmoor note | Dissolve into the three foreign hosts of cluster 4.2-a/b/c (see there) | The single comparative choice "who do we buy from"; needs a guard so `tech_partner` is taken once | medium |

#### 4.2 and 4.3: Aroun's desk

Six NEW scenes with Celeste Aroun fall between 4.1 and 5.1: `diplomacy-tech-offer` (4.1), `term-security-offers`, `power-pryce-return`, `diplomacy-tarev-river`, `diplomacy-veldmoor-academy` (all 4.2), `power-sadrah-port` (4.3), `diplomacy-mine-offtake` (5.1). `diplomacy-strait-port` (existing, 4.1) is hers too. Pacing's budget for 4.2 is 1.

| # | Scenes | Shared cast and place | Proposed host | Lost by merging | Conf. |
|---|---|---|---|---|---|
| 4.2-a | `power-pryce-return` [great-powers-debt, 4.2] + Federation half of `term-security-offers` [cartels-security, 4.2] + Federation package of `diplomacy-tech-offer` [education-technology, 4.1] + Federation option of `diplomacy-tarev-river` [foreign-regional, 4.2] + the first-refusal half of `diplomacy-mine-offtake` [economy-market, 5.1] | Pryce (or the Arennian envoy), Aroun, capital, Exterior; Fontes and Kesht by branch | `power-pryce-return` as "the Federation collects": a hub of asks (ore first refusal, security cooperation, technology package, the Fund vote). Pacing recommends the same merge from the cartels side | The "both envoys in one room" framing of `term-security-offers` (`security_offer = both`) and of the tech offer. The collision of the two powers survives in `power-two-offers` (5.3). Entry conditions must be OR-ed: the cartels gate (`cartel_strike || cartels_watch_loud || ...`) is wider than the great-powers gate | high |
| 4.2-b | `power-sadrah-port` [great-powers-debt, 4.3] + Zharan half of `term-security-offers` + Zharan package of `diplomacy-tech-offer` + Zharan option of `diplomacy-tarev-river` (Sadrah appears "only in the Zharan option") | Sadrah, Aroun; Katanaí port office; a port union delegate | `power-sadrah-port` as "Zharan's berth": lease or berth, pressure on Tarev, technology package | Same as 4.2-a. `security_offer`, `tech_partner`, `tarev_stance` each get two writer scenes instead of one | high |
| 4.2-c | `diplomacy-veldmoor-academy` [foreign-regional, 4.2] + Veldmoor option of `diplomacy-tech-offer` + the Veldmoor side question education-technology hosts in `term-mandate-education` (existing, 2.3) | Kaval, Aroun, a Veldmoor envoy; Tekoku university. Same offer under two names (E2-2) | Two beats of one thread: the twenty places stay a side question in `term-mandate-education` (2.3); the Academy's judgement and the research agreement are `diplomacy-veldmoor-academy` | Nothing, if the flags are unified (Part F). Pacing wants this scene at 7.2, which breaks its readers (`diplomacy-tech-offer` 4.1, `hub_partner` 6.1, `diplomacy-vassel-accession` 7.3): see E3 | high |
| 4.2-d | `diplomacy-tarev-river` [foreign-regional, 4.2], regional options only (joint patrol, hot pursuit, leave the border) | Tarev envoy, Salgado or Voss, Aroun; Ibira river border | Move into the Ibira visit of cluster 5.2-b / 6.1-d (pacing moves it to 6.1) | Chapter-4 timing of `tarev_stance` as an input of the cartel meters (both start at chapter 5) | medium |
| 4.2-e | `term-compact-table` [labour-movements, 4.2] with `region-ibicui-port-gate` (existing, 4.2, floating under labour's change) + `econ-port-contract` [economy-state, 5.1] + `term-port-productivity` [economy-market, 3.2] | Sena, Brandt, a port delegate, Salgado; the port wage question. `compact_partner` is already written both by `term-compact-table` and by `region-ibicui-port-gate` choice 3 | One "port table" scene family on `region-ibicui-port-gate` (existing), with faces by route: after a strike (labour's settlement), no strike with the compact (economy-state's contract; its gate is `initiative.labor_compact && !flag.crisis_strikes`), compact talks (the table). The market face moves to `p3-marco` (3.1-b) | The capital mediation room as a separate place; three flags for one deal must be reconciled (`port_concession`, `port_settlement`, `strike_settlement`: Part F). 4.2 keeps one labour scene instead of two | high |
| 4.3-a | `fiscal-tax-gap` [economy-market, 4.3] + `econ-investment-pause` [economy-state, 4.3] with `institution-tax-notice` (existing, 4.3: Fontes) | Fontes, Livia, Brandt; the turn after the tax reform. Gates are exclusive on the reform (`tax_reformed == 2` vs `== 1`) | `institution-tax-notice` (existing) as "after the reform", two faces by direction of the reform | `econ-investment-pause` also opens on `opinion.business <= -4` with no reform; the host needs that third entry | high |
| 4.3-b | `term-bench-after-avros` [corruption, 4.3] | Livia, a PM deputy, Avros; Congress. Crisis-gated | Keep standalone. Links: `bench_leader` should decide who comes with Mertens in `term-senate-delegation` [endings-reachability] ("Avros or the PM bench clerk") and who signs in `term-nomination` (existing: Avros, Livia) | Nothing | n/a |

#### 5.1

| # | Scenes | Shared cast and place | Proposed host | Lost by merging | Conf. |
|---|---|---|---|---|---|
| 5.1-a | `term-debt-second` [great-powers-debt, 5.1, required, ordered before the allocation] with `term-midterm-allocation` (existing, 5.1: Fontes) | Fontes in the president's office, same turn, consecutive by design. economy-state defers its second borrowing window to this scene; `fund_conditions` blocks high tiers in the allocation that follows | One Treasury sitting: `term-midterm-allocation` in two parts (how we owe, then what we fund). Aroun joins for options B and C | Eight debt options plus an allocation is a long scene; the debt part must stay required even where the allocation is optional (pacing asks for `required: true` on the allocation too) | high |
| 5.1-b | Domestic bonds: option D of `term-debt-second` [great-powers-debt] and nationalism-identity's C5 bond hosted in `fiscal-payment-date` (existing, 6.1) | Fontes; the same instrument under two flags (`debt_bonds`, `domestic_bond`) | `term-debt-second` option D; `fiscal-payment-date` only reads it | The IDEN-priced bond rate must move with it (nationalism: `bondDiscount`; great-powers: `f(IDEN, approval)`) | high |
| 5.1-c | `diplomacy-mine-offtake` [economy-market, from 5.1] + branch 1+4 of `term-project-combo` [great-projects, ch >= 6] with `term-export-order` (existing, floating: Aroun, Marne) | Aroun, Marne, Pryce; the ore contract. Three proposed writers of `export_agreement` | `term-export-order` (existing), extended from the rail order to the ore offtake; Pryce attends if `federation_ore_first` (granted at 4.2-a) | A scene of its own for the market line at 5.1; the gate must cover "mine operating" as well as "rail operating" | high |
| 5.1-d | `econ-port-contract` [economy-state, 5.1] with `region-ibicui-port-rota` (existing, 5.1) | See 4.2-e | Face of the port table | See 4.2-e | high |
| 5.1-e | `term-guard-review` [armed-forces-files, the turn after `term-palace-incident`] with `term-palace-return` (existing, palace chain) | The Guard captain, Amanda; the Residence, after the first attempt | Closing section of `term-palace-return` | The one-turn gap between the attempt and the review | medium |
| 5.1-f | `term-constitution-commencement` [representation-parties, 5.1] + `term-pec-second-reading` [representation-parties, 5.2] with `term-lessa-return` (existing, floating: Mertens, Lessa) and `party-civic-midterm` (existing, 5.1: Livia) | Lessa, Mertens, Livia. representation-parties itself calls 5.2 "Lessa's promised second sitting" | `term-lessa-return` hosts the second reading and the "reply to Lessa or not" branch of the commencement (`lessa_unanswered`). The enacted-rule branch (the clerk, a governor on the phone) stays a short scene or becomes a section of `party-civic-midterm` | `term-lessa-return`'s current gate; the commencement loses its status-quo half. Pacing gives 5.1 one new scene and assigns it to the debt decision | medium |
| 5.1-g | Crisis scenes that may fire from 5.1: `term-cartel-war`, `term-cartel-dominance` [cartels-security], `term-nf-rally` [nationalism-identity], `term-crisis-vigil` [religion]; later `diplomacy-tarev-border` [foreign-regional, ch 6+], `term-senate-delegation` [endings-reachability, ch 6-7], `term-strawberry-move` [education-technology, 6.3+] | Voss and Salgado in Ibira (war, Tarev border); a square with police options (rally, vigil) | (1) `term-cartel-war` hosts the Tarev closure as its second beat when both meters are high; `diplomacy-tarev-border` plays alone only without a war. (2) Rally and vigil stay separate scenes, but religion notes nationalism "wants [the vigil] as a Solano speech hook": if both meters are high, one fires and the other becomes a beat of it | (1) Tarev's own regional-statement option needs room inside the war scene. (2) Places differ (Atiaiaba, the capital Esplanade). All of this depends on pacing's one-crisis-per-turn cap | medium / low |

#### 5.2

| # | Scenes | Shared cast and place | Proposed host | Lost by merging | Conf. |
|---|---|---|---|---|---|
| 5.2-a | `party-business-council` [economy-market, 5.2] + `power-two-offers` [great-powers-debt, 5.3] with `term-project-second` (existing, 5.3: Marne, Fontes; great-projects turns it into a model-room hub with Kaval) | Fontes, Marne, Brandt; how the second project is financed (`private_coinvestment`, both powers, one, domestic) | `term-project-second` (existing) with a financing hub: domestic, private co-investment, one power, both powers | The Chamber's dinner with Lucas Belzens (the CP relationship; it could move to `party-capital-chairs`, existing, 5.3, which economy-market says is gated on the wrong thread) | high |
| 5.2-b | `term-dry-river` [pacing-quiet-government, 5.2] + `region-ibira-camp` [labour-movements, 6.1] + regional options of `diplomacy-tarev-river` [foreign-regional] with `region-ibira-landing` (existing, 6.1) | Upper Ibira: a river-town mayor, a council member of the Ibira Peoples' Council, a health agent, the land officer. Gates are complementary: `term-dry-river` plays only without a mine or river project; `region-ibira-camp` mostly with one | One Ibira visit with two faces: `term-dry-river` at 5.2 for the no-project routes, `region-ibira-landing` at 6.1 for project routes, each carrying the camp and the river-patrol question as sections. Pacing itself says to merge `term-dry-river` into a sibling's Ibira scene | Separate slots for three Ibira beats; the mayor of `term-cartel-dominance` should be the same person | medium |
| 5.2-c | `party-fff-donations` [religion, 5.2] with `party-fff-service-reply` (existing, 5.1: Muul) and `institution-school-term` (existing, 5.2: Kaval) | Muul; Kaval or a CA senator; Fontes | Keep standalone at 5.2 (it is "always offered"; `party-fff-service-reply` is conditional and never reached on the four walks). Pacing: one of `party-fff-donations` / `term-dry-river` moves to 5.3 | A merge would lose the Senate bill framing | low |
| 5.2-d | `diplomacy-mondrath-note` [foreign-regional, 5.3] with `diplomacy-arenza-reply` (existing, 5.2: Aroun) | Aroun; two neighbours' letters in adjacent turns. nationalism-identity also asks foreign-regional for a Mondrath statement on the Veldra renaming | One "letters from the neighbours" sitting with Aroun | `diplomacy-arenza-reply` needs `np_seed`; the Mondrath note must stay reachable without Arenza, so the note is the safer host | low |

#### 5.3

| # | Scenes | Shared cast and place | Proposed host | Lost by merging | Conf. |
|---|---|---|---|---|---|
| 5.3-a | `personal-day-off` [pacing-quiet-government, 5.3] + `personal-celia-sunday` [personal-arc, 5.3] | Amanda, Celia, Vila Tamarin, same turn. Pacing says "avoid a second leisure scene in 5.3-6.1" | `personal-celia-sunday`; `personal-day-off` is its face when the family gate fails (festival grounds or Sugar Bay market). Both `day_off` and `celia_gift` are written from the one scene | Nothing; `personal-celia-call` and `personal-celia-rides` (existing, 5.1) stay the lead-in | high |
| 5.3-b | `power-two-offers` | See 5.2-a | `term-project-second` | See 5.2-a | high |

#### 6.1

| # | Scenes | Shared cast and place | Proposed host | Lost by merging | Conf. |
|---|---|---|---|---|---|
| 6.1-a | `term-files-reckoning` [armed-forces-files, 6.1, required] + `institution-salgado-own-file` [corruption, 6.1] with `institution-registrar` (existing, 6.1: Salgado) | Salgado three times in one turn; the small cabinet room and the president's office | `term-files-reckoning`; Salgado stays behind for the own-file conversation (a closing section gated as corruption gives it). `institution-registrar` remains her routine item | The own-file talk is "Salgado alone"; it must be a second beat, not an agenda item in front of Voss and Kesht. The compact and seal options already cost Salgado loyalty -2, which leads into it | medium |
| 6.1-b | The curated release: option 3 of `term-files-reckoning` [armed-forces-files] and nationalism-identity's C6 option on `institution-archive-reply` (existing, 5.2) | Salgado, Kesht; same decision, two hosts (E2-6) | `term-files-reckoning` option 3, as armed-forces-files requires; `institution-archive-reply` keeps only the reactions | The 5.2 timing of the release on the nationalism route | high |
| 6.1-c | `term-project-site-second` [great-projects, 6.1] (hub branch) + branch 1+2 of `term-project-combo` [great-projects] with `diplomacy-strawberry-terms` (existing, 6.2 in frontmatter, 6.3 in the calendar: Aroun, Works, Kaval), `term-strawberry-move` [education-technology, crisis 6.3+] and `term-hub-intake` [education-technology, 7.1] | Kaval, Works or "a Strawberry director", the rector; Atiaiaba, four visits in chapters 6-7 | Two hosts: the campus visit (`term-project-site-second`, with the 1+2 question as a section) and the Strawberry sitting (`diplomacy-strawberry-terms`, which hosts the `brain_drain` crisis scene when it is available; education already resolves `strawberry_trade_review` there). `term-hub-intake` stays (7.1, gated on the hub) | `hub_partner` has two incompatible definitions (Part F). The crisis loses its own scene on routes that reach the terms sitting | medium |
| 6.1-d | `region-ibira-camp`, `diplomacy-tarev-river`, `diplomacy-tarev-border` | See 5.2-b and 5.1-g | The Ibira visit; the war scene | See there | medium |
| 6.1-e | `term-project-combo` [great-projects, pool ch >= 6], remaining branches | 3+4: Sadrah (as `power-sadrah-port`, and the Zharan branch of `power-creditor-collects`). 6+security: Salgado and Marco (as `region-ibicui-marco-bus` and `personal-marco-kitchen`, both existing) | Dissolve: 1+2 into 6.1-c, 1+4 into `term-export-order` (5.1-c), 3+4 into `power-creditor-collects` (Zharan branch), 6+security into `personal-marco-kitchen` | The combination as a recognisable beat of its own; the passive engine bonus still applies when skipped | medium |
| 6.1-f | `term-senate-delegation` [endings-reachability, crisis ch 6-7] with `party-capital-register` (existing, 6.1: Mertens) and `party-opp-collects` [representation-parties, 6.2] | Mertens at the palace | Keep the delegation standalone (terminal-capable). Link: `opp_collected = broken` and `bench_leader` should be inputs of who comes and what they ask | Nothing | n/a |

#### 6.2

| # | Scenes | Shared cast and place | Proposed host | Lost by merging | Conf. |
|---|---|---|---|---|---|
| 6.2-a | `party-opp-collects` [representation-parties, 6.2] + `term-cabinet-departure` [pacing-quiet-government, 6.3] + `party-nf-terms` [nationalism-identity, 6.3] | Mertens in each; a ministry seat changing hands in each ("honour with an appointment", "take the coalition partner's nominee", "defense + Guard restored") | `party-opp-collects` as "the coalition calendar" when an OPP promise is outstanding; `term-cabinet-departure` is its face when none is. `party-nf-terms` stays separate (Solano's absence is the point) but in the same Mertens week | Canon 44 (three or four replacements in the term): the merged scene must still produce at most one. `opp_collected = honoured` and `cabinet_departure = coalition` become one fact | medium |
| 6.2-b | `term-barracks-warning` [armed-forces-files, meter-driven from 6.2] with `term-mandate-defense-late` (existing, 6.2) | Voss, the Defense ministry, the same turn the final allocation sets `budget.defense` (option 1 of the warning sets Defense to Regular at least) | `term-mandate-defense-late` when the meter is at the warning step at 6.2; `term-barracks-warning` standalone when it comes later | The corridor-then-office staging with Cazal in person | medium |
| 6.2-c | `term-ratings-review` [economy-market, 6.2] with `fiscal-bank-reply` (existing, 6.2: Fontes) | Fontes, a Fund officer | `fiscal-bank-reply` (existing) | Nothing. `fund_conditions` must keep one meaning (Part F) | high |
| 6.2-d | `party-fff-baal` [religion, 6.2] with N5, which religion already hosts in `term-mandate-education-late` (existing, 6.2), and `party-nf-terms` option 3 "NF history curriculum" [nationalism-identity, 6.3] | Kaval's red line (churches or parties writing the curriculum), twice in adjacent turns | Keep `party-fff-baal`; make `term-mandate-education-late` the single Kaval scene that answers both curriculum asks | Pacing moves `party-fff-baal` to 6.3 or 7.2, which would put it after the 6.2 scene it triggers (E3) | medium |
| 6.2-e | `personal-amanda-crossroads` [personal-arc, 6.2] | Amanda alone in her office | Keep standalone (required). Link: variant A is requested by "the corruption department", which is the `institution-salgado-own-file` beat of 6.1-a one turn earlier | Nothing | n/a |

#### 6.3

| # | Scenes | Shared cast and place | Proposed host | Lost by merging | Conf. |
|---|---|---|---|---|---|
| 6.3-a | `personal-celia-farewell` [personal-arc, 6.3] with `personal-marco-kitchen` (existing, 6.3: Marco, Vila Tamarin) | Marco and the family, same turn | When `celia_died`, the kitchen's `marco_bond` beat moves into the funeral; otherwise `personal-marco-kitchen` plays as today | A warm kitchen scene and a funeral in the same turn is the continuity error this avoids | high |
| 6.3-b | `personal-marco-platform` [labour-movements, 7.3] with `personal-marco-kitchen` (existing, 6.3) | Marco at Vila Tamarin; Keln if `opinion.cv >= 2`. The platform depends on `marco_bond` from the kitchen | `personal-marco-kitchen`: the platform is Marco's closing ask | The one-turn gap; Keln at the table | medium |
| 6.3-c | `term-project-works-second` [great-projects, 6.3] | Per project site; variant 3 Salgado, variant 5 the Blue Piranhas | Keep standalone (it follows the `p3-project-incident` pattern). Link: the river variant writes `cartel_toll`, an input of `cartel_dominance` | Nothing | n/a |
| 6.3-d | `term-strawberry-move`, `party-nf-terms`, `term-cabinet-departure` | See 6.1-c and 6.2-a | | | |

#### 7.1

| # | Scenes | Shared cast and place | Proposed host | Lost by merging | Conf. |
|---|---|---|---|---|---|
| 7.1-a | `term-record-review` [pacing-quiet-government, 7.1, required] + `party-benches-late` [representation-parties, 7.2, required] | Mertens and Livia in the president's office, then on the terrace, one turn apart; "what we can stand on" and "who stands with us" | `term-record-review` with the bench approaches as its second section | Chapter 7 would have one required beat instead of two; representation-parties wants its scene at 7.2 after the regional results | medium |
| 7.1-b | `press-ledger-question` [corruption, 7.1] with `term-record-review` (Livia) or `term-case` (existing, 7.3: Livia) | Livia and a Ledger reporter by phone | The phone rings at the end of `term-record-review` (`record_focus = honest` then has a test the same evening). Pacing's alternative: 7.3, where `term-case` is the host | The press question as an event of its own; its gate is conditional, the record review is required | medium |
| 7.1-c | `econ-surplus` [economy-state, 7.1] + `power-creditor-collects` [great-powers-debt, 7.1] | Fontes; the Fund. economy-state says its "Pay the Fund down" ends `fund_conditions`; the creditor scene's Fund branch asks which company to sell | One "the creditor's visit" scene: with cash (`FC >= 150`) the surplus options, without it the creditor's branch | `econ-surplus` also plays for governments with no creditor flag; it stays as the face for those. Pacing moves the creditor scene to 7.2 | medium |
| 7.1-d | `term-case-lists` [cartels-security, 7.1], `term-hub-intake` [education-technology, 7.1] | Kesht and Salgado; Kaval and Marne at Atiaiaba | Keep both. Pacing moves `term-case-lists` to 7.2 | Nothing | n/a |

#### 7.2

| # | Scenes | Shared cast and place | Proposed host | Lost by merging | Conf. |
|---|---|---|---|---|---|
| 7.2-a | `term-compact-breach` [labour-movements, 7.2] + `term-market-record` [economy-market, 7.2] | Brandt in both; Katanaí and "the Chamber"; a labour or concession deal held to its terms before the election. Gates are near-exclusive by line (`flag.labor_compact` vs tax cut or concessions) | One late Katanaí scene with a face by economic line | Marco's neighbourhood half of `term-market-record`; it can go to `term-late-family` or `region-ibicui-marco-bus` (both existing) | medium |
| 7.2-b | `econ-wage-floor` [economy-state, 7.2] with the Keln branch of `party-benches-late` [representation-parties, 7.2] and `personal-marco-platform` [labour-movements, 7.3] | Ziara Keln three times in two turns. economy-state: a CV -2 result "can close the CV invitation at 8.1"; that is what `coalition_offer.cv` records | The wage floor is the CV's price in the Keln branch of `party-benches-late` | Sena and Fontes at the wage table; routes where another leader comes in person need the wage floor as a fallback line | medium |
| 7.2-c | `term-families-close` [armed-forces-files, 7.2] with `personal-amanda-office` (existing, 7.2: Amanda) | Amanda carries Rosa's letter in the `waiting` variant | Keep `term-families-close`; only its letter variant becomes a beat of `personal-amanda-office` | Nothing | low |
| 7.2-d | `region-mognagna-occupation` [labour-movements, 7.2] with `region-mognagna-bookings` (existing, 7.2) and `region-mognagna-title-report` (existing, 7.3) | Mognagna sertão; the land register chain. Pacing asks for Mognagna merges (seven chained scenes on every walk) | Section of the Mognagna chain: the occupation replaces or opens `region-mognagna-title-report` | The occupation's own slot; labour sets `mognagna_title_resolution = heard` "next turn", which needs the report to follow it | low |

#### 7.3

| # | Scenes | Shared cast and place | Proposed host | Lost by merging | Conf. |
|---|---|---|---|---|---|
| 7.3-a | `diplomacy-leiva` [foreign-regional, 7.3] with `diplomacy-arenza-charter` (existing, 7.2: Aroun) and `diplomacy-arenza-customs` (existing, 7.3: Aroun) | Aroun; Arenza's answer. Leiva plays only if `arenza_government == 'leiva'` | A Leiva branch of `diplomacy-arenza-charter`: the same Arenza slot with the other government | Leiva in person (a short visit or a call) | medium |
| 7.3-b | `personal-marco-platform` | See 6.3-b | `personal-marco-kitchen` | | |

#### 8.1, 8.2, 8.3

| # | Scenes | Shared cast and place | Proposed host | Lost by merging | Conf. |
|---|---|---|---|---|---|
| 8.1-a | `party-nf-endorsement` [nationalism-identity, 8.1, titled "The Other Lectern"] + `term-other-lectern` [endings-reachability, 8.2, titled "The question from the other lectern"] with `term-forum` (existing, 8.2: Lucas, Solano) | Solano (or Lucas); the rival exchange around the forum; both write `popularity.nf` and `campaign.*` | `term-forum` (existing): the green-room talk before it, the rival's answer to the address after it | `party-nf-endorsement` is placed after `term-nomination` at 8.1 and pacing keeps it there; pacing's budget for 8.2 is 0, so `term-other-lectern` cannot stand alone at 8.2 | medium |
| 8.3-a | `term-last-afternoon-archive` [endings-reachability, 8.3] with `term-last-afternoon` (existing, 8.3) | Lara and an aide | `term-last-afternoon`; the dossier itself offers the merge | Nothing | high |

### E2. The same scene under two names

| # | What | Proposals | Suggested single form |
|---|---|---|---|
| E2-1 | The officers' warning before the coup | `term-command-warning` [endings-reachability] and `term-barracks-warning` [armed-forces-files]. endings says to "use theirs instead of NEW 2" | `term-barracks-warning`, plus a 4.1 beat in `institution-defense-report`. Both use `order: -15` |
| E2-2 | Veldmoor's twenty places | Side question in `term-mandate-education` writing `veldmoor_exchange` [education-technology]; `diplomacy-veldmoor-academy` writing `veldmoor_terms` [foreign-regional]; `hub_partner = veldmoor` [great-projects]; `tech_partner = veldmoor` [education-technology] | See 4.2-c and Part F |
| E2-3 | The Federation and Zharan offers | `term-security-offers` [cartels-security]; `diplomacy-tech-offer` [education-technology]; `power-pryce-return` and `power-sadrah-port` [great-powers-debt]; Federation and Zharan options of `diplomacy-tarev-river` [foreign-regional]; `diplomacy-mine-offtake` [economy-market]. cartels-security says the other two arcs "should own the offer terms" | See 4.2-a and 4.2-b |
| E2-4 | The port wage deal | `term-port-productivity` (`port_concession`) [economy-market]; `econ-port-contract` (`port_settlement`) [economy-state]; the settlement in `region-ibicui-port-gate` (`strike_settlement`) and `term-compact-table` [labour-movements] | See 3.1-b and 4.2-e |
| E2-5 | The ore offtake | `diplomacy-mine-offtake` [economy-market]; option 1 of `power-pryce-return` (`federation_ore_first`) [great-powers-debt]; branch 1+4 of `term-project-combo` [great-projects] | Right granted at 4.2-a, contract signed in `term-export-order` (5.1-c) |
| E2-6 | The Kesht-curated release of the files | `archive_curated` on `institution-archive-reply` [nationalism-identity]; `curated_release` / `files_outcome = curated` in `term-files-reckoning` [armed-forces-files] | armed-forces-files' form (it states the constraint explicitly) |
| E2-7 | Domestic bonds | `domestic_bond` in `fiscal-payment-date` [nationalism-identity]; `debt_bonds` in `term-debt-second` [great-powers-debt] | See 5.1-b |
| E2-8 | Lara's hours off | `personal-day-off` [pacing-quiet-government]; `personal-celia-sunday` [personal-arc] | See 5.3-a |
| E2-9 | An Ibira field visit | `term-dry-river` [pacing-quiet-government]; `region-ibira-camp` [labour-movements]; the river town of `term-cartel-dominance` [cartels-security] | See 5.2-b |
| E2-10 | A coalition nominee takes a ministry | `party-opp-collects` "honour with an appointment" [representation-parties]; `term-cabinet-departure` "take coalition partner's nominee" [pacing-quiet-government] | See 6.2-a |
| E2-11 | The foreign-policy verdict at 8.2 | `geopoliticsOutcome()` [foreign-regional]; `foreignStance()` [great-powers-debt]; `record.foreign` [endings-reachability]. The address topic is `address_neighbours`, `address_abroad` and `address.neighbours` respectively | One function and one flag (Part F) |
| E2-12 | The rival at the other lectern | `party-nf-endorsement` [nationalism-identity]; `term-other-lectern` [endings-reachability] | See 8.1-a |
| E2-13 | Kaval resigns | In `term-mandate-education-late` at 6.2 [religion]; in `term-late-services` at 7.2 [education-technology]. Both write `kaval_resigned` | One flag, two triggers is acceptable; the first to fire must hide the other |
| E2-14 | The coup as its own ending | `term_ending = 'coup'` and `authority_survived` [armed-forces-files]; `removal_kind = command` and `command_crisis_survived` [endings-reachability] | See Part F |

### E3. Proposals that contradict each other

| # | Subject | Dossiers and positions | Note |
|---|---|---|---|
| E3-1 | Defense `high` and Mondrath aggressiveness (`content/ministries.json` line 9) | endings-reachability: `aggressiveness_rv` +0.3 to +0.15 per turn. foreign-regional: keep -0.3 / +0.3. | Incompatible on one constant. foreign-regional replaces the Strait gate with a weighted meter, which removes the reason endings gives |
| E3-2 | Borrowing | great-powers-debt: `borrowMaxShareOfBalance` 0.15 to 0.06. economy-market: keep the cap, add T9 (arrears drag) and T10 (borrowing growth fades after six turns). economy-state: its measured line relies on the 176 bn draw and T4 makes borrowing less extractive | Three directions on the same lever |
| E3-3 | Cost elasticity and the tax cut | economy-state T2: `costElasticity` 1 to 1.1 (market arrears 412 to 670). economy-market T2 + T3: smaller cut plus `costPerCapita x 0.96`. economy-state: "agree on one of them" | |
| E3-4 | The strike meter | `strike_palliatives`: economy-market -4 to -3; labour-movements keeps -4 with a four-turn expiry. `periphery_security`: cartels-security -1; great-projects passive combo -2. economy-market's S1 assumes a 3.2 turn before the strike; labour-movements fires it at the end of 3.1 | See Part C |
| E3-5 | The 4.2 turn | Five NEW scenes plus education-technology's move of `region-tapira-trial` into 4.2, against a pacing budget of 1. Pacing's fix moves `diplomacy-veldmoor-academy` to 7.2 | The move breaks readers of `veldmoor_terms` at 4.1 (`diplomacy-tech-offer`), 6.1 (`hub_partner`) and 7.3 (`diplomacy-vassel-accession`) |
| E3-6 | The 2.2 turn | personal-arc puts `personal-family-call` there; pacing allows 0 ("the budget vote must stand alone") | |
| E3-7 | The 6.2 turn | `personal-amanda-crossroads`, `party-opp-collects`, `party-fff-baal`, `term-ratings-review`, and `term-barracks-warning` from 6.2, against a pacing budget of 1. Pacing moves `party-fff-baal` to 6.3 or 7.2, but religion's N5 (hosted in `term-mandate-education-late`, 6.2) is triggered by `party-fff-baal` option 1 | The move puts the trigger after its consequence |
| E3-8 | `hub_partner` | education-technology: a derived engine flag (strawberry / strawberry_small / foreign / none). great-projects: a player choice in `term-project-site-second` (strawberry / university / veldmoor) | Same name, different writer and values |
| E3-9 | `fund_conditions` | great-powers-debt and economy-state: set by borrowing at 2.3, blocks high tiers. economy-market: set by `term-ratings-review` as an arrears penalty | |
| E3-10 | Palace safeguard | armed-forces-files removes the `informants == 2` bypass in `term-story.ts:289` for a survival counter. cartels-security keeps `informants == 2` as a war-meter term and edits the `palace_incident` `when` | Compatible in intent; one owner must write the final rule |
| E3-11 | The coup ending | armed-forces-files: new value `term_ending = 'coup'`. endings-reachability: keep `term_ending`, add `removal_kind` | Two fixes for one defect |
| E3-12 | Equal-state presidential count | representation-parties moves the offer from `term-pec-draft` (4.1) to `term-pec-second-reading` (5.2), crisis entry only. nationalism-identity's Tekoku gates and `tests/routes` walk 4 assume 4.1 | representation-parties lists the walk-4 change and hands the flag to nationalism-identity |
| E3-13 | Election constants | endings-reachability: `laraOffset` -9 to -7, `align` 1.2 to 1.0, submission in Lara's own score. great-powers-debt: split the Solano tilt cap (social 4, foreign 3). nationalism-identity: `tiltForeign` 0.5 to 0.7. Five dossiers add entries to `coalitionCount` under a cap of 3 (nationalism, labour) or 2 (representation) | Must be calibrated together |
| E3-14 | Round-2 prices | great-projects: River 72, Rail 68, Mine 65, Hub 50, Water 48, Sanitation 36. education-technology: hub 50 / 55 / 60 by partner. economy-market: `private_coinvestment` takes 20 FC off the 6.1 award. Both economy dossiers measured their routes at today's prices | |
| E3-15 | Where `diplomacy-tech-offer` sits | education-technology 4.1; pacing 3.3 (beside Strawberry) or 4.2 | Moot if 4.1-c is adopted |
| E3-16 | Reference numbers for the market line | economy-state quotes the market anchor at GDP +118%, arrears 412, lost; economy-market's own `market()` run is +30.1%, arrears 574, won | Different routes under one label |

### E4. Continuity traps the new scenes create

| # | Trap | Scenes | Dossiers |
|---|---|---|---|
| E4-1 | Salgado can resign at 6.1 (`institution-salgado-own-file` options 2 and 3) but is cast afterwards without an alternate | `term-case-lists` (7.1, "always"), `term-compact-breach` (7.2), `term-families-close` (7.2), `diplomacy-tarev-border` (ch 6+), `term-cartel-war` and `term-cartel-dominance` when they fire after 6.1; corruption reports the same defect in today's scenes (Part D) | corruption; cartels-security; labour-movements; armed-forces-files; foreign-regional |
| E4-2 | Kaval can resign at 6.2 (religion) or 7.2 (education-technology) but is cast at 7.1 in `term-hub-intake`, and at 7.2 in `diplomacy-veldmoor-academy` if pacing's move is taken | as listed | religion; education-technology; foreign-regional |
| E4-3 | Voss can resign (`voss_resigned`, existing; also option 2 of `term-barracks-warning`). armed-forces-files writes "or the Acting Defense Minister"; `term-cartel-war`, `diplomacy-tarev-border`, `diplomacy-tarev-river` and `term-crisis-vigil` ("Kesht or Voss") do not | as listed | cartels-security; foreign-regional; religion |
| E4-4 | "Arruda" names two people: the Arennian envoy in `term-security-offers` (cartels-security, line 110) and Bento Arruda of the Landless Workers' Front (`characters.json`; labour-movements, `region-ibira-camp`, `region-mognagna-occupation`) | as listed | cartels-security; labour-movements |
| E4-5 | "Brandt" is "the existing business face" in both economy dossiers and "Lucia Brandt (Katanaí Industrial Federation)" in labour-movements; economy-state also has an unnamed "port operator" | `term-port-productivity`, `party-business-council`, `term-market-record`, `econ-investment-pause`, `term-compact-table`, `term-compact-breach`, `econ-port-contract` | economy-market; economy-state; labour-movements |
| E4-6 | Celia can die at 6.2 (`celia_died`); scenes after it that cast her need the gate | `term-late-family` (existing, 7.2), `personal-celia-sunday` (gated on `!flag.celia_died` already), epilogue "home for lunch" | personal-arc |
| E4-7 | `press_story_closed` is read by `press-ledger-question` and has no writer in any dossier | `press-ledger-question` | corruption |
| E4-8 | great-projects' branch 6+security of `term-project-combo` needs "a security flag from the cartel arc"; cartels-security writes `periphery_security` in `p3-project-incident`, and great-projects writes the same name with value `community` in the combo | `term-project-combo`, `p3-project-incident` | great-projects; cartels-security |

## Part F. Shared state

### F1. Flags defined twice, or one fact under two names

The suggested name is this index's; everything else is from the dossiers.

| # | Fact | Names and definitions | Dossiers | Suggested single name |
|---|---|---|---|---|
| F1-1 | Veldmoor's offer accepted, and on what terms | `veldmoor_exchange` = accepted / declined (2.3 side question); `veldmoor_terms` = academy / places / declined (4.2 scene); also `tech_partner = veldmoor`, `hub_partner = veldmoor` | education-technology; foreign-regional; great-projects | Keep both as two steps: `veldmoor_exchange` (the twenty places) and `veldmoor_terms` (the Academy agreement, only if `veldmoor_exchange == 'accepted'`); readers of "is Veldmoor a partner" use `veldmoor_terms` |
| F1-2 | The hub's partner | `hub_partner` derived by the engine: strawberry / strawberry_small / foreign / none; `hub_partner` chosen in `term-project-site-second`: strawberry / university / veldmoor | education-technology; great-projects | `hub_supply` for the derived value (sets size and cost), `hub_partner` for the choice |
| F1-3 | The port wage deal | `port_concession` = wage_floor / plain; `port_settlement` = signed / indexed / compact; `strike_settlement` = agreement / lapsed / compact / held_out; `strike_settled` | economy-market; economy-state; labour-movements | `port_settlement` with one value set covering all three routes (for example wage_floor / signed / indexed / compact / lapsed / held_out); `strike_settled` stays the engine bit |
| F1-4 | The ore export contract | `export_agreement` = standard / concession written by `diplomacy-mine-offtake`, by `term-project-combo` 1+4 and implied by `federation_ore_first`; `mine_concession` = federation / zharan | economy-market; great-projects; great-powers-debt; education-technology | `export_agreement` (existing engine flag) with one writer scene (`term-export-order`); `federation_ore_first` stays the right of first refusal; drop `mine_concession` or define it as the holder of `export_agreement = concession` |
| F1-5 | Fund conditions | `fund_conditions` = true from borrowing at 2.3 without `fund_terms_eased`, blocks high tiers; `fund_conditions` = a surcharge or supervision condition from `term-ratings-review` on arrears | great-powers-debt; economy-state; economy-market | `fund_conditions` for the first; `fund_surcharge` for the arrears penalty |
| F1-6 | Domestic bonds issued | `debt_bonds` = true; `domestic_bond` = tranche with a balance | great-powers-debt; nationalism-identity | `domestic_bond` (it carries the balance); both dossiers score it -1 in `submission()` |
| F1-7 | The files released in a curated form | `curated_release` (and `files_outcome = curated`); `archive_curated` | armed-forces-files; nationalism-identity | `files_outcome == 'curated'`; drop both booleans or keep `curated_release` as its alias |
| F1-8 | The coup as a distinct ending | `term_ending = 'coup'`; `removal_kind` = command / senate / legitimacy | armed-forces-files; endings-reachability | `removal_kind` (it also separates the Senate and the resignation cases); `term_ending` keeps its current values |
| F1-9 | The coup was survived | `authority_survived`; `command_crisis_survived` | armed-forces-files; endings-reachability | `authority_survived` |
| F1-10 | The president answered the officers | `barracks_answer` = conceded / delegated / refused / summoned; `command_assured` = bool | armed-forces-files; endings-reachability | `barracks_answer` |
| F1-11 | The foreign-policy verdict | `geopoliticsOutcome()` = independent / federation / zharan / first (+ Mondrath addendum, `partnership_stage`); `foreignStance()` = bloc / federation / zharan / limited / dependent / balanced; `record.foreign` = bloc / federation / zharan / limited / dependent; `record.mondrath_tension` | foreign-regional; great-powers-debt; endings-reachability | One function `geopoliticsOutcome()` writing `record.foreign`; the value set must be agreed (independent vs bloc, first vs limited, and whether dependent and balanced exist) |
| F1-12 | The address spoke about foreign affairs | `address_neighbours`; `address_abroad`; `address.neighbours` | foreign-regional; great-powers-debt; endings-reachability | `address.neighbours` (endings' `address.<sphere>` family) |
| F1-13 | Amanda testifies | `amanda_status == 'witness'`; `amanda_witness` | personal-arc; corruption | `amanda_status == 'witness'` |
| F1-14 | Security in the Ibicuí periphery | `periphery_security` = bool from the sewer branch of `p3-project-incident`; `periphery_security = community` from `term-project-combo` 6+security | cartels-security; great-projects | `periphery_security` with values (police / community), one writer per route |
| F1-15 | Kaval resigned | `kaval_resigned` written in `term-mandate-education-late` (6.2); `kaval_resigned` written in `term-late-services` (7.2) | religion; education-technology | One name, two triggers; the second must check the first |
| F1-16 | The Guard restored | `jaguars_restored` from `term-guard-review`; from `nf_pact = defense`; `term-barracks-warning` option 1 sets Defense to Regular only | armed-forces-files; nationalism-identity | `jaguars_restored` (already one name; three routes to it) |
| F1-17 | Cartel outcome for the epilogue | `rt_status`, `bp_status` = dismantled / active / stronger / accommodated; endings-reachability asks for `cartels_dismantled == 2` and `cartel_dominance` | cartels-security; endings-reachability | `rt_status` / `bp_status`; endings derives its count from them |
| F1-18 | Strike outcome for the epilogue | `strike_settlement`, `strike_outcome`; endings-reachability asks for `strike_unresolved` / port clearance | labour-movements; endings-reachability | `strike_settlement` |
| F1-19 | Lara's course | `lara_course` / `lara_course_locked` = hold / harden / corrupt / open (chapters 3, 5, 7); `record.personal` = hold / harden / corrupt (at 8.2, largest `path_*`, ties to hold) | personal-arc; endings-reachability | `lara_course_locked` feeds `record.personal`; one rule for ties and for the `lara_benefit x 2` term |
| F1-20 | Record chosen for the campaign | `record_focus` = services / works / reforms / honest / undecided; `record.*` spheres computed by `sphereRecord` | pacing-quiet-government; endings-reachability | Keep both: `record_focus` is the claim, `record.*` is the truth it is tested against (pacing: tilt "only if claim true") |
| F1-21 | OPP got its ministry | `opp_collected = honoured`; `cabinet_departure = coalition` | representation-parties; pacing-quiet-government | `opp_collected` when a promise existed; `cabinet_departure` otherwise (see E 6.2-a) |
| F1-22 | A cartel-related concession to a great power | Unnamed "concession flag for the great-powers arc" in `term-security-offers`; `security_offer` = federation / zharan / both / none | cartels-security; great-powers-debt | `security_offer`; great-powers-debt adds it to `submission()` |
| F1-23 | Constitution position at 4.1 | `reform_stance` (1.2 meaning) and `reform_position` (4.1 meaning, new) | representation-parties | As the dossier proposes |
| F1-24 | Flags read with no writer in any dossier | `press_story_closed` (corruption); the "names flag" from `term-cartel-dominance` option 3 (cartels-security, unnamed); `files_shelved`, a press-restriction flag, an environmental flag and an intelligence-cut flag read by `diplomacy-veldmoor-academy` (foreign-regional; `files_shelved` exists today, the others are unnamed) | corruption; cartels-security; foreign-regional | Each needs a named writer before the scene is written |

### F2. Every proposed flag, counter, meter and derived value

Sorted by name. "Defined in" is the dossier whose row this is, which is normally the dossier that writes the flag; other dossiers expected to write or read it are named inside the writer and reader cells as that dossier gives them. A name that appears in several rows is defined by several dossiers.

| Flag or counter | Writer | Readers | Meaning / values | Defined in |
|---|---|---|---|---|
| accountant_buried | institution-accountant (receipt-only) | institution-salgado-own-file, press-ledger-question, avros crisis meter (w 1) | bool | corruption |
| address.<sphere> (address.economy, address.accountability, address.neighbours, ...) | `term-final-address` topics | `term-other-lectern`, `term-epilogue` | true | endings-reachability |
| address_abroad | term-final-address | n/s | true | great-powers-debt |
| address_neighbours | `term-final-address` | n/s | true | foreign-regional |
| address_owned | `term-final-address` accountability topic on `captured` | n/s | true | endings-reachability |
| address_programme | `term-final-address` (any topic where Lara states a position) | `term-final-address` close; election (+1 `campaign.<each region>`) | boolean | endings-reachability |
| amanda_asked_back | personal-amanda-crossroads variant B (harden) | n/s | true | personal-arc |
| amanda_record | p3-year-end new option | personal-amanda-crossroads, epilogue | full / partial / asked; unset = full | personal-arc |
| amanda_status | personal-amanda-crossroads | personal-amanda-office, personal-amanda-diary, personal-amanda-afternoon, term-hearing, term-hearing-finding (corruption), term-epilogue, term-memorial | witness / shield / resigned / estranged / her_call / moved_on / stayed; unset = stayed | personal-arc |
| amanda_witness | (alias the corruption dossier reads; = amanda_status == 'witness') | corruption dossier hearing evidence | NOTE: two names for one fact (amanda_status == 'witness' vs amanda_witness) | personal-arc |
| archive_curated | institution-archive-reply new gated option | epilogue; corruption arc exposure hook | true; also corruption +1 | nationalism-identity |
| arenza_cattle_quota | `term-arenza` | election (Tapira), epilogue; agriculture / economy paths | true | foreign-regional |
| arenza_charter_in_force (regional arc's flag, read here) | regional arc | foreignStance() bloc; option A Fund rate | n/s | great-powers-debt |
| arenza_endorsed | `diplomacy-arenza-reply` | Arenzan election roll; post-result relation effects | flag | foreign-regional |
| arenza_freeze | `diplomacy-leiva` (skip: `kept`) | engine (late charter at 8.1), `partnership_stage`, epilogue, election | kept / bargained / lapsed | foreign-regional |
| arenza_lead_claimed | `p2-arguedas` (`np_seed = 2`) | `term-arenza`, `diplomacy-arenza-reply`, Arenzan election roll, 7.1 revision resolution | true | foreign-regional |
| arenza_leiva_grievance | engine (endorsed + Leiva wins) | `diplomacy-leiva` | flag | foreign-regional |
| arenza_personal_note | `diplomacy-arenza-reply` | epilogue (Arguedas friendship line) | flag | foreign-regional |
| arenza_scope | `p2-arguedas` (`np_seed = 3`) | `term-arenza` (customs article only, no charter) | trade | foreign-regional |
| arenza_terms (existing, new value) | `term-arenza`; engine at 7.1 | delegation, customs, charter, `term-export-order`, `diplomacy-leiva`, election roll, `partnership_stage`, epilogue | signed / narrow / revision / held | foreign-regional |
| arenza_visit_missed | engine (end of 3.2 if `p2-arguedas` unplayed) | `term-arenza` `when` | true | foreign-regional |
| authority_survived | term-civilian-authority (survival) | C1 meter (ends crisis), term-epilogue, election (+2 national) | bool | armed-forces-files |
| award_signed | award scenes | recordTermDecision | <id> | great-projects |
| ballistics_due | engine `prepareStoryTurn` | engine | turnIndex + 12 | education-technology |
| ballistics_milestone | engine `prepareStoryTurn` | Canopy edition, `term-campaign-tekoku`, `knowledge_base` second path, epilogue | true | education-technology |
| barracks_answer | term-barracks-warning; term-files-reckoning (backlash opt 4: `'summoned'`) | C1 meter, term-civilian-authority survival, epilogue | `'conceded'` / `'delegated'` / `'refused'` / `'summoned'` | armed-forces-files |
| bench_leader | term-bench-after-avros | term-nomination, term-epilogue, term-case | `reformer` / `statist` | corruption |
| bp_status | term-case-lists | same as rt_status | same values | cartels-security |
| brain_drain (crisis meter) | `content/crises.json` | `term-strawberry-move`; Canopy signal | pressure, threshold about 5.5 | education-technology |
| brother_permit | personal-family-call | personal-celia-sunday, term-late-family, news, epilogue; corruption (press-question material) | asked / ordinary | personal-arc |
| budget_credit (existing flag, new writer) | p3-tax-reform applied (T6) | src/game/term.ts ministryCeiling | += 6 (+3 watered) | economy-state |
| business_pact | econ-investment-pause | growth confidence part; Ledger news; final address; term-public-record | true | economy-state |
| ca_terms | party-ca-terms | term_pec positions, term-pec-draft, party-benches-late, coalitionCount (CA loyalty), final allocation 6.2 Education tier check (education-technology) | education / refused_franchise / none; unset = none (merit carried by pec_service) | representation-parties |
| cabinet_departure | term-cabinet-departure | term-nomination, term-campaign or regional campaign scene, term-epilogue | released / kept / coalition | pacing-quiet-government |
| campaign.mognagna | party-fff-baal | election.ts | += 1 | religion |
| cartel_accommodation | p2-kesht (1); term-cartel-truce (2 or cleared); p3-project-incident (1); term-cartel-war truce (2); term-cartel-dominance (cleared) | both meters, p3-project-incident, term-security-offers `when`, term-case-lists | `0` / `1` (tacit calm) / `2` (explicit deal incl. backing one cartel) | cartels-security |
| cartel_backed | term-cartel-truce | term-case-lists | `'piranhas'` / `'tree'` (tree reserved for term 2) | cartels-security |
| cartel_dominance | term-cartel-dominance | term-story per-turn package, exports.ts, election.ts (cartelVotes, scandal), war `when`, campaign stops, epilogue; corruption dossier (scandal term) | bool | cartels-security |
| cartel_line | p1-blue-room; term-cartel-truce; term-cartel-dominance | truce scene show-ifs, both crisis meters | `'pressure'` / `'quiet'` / `'ignore'` / `'soften'` | cartels-security |
| cartel_strike | term-cartel-truce | war meter (+3), term-security-offers `when` | bool | cartels-security |
| cartel_toll (existing dead flag, new use) | term-project-works-second river variant | cartels arc | n/s | great-projects |
| cartel_war | term-cartel-war; engine (`'won'` when capacity < 35) | palace_incident `when`, exports.ts, election.ts, strikes meter, dominance `when`, campaign stops, epilogue; armed-forces dossier (capacity_rv, barracks meter) | `true` / `'won'` / `'truce'` | cartels-security |
| cartelVotes | election.ts | election | +3 Ibira and Ibicuí under dominance | cartels-security |
| cazal_retired | term-barracks-warning opt 2 | C1 meter (-3), term-civilian-authority (statement + survival), election | bool | armed-forces-files |
| celia_died | engine (celia_health roll) | personal-celia-farewell, personal-celia-sunday when, term-late-family, term-campaign-ibicui, term-epilogue, term-memorial | true | personal-arc |
| celia_gift | personal-celia-sunday | term-late-family, epilogue; religion (church) / labour (kitchen) | church / kitchen / none | personal-arc |
| celia_health (hidden meter) | engine at 6.2 | sets celia_died | meter + storyRoll | personal-arc |
| celia_private_care_paid | personal-consultancy-offer opt 4 | term-epilogue | bool | corruption |
| celia_visits | free action Visit Vila Tamarin; personal-celia-sunday (stay the evening) | celia_health meter, personal-celia-sunday, term-late-family | counter | personal-arc |
| church_donations (bill) / vote.church_donations | party-fff-donations opt 1 + Senate vote | `faith_unrest`, term-epilogue | `passed` / `watered` / (failed) | religion |
| church_donations_scope | party-fff-donations opt 2 | corruption arc (Baal's accounts) | `register` | religion |
| clean_case | p3-crisis-avros outcome 1 | election.ts (+1 Tekoku and Ibicuí; -1 Mognagna) | bool | corruption |
| coalition_offer.<party> | party-benches-late | term-nomination, term-campaign-*, coalitionCount (+1 each, cap 2), epilogue | accepted / declined | representation-parties |
| combo_12 | term-project-combo | Strawberry subplot; market / state paths | national / open | great-projects |
| command_assured | `term-command-warning` | crisis `civilian_authority` (threshold +1), epilogue | boolean | endings-reachability |
| command_crisis_survived | `term-civilian-authority` | `record.democracy`, `term-epilogue` | true | endings-reachability |
| Communion faction opinion (existing, unused) | N1, party-fff-centre, N3 | term-campaign-mognagna, term-epilogue | existing actor value | religion |
| communion_kitchens_offered | party-communion-therecio | party-fff-centre inline line | bool | religion |
| compact_enforced | `term-compact-breach` | `term-campaign-ibicui`, `term-nomination`, `coalitionCount`, epilogue, Voice | both / employers_first / waived | labour-movements |
| compact_exemption | `term-compact-table` | `term-labor-compact` | true | labour-movements |
| compact_partner | `term-compact-table`; `region-ibicui-port-gate` choice 3 (delegates) | `term-labor-compact`, `term-compact-breach`, `term-nomination` (Keln / PM delegate), epilogue, Voice | confederation / delegates | labour-movements |
| compact_paused | `term-compact-table` | `term-labor-compact` `when`, strikes meter (+1), epilogue | true | labour-movements |
| concession_terms_public | term-market-record (S6) | coalition count; final address; last interview; epilogue | true | economy-market |
| confidence (growth part, not a flag) | engine growth.ts (T1) | n/s | 0.05%/turn per point of business opinion below start | economy-state |
| confidence_ignored | econ-investment-pause | same consumers | true | economy-state |
| contractor_r2 | term-project-site-second | engine round-2 pace | fast / neutral / slow | great-projects |
| coronel_challenged | `region-mognagna-land-register` (hearings) | occupation, title report | true | labour-movements |
| coronel_pact | `region-mognagna-land-register` | `region-mognagna-occupation`, title report, `term-campaign-mognagna`, epilogue; great-projects (Mognagna water handover) | true | labour-movements |
| crisis_nf_mobilization | term-nf-rally (crisis) | region-tekoku-representation-petition, region-tekoku-status, party-veldra-envelopes when, Clarion; representation-parties coordinates gates | bool | nationalism-identity |
| crisisMaxPerTurn (TUNING constant) | src/core/tuning.ts | src/core/crisis.ts | 1 | pacing-quiet-government |
| cultural_power | region-tekoku-library (+1) | n/s | counter (not stated whether new) | nationalism-identity |
| curated_release | term-files-reckoning opt 3 | corruption arc (exposure hook) | bool | armed-forces-files |
| day_off | personal-day-off | term-late-family, term-last-interview, term-epilogue; personal-arc | taken / public / cut_short; unset = never took one | pacing-quiet-government |
| debt_bonds | term-debt-second D | power-creditor-collects (second auction) | true | great-powers-debt |
| debt_creditor | term-debt-second B / C | fiscal-payment-date; fiscal-bank-reply; power-creditor-collects; epilogue | 'zharan' / 'federation' | great-powers-debt |
| debt_default | term-debt-second E2 | fiscal-payment-date when; power-creditor-collects; rivalTilt() | true | great-powers-debt |
| debt_repudiated | term-debt-second E1 | fiscal-payment-date; power-creditor-collects; rivalTilt(); regional arc (Arenza, Veldmoor react) | 'odious' | great-powers-debt |
| domestic_bond (flags.domestic_bond with balance) | fiscal-payment-date C5 | debt.ts, submission() (-1), Clarion, epilogue (Fontes); great-powers-debt dossier | tranche balance | nationalism-identity |
| education_restore_promise | `institution-school-term` | `term-final-allocation`, `term-late-services` | boolean | education-technology |
| ending_free_to_travel / ending_private_contact_available (existing; new writer) | term-civilian-authority | term-epilogue requests block | bool | personal-arc |
| envelope_sealed_after_budget | term-mandate-justice | n/s | bool | corruption |
| export_agreement (existing engine flag, new writer) | diplomacy-mine-offtake (S3) | exports.ts; S6; submission() for concession; great-projects arc | standard / concession | economy-market |
| export_agreement (existing engine flag, new writer) | term-project-combo 1+4 | src/game/exports.ts | standard / concession (via Zharan) | great-projects |
| export_disrupted.ibira | engine during war | exports.ts; great-projects arc | alternating turns | cartels-security |
| export_order (existing engine flag, new writer) | diplomacy-mine-offtake (S3) | exports.ts | signed | economy-market |
| faith_concession | term-crisis-vigil (`holiday` / `kitchens`); party-fff-baal (`curriculum` / `holiday`); term-mandate-education-late (`withdrawn`) | `faith_unrest` (-2), term-mandate-education-late branch, `pastor_mandate_seeded`, term-epilogue | `holiday` / `kitchens` / `curriculum` / `withdrawn` | religion |
| faith_unrest (crisis meter) | engine (crises.json) | term-crisis-vigil; Voice signal news | accumulating, threshold ~7, from chapter 5 | religion |
| families_visit | term-families-close | term-epilogue | bool | armed-forces-files |
| family_helped | personal-celia-sunday | term-late-family, epilogue | true | personal-arc |
| federation_ore_first | power-pryce-return opt 1 | term-debt-second option C gate; power-two-offers; submission() +2; foreignStance() | true | great-powers-debt |
| fff_baal_hostile | term-crisis-vigil opt 1; party-fff-baal opt 4 | party-fff-baal `when`; corruption arc | bool | religion |
| fff_deal | party-fff-centre (`grant` / `open_rules`); party-fff-donations (`donations`) | party-fff-endorsement | `grant` / `open_rules` / `donations` | religion |
| fff_endorses | party-fff-endorsement (declined) or engine if unreached with `opinion.fff < 0` | election.ts `faithEndorsement`; nationalism arc | `solano` | religion |
| fff_grant_due | engine at 7.1 from `centre_grant_request == costed` | arrears ledger, party-fff-endorsement | appropriation, 2 units | religion |
| files_guarantee | term-barracks-warning opt 1 | n/s (Rosa learns; no prosecutions) | bool | armed-forces-files |
| files_next_term | term-families-close | term-final-address, term-campaign-mognagna | bool | armed-forces-files |
| files_outcome | term-files-reckoning; engine `prepareStoryTurn` sets `waiting` at 8.1 if unset | C1 meter, term-barracks-warning, term-guard-review(n/s), term-families-close, term-epilogue, term-campaign-mognagna, term-final-address, election inputs | `opened` / `compact` / `curated` / `sealed` / `waiting` | armed-forces-files |
| flags endings wants from other dossiers | cartels: `cartels_dismantled`, `cartel_dominance`; corruption: `salgado_resigned`, `anticorruption_formed`; religion: `tabernacle_reach`; education: `school_term_followup` / hub cohort; labour: `strike_unresolved`; great-powers: creditor flag; foreign-regional: `geopoliticsOutcome()` | `sphereRecord`, `term-epilogue` | n/s | endings-reachability |
| flags READ from other arcs (no writer here) | cartels: `cartels_provoked`, `cartels_watch_loud`, `cartels_watch_quiet`, `cartels_ignored`, `cartels_softened`, `cartel_toll`, `informants`; files: `files_shelved`; Tekoku: `tekoku_status_talks`; press-restriction flag; environmental flag; intelligence cut flag | `diplomacy-tarev-river`, `diplomacy-veldmoor-academy`, meters | n/s | foreign-regional |
| foreignStance() (derived, not a flag) | engine | term-final-address; term-epilogue | bloc / federation / zharan / limited / dependent / balanced | great-powers-debt |
| fund_conditions | term-debt (borrow without fund_terms_eased) | allocation screens 5.1 / 6.2 (blocks high tiers); term-debt-second (privatisation clause); submission() +1; epilogue; economy-state; economy-market S5 | true | great-powers-debt |
| fund_conditions (owned by great-powers arc) | great-powers term-debt; ended by econ-surplus "Pay the Fund down" | allocation screens (blocks high tiers) | true | economy-state |
| fund_conditions (shared with great-powers arc) | term-ratings-review (S5) arrears face | great-powers arc | surcharge or supervision condition | economy-market |
| fund_privatisation | term-debt-second option A | power-creditor-collects (sale list); market arc +; unions/CV - | true | great-powers-debt |
| funeral / funeral_shared | personal-celia-farewell | epilogue; FFF warmth if pastor leads | private / public; shared | personal-arc |
| geopoliticsOutcome() result | engine `src/game/election.ts` | `term-final-address`, `term-epilogue`; endings-reachability `record.foreign` | independent / federation / zharan / first (+ Mondrath addendum) | foreign-regional |
| grad_student | `p1-education-briefing` | `institution-school-term`, `term-strawberry-move`, `term-campaign-tekoku`, `term-epilogue` | asked_stay / come_back / floor_first | education-technology |
| great_project3 | p1-great-project ("Prepare a second order") | engine slots; term-delivery-late | project id (remaining of 1, 4, 6) | great-projects |
| great_project4 | term-project-second ("Add a second priority") | engine slots; term-project-site-second; region-ibira-landing; term-delivery-late | project id | great-projects |
| holy_visit | party-communion-therecio | `faith_unrest` (+1.5 on state), term-epilogue, term-campaign-mognagna; regional-foreign (diplomatic signal, Mondrath) | `state` / `pastoral` / `declined` | religion |
| hub_intake | `term-hub-intake` (default by engine) | `term-campaign-tekoku`, `term-epilogue`; Tekoku approval +2 if full | full / reduced / returnees | education-technology |
| hub_partner | engine `prepareStoryTurn` (derived) | `term-project-second`, `term-award-2-2`, `term-hub-intake` | strawberry / strawberry_small / foreign / none | education-technology |
| hub_partner | term-project-site-second | nationalism arc (veldmoor); NOT submission() | strawberry / university / veldmoor | great-projects |
| hub_scope | `term-award-2-2` | `term-hub-intake`, campaign, epilogue; state-led path (public), corruption arc (industry) | industry / public | education-technology |
| ibicui_port_rota (existing, new value) | `region-ibicui-port-gate` | `region-ibicui-port-rota` | pending | labour-movements |
| ibira_camp | `region-ibira-camp` | `term-campaign-ibira`, epilogue, Voice; cartels-security meter (`left` raises recruitment) | titled / cleared / left | labour-movements |
| ibira_consent_breach | term-award-1-1 forced sign | religion / nationalism / indigenous chain | true | great-projects |
| ibira_river_service | term-dry-river | term-final-allocation, term-campaign-ibira, term-epilogue; cartels arc (policing) | funded / policing / deferred / none | pacing-quiet-government |
| impasse_outcome = 8 (new value; existing flag gains readers) | p3-crisis-impasse | term-pec-second-reading (2), party-opp-collects (4), commencement/epilogue (5), court line (7) | 1-8 | representation-parties |
| jaguars_restored | term-guard-review; also wanted from nationalism `nf_pact = defense` | C3 survival counter (cancels -1), barracks meter | bool | armed-forces-files |
| judicial_target (existing dead flag, new writer) | `term-mandate-justice`, `term-mandate-justice-late` | `region-mognagna-land-register` (cost), `region-mognagna-occupation`; cartels-security | 1 cartels / 2 land fraud | labour-movements |
| kaval_letter | `institution-school-term` (cut/none variant) | `term-late-services` | held | education-technology |
| kaval_resigned | `term-late-services` | later lines (acting minister), epilogue | true | education-technology |
| kaval_resigned | term-mandate-education-late (N5 branch) | education-technology arc (needs a reader), term-epilogue | bool | religion |
| kesht_avros_file | institution-kesht-referral | term-bench-after-avros or term-budget-bargain; exhibit in term-case | bool | corruption |
| knowledge_base | engine `prepareStoryTurn` (or computed in `when`) | `term-project-second`, `diplomacy-tech-offer` | derived boolean: higher_ed by end ch3, or ballistics_institute by then plus `veldmoor_exchange == 'accepted'` | education-technology |
| lara_benefit | personal-consultancy-offer (+2 / +1) | institution-salgado-own-file, press-ledger-question, term-hearing-finding, term-case, avros crisis meter (w 1), election `scandal()`, term-epilogue | number; Lara's own gain | corruption |
| lara_benefit (owned by corruption dossier) | corruption dossier (personal-consultancy-offer) | lara_course, personal-amanda-crossroads variant, epilogue lease | number; +10 personal money | personal-arc |
| lara_course | engine term-story (chapters 3, 5, 7) | voice lines, p3-year-end Amanda reading, personal-celia-sunday, personal-amanda-crossroads, term-epilogue | hold / harden / corrupt / open | personal-arc |
| lara_course_locked | engine at 7.1 (lead >= 3) or personal-amanda-crossroads (resigned/estranged + lara_benefit > 0 -> corrupt) | term-epilogue, term-memorial | same values; freezes | personal-arc |
| lara_offer | personal-consultancy-offer | term-epilogue (exile companions), department meter | `reported` / `declined` / `accepted` | corruption |
| late_service_public, late_service_followup (generalised from transfers_public / transfers_followup) | term-late-services | term-campaign, term-epilogue | n/s | pacing-quiet-government |
| lean_state | fiscal-tax-gap (S2) | engine (costPerCapita x 0.96) | true | economy-market |
| legacy.constitution_strained | engine ("Breaking Point" tier of Democracy fragment) | second term | flag | endings-reachability |
| legacy.reserve | econ-surplus | term-delivery-late; final address; epilogue | true | economy-state |
| legacy.tabernacle | engine, from religion dossier's `tabernacle_reach` | `term-epilogue` (theocratic seed), second term | flag | endings-reachability |
| legitimacy (crisis meter) | `content/crises.json` | `term-senate-delegation` | weighted pressure, threshold 0.6 | endings-reachability |
| lessa_unanswered | term-constitution-commencement | term-campaign-tekoku, term-campaign-ibicui; nationalism-identity (handed over) | true | representation-parties |
| marco_arrested | `p3-crisis-strikes` (force) | `region-ibicui-port-gate`, `personal-marco-kitchen`, Voice news | true | labour-movements |
| marco_bond | `personal-marco-kitchen` | `personal-marco-platform`, `term-nomination`, campaign, epilogue; personal-arc | broken / strained / held | labour-movements |
| marco_platform | `personal-marco-platform` | `term-nomination` (CV gate), `term-campaign-ibicui`, epilogue, Voice | signed / declined / warned | labour-movements |
| marco_stance | `p3-marco` (refusal); economy arcs if port privatised | `personal-marco-kitchen` | 'refused' / 'privatised' | labour-movements |
| meter(civilian_authority) / barracks meter | engine (crises.json) | term-barracks-warning `when`, readables | static sum, threshold 6 | armed-forces-files |
| meter(palace_incident) | engine (crises.json; inputs owned by cartels dossier) | institution-defense-report beat, `sig-guard-threat` | step 0.6 | armed-forces-files |
| mine_concession | `p3-project-incident` mine branch / `term-award-2-1` | Great Projects arc; great-powers arc | `<power>` (federation or zharan) | education-technology |
| mondrath_note | `diplomacy-mondrath-note` | strait meter, epilogue addendum, Tekoku arc (nationalism) | assure / rebuke | foreign-regional |
| mondrath_trade | `diplomacy-mondrath-note` | strait meter (−2), aggressiveness reducer, epilogue | true | foreign-regional |
| mother_visits_promised (named in BIBLE, no writer today) | personal-family-call | free action Visit Vila Tamarin, personal-celia-sunday, term-late-family | true | personal-arc |
| muul_bridge | term-crisis-vigil opt 1 | `faith_unrest` (-2), party-fff-endorsement (`when`, counteroffer) | bool | religion |
| muul_bridge_possible | party-fff-centre (revise); party-fff-baal opt 3 | n/s (6.2 Muul bridge in stance table) | bool | religion |
| nf_channel | party-nf-solano (open/tekoku/refused); party-nf-terms (declined) | party-nf-terms, party-nf-endorsement, fiscal-payment-date (C5 listed as consumer), nf_mobilization meter, Clarion news, nf_line | open / tekoku / refused / declined; unset = ignored | nationalism-identity |
| nf_course | party-nf-solano, term-nf-rally, region-tekoku-library, term-story Veldra roll, party-nf-terms, institution-archive-reply | term-story at 7.3 (nf_line); term-nf-rally text | number; positive = Kunasaian-patriot NF, negative = Veldran-purist | nationalism-identity |
| nf_line | engine term-story at 7.3 | term-story 8.1 popularity.nf, Clarion news, party-nf-endorsement, term-forum, term-epilogue; representation-parties party-benches-late (NF line) | patriot / veldran / split | nationalism-identity |
| nf_pact | party-nf-terms | coalitionCount, nf_mobilization meter (-3), term-story 8.1, party-nf-endorsement, fiscal-payment-date bond gate, PEC if pending, epilogue, Clarion | tekoku / defense / curriculum; unset | nationalism-identity |
| nf_public_rebuttal | party-nf-solano option 4 | Clarion news 4.x | true | nationalism-identity |
| nf_rally_response | term-nf-rally | Clarion news, nf_line, term-campaign-tekoku | n/s (one per choice) | nationalism-identity |
| occupation | `region-mognagna-occupation` | `region-mognagna-title-report`, `term-campaign-mognagna`, `term-nomination`, epilogue, Voice | evicted / hearing / settled / left | labour-movements |
| opp_collected | party-opp-collects | coalitionCount, party-benches-late, term-civilian-authority / term-hearing-finding (via opinion.opp), Livia's conference, epilogue; corruption dossier | honoured / renegotiated / broken | representation-parties |
| opp_ministry_promised (existing, gains reader) | term-budget-vote whip deal; term-pec-draft | party-opp-collects | true | representation-parties |
| opp_package_price | term-pec-draft OPP block | term_pec positions, party-opp-collects | ministry / funds / refused | representation-parties |
| opp_trust | party-opp-collects (break) | politics.ts whipOptions; corruption dossier | upfront | representation-parties |
| own_file | institution-salgado-own-file | term-case, press-ledger-question, election `exposure()`, term-nomination, term-final-address, term-epilogue | `cooperate` / `pending` / `suppressed` | corruption |
| partnership_stage | engine `geopoliticsOutcome` | final address, epilogue, `submission()` credit | 0 / 1 / 2 / 3 | foreign-regional |
| pastor_mandate_seeded | engine/epilogue | term-epilogue; term 2 | bool | religion |
| path_harden | term-project-combo 6+security (federal police) | n/s (cartels arc implied) | n/s | great-projects |
| path_harden / path_hold / path_corrupt (existing, need writers ch4–8) | `term-command-warning`, `term-senate-delegation`, `term-final-address`, `term-last-afternoon-archive`; personal-arc to add at least four decisions | `record.personal` | counters | endings-reachability |
| pec_deferred | term-pec-vote | impasse meter (+2), term-pec-second-reading | true | representation-parties |
| pec_electoral_proposed / pec_electoral_effective (existing; writer moves from term-pec-draft 4.1 to term-pec-second-reading 5.2) | term-pec-second-reading | tally(), term-runoff, term-election, campaign, epilogue; nationalism-identity | bool | representation-parties |
| pec_second_lapsed | term-pec-second-reading | n/s | true | representation-parties |
| pec_second_reading | p3-crisis-impasse new option | term-pec-second-reading | true | representation-parties |
| pec_service (8th package area) -> constitution.service | party-ca-terms; term-pec-draft CA clause | term_pec positions, party-opp-collects (selection), late port scenes, party-benches-late, epilogue | merit | representation-parties |
| periphery_security | p3-project-incident (sewer branch) | dominance meter (-1), strikes meter (-1), news | bool | cartels-security |
| periphery_security | term-project-combo 6+security | strike meter; cartel recruitment Ibicuí | community | great-projects |
| popularity.nf (existing read, NEW writers) | party-nf-solano, term-nf-rally, Veldra roll, term-story 8.1, party-nf-endorsement | src/game/election.ts:191 | keep -2..+3 | nationalism-identity |
| popularity.nf (existing, first writer) | `term-other-lectern`, `term-senate-delegation` | `election.ts` | number | endings-reachability |
| port_concession | term-port-productivity (S1) | term-market-record (S6); epilogue; crises.json strikes | wage_floor / plain | economy-market |
| port_director_moved / port_director_kept | institution-kesht-referral | press-ledger-question | bool | corruption |
| port_settlement | econ-port-contract | term-labor-compact; strike meter (-1.5); CV nomination text; epilogue | signed / indexed / compact | economy-state |
| press_pressured | press-ledger-question opt 3 | term-hearing-finding (raises bar by 1; exhibit), term-epilogue | bool | corruption |
| press_story | press-ledger-question | election `exposure()`, term-hearing-finding, term-case, term-epilogue | `published` / `held` | corruption |
| press_story (owned by corruption dossier) | corruption dossier | personal-amanda-crossroads variant A (== 'held') | n/s | personal-arc |
| press_story_closed | n/s (read in press-ledger-question `when`; no writer given) | press-ledger-question | bool | corruption |
| private_coinvestment | party-business-council (S4) | 6.1 award cost (-20 FC); term-market-record (S6); epilogue | true | economy-market |
| project_delayed_r2 | term-project-works-second | engine | n/s | great-projects |
| project_irregularities | content/ministries.json Planning `high` (+0.2/turn, optional) | institution-accountant `when`, p3-project-incident | number | corruption |
| protection_reinforced | institution-defense-report (new beat), term-guard-review | C3 survival counter (+1) | bool | armed-forces-files |
| pryce_bargain | power-pryce-return opt 2 | term-debt-second (Fund cheaper, no privatisation clause); power-two-offers; submission() +1 | true | great-powers-debt |
| pryce_refused | power-pryce-return opt 3 | trade cut; news c4t3-dispatch-preferences | true | great-powers-debt |
| public_credit | econ-investment-pause | growth (+0.1%/turn for 6 turns); same consumers | true | economy-state |
| pulpit_tour | party-fff-baal | party-fff-endorsement, `pastor_mandate_seeded` | bool | religion |
| record.corruption | engine `sphereRecord` | `term-final-address`, `term-epilogue` (clean line) | clean / mixed / scandal / captured | endings-reachability |
| record.democracy | engine `sphereRecord` | `term-final-address`, epilogue | strengthened / held / eroded / crisis_survived | endings-reachability |
| record.economy_direction | engine `sphereRecord` | `term-final-address` | state / mixed / market / none (from policy flags, not compass) | endings-reachability |
| record.economy_outcome | engine `sphereRecord` | `term-final-address` | growth / stagnation / contraction | endings-reachability |
| record.foreign | engine `sphereRecord` from foreign-regional `geopoliticsOutcome()` | `term-final-address`, `term-epilogue` | bloc / federation / zharan / limited / dependent | endings-reachability |
| record.main_rival | engine at 8.2 | `term-campaign`, `term-other-lectern`, `term-epilogue` | lucas / solano | endings-reachability |
| record.mondrath_tension | engine `sphereRecord` from `geopoliticsOutcome()` | `term-final-address`, `term-epilogue` | boolean | endings-reachability |
| record.personal | engine `sphereRecord` (largest `path_*`, ties to hold) | `term-epilogue` (three closing images, exile line) | hold / harden / corrupt | endings-reachability |
| record.security | engine `sphereRecord` (cartels dossier outcome, palace attempts, command crisis, Strait) | `term-final-address` | gains / mixed / persistent / severe | endings-reachability |
| record.social | engine `sphereRecord` | `term-final-address` | broad / limited / deteriorated | endings-reachability |
| record_focus | term-record-review | term-campaign, term-final-address, term-nomination, term-last-interview, term-epilogue, election campaign tilt; endings-reachability | services / works / reforms / honest / undecided | pacing-quiet-government |
| reform_position | p2-reform-push (replaces overwrite of reform_stance) | term-pec-draft | 1 support / 2 free / 3 oppose / 4 substitute | representation-parties |
| removal_kind | `term-civilian-authority` (command), `term-hearing-finding` (senate), `term-senate-delegation` (legitimacy) | `term-epilogue` openings | command / senate / legitimacy | endings-reachability |
| rt_status | term-case-lists | term-campaign-ibira, term-campaign-ibicui, election.ts, term-epilogue, exile-companion logic | `'dismantled'` / `'active'` / `'stronger'` / `'accommodated'` | cartels-security |
| salgado_resigned (existing, gains readers and new writer) | p3-crisis-avros (existing); institution-salgado-own-file | institution-accountant, institution-registrar, institution-kesht-referral, institution-justice-referrals, term-epilogue, own-file `when` | bool | corruption |
| school_term_followup (existing, gets values and readers) | `institution-school-term` | `term-late-services`, epilogue; endings-reachability epilogue line | staffing / supervisors / dates / none | education-technology |
| security_offer | term-security-offers | war meter, term-case-lists, great-powers and debt arcs | `'federation'` / `'zharan'` / `'both'` / `'none'` | cartels-security |
| stakes_sold | fiscal-tax-gap (S2) | n/s | true (one-off +40 FC) | economy-market |
| strait_outcome | `term-strait-crisis` | crisis `when`, `geopoliticsOutcome`, `diplomacy-vassel-accession` (refusal), Tekoku meter, election, epilogue | mediated / rerouted / conceded / standoff | foreign-regional |
| strait_port_terms (existing, new value) | `diplomacy-mondrath-note` talks variant | strait meter, aggressiveness reducer | hold_charge_agreed | foreign-regional |
| strawberry_protected / strawberry_open (existing, get readers) | `p3-strawberry` | `brain_drain` meter, `hub_partner`, market access, epilogue | boolean | education-technology |
| strawberry_status | `term-strawberry-move` (default engine) | `term-campaign-tekoku`, `term-final-address`, `term-epilogue`, NF and CA party scenes (nationalism arc) | retained / relocated / shrunk / stayed | education-technology |
| strawberry_trade_review | `p3-strawberry` | `term-strawberry-move` or `diplomacy-strawberry-terms` (resolves there) | true (deferral) | education-technology |
| strike_amnesty | `region-ibicui-port-gate` | `personal-marco-kitchen`, `term-nomination` (PM line) | true / false | labour-movements |
| strike_decree_due | `p3-crisis-strikes` (decree) | `region-ibicui-port-gate` (the 90 days running out) | turnIndex + 2 | labour-movements |
| strike_followup_due | engine `term-story.ts` after `p3-crisis-strikes` | `region-ibicui-port-gate`, `region-ibicui-port-rota` `when` | turnIndex + 1 | labour-movements |
| strike_outcome (existing, gets readers) | `p3-crisis-strikes` (every exit) | `region-ibicui-port-gate`, `term-nomination` | 1 package / 2 decree / 3 force / 4 unresolved | labour-movements |
| strike_palliatives (existing, new values) | `p3-marco` | strikes meter; Voice quiet-term item | 'meals' / 'housing' | labour-movements |
| strike_palliatives_until | engine (from `p3-marco` palliative options) | strikes meter | turnIndex + 4 | labour-movements |
| strike_settled | `region-ibicui-port-rota` | strikes meter (−4) | true | labour-movements |
| strike_settlement | `region-ibicui-port-gate` | `region-ibicui-port-rota`, `term-labor-compact`, `personal-marco-kitchen`, `term-nomination`, `term-campaign-ibicui`, `coalitionCount`, epilogue, Voice news | agreement / lapsed / compact / held_out | labour-movements |
| tabernacle_reach | engine `prepareStoryTurn`; party-tabernacle-visit status 2 (-1) | `faith_unrest` meter, party-fff-endorsement, term-epilogue | int counter | religion |
| tapira_bailout | `term-tapira` | `region-tapira-planting-estimate`, `term-campaign-tapira`, epilogue, Voice; economy arcs (debt) | plain / crews_first / refused | labour-movements |
| tapira_crews_posted | `region-tapira-planting-estimate` | `term-campaign-tapira` | true | labour-movements |
| tapira_trial_recorded (existing, gets reader) | `region-tapira-trial-record` | `term-tapira` | boolean | education-technology |
| tarev_outcome | `diplomacy-tarev-border` | cartel arc, election (Ibira), epilogue, `submission()` | zharan / regional / held | foreign-regional |
| tarev_stance | `diplomacy-tarev-river` | cartel arc meters, Tarev border crisis meter, rail-through-Tarev alternative, `submission()`, epilogue, election | joint / zharan / federation / pressure / none | foreign-regional |
| taua_award_scope (existing, new values) | term-award-1-1 | region-taua-second-scope | road / full | great-projects |
| taua_consulted (read today, no writer) | p2-site-taua option 1 | term-award-1-1 | true | great-projects |
| tax_gap_carried | fiscal-tax-gap (S2) | Fontes's line returns at 6.1 | true | economy-market |
| taxCutCol / borrowingCol (tuning constants) | growth.ts (T4) | n/s | 0.5 / 0.25 | economy-state |
| tech_partner | `diplomacy-tech-offer` | `hub_partner`, rare-earth gate (`p3-project-incident`, `term-award-2-1`), `diplomacy-strawberry-terms`, `term-strawberry-move`, `term-hub-intake`, `region-tapira-trial`, epilogue; great-powers arc | federation / zharan / veldmoor / none | education-technology |
| tekoku_heritage = national (new value) | region-tekoku-library | region-tekoku-library-report, epilogue | new value beside festival/museum/held | nationalism-identity |
| term_ending = 'coup' | term-civilian-authority | termEpilogue, term-epilogue, endings.test.ts | new value of existing flag | armed-forces-files |
| transfer_safeguard | term-constitution-commencement | commencement CoL drift, campaign Mognagna/Ibira, epilogue | true / false | representation-parties |
| TUNING.palace / TUNING.barracks | tuning | engine | `{ baseSurvival: 2, maxSurvival: 3 }` / `{ threshold: 6, warnAt: 0.75 }` | armed-forces-files |
| TUNING.personal.* | src/core/tuning.ts | epilogue departure, salary | salaryPerChapter 1, rentalCost 5, leaseCost 24, celiaRisk | personal-arc |
| (unnamed) concession flag | term-security-offers opt 2 | great-powers arc | n/s | cartels-security |
| (unnamed) names flag | term-cartel-dominance opt 3 | term-case-lists | n/s | cartels-security |
| vassel_port_agreement | engine, one turn after `vassel_port_instruction = separate_agreement` | strait meter, `term-strait-crisis` reroute option | flag (bilateral equivalent of `vassel_member`) | foreign-regional |
| veldmoor_accession_due | `diplomacy-vassel-accession` (Veldmoor block) | engine | flag | foreign-regional |
| veldmoor_condition | `diplomacy-veldmoor-academy` ("Answer the objection") | the owning arc (cartels / armed-forces files / corruption-press / great-projects); honoured → Veldmoor rel +2 | `<arc>` | foreign-regional |
| veldmoor_exchange | `term-mandate-education` (2.3 side question) | `knowledge_base`, 3.3 Veldmoor readables, `brain_drain` meter, `term-hub-intake`, `diplomacy-tech-offer`, `region-tapira-trial`, epilogue; regional foreign arc (Veldmoor) | accepted / declined (unset = declined) | education-technology |
| veldmoor_member | engine | `partnership_stage`, engine education +small at 8.1, education arc | flag | foreign-regional |
| veldmoor_terms | `diplomacy-veldmoor-academy` | `diplomacy-vassel-accession`, education arc, Tekoku arc (separatism meter), epilogue | academy / places / declined | foreign-regional |
| water_keys | term-project-site-second | PROJECT_PAYOFFS; corruption; Mognagna arc | municipal / state / estates | great-projects |
| zharan_port | power-sadrah-port; term-debt-second option B (forces 'lease') | term-debt-second; power-two-offers; power-creditor-collects; exports.ts; submission(); epilogue; cartels arc (Tarev route) | 'lease' / 'berth' / 'refused' | great-powers-debt |
| zharan_trade | term-project-combo 3+4 | submission() +1 | mognagna | great-projects |

## Part G. Open questions for the author

Grouped by subject; every question keeps its dossier and that dossier's recommended default. A question asked by two dossiers is one row.

### Calendar and pacing

| Question | Recommended default | Dossier |
|---|---|---|
| Which way to fix the calendar? | Move chapter 3 into Year 1 (prose already assumes it) and date 4.2 in September Year 2 | pacing-quiet-government |
| Should the minister briefings at 1.2 stay optional? | All stay optional except Fontes's Treasury briefing, which becomes required | pacing-quiet-government |
| Is chapter 7 allowed a required decision? | Yes, the record review at 7.1 (short, has a deferral option) | pacing-quiet-government |

### Early endings (coup, removal, resignation)

| Question | Recommended default | Dossier |
|---|---|---|
| Can Lara survive the coup, or should a fired coup always end the term? | Survivable with civilian backing | armed-forces-files |
| Legitimacy death in the first term: should a failing but clean government be able to fall before the vote, by resignation under coalition pressure? | Yes, as NEW 3 (`term-senate-delegation`), and it is refusable. | endings-reachability |
| Who succeeds after a coup or removal? | Vice-President Mertens (OPP) as acting president, installed by the Senate, keeping democracy intact per canon §32. | endings-reachability |
| (design) Should "Theocratic drift" be a term-1 ending? | No; term 1 only sets `pastor_mandate_seeded`; no new ending | religion |

### Election and final address

| Question | Recommended default | Dossier |
|---|---|---|
| Should the address be required for a candidate? | No, it stays optional; skipping forfeits the small campaign bonus and the opponent exchange. | endings-reachability |
| The weight of a Great Project at the ballot | Small but visible (2–4 share points), tested by the calibration run. | endings-reachability |
| Should the debt balance count at the ballot? | A small effect (<= 1 point for Lara on a lower balance, a small Lucas tilt on a higher one) plus the epilogue line | great-powers-debt |

### Nominations and party tickets

| Question | Recommended default | Dossier |
|---|---|---|
| Should running for the Capital Party be a viable re-election path, or a sacrifice? | Viable but harder than the PM ticket (T6 at -4), announced by a character | economy-market |
| Can Lara run with the CV after breaking the strike? | Only if she granted the amnesty and signed Marco's platform. | labour-movements |
| Can Lara take an NF nomination? | No; NF alliance is a governing pact (N3), not a candidacy; Solano always stands | nationalism-identity |
| Can the FFF nominate Lara? | No in term 1; FFF is an endorser or coalition partner only | religion |

### Economy and debt

| Question | Recommended default | Dossier |
|---|---|---|
| Should a tax cut be able to pay for itself within a term? | No, but the line must offer a way to finance it (S2: lean state or asset sales) and a person who names the gap | economy-market |
| Should unpaid bills hurt the economy and the polls during the term? | Yes (T9 plus S5); without it solvency means nothing on any line | economy-market |
| Should the business sector be an economic actor (compass plus a confidence effect on growth), or stay a voice in news only? | Yes, at 0.05%/turn per point (T1) | economy-state |
| Are the mid-term and final allocations meant to ignore the Senate ceiling? / Does the Fund's ceiling bind the ministry tiers? | economy-state: Keep cash-only, but let fund_conditions block high tiers and let the reform add budget_credit (T6). great-powers-debt: Yes: blocks high tiers at 5.1 and 6.2 while fund_conditions holds; ends if the Fund share is refinanced away at 5.1 | economy-state; great-powers-debt |
| Is debt spent on services "extractive"? | No while Health and Education are >= regular; half otherwise (T4) | economy-state |
| Is a full default allowed in the first term, or only repudiation of the overpriced Luz share? | Both; full default shown only when the government is already in arrears (failure path); targeted repudiation gated by evidence and a clean record | great-powers-debt |

### Corruption and removal

| Question | Recommended default | Dossier |
|---|---|---|
| Should a government with no anti-corruption department be investigable at all? | Yes, through the press and the committee, but only after Lara's own benefit or a buried accountant; department stays the only route to Avros himself | corruption |
| Should the coalition be able to block removal? | Yes, a blocking minority of PM + OPP loyalty | corruption |
| Does Avros's case reach a verdict within the term? | No; trial date only, verdict in the epilogue | corruption |

### Lara's money and personal course

| Question | Recommended default | Dossier |
|---|---|---|
| Should Lara be able to take money for herself in term 1, or only in term 2? | Yes, once (`personal-consultancy-offer`) | corruption |
| Is the corrupt exile with a cartel companion first-term content? | Yes, as one epilogue line when `record.personal == 'corrupt'`, the cartel deal survives and the balance covers the lease; no extra scene. | endings-reachability |
| The voice: narration after a chosen compromise, or an optional thought choice? | Narration of the reason Lara just gave, never feelings, at most one line per scene, only after her own choice | personal-arc |
| Can the course lock? | Yes, at 7.1 or at the Amanda notebook scene, only for epilogue text; choices stay open | personal-arc |
| Should clean money alone buy the long lease abroad? | No; the comfortable rental stays honest, the lease needs personal gain | personal-arc |

### Family

| Question | Recommended default | Dossier |
|---|---|---|
| Can Celia die, and should it depend on care? | Yes, at most once, chapter 6 only, from a hidden meter weighted by health policy and family care, with a small floor | personal-arc |

### Dictatorship files and the armed forces

| Question | Recommended default | Dossier |
|---|---|---|
| Should the files explode for a president who never engaged (the leak in N1)? | Yes | armed-forces-files |
| Is "truth without trials" (the compact) acceptable for Salgado without her resigning? | Loyalty -2, no resignation | armed-forces-files |
| Does the dictatorship memorial (a monument) belong in term 1? | No; term-2 item; N4 location variant is the term-1 image | armed-forces-files |

### Cartels and security

| Question | Recommended default | Dossier |
|---|---|---|
| Should "Watch them, and make it public" at 1.1 count as antagonising (war pressure)? | Yes, small (+1); only the arrests and the strike are large | cartels-security |
| Earliest war: canon says "not ch3". Is chapter 4 allowed? | Chapter 5 (February Y3) | cartels-security |
| Should the player be able to back the Tree against the Piranhas, too? | No in term 1; keep `cartel_backed` able to hold either value for term 2 | cartels-security |
| Should the assassination attempt be openly attributed to a cartel? | Never confirmed; at most one Kesht line when the intelligence services are funded | cartels-security |

### Foreign and regional

| Question | Recommended default | Dossier |
|---|---|---|
| Can Lara publicly endorse a candidate in Arenza's election, with the risk of backlash? | Yes, as an option in 5.2 with a visible warning from Aroun and a hidden backlash roll. | foreign-regional |
| The Federation-leaned ending label: GDD says "The Northern Partnership", the BIBLE forbids it. | Keep "Northern Partnership" for the regional bloc; rename the Federation outcome "The Southern Compact". | foreign-regional |
| Is Tarev eligible to join the Partnership in term one? | No accession in term one; Tarev cooperation (`tarev_stance = joint`, no closure) is enough to name it in the fragment. | foreign-regional |
| Does the Strait "concede" option count as submission for Solano? | No; it moves NF opinion instead, since Mondrath is not a great power. | foreign-regional |

### Nationalism and Tekoku

| Question | Recommended default | Dossier |
|---|---|---|
| Who carries Veldran purism, Solano or Daur? | Solano drifts by nf_line, Daur is the voice that pulls him; canon wins | nationalism-identity |
| Should the NF rally be allowed to end in violence or deaths? | No; keep to policing and stability | nationalism-identity |
| Does an independent or Mondrath-joined Tekoku keep Solano a candidate in what remains of Kunasai? | Yes, weakened (C4, -1 popularity) | nationalism-identity |

### Representation and the package

| Question | Recommended default | Dossier |
|---|---|---|
| Is a Senate seat change an OPP red line (immovable) or a strong objection? | Red line (OPP immovable on population or GDP) | representation-parties |
| Should the equal-state count be offered only after the impasse (5.2), not at 4.1? | Yes | representation-parties |
| Is merit appointment the CA's eighth package area, or an ordinary bill outside the package? | Inside the package as pec_service | representation-parties |
| Should the CP rural wing that leaves for the FFF also change its stance on the package? | No; it only changes later ordinary votes | representation-parties |

### Religion

| Question | Recommended default | Dossier |
|---|---|---|
| Who is Elom Durres? | A young Tabernacle televangelist Baal is grooming as the FFF's future face; term 1 only in N4, endorsement, epilogue; pastor-mandate is term-2 path seeded by `pastor_mandate_seeded` | religion |
| Where is the Holy Father's see? | Outside Kunasai, in no country already in the game; visit is a church event with light diplomatic weight | religion |
| Is the FFF's heartland Tapira, Mognagna, or both? | Both; endorsement pays Tapira first, pulpit tour adds Mognagna | religion |

### Labour and land

| Question | Recommended default | Dossier |
|---|---|---|
| The Coronel's name and face (canon §28 invites one respected Coronel) | One named Coronel in Mognagna's interior (author to name), no portrait required, voiced through his foreman. | labour-movements |
| Should a strike be able to fire twice in a term? | No. Once fired, it stays fired; the palliatives' expiry only matters for an averted strike. | labour-movements |
| Ibira's land thread: landless settlers or indigenous claim first? | The settlers' camp, with the council as the boundary voice; the indigenous territory arc stays with whoever owns Ibira. | labour-movements |

### Great Projects

| Question | Recommended default | Dossier |
|---|---|---|
| How should the third and fourth projects be selected: extra picks inside the two existing windows, or a third window? | Extra picks inside the 1.3 and 5.3 windows (B); no new calendar slot, money is the sacrifice | great-projects |
| Should consultation at Tauá give a smaller first scope (road and landing) rather than the yard? | Yes: slower but cleaner mine that reaches the full yard in round 2 | great-projects |
| Should the river keep canon's "most expensive" status now that the dam has moved to term 2? | Yes, about 72 FC in round 2 | great-projects |

### Education and technology

| Question | Recommended default | Dossier |
|---|---|---|
| Should the Ballistics Institute plus the Veldmoor exchange count as knowledge investment for the hub? | Yes, as the second path, so the defence-minded president can still reach the hub. | education-technology |
| Should Kaval be able to resign if Education is cut and the promise to restore it is broken? | Yes, at 7.2 only, replaced by an acting minister. | education-technology |
| Is the open-market stance allowed to end with a foreign brand's headquarters in Atiaiaba? | Yes, as the buy-abroad consequence; not a failure state: output up a little, Tekoku approval down, a sovereignty line. | education-technology |

## Part H. Count summary

### H1. NEW scenes per dossier

| Dossier | NEW scenes | Note |
|---|---|---|
| armed-forces-files | 4 |  |
| cartels-security | 5 | Two are crisis scenes (mutually exclusive) |
| corruption | 4 |  |
| economy-market | 6 | No locations given |
| economy-state | 4 |  |
| education-technology | 3 | One is a crisis scene; the Veldmoor decision is hosted in `term-mandate-education` |
| endings-reachability | 4 | Four used of "at most six"; NEW 5 and 6 are reserved for armed-forces and cartels |
| foreign-regional | 5 |  |
| great-powers-debt | 5 | The dossier's header says six; five scene blocks plus one news item are marked NEW |
| great-projects | 3 |  |
| labour-movements | 5 |  |
| nationalism-identity | 4 | The dossier says five, counting an epilogue block; four are scene files |
| pacing-quiet-government | 4 |  |
| personal-arc | 4 |  |
| religion | 4 | N5 is hosted in `term-mandate-education-late` and is not counted |
| representation-parties | 5 |  |
| Total | 69 |  |

### H2. NEW scenes per turn, before and after the Part E merges

"Before" counts each scene at the slot its dossier gives (earliest slot for crisis and floating scenes). "After" is this index's estimate of new scene files left if every high and medium cluster of Part E is adopted and nothing is moved; a scene hosted inside an existing scene counts 0. "Pacing budget" is the per-route allowance in `pacing-quiet-government.md`.

| Turn | Before | After (estimate) | Pacing budget | What remains |
|---|---|---|---|---|
| 1.1 | 0 | 0 | 0 |  |
| 1.2 | 0 | 0 | 0 |  |
| 1.3 | 0 | 0 | 0 |  |
| 2.1 | 0 | 0 | 0-1 |  |
| 2.2 | 1 | 1 | 0 | `personal-family-call` (0 if hosted in `p1-tamarin`) |
| 2.3 | 0 | 0 | 0 |  |
| 3.1 | 1 | 1 | 1 | `party-communion-therecio` |
| 3.2 | 3 | 1 | 1 | `term-cartel-truce` (or 0 if `p2-files` hosts it at 3.3); `term-port-productivity` into `p3-marco`; `party-nf-solano` to the 3.3 Atiaiaba trip |
| 3.3 | 1 | 1 | 1 | `party-ca-terms` |
| 4.1 | 3 | 0 | 0 | all three hosted or dissolved (4.1-a, 4.1-b, 4.1-c) |
| 4.2 | 5 | 2 | 1 | `power-pryce-return` as the Federation host; `diplomacy-veldmoor-academy` |
| 4.3 | 4 | 2 | 2 | `power-sadrah-port` as the Zharan host; `term-bench-after-avros` (crisis-gated) |
| 5.1 | 9 | 5 | 1 | four crisis scenes (`term-cartel-war`, `term-cartel-dominance`, `term-nf-rally`, `term-crisis-vigil`; at most one per turn) and the enacted-rule half of `term-constitution-commencement` |
| 5.2 | 4 | 2 | 1 | `term-dry-river` as the Ibira visit; `party-fff-donations` |
| 5.3 | 4 | 2 | 2 | `personal-celia-sunday` (with the day off); `diplomacy-mondrath-note` |
| 6.1 | 7 | 4 | 2 | `term-files-reckoning`; `term-project-site-second`; two crisis scenes (`term-senate-delegation`, `diplomacy-tarev-border` when there is no war) |
| 6.2 | 5 | 4 | 1 | `term-barracks-warning` (meter-driven); `personal-amanda-crossroads`; `party-fff-baal`; `party-opp-collects` |
| 6.3 | 5 | 4 | 2 | `party-nf-terms`; `term-project-works-second`; `personal-celia-farewell` (conditional); `term-strawberry-move` (crisis; 0 where `diplomacy-strawberry-terms` hosts it) |
| 7.1 | 6 | 4 | 2 | `term-record-review`; `term-case-lists`; `term-hub-intake`; one creditor / surplus scene |
| 7.2 | 6 | 3 | 3 | `term-families-close`; one late Katanaí labour scene; `region-mognagna-occupation` |
| 7.3 | 2 | 0 | 2 | `diplomacy-leiva` and `personal-marco-platform` hosted |
| 8.1 | 1 | 1 | 1 | `party-nf-endorsement` (0 if `term-forum` hosts it) |
| 8.2 | 1 | 0 | 0 | `term-other-lectern` hosted in `term-forum` |
| 8.3 | 1 | 0 | 0 | `term-last-afternoon-archive` hosted in `term-last-afternoon` |
| Total | 69 | 37 | about 26 |  |

After the merges, 2.2, 4.2, 5.1, 5.2, 6.1, 6.2, 6.3 and 7.1 are still above the pacing budget as file counts. On a single route the excess is smaller: crisis scenes are capped at one per turn under pacing's proposal, and several of the remaining scenes are gated on one economic line, one project or one earlier choice. The low-confidence clusters (2.2-a, 3.3-a, 5.2-c, 5.2-d, 7.2-c, 7.2-d) are not applied in the estimate; applying them removes up to four more.
