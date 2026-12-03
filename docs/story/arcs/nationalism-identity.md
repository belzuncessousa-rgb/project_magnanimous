# Arc audit: nationalism and identity

Read-only specialist report, branch `story/first-term-backbones`, 2026-11-30. Scope: National Front (Solano, Daur), Edgar Monsoon and the Kunasai Clarion, the IDEN axis, Tekoku (status, representation, separation, the presidential-count red line), the St. Veldra renaming, the indigenous movement, fear of Mondrath, sovereignty rhetoric, domestic bonds, and the armed forces where they carry the national story (Jaguars, dictatorship files).

## 1. Verdict

The arc is **not complete**. It has one strong backbone, the Tekoku statutory chain (Lessa → PEC → impasse → petition → status → assembly return → Senate → transition → epilogue). That chain works on every Tekoku route it covers and is tested (`tests/routes/tekoku.test.ts`). But the chain is reached **only through the representation impasse**. Foreign submission, Mondrath hostility, the renaming and neglect never feed it, although the GDD and canon §42 say they should.

The National Front as a political actor has **no scenes at all**. Solano is a name in briefings, three Year 1 readables and one Clarion headline. He then disappears from 4.3 (December Year 2) until he stands at the 8.2 forum lectern as a near-stranger. The Clarion publishes nothing after 4.3. `popularity.nf`, the election lever made for scenes, has no writer. IDEN stops moving after chapter 4: no scene from 4.1 to 8.3 touches it.

Stance by stance:
- **Ignoring** the arc mostly "works", because nothing happens.
- **Fighting it openly** has no counterpart in the story.
- **Borrowing its language** works only in the arithmetic: compass fit and NF loyalty drift. No person notices, and the promised cheaper domestic bonds do not exist.
- **Allying with the NF** has no channel at all.

The renaming resolves by dice and never reaches Tekoku or the NF. The dictatorship files reach an outcome only on the "release" branch. The indigenous movement exists only on the Ibira Great Project routes.

## 2. The arc today

| Slot | Scene / item | What happens | Flags and effects written | Read by |
|---|---|---|---|---|
| 1.1 | `p1-inauguration` | IDEN passage of the address | `address_iden` 1/2/3, ±2 IDEN | readables `r1-atiaiaba-*` (1.1), news `c1t1-dispatch-sovereign`, `p2-pryce` callback |
| 1.1 | `p1-panorama` `q-nf` (optional question) | Mertens and Livia introduce Solano's party | none | none |
| 1.2 | `p1-justice-briefing` | Rosa Delmar's petition on the dictatorship files | `files_petition` 1/2/3, armed_forces/voss loyalty | `p1-defense-jaguars`, `p2-files`, `term-archives` (only ==1) |
| 1.2 | `p1-defense-jaguars` | Disband / trim / keep the Jaguar Guard; Voss on the files | `jaguars_defunded/trimmed/kept`, `files_promise_voss`, FORCE/STRUCT | `jaguars_defunded`: palace incident, civilian-authority crisis, news, readable. `jaguars_trimmed` and `jaguars_kept`: **never read** |
| 1.2 | `p1-lessa-visit` | Lessa's representation motion; NF named among supporters | `reform_stance`, `lessa_met`, `decentralisation_seed` | `p2-reform-push`, `term-pec-vote` |
| 1.2 news | `c1t2-clarion-tekoku` / `-jaguars` | Clarion: "the North pays, the North is outvoted" | none | none |
| 1.3 news | `c1t3-clarion-gp1` | Solano denounces foreign engineers in Ibira | none | none |
| 2.2 readables | `i5-atiaiaba-rally`, `r5-nf-foreign` (IDEN ≤ −4) | Solano speaks at a Lessa rally; calls Lara "a president who apologises" | none | none |
| 3.1 readable | `i7-atiaiaba-protest` | "Count the North" march | reads `reform_result`, which is **no longer written** (only by the dead `p2-reform-vote`), so it always shows | none |
| 3.1–3.2 | `p2-pryce`, `p2-sadrah`, `p2-mondrath` | Sovereign answers to the Federation, Zharan and Mondrath | +1 IDEN, `nf opinion +1` each; `pryce_tone`, `mondrath_reply` | `submission()` in election.ts, Mondrath crises |
| 3.3 | `p3-strawberry` | Tariff / research / open market | `strawberry_*`, ±IDEN, approval Tekoku | `diplomacy-strawberry-terms`, `term-project-second` |
| 3.3 | `p2-files` | Study / statement / shelve | `files_study`, `files_statement`, `files_shelved` | `files_study` → archive chain; `files_statement`, `files_shelved`: **read only inside the scene** |
| 4.1 | `p2-reform-push`, `term-pec-draft`, `term-pec-vote` | Government position; package; equal-state presidential count (gated) | `pec_*`, `pec_electoral_proposed`, `vote.term_pec`, `vote.term_lessa`, `nf opinion -1` | NF red line on the count: `politics.ts:141`; `impasse` crisis |
| 4.x | `p3-crisis-impasse` (crisis `impasse`, meter includes `-opinion.nf`) | Lessa's bloc blocks Congress; one line: "Solano speaks at most of them" | `impasse_outcome` (**never read**), `crisis_impasse`, `reform_second_vote` | `crisis_impasse` gates the petition and status scenes |
| 4.2–4.3 news | `c3t1-clarion-generals`, `c3t2-clarion-impasse`, `c3t3-clarion-year` | The Clarion's last headlines | none | none |
| 4.3 | `party-veldra-envelopes` (only if Livia's civic pilot or rules) | Lara's position on renaming St. Veldra | `veldra_name_position`, `veldra_statement_published` | `term-story.ts` roll (±0.1) |
| 5.1 | `term-archives` / `institution-archive-search` | Answer to Delmar; authorize the search | `archive_reply` (**never read**), `archive_search_requested` | `institution-archive-reply` |
| 5.1 | `region-tekoku-representation-petition` | needs `crisis_impasse` and approval@tekoku ≤ 20 | `tekoku_representation_answer` | `term-story` board suspension, `region-tekoku-status` |
| 5.2 | `institution-archive-reply` | Open the two cleared military registers? | `archive_military_release_ordered` / `_held` (**_held never read**), `archive_search_reply` (**never read**) | `term-story`: registers open and Voss resigns next turn; epilogue |
| 5.2 | `term-tekoku` | Registry queue (services, not identity) | `tekoku_intake`, CoL Tekoku +2 | `term-tekoku-results` |
| 5.x | `term-story` roll | St. Veldra council decides by `storyRoll` | `veldra_council_result`, `veldra_name_*` | `party-veldra-record`, `term-public-record` (8.1). **No effect on Tekoku, the NF, IDEN or Mondrath** |
| 6.1 | `region-tekoku-status` | Powers / services / reject / separation (gated) | `tekoku_status_talks` | `term-story` assembly return (7.x) |
| 6.2 | `region-tekoku-library` | Veldran festival 7 FC / museum 12 FC / hold | `tekoku_heritage` | `library-report`, `campaign-tekoku`, epilogue. **No identity effect** |
| 7.1 | `region-tekoku-office-notice`, `region-tekoku-transition` | Senate votes on settlement, independence or union with Mondrath | `tekoku_status_notice`, `tekoku_external_jurisdiction`, `tekoku_federal_settlement_effective` | campaign, election, epilogue |
| 7.1 | `term-tekoku-results` | Registry follow-up | `tekoku_notice` (**never read**) | none |
| 8.2 | `term-forum` | Solano's only spoken line in the term: who has authority in Tekoku | `forum_authority` (**never read**) | none |
| 8.2 | `term-campaign-tekoku` | Residents ask about desks and heritage | `campaign.tekoku` | election |
| 8.3 | `term-election` / `election.ts` | Solano is scored on the NF compass + `popularity.nf` (**no writer**) + a tilt for low living conditions and submission (cap 4) | `election_winner` | epilogue: one line if Solano wins |
| 8.3 | `term-epilogue` | Tekoku outcome lines, heritage, military registers | none | none |

Two other links exist but are unused. Darian Kesht (Intelligence) is an NF member in the cabinet, and no scene uses him as an NF channel. The NF actor's loyalty drifts toward its base value minus the compass penalty (`src/core/turn.ts:146`), so Lara's IDEN does move the NF, but silently.

## 3. Canon and author constraints that apply

- **Four directions on identity, without prejudice**: Kunasaian nationalism, Veldran purism, progressive cosmopolitanism, inclusive patriotism. Nationalism and Veldran supremacy are distinct; separate narrative flags are a proposal. `docs/story/NARRATIVE-CANON.md` §02–03 "Identity and ethnic composition".
- **The NF** is officially Kunasaian nationalist and not initially supremacist. NPC Solano drifts toward Veldran purism. The NF is a possible inclusive-nationalist alternative for Lara. NARRATIVE-CANON, the party list ("NF (National Front)").
- **Solano** is one of two principal rivals, can cooperate on specific issues, and can win. NARRATIVE-CANON, the opening-election section.
- **Presidential count**: NF opposition to the equal-state presidential count is a proposed red line. NARRATIVE-CANON, "Working scope for seven provision areas".
- **Tekoku separatism**: preserve the GDD; independence is possible in term one. NARRATIVE-CANON §26. §27 "The Veldran question" keeps Tekoku and Mondrath independent but interacting. §41 covers Mondrath's conditional support. §42 "Strait alternatives and Tekoku's separatism threshold" says separatism is hard to trigger, comes from sustained neglect and rejected grievances, and can be offset by investment without nationalist demands.
- **Armed forces** are not aligned with Solano. Their priorities include protecting themselves on the dictatorship-era files. NARRATIVE-CANON, armed-forces section. A deceptive alternative to genuine archive disclosure is a canon example of a gated choice (canon line 16).
- **Indigenous rights** are folded into the three Ibira strands, not a fourth large arc. NARRATIVE-CANON, Ibira and indigenous sections.
- **Domestic bonds** should be cheaper the more nationalist the government ("rare upside of nationalism"). `docs/DECISIONS.md`, "Debt (topic 2 — closed)".
- **The renaming**: support, oppose or stay out, with wide ripples (Tekoku's Veldran community, a Mondrath statement, NF activation). `docs/gdd/03-world/3.1-kunasai-regions-and-history/ibicui.md`, "The St. Veldra name question".
- **Separatism trigger in the GDD**: (submission to the Federation or Zharan, or an enraged Mondrath) and (Tekoku underinvestment or low CoL). The NF red line is any international submission or IDEN < −4. `nf-national-front.md`, "Arcs involving NF" and "Cabinet & Coalition".
- **Veldran festivals versus museums**: festivals deepen irredentism; museums add a little education. `tekoku.md`, "Arcs involving Tekoku".
- **Author rules from the brief**: no numbers in player text; locked options hidden; reuse over new chains; crises come from hidden meters; refusal, failure and deferral need a way forward.

## 4. Gaps and defects, ranked

1. **The NF and Solano have no scene.** There is no seed meeting, no confrontation and no offer. The "ally" and "fight" stances have no input, and Solano arrives at 8.2 as a stranger. (Missing beat on every stance.)
2. **Separatism has a single trigger: the representation impasse.** `region-tekoku-representation-petition` and `region-tekoku-status` both require `flag.crisis_impasse`. A president who submits to Zharan, provokes Mondrath and starves Tekoku, but happens to pass an equal-seat package, can never see Tekoku move. This contradicts the NF GDD trigger and canon §42.
3. **The election lever `popularity.nf` has no writer** (`src/game/election.ts:191`). The NF red line "any international submission" is not implemented: `submission()` only tilts Solano's vote, it never moves NF loyalty. `coalitionCount` ignores the NF, so an NF alliance could never count as breadth.
4. **IDEN is frozen after chapter 4.** The last writers are the 3.x diplomacy scenes, `p3-strawberry` and the `border_staff` initiative. Borrowing nationalist language late in the term is invisible to the compass.
5. **Domestic bonds are not implemented.** There is no bond option in `term-debt` (2.3), `fiscal-payment-date` (6.1) or `diplomacy-financing-request` (3.2), and no domestic tranche in `src/game/debt.ts` / `TUNING.debt`.
6. **The St. Veldra renaming is a dice roll with no ripple.**
   - The `term-story.ts` roll decides the outcome.
   - Lara's stance moves the roll by ±0.1, and only when her statement is published.
   - There is no effect on Tekoku approval, the NF, IDEN or Mondrath.
   - The debate exists only if Livia's civic pilot ran.
   - The outcome is read at 8.1 (`term-public-record`), not in the epilogue.
7. **The Veldran heritage choice (6.2) has no identity consequence.** A festival and a museum differ only in cost and in the follow-up line. The GDD distinction (irredentism versus education) is lost, and there is no inclusive option.
8. **The Clarion goes silent after 4.3.** Monsoon (`characters.json`) never appears in person. Chapters 5–8 have no news at all, so the nationalist press cannot carry the arc to the campaign.
9. **The dictatorship files.**
   - The release branch has no reaction: no armed-forces opinion, no Tekoku intellectual approval, no NF or Clarion response. Only Voss's resignation and an epilogue line.
   - `archive_military_release_held`, `archive_reply` and `archive_search_reply` are dead.
   - The `files_statement`, `files_shelved` and `files_petition 2/3` routes get no later beat or epilogue read.
10. **Indigenous movement.** It appears only when Great Project 1 or 5 is chosen (`p2-site-taua`, `region-ibira-landing`, `region-ibira-visitors`). There is no faction actor, and no outcome or epilogue on other routes. Daur's "internal blame" line (Ibira, Ondarans) never surfaces.
11. **Nationalism and purism are not separated.** No flag records whether the NF ends the term as a Kunasaian-patriot party or a Veldran one, so the canon fork has no carrier. There is also a canon contradiction to resolve: the GDD gives purism to **Daur** ("internal blame") and the outward-blame line to Solano, while NARRATIVE-CANON says NPC **Solano** drifts toward Veldran purism.
12. **Dead flags and reads**:
    - Written and never read: `jaguars_trimmed`, `jaguars_kept`, `impasse_outcome`, `tekoku_notice`, `forum_authority`, `archive_reply`, `archive_search_reply`, `archive_military_release_held`.
    - Read and no longer written: `reform_result` (readable `i7-atiaiaba-protest`) and `popularity.nf`.
    - `p2-reform-vote` is unreachable: chapter 2 frontmatter, but it needs `seen_reform_push` from 4.1.
13. **A minor-looking choice that dominates.** The `p3-crisis-impasse` option "Offer a constitutional commission" (2 IPI) adds Tekoku stability, keeps Tekoku approval and has no downside read later. It reliably keeps Tekoku out of the separation gate (approval ≤ 20) at almost no cost, compared with the other options.
14. **One-chapter windows.** The Tekoku scenes are unlisted encounters that only show in their own chapter (`src/game/game.ts:97`). If the player does not open `region-tekoku-status` during chapter 6, `tekoku_status_talks` stays unset and the assembly-return branch never runs, so the arc ends silently. Treat skipping as "services" explicitly (see §5, change C4).

## 5. Proposed skeleton

Five new scenes, one new crisis meter, seven changes to existing scenes or code, and news. Two new flags carry the arc:

- `nf_channel`: `open` / `tekoku` / `refused`. Unset means ignored.
- `nf_course`: a number. Positive means a Kunasaian-patriot NF; negative means a Veldran-purist NF. Every writer below nudges it, and `term-story` reads it once at 7.3 into `nf_line` = `patriot` / `veldran` / `split`.

### N1 — NEW `party-nf-solano` "The Man Who Nearly Won"
- **Slot**: 3.2 (July, Year 2), an unlisted encounter in chapter 3 from turn 2. `when: "true"`.
- **Location and cast**: Atiaiaba, NF regional office. Solano, Daur, and Kesht as go-between (he set up the meeting).
- **What it shows**: Solano reads Lara's foreign record back to her: Pryce, Sadrah, Mondrath, the Fund. Daur interrupts with the Tekoku-pays and Ibira-drags line; Solano does not correct him in front of her. Seeds the patriot/purist fork and fear of Mondrath. Solano wants Mondrath kept at arm's length; Daur's people say Mondrath "understands us".
- **Tone**: courteous, competitive, two men who disagree with each other in front of a third party.
- **Choices**:
  1. **Work together on sovereignty matters.** `nf_channel = open`. NF loyalty small up. IDEN small up. `nf_course` +1. Livia small down.
  2. **Common ground only on Tekoku's ports and services.** `nf_channel = tekoku`, `nf_course` +1, no compass change.
  3. **Tell him plainly you will oppose him in every state.** `nf_channel = refused`. NF loyalty −1, `popularity.nf` +1 (he gets his enemy), Ibicuí approval small up.
  4. *Shown if IDEN ≤ −3:* **Answer the "apologises" charge in public.** Same flags as 3, plus `nf_public_rebuttal = true`; the Clarion reads it in 4.x.
- **Later consumers**: N3, N5, C5, Clarion news, `nf_line`.
- **If skipped**: `nf_channel` stays unset. The NF reads Lara through her compass only, and Solano gets one Clarion headline ("she would not even receive us").

### N2 — NEW crisis `nf_mobilization` + scene `term-nf-rally` "Count the North" (replaces the dead readable `i7`)
- **Meter** (`content/crises.json`), threshold about 6, from chapter 4:
  - `submission()` degree × 0.8;
  - `20 − approval@tekoku` × 0.15;
  - `flag.veldra_name_effective` +2;
  - `relation.mondrath ≤ −5` +1.5 (fear) **or** `flag.strawberry_open` +1;
  - `flag.tekoku_heritage == 'held'` +0.5;
  - `nf_channel == 'refused'` +1;
  - `-opinion.nf` × 0.2;
  - Tekoku investment: `project*_awarded == 2` or the port alternative, −2;
  - `flag.nf_pact` −3.
- **Scene**: chapter 5 or 6 (fires when full). Atiaiaba cathedral square. Solano at the microphone, Monsoon's camera crew, a Lessa staffer, a counter-group of Ondaran-descended workers. What Solano shouts depends on `nf_course`: sovereignty and jobs if positive; Veldran heritage and "the South eats our taxes" if negative.
- **Tone**: loud outside, quiet inside the car.
- **Choices**:
  1. **Go and answer the grievance in person** (needs a Tekoku commitment). 6 FC to a regional fund. Tekoku approval medium up, `nf_course` +1, `popularity.nf` −1.
  2. **Give a national speech on a country of many origins.** IDEN small down, Ibicuí/Ibira approval small up, Tekoku approval small down, `nf_course` −1 (Daur's wing wins the argument), `popularity.nf` +1.
  3. **Police the rally firmly.** FORCE small up, Tekoku stability −medium, `popularity.nf` +1, `path_harden`.
  4. **Let it pass.** No effect beyond the meter.
- **Writes**: `crisis_nf_mobilization`, `nf_rally_response`.
- **Consumers**: C1 (second gate to separatism), Clarion news, `nf_line`, campaign-tekoku lines.
- **If it never fires**: the NF stays a parliamentary party, which is the correct quiet outcome.

### C1 — CHANGE `region-tekoku-representation-petition` (5.1) and `region-tekoku-status` (6.1)
- `when`: replace `flag.crisis_impasse` with `(flag.crisis_impasse || flag.crisis_nf_mobilization)`. Keep the approval gates.
- Add an opening line in each, conditioned on the source: the motion's sponsors for the impasse; the rally and foreign record for mobilization.
- `region-tekoku-status`: when the separation option is shown and `relation.mondrath ≤ −6`, the governor mentions a Mondrath consulate offer. Reads only; the union logic in `term-story` already exists.
- **If skipped**: see C4.

### C2 — CHANGE `region-tekoku-library` (6.2)
- Festival: + Tekoku approval small, `cultural_power +1`, `nf_course −1` (irredentism).
- Museum: + Tekoku education small (half a point, one-off), `cultural_power +1`, no irredentism.
- New option, shown if `done.party-nf-solano || done.term-nf-rally || compass.IDEN >= 2`: **A national-history room: Veldran, Ondaran and indigenous collections, lent to schools in every state.** 14 FC. Tekoku approval small up, Ibira and Mognagna approval small up, `nf_course +1`, `tekoku_heritage = national`.
- Library report and epilogue: add a line for `national`.
- **If skipped** (`held`): +0.5 on the mobilization meter.

### C3 — CHANGE `party-veldra-envelopes` (4.3) and the `term-story` Veldra roll
- `when`: also open the debate if `flag.crisis_nf_mobilization || compass.IDEN <= -3`.
- On `veldra_name_effective`: Tekoku approval −small, `popularity.nf +1`, `nf_course −1`, and a Mondrath statement if Mondrath is hostile (relation −1, small).
- On `failed`: Ibicuí approval −small among the progressive core.
- Lara's published stance: support −1 IDEN, oppose +1 IDEN. Raise its influence on the roll from ±0.1 to ±0.2, so the public position matters.
- Add an epilogue line for the name.
- **If Lara stays out** (`local`): the roll decides, as now. Valid.

### C4 — CHANGE `src/game/term-story.ts`: close the skip routes
- **Chapter 7, status scene not played**: if `region-tekoku-status` was available but not played, set `tekoku_status_talks = 'services'` (the governor goes home without an answer). If the "sustained" gate holds, treat it as `rejected` instead, so ignoring has a consequence.
- **At 7.3, compute `nf_line`**: `nf_course ≥ 2` gives `patriot`, `≤ −2` gives `veldran`, otherwise `split`.
- **At 8.1, write `popularity.nf` once**:
  - patriot +1 and veldran +2 (purism mobilizes the base but caps the reach; see balance);
  - plus −1 if `tekoku_external_jurisdiction` (the NF lost its heartland);
  - plus −1 if `nf_pact` (the base reads it as collusion).

### N3 — NEW `party-nf-terms` "Daur's List"
- **Slot**: 6.3 (December, Year 3), unlisted.
- `when: "(flag.nf_channel == 'open' || flag.nf_channel == 'tekoku') && opinion.nf >= 0 && !flag.tekoku_external_jurisdiction"`.
- **Location and cast**: the palace. Daur with a typed list; Solano absent on purpose; Mertens dry about it.
- **What it shows**: what an alliance with the NF costs. The NF offers its 12 seats in the Senate for the rest of the term and a softer Solano campaign. Daur's list mixes clauses that are reasonable and clauses that are not.
- **Tone**: transactional, uncomfortable.
- **Choices** (one item buys the pact):
  1. **Tekoku port capacity and the strait alternative** (canon §42). FC cost explicit (large). `nf_pact = tekoku`, `nf_course +1`.
  2. **Defense budget and the Guard restored** (shown if `jaguars_defunded`). FORCE up, armed forces up. `nf_pact = defense`.
  3. **The NF chooses the history curriculum** (Education is their coveted ministry). IDEN up medium, `nf_course −1`, Ibira and Mognagna approval small down, Amanda loyalty down. `nf_pact = curriculum`.
  4. **Decline.** `nf_pact` unset, `nf_channel = declined`.
- **Effects of a pact**:
  - add `f.nf_pact` to `coalitionCount`;
  - Tekoku approval +medium;
  - `-3` on the mobilization meter;
  - CP or CV loyalty small down, by the item taken;
  - nf loyalty +2.
- **Consumers**: `coalitionCount`, C4, N5, the PEC (if still pending), the epilogue.
- **If skipped or declined**: nothing breaks; the NF stays in opposition.

### C5 — CHANGE `fiscal-payment-date` (6.1): the domestic bond
- New option, shown if `compass.IDEN >= 1 || flag.nf_pact || flag.strawberry_protected`: **Sell a national savings bond for the next Fund instalments.** It shows the explicit sum raised and the coupon; money is allowed in player text.
- `debt.ts` needs a second tranche, `flags.domestic_bond` with a balance. Its rate is `TUNING.debt.interestRatePerTurn − bondDiscount × clamp(IDEN, 0, 6)/6` (proposal: `bondDiscount = 0.012`).
- It also counts −1 in `submission()`.
- Fontes explains in the scene why patriots buy at a lower rate. He gives no numbers beyond the coupon.
- **Epilogue**: Fontes line on who holds the bonds.
- **If skipped**: the current options stand.

### C6 — CHANGE `institution-archive-reply` (5.2), `p2-files` follow-ups and the epilogue
Release branch (registers opened):
- armed forces −medium;
- Tekoku and Ibicuí approval small up (Tekoku resents the dictatorship, GDD);
- NF loyalty −1;
- `nf_course +1`: Solano distances himself from the regime, Daur does not;
- a Clarion headline in 6.x.

Held branch:
- Voss +1;
- reads `archive_military_release_held` in the epilogue: Delmar still waiting, with a named reading-room date that never came.

New gated option, per canon line 16, shown if `flag.informants == 2 && loyalty.kesht >= 2 && loyalty.voss >= 1`: **Let Kesht prepare a curated release.**
- `archive_curated = true`;
- armed forces neutral;
- `corruption +1`;
- an exposure hook for the corruption arc;
- epilogue line.

Epilogue lines also for `files_shelved` / `files_statement` (Rosa Delmar's letter in the handover). Read `jaguars_trimmed` and `jaguars_kept` in the palace-incident text, or drop them.

### N4 — Clarion news, chapters 5–8 (news, not scenes)
- Six to eight `clarion` items for 5.1, 5.3, 6.1, 6.3, 7.1, 7.3, 8.1 and 8.2.
- Conditioned on `nf_line`, `nf_rally_response`, `submission`, `veldra_name_effective`, `archive_military_registers_open`, `tekoku_status_talks`, `nf_pact` and `domestic_bond`.
- THE WATCHMAN reads the list he promised in `c3t3-clarion-year`. This is the cheapest way to keep Solano present.

### N5 — NEW `party-nf-endorsement` "The Other Lectern"
- **Slot**: 8.1, unlisted, `when: "flag.campaign_active || flag.nomination_approved"` (after `term-nomination`).
- **Location and cast**: a television studio green room. Solano and Monsoon. Lara meets him before the forum.
- **What it shows**: Solano's campaign line, set by `nf_line`. Patriot: "you took my words; let's see if you meant them". Veldran: Atiaiaba first. If `tekoku_external_jurisdiction`: a man campaigning for a country that lost his own state.
- **Tone**: the first and last real conversation between the rivals.
- **Choices**:
  1. **Ask him to keep Tekoku's future out of the campaign.** Shown if `nf_pact` or `nf_channel == 'open'`. `popularity.nf −1`, `campaign.tekoku +1`.
  2. **Promise to beat him on his own ground.** `campaign.tekoku +2`, `popularity.nf +1`.
  3. **Say nothing; shake hands for the cameras.**
- **Consumer**: `term-forum`. Give Solano a second line, varied by `nf_line`. Read `forum_authority` there or drop it.
- **If skipped**: the forum as today.

### N6 — NEW epilogue block in `term-epilogue`: "The Front after the term"
Not a new file; a block of `[if:]` lines:
- `nf_line` patriot: the NF keeps sovereignty talk inside the republic; Solano positions for a second run.
- `nf_line` veldran: a purist NF, Tekoku chapters drilling, Ibira's council filing complaints.
- `nf_pact`: Daur in a ministry corridor.
- Solano winner: an inauguration reading drawn from `nf_line`.
- Tekoku transferred: the NF splits between a Tekokuan party and a rump.
- Indigenous line: reads `ibira_landing`, `taua_*`, or the national-history room. Otherwise: "the council's letters still go to the old address".

## 6. Balance notes

- **IDEN**: per-choice moves stay small (±1). New writers from chapter 4 on: N1, N2, C2, C3, N3. A borrowing president should reach about +3 to +4 by the election; a fighting one about −4. Tekoku's relevance on IDEN is 1.0, so a 4-point IDEN shift changes Tekoku compass fit by several points. Check this with `CALIBRATE=1`.
- **`popularity.nf`**: keep it within −2…+3. With `ELECTION_TUNING.popularity = 1.5`, that is −3…+4.5 points per state, comparable to `tiltCap 4`. Solano should win only on routes with low CoL, submission or a purist mobilization. Calibrate in `tests/routes/election-calibration.test.ts`.
- **Solano tilt**: raise `tiltForeign` from 0.5 to 0.7 once NF loyalty also reacts to submission. Otherwise leave it.
- **NF red line**: in the `nf_mobilization` meter, or as a per-turn loyalty push of −0.5 per submission degree. Avoid a hard coalition break; the NF is in opposition anyway.
- **`coalitionCount`**: add `f.nf_pact`. The cap stays at 3, so this is a breadth path, not a bonus stack.
- **Separatism**: keep the existing gates (Tekoku approval ≤ 20 and stability ≤ 70 or board suspended). Mobilization only opens a second door. The tests in `tekoku.test.ts` need one more route: mobilization without impasse.
- **Domestic bond**: `TUNING.debt.bondDiscount ≈ 0.012` per turn at full IDEN, and a maximum issue of about 20% of the balance. That is a modest saving, not a debt escape.
- **Crisis meters**: `impasse` keeps its `-opinion.nf × 0.3` term. `nf_mobilization` is new, as above.
- **Epilogue**: lines from N6, C2, C3, C5 and C6.

## 7. Cross-arc dependencies

- **Great powers and debt**: `submission()` is the shared input. I need the Fund and bond hook (C5) in `fiscal-payment-date`. I hand them `domestic_bond` as a −1 submission degree.
- **Regional foreign politics (Mondrath, Arenza)**: `relation.mondrath` and `military.mondrath` feed the mobilization meter and the union branch. Ask for a Mondrath statement line on the renaming (C3). The Arenza bloc counts as non-submission; no NF reaction needed.
- **Corruption**: the curated archive release (C6) adds `corruption +1` and needs an exposure path in their chain. Kesht's informants (`informants == 2`) gate it.
- **Cartels and security / Ibira**: the indigenous outcome lives in their Ibira strands (`p2-site-taua`, `region-ibira-landing`). I hand them the epilogue line and Daur's "internal blame" rhetoric as a pressure source on the Ibira council. I need nothing mechanical.
- **Education and technology**: Strawberry (`strawberry_open` feeds the meter) and the curriculum item in N3 (Amanda / Education). Also the brain-drain lever in the GDD's three-lever note (heritage policy can push Tekoku toward the NF).
- **Great Projects**: the Tekoku hub (project 2) and the port alternative reduce the mobilization meter. The `project*_awarded == 2` read is needed.
- **Religion**: none required. The NF's RELIG +4 is weak; no FFF link proposed.
- **Market / state-led economy paths**: N3 item 1 and C5 interact with spending room. A state-led route makes the NF's WELF +6 a natural partner; nothing extra needed.
- **Representation (PEC; owner unclear, likely great powers or an orchestrator item)**: keep the NF red line (`politics.ts:141`) as is.

## 8. Open questions for the author

1. **Who carries Veldran purism, Solano or Daur?** The GDD gives it to Daur; canon says NPC Solano drifts there. *Default*: Solano drifts by `nf_line`, and Daur is the voice that pulls him; canon wins.
2. **Can Lara take an NF nomination?** There is a CV and a CP door, but no NF door. *Default*: no. The NF alliance is a governing pact (N3), not a candidacy; Solano always stands.
3. **Should the National Front's rally be allowed to end in violence or deaths?** *Default*: no. Keep it to policing and stability, consistent with canon's no-open-war boundary and the quiet-government rule.
4. **Does an independent or Mondrath-joined Tekoku keep Solano a candidate in what remains of Kunasai?** The test assumes yes. *Default*: yes, weakened (C4, −1 popularity).

## Review of merged proposal, draft 1

Reviewed against `_MERGED-PROPOSAL.md` (draft 1) and the repo on `story/first-term-backbones`, 2026-11-30.

### Verdict: damaged, repairable without new scenes

The scene placement keeps the arc. N1 is at 3.3, the mobilization crisis can fire from 5.1, N3 is at 6.3, N5 sits in the 8.2 green room, the ambient news runs to 8.2, and the epilogue has a line for every arc. Two things damage it. First, the author's decisions in section 0 items 3 and 4 turn the National Front against Lessa's motion, but the repo, the merge and my own dossier still treat the NF as one of its sponsors. Second, the separatism gate is still tied to the seat impasse, which is now Ibicuí's fight, not Tekoku's. The ignore stance therefore breaks: a president who never touches Tekoku's money or autonomy sees no Tekoku movement at all, unless the impasse happens to fire for reasons that have nothing to do with Tekoku.

### 1. Section 0 reverses the NF's position (the main damage)

With populations unchanged, `content/world.json` gives Tekoku 18.9% of output and 17.9% of population.

| Rule | Tekoku's weight |
|---|---|
| Today's Senate (equal seats) | 20 seats |
| Seats by GDP (Lessa's motion) | 19 seats, down |
| Seats by population (4.1 substitute) | 18 seats, down |
| Presidential count today | 17.9% |
| One vote per state | 20%, up |

Under the red line in section 0 ("any text that lowers Tekoku's weight"), the NF therefore:
- **opposes** both seat motions;
- **favours** one vote per state;
- **wants** revenue retention and state authority.

The repo says the opposite in several places:
- `src/game/politics.ts:141`: `immovableParties` returns `['opp', 'nf']` for the presidential count. Section 3 needs `['opp', 'cp', 'ca']`. This reverses the line "NF red line on the count kept as is" (`_PROPOSAL-INDEX.md` line 469, from my dossier), which is now wrong.
- `content/bills.json`, `term_pec`, NF: the bonus requires `!pec_electoral_proposed`. Invert it. Add a bonus for `pec_finance == retention`, and a red line on `pec_representation` set to `population` or `output`.
- `term_lessa` and `term_lessa_return`: NF is at `+0.7`. It should be a red line against the motion.
- `tekoku_federal_settlement`: NF +0.4. This one is fine.
- Text that names the NF as a sponsor of the motion:
  - `p1-lessa-visit.md:99`;
  - `p2-reform-push.md:19` and `:30` (absorbed into `term-pec-draft`);
  - `p3-crisis-impasse.md:25` and `:29`;
  - `term-pec-draft.md:43` ("The National Front still opposes changing the presidential count");
  - readables `i2-atiaiaba-signatures`, `i5-atiaiaba-rally`, `i7-atiaiaba-protest`;
  - news `c2t2-clarion-tekoku` ("The North has signed the Lessa motion").
  
  New line for all of them: the NF campaigns for "Tekoku keeps what Tekoku earns" and against "Ibicuí's Senate". `c1t2-clarion-tekoku` ("the North pays") survives with one sentence changed.
- **Impasse meter** (`crises.json` `impasse`): drop `-opinion.nf ×0.3` and `20 − approval@tekoku ×0.15`. The obstructing bloc is now Ibicuí's, so use `approval@ibicui` instead.

### 2. The separatism gate (C1) must follow the grievance

The petition and status scenes should open on `flag.crisis_nf_mobilization` alone, with the existing approval gates. The impasse should no longer open them, unless a seat schedule that lowers Tekoku was enacted (`constitution.representation` set to `population` or `output`); then keep it as a second trigger.

Add these terms to the `nf_mobilization` meter:
- after 4.1, a package enacted without `retention` and without state authority, or no package at all: +2.5;
- `constitution.finance == 'retention'` or `constitution.authority == 'state'`: −3 (this replaces the impasse's −3);
- a seat schedule that lowers Tekoku in force: +1.5.

The petition text changes from "representation and joint appointments" to revenue and authority; the status scene's "powers" option already fits. Rewrite the `tests/routes/tekoku.test.ts` routes, which are built on the impasse, so that they start from the package's finance and authority result. With these terms, every stance reaches Tekoku:
- ignoring it fills the meter;
- concessions drain it;
- the NF pact drains it.

### 3. Smaller conflicts

- **The curriculum before the pact.** Kaval answers the NF curriculum ask at 6.2, a turn before `party-nf-terms` (6.3). Fix: `party-nf-terms` reads the 6.2 answer. If the NF already got the curriculum, that item is shown as already settled and counts as the pact. If Kaval refused it, the item is hidden.
- **The bond gate.** The bond is now decided at 5.1, but my gate read `nf_pact` (6.3). Replace it with `nf_channel == 'open'`. The rate stays a function of IDEN at issue. The 15% share in the great-powers dossier and my 20% are to be settled in the economy pass; either works. The flag is `debt_bonds`, as in section 4.
- **Paying for the pact.** `party-nf-terms` comes after the final allocation (6.2). The Tekoku port item must be an explicit cash cost in the scene (as `term-tekoku` costs 8 FC), not allocation room. Confirm that the shared `allocationRoom` does not forbid scene cash costs.
- **The invitation before the meeting.** Kesht passes on Daur's invitation inside `p2-files` at 3.3, and N1 is in the same turn. Keep `party-nf-solano` at `when: "true"`. Kesht's item reads `!done.party-nf-solano`, so the order is free.
- **Solano when N1 is skipped.** He has no spoken scene from 3.3 to 8.2 unless the mobilization crisis fires; Lucas gets `party-capital-chairs` at 5.3. Smallest fix: in `term-record-review` (7.1) or Livia's five-state read (8.1), name Solano wherever `record.main_rival.<region> == 'solano'`. No new scene.
- **The files.** I accept `armed-forces-files` as owner of the files outcome. Keep `nf_course +1` on `files_outcome == 'opened'`, beside their NF −small. The two do not conflict: Solano distances himself from the regime while his party resents the release.
- **The 4.1 drafting meeting.** Mertens speaks for the NF there. Its asks should be retention, state authority and emergency decrees, plus its red line on seat changes (canon names "NF executive/military powers").

### 4. Nothing wrong about my proposal beyond the items above

Section 4 renames `domestic_bond` to `debt_bonds` and `archive_curated` to `files_outcome = curated`. Both are accepted. `nf_course`, `nf_line`, `nf_channel` and `nf_pact` are unaffected.

## Review round 2 (skeleton at cd6f6fa, 1 December)

Verdict: **satisfied with the listed fixes.** The chain now runs from the 3.2 meeting to the epilogue on every stance. These four gaps remain.

1. **`nf_course` is written and never read.** It is written by `party-nf-solano`, `term-nf-rally` and `party-nf-terms`. No `nf_line` is computed, and the green room, the forum, `term-other-lectern` and the epilogue all ignore it. This flag was meant to carry canon's patriot-versus-Veldran-purist fork, which today exists only as dialogue. Smallest fix:
   - `term-story` derives `nf_line` once at 8.1;
   - the forum's `opening` gives Solano one line by `nf_line`;
   - the epilogue's Front block gets two lines: "a Front that talks about the powers" or "a Front that talks about the South".
2. **`nf_meeting_missed` is read and never written.** `term-nf-rally` reads it. Write it at the end of 3.3 when Kesht passed on the invitation (`p2-files` `invitation` section) and `!done.party-nf-solano`. That also makes the meter's never-met term readable to the player in a person's mouth (Kesht).
3. **The refusal's forum charge is wrong.** `rival.solano.charge = order` is written by the refusal at 3.2, but its forum line is about police at his meetings. That only fits `nf_rally_response == 'policed'`. Fix: the refusal writes a new value, `refused`, with a forum line about saying it to his face. Only policing writes `order`.
4. **`party-nf-terms`'s "leave the page with Caio" has no next scene.** Daur promises "the same page in March", but the scene's window closes with chapter 6. Either widen it to 7.1 when `nf_channel` is still `open` or `tekoku`, or make the option set `nf_channel = declined` with Daur's line changed.

Ordering on the mobilization meter (never met +2.5, refused +1): the order is right in principle, but the gap is too wide. Refusing Solano to his face is the more provocative act, yet it leaves the square further away than staying silent, and it already pays out through `popularity.nf` and the forum charge. Recommend refused **+2**, and keep never met at +2.5. Fighting openly then costs about as much as ignoring, and talking to him stays the only cheap path, which is the point. Signal it at 0.6 through Kesht (fix 2).

Solano's presence, without counting the news:
- the panorama (1.1);
- the 3.2 meeting;
- Kesht's report (3.3);
- the rally (crisis only);
- the reading room (7.2, files opened or compact only);
- the green room and forum (8.2);
- the other lectern (8.2, main rival only);
- the election-night call.

A quiet player who skips the meeting meets him in person only at 8.2 if the rally never fires. With the +2.5 the rally usually fires, so that is acceptable.

**Personal-detail check**: two lines go beyond politics and should be marked for the author:
- `party-nf-solano` "He is taller than he looks on a platform" (physical);
- `term-families-close` "I came to read one name", which implies a family tie to the registers.

Keep the second if the author wants it. It is a strong beat, but it decides part of his past. Henrick Daur "in politics before the Front had a name" fits the GDD (he founded it).

**Canon note outside my arc**: the content calls Mondrath's ruler "the Archduke" (11 files). The Mondrath GDD says "the Duke". This is for the foreign-regional specialist to confirm with the author.

**Still open from earlier rounds**: the St. Veldra debate still opens only on Livia's civic route (`party-veldra-envelopes` `when`), and Lara's published stance still moves the council roll by only ±0.1 (`term-story.ts:102`). The meter reads the name, so the ripple exists. Widen the gate to `crisis_nf_mobilization || compass.IDEN <= -3` so the question reaches a non-civic president.

## How it feels now (2 December)

The National Front starts as two men in an Atiaiaba office: Solano and Daur, whom the player works with on Tekoku or sovereignty, or opposes to their faces. They return at a registry queue in the North, where Daur's volunteers fill in federal forms and greet her warmly, coldly or not at all. Beneath, a grievance grows with what Tekoku is refused, what is signed abroad, and silence. Giving Tekoku money or authority, or signing Daur's list, buys the Front's senators and a courteous rival. Ignoring or defying it brings the cathedral square, then Solano campaigning against the South or the powers. Keeping Tekoku poor and angry lets the North negotiate its way out. Still weak: that departure happens at desks and in Senate votes, so it reads as paperwork.

## Problems in the night's additions (3 December)

1. In `term-tekoku`, the option that brings Daur's table inside raises the National Front's popularity through cooperation, against the author's 1 December answer that only an open refusal raises it; drop the raise or have the author confirm it as the Front taking credit.
2. `term-tekoku`'s opposed room reads `nf_channel == 'declined'`, which is only written at 6.3, so that half can never show at 5.2, and Daur's line there quotes the 3.2 refusal in any case.
3. In `term-campaign-tekoku`, the official's "the Front held its rally last week" reads `solano_restraint`, a promise made in the same turn's forum green room, so it shows only if the forum came first and then reports as past a promise made hours earlier.
4. In `term-tekoku`, the clerk's "in the cathedral square last month" is wrong: the rally can fire no later than the end of 5.1, about eleven weeks before 27 April; "this winter" fits.
5. A designer note in `party-faith-count` calls Kerner Muul "the Front's bench leader" for the Faith and Family Front, against the rule that "the Front" alone means the National Front, so a writer could seat him at Daur's table.

### After the vote and the crises were moved into the simulation (4 December)

The Front is now a party with a size. Refusing Solano to his face, answering the square badly or refusing the Senate's delegation each make it larger for the rest of the term, and that size is his strength at the vote and part of what brings the square. A pact makes the Front think better of her, which is read directly. His charge of submission is no longer a list of signatures: it is how much closer the country stands to the Federation and to Zharan than on inauguration day. A president who trades warmly with both powers is charged too, which the market line now feels.
