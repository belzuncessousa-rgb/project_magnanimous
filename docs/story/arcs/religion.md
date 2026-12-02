# Arc audit: Religion (Communion, FFF, Tabernacle, RELIG)

Branch audited: `story/first-term-backbones` (HEAD `5e92148`). Read-only pass; this file is the only change.

## 1. Verdict

Religion is not yet an arc. It is one personal seed (Celia's church, 3.2), one meeting (the community centre, 4.2) with a Communion kitchen side-branch, and one campaign endorsement (8.2). Only one stance has a full chain from seed to consequence: "use church networks to deliver services" (Communion kitchens, which reach the handover in the epilogue). "Trade policy for FFF votes" has a seed and a payoff (the endorsement adds campaign weight in Tapira), but no escalation, and the promise the player makes is never collected. The secular stance has no beat at all: RELIG is only ever moved upward (+1 twice in the whole game), and no scene lets Lara regulate, tax or stand apart from the churches. The pulpit/mandate stance does not exist: Elom Durres appears in one table row of the GDD and nowhere else, and the "Theocratic drift" ending is unreachable and should stay a second-term seed. Ignoring religion costs nothing and produces no read anywhere, which contradicts canon ("growth of FFF and Tabernacle continues independently of the president"). Six skeleton scenes (four new, plus changes to five existing scenes and one new crisis meter) make all five stances whole.

## 2. The arc today

Calendar note: a term scene with `chapter`/`turn` frontmatter is offered once, from that turn to the end of that chapter (`src/game/game.ts:97-99`). Scenes without a chapter fire whenever `when` holds.

| Slot | Scene | What happens | Flags / effects written | Read by |
|---|---|---|---|---|
| 1.1 | `p1-inauguration` | Greeting "Faithful people of Kunasai…" | `+1 RELIG`, `greeting = 2` | `greeting` → readables only. RELIG → hidden compass (election fit, actor loyalty) |
| 1.x | `p1-panorama` `q-fff` | Livia/Mertens describe the FFF bench: 9 seats, pastors, firm on religion and family | none | — |
| 2.x | `p2-budget` | Judicial target: landowners | `fff opinion -1` | generic loyalty drift only |
| 2.x | `p2-festival` | Mognagna speech on transfers | `fff opinion +1` | same |
| 3.2 | `p2-celia` (pastor beat) | Pastor Ezequiel wants a newsletter photo with Celia. Allow / refuse / promise a visit | allow: `fff +1`, `pastor_photo`. refuse: `pastor_photo_refused`, Celia −2. promise: `fff +2`, `+1 RELIG`, `promised_tabernacle_visit`, `voice += 1` | `pastor_photo` → news `c2t2-voice-photo` / `-slopes`. `pastor_photo_refused` → **never read**. Promise → 4.2 visit |
| 4.2 | `party-tabernacle-visit` | Ordinary Tabernacle service; stay, reschedule, withdraw | `tabernacle_visit_status = 1/2/3`, clears promise on 2/3 | status 1 → 4.3 reschedule. Status 2/3 → **never read** (Celia never mentions it) |
| 4.3 | `party-tabernacle-rescheduled` | Same scene, copy-pasted | same | If rescheduled again, the promise stays open forever with no slot and no read |
| 4.2 (+engine) | `term-story.ts:31` | If the Anti-Corruption Dept exists at 4.2, sets `centre_audit_substantiated` | | centre `when`, records topic |
| 4.2 | `party-fff-centre` | Muul at a Tabernacle-run meal in a municipal centre. Hub: grant application; audit records (Salgado); Communion two-kitchen proposal (only if `initiative.transfers`); FFF legislative proposal | `centre_grant_request` (3 values); `centre_audit_referral`; `communion_service_*` (proposal_ready/authorized/appropriated set together by one inline line); `communion_service_decision 1/2/3`, `_scope`; `fff_bill_position submitted/revise/separate`; `fff_negotiating_relationship` on submitted **or** revise | grant: **never read**. referral → audit reply + epilogue. Communion → service reply / start / epilogue. `fff_bill_position` → only `party-capital-chairs` (with a precedence bug). `fff_negotiating_relationship` → endorsement gate |
| 4.3+ | `party-centre-audit-reply` | Auditor: recovery notice or still waiting | `centre_audit_reply` | epilogue (via `_ready` + referral) |
| 5.1 | `party-fff-service-reply` | Revised one-kitchen Communion schedule; then the FFF legislative ask again | `communion_service_decision`, `_scope = market_kitchen`; `fff_bill_position`, `fff_negotiating_relationship` | as above. "Keep under review" skips the FFF ask entirely |
| end of turn | `term-story.ts:37` | Approved kitchens open one turn later | `communion_service_operating` | epilogue lines 93-97 |
| 5.x+ | `party-capital-chairs` | Trembolo: the FFF offered to take the CP agriculture wing | `fff_cp_offer` | `term-story.ts:129` (2 CP seats may move to FFF from chapter 6) |
| 8.2 | `party-fff-endorsement` | Muul brings the conference's endorsement; condition: Lara submits a 2-unit meal-centre appropriation | announce: `fff_endorsement_announced`, `fff_campaign_appropriation_promised`, `campaign.tapira += 2`. counteroffer: `fff_endorsement_counteroffer`. decline: `fff_endorsement_declined` | `campaign.tapira` → `election.ts:174`. **The other four flags are never read** |
| Epilogue | `term-epilogue` | Amanda's handover: kitchen registers, audit status | — | — |

Engine reach of the religion indices:
- `RELIG` (Lara's compass, start 0) is moved only by the two `+1` above. It feeds `alignmentPenalty` for election fit by state (`election.ts:164`), actor loyalty drift (`turn.ts:146`) and party bill positions (`politics.ts:187`, `kVote 0.03`). State RELIG: Tapira +8 (w 0.5), Mognagna +5 (0.5), Tekoku +2 (0.3), Ibicuí −3 (0.3), Ibira −8 (0.8).
- FFF: party, 9 seats, compass RELIG +9 (w 0.9), opinion −2. Its loyalty is read only by generic drift and the IPI average. No scene, bill or crisis reads it.
- Communion: faction (`world.json`, opinion 3, capacity 25, face `therecio`). **Nothing ever writes or reads its opinion.**
- Characters defined but never on stage: `baal` (Suren Baal, FFF party leader), `therecio` (Archbishop). The Communion speaks through an unnamed "Representative".
- No crisis in `content/crises.json` concerns religion. The "church–state" crisis is listed as not done (`WRITING-EXCHANGE.md:1557`).
- No bill concerns religion. FFF positions exist on every bill, with deals that cost 1 IPI.
- `term-nomination.md` offers PM, CV and CP papers only. There is no FFF route.

## 3. Canon and author constraints

- `docs/story/NARRATIVE-CANON.md` § 04 Religion: the arc is optional but meaningful; religion is "more natural political leverage for Solano but accessible to Lara". Five stances: promote secularism; contain/investigate/regulate the Tabernacle; cooperate with the Communion against it; ally with the Tabernacle and FFF; ignore. **FFF and Tabernacle growth continues independently of the president.** Do not caricature believers; senior pastors are often corrupt, local clergy and the community support are real.
- `NARRATIVE-CANON.md` § parties (FFF): an instrument of Tabernacle pastors seeking wealth, privilege and influence; flexible on economics; may absorb the CP agribusiness faction (live: `fff_cp_offer`).
- `NARRATIVE-CANON.md` § Election design review: FFF and OPP are possible candidacy destinations or coalition partners; thresholds open.
- `docs/gdd/03-world/.../fff-faith-and-family-front.md` § Cabinet & Coalition: coveted ministries Education, Justice & Interior. **Redline: policies that actively endorse the Communion or regulate the Tabernacles.** Transactional price: tax exemptions, renaming or adding religious holidays. § Internal divisions: Baal's opportunists vs Muul's humanists (Muul is open to the Communion). § Arcs: a medium amendment (tax private churches, treat donations as profit), a small one (Communion concessions, the Holy Father's visit: accept, deny, or make it a big event), an arc of up to two steps toward state atheism or religiosity. **Low education amplifies Tabernacle propaganda; high education dampens it.** § Relationship with the Tabernacles: they are the Coronéis' instrument in Mognagna and Tapira (link to land reform).
- `.../the-communion-established-church.md`: wants institutional privilege and influence over education; fears Tabernacle growth and CA secularism; aligned with OPP and CP; hostile to the FFF; "only frowns" at state atheism (no redline). Capacity 25, "decadent and complacent".
- `docs/story/BIBLE.md` § Helena Kaval (Education): **redline: churches or parties writing the curriculum.** § Celia: Communion churchgoer who goes to the Tabernacle on Wednesdays "for the singing"; FFF and the Communion both court her. § Mertens: as VP he legislates on religion (`docs/gdd/05-mechanics-reference/vice-president.md`: religious legislation is a perennial fight the player can open).
- `docs/gdd/06-scenes/p6-wheights-of-legacy.md` § Ending categories: "Theocratic drift: Elom Durres pastor-mandate path taken to completion". Its neighbours ("Legacy endings: complete two terms") show this table is a two-term list.
- `docs/gdd/07-endings/7.2-ending-scenarios.md`: early endings and the three regular endings (reelection, not reelected, retirement). Theocratic drift is in neither list.
- Author rules from the brief: no numbers in player text; hidden locked options; return to the map; prefer side effects through indices over new chains; crises from hidden meters; refusal, failure and deferral each need a way forward; exactly one effective ending.
- `docs/story/production/REWRITE-INSTITUTIONS.md` § Faith: keep a private promise to Celia, a Communion service agreement and an FFF negotiation distinct. `BRANCH-AUDIT.md`: FFF service terms do not buy votes unless members confirm; the endorsement needs separate authorization.

## 4. Gaps and defects, ranked

1. **No secular route.** No choice anywhere lowers RELIG, regulates the Tabernacles, taxes donations or keeps a church out of the curriculum. Canon names secularism and regulation as the first two stances. (High.)
2. **No escalation and no meter.** Nothing happens between 4.2 and 8.2. There is no church–state crisis, and Tabernacle growth is not modelled. Ignoring religion and courting it lead to the same 5.x–7.x. (High.)
3. **The only door is fragile.** Everything after Celia passes through `party-fff-centre` at 4.2, whose `when` needs `first_budget_signed && (budget.health != 'cut' || centre_audit_substantiated)`. A player who cut health without an anti-corruption department never meets Muul, never gets the endorsement, and never sees the kitchens. (High.)
4. **The endorsement dominates and is free.** Choosing either "submit" or "revise" in the centre sets `fff_negotiating_relationship`, which unlocks `campaign.tapira += 2` at 8.2. The promised appropriation (`fff_campaign_appropriation_promised`) is never collected or mentioned, so accepting always beats declining. Submit and revise are identical downstream. (High.)
5. **Dead flags (written, never read):** `fff_endorsement_announced`, `fff_campaign_appropriation_promised`, `fff_endorsement_counteroffer`, `fff_endorsement_declined`, `centre_grant_request` (all three values), `pastor_photo_refused`, `tabernacle_visit_status` 2 and 3, `celia_doctor` (personal arc, noted in passing). Communion faction opinion is never written or read. (Medium.)
6. **Promises with no payoff.** In the centre, Muul says he will "report its decision after the senators have read the bill", but no bill reads `fff_bill_position`. The withdrawn visit tells Lara "explain it yourself when you speak" to Celia, but no Celia scene reads it. (Medium.)
7. **Redline ignored.** Approving the Communion's kitchens in the same meeting should cross the FFF redline ("policies that actively endorse the Communion"). Today it has no FFF reaction, and the FFF ask is simply hidden until the Communion decision is made. (Medium.)
8. **The rivalry is absent.** The Communion and the Tabernacle never address each other. Therecio and Baal never appear. The Baal/Muul split (opportunists vs humanists) has no consequence. (Medium.)
9. **Precedence bug** in `party-capital-chairs.md:28`: `flag.fff_cp_offer || flag.fff_bill_position == 'submitted' && seats.fff > 0` parses as `a || (b && c)`. The intended reading is `(a || b) && c` (open since `WRITING-EXCHANGE.md:911`, `:1134`). (Low; one-line fix.)
10. **Duplicated scenes.** `party-tabernacle-visit` and `party-tabernacle-rescheduled` are near-identical. Status 1 at 4.3 leaves a permanent open promise. Also, `turn == 2` in the visit's `when` duplicates its frontmatter. (Low.)
11. **Location.** `party-fff-centre` is `location: capital` with an office background, but the text is set in a community centre. The Communion speaks through an unnamed representative where `therecio` already exists. (Low.)
12. **Canon gap.** The FFF canon page lists Mognagna and Ibicuí as its base, while its vote table gives Tapira 22% and Mognagna 18% and the BIBLE puts the Tabernacles in Tapira. The live endorsement pays only Tapira. (Low; see open question 3.)
13. **Theocratic drift / Elom Durres.** The character is undefined, and the ending is a two-term category that conflicts with the one-term scope and with "exactly one effective ending" if made a term-1 ending. (Design; resolved in §5.)

Unrelated, for the orchestrator (not fixed): `content/chapters.json` dates chapter 3 as May–Nov Year 2 and chapter 4 as Feb–Dec Year 2, so chapter 3 comes after chapter 4 in calendar order. `p2-celia` (3.2, dated 17 July) opens with "It is a Sunday in May".

## 5. Proposed skeleton

### Stance model (no new visible index)

The stance is read from Lara's hidden `RELIG` axis plus a handful of decision flags. One new hidden counter and one new crisis meter are added. Nothing is shown as a number.

- `tabernacle_reach` (int, engine, `prepareStoryTurn`): +1 per chapter from chapter 3. A further +1 if `budget.education == 'cut'` or `!initiative.basic_education`, and +1 if Mognagna or Tapira CoL fell this chapter. −1 per chapter while `initiative.basic_education` is funded (the GDD education rule). Read by the crisis meter, `party-fff-endorsement` and the epilogue. This is the canon's "growth continues independently".
- Crisis `faith_unrest` (accumulating meter, `from_chapter: 5`, threshold to tune at about 7). Inputs: `tabernacle_reach` (w 0.6); `vote.church_donations == 'passed'` (+3), `== 'watered'` (+1.5); `holy_visit == 'state'` (+1.5, the "endorse the Communion" redline); `communion_service_operating` (+0.5); `-opinion.fff` (w 0.3); `fff_endorsement_declined` (+1); `faith_concession` set (−2); `muul_bridge` (−2); `initiative.basic_education` (−1). Signal at 0.6 → a Voice news item about Wednesday prayer vigils outside municipal offices.

### Stances end to end (after the proposal)

| Stance | Seed | Escalation | Decision | Ordinary-life consequence | Nomination / election / epilogue read |
|---|---|---|---|---|---|
| Secular, arm's length | 1.1 greeting (any non-faith greeting); 3.2 refuse the photo | 3.1 decline the Holy Father's visit, or receive it only as a pastoral visit; 5.2 back the donations clause | 5.2 `church_donations` passes; `faith_unrest` likely fires at 6.x | Tabernacle meal halls file donation registers; some close on weekdays; a Communion parish takes over one kitchen | Kaval loyalty up; Ibira/Ibicuí fit up, Tapira/Mognagna down. 8.2: the FFF endorses Solano (`fff_endorses = solano`). Epilogue: Celia's Wednesday hall and the register on its door |
| Church networks deliver services | 3.1 Therecio offers parish kitchens | 4.2 kitchens approved; the FFF reads this as favouritism (new line + loyalty −) | 5.1 revised schedule; 6.2 the Muul bridge (shared, open-access rules) or rivalry | Two kitchens / one market kitchen run under municipal registers (live) | Epilogue lines already exist; add Celia eating at the parish kitchen. Communion opinion up → a small Mognagna campaign line |
| Trade policy for FFF votes | 4.2 centre: submit the costed grant | 5.2 kill or narrow the donations clause for FFF votes; FFF deals on bills | 7.1 the grant comes due (`fff_grant_due` appropriation, FC cost) | Tabernacle halls receive municipal meal money with a register | 8.2 the endorsement keeps `campaign.tapira += 2` **only if** the grant was filed or the appropriation promised; the promise is read in the epilogue |
| Pulpit to mandate | 3.2 promise the visit; 4.2 attend and stay for tea | 6.2 Baal offers the pulpit tour + a holiday or "family hour" curriculum line; Kaval objects | 6.2/7.1 accept the tour | A new public holiday on the calendar; Tabernacle pastors on stage at state events | 8.2 endorsement + `campaign.mognagna`; Ibira/Ibicuí fit worse; Kaval may resign. Epilogue: Elom Durres on the platform; `pastor_mandate_seeded` for term 2 |
| Ignore | 3.2 any photo choice; skip 3.1 | `tabernacle_reach` grows by itself; the signal news item | `faith_unrest` fires if education is starved and the south suffers | Vigils at municipal offices; FFF benches harder on every vote | 8.2 the FFF endorses Solano if `opinion.fff < 0`. Epilogue: Ezequiel's hall is now an FFF office |

### Theocratic drift

Not reachable in one term, and it should not be: the P6 table is a two-term list ("Legacy endings: complete two terms"). Term 1 sets `pastor_mandate_seeded = true` when all of these hold: `pulpit_tour`, `faith_concession` set, `fff_endorsement_announced`, `RELIG >= 4`. The epilogue gives one line (Durres at Lara's victory rally, or on Solano's if she lost). No new ending.

### Scene blocks

**CHANGE `p1-panorama` → `q-fff`** (1.x, existing `when`). Add one exchange: Mertens notes the Archbishop and the FFF "do not sit in the same room"; Livia names Baal as party leader and Muul as bench leader. No flags. Tone: dry briefing. Skipped: nothing lost.

**CHANGE `p2-celia` → `pastor`** (3.2). Keep the three choices. Give refusal a reader: `pastor_photo_refused` → Celia's line in N4/epilogue. Add `-1 RELIG` to "Please don't" (small); the promise keeps `+1 RELIG`. Consumers: N1 (Therecio mentions it), epilogue.

**NEW N1 `party-communion-therecio` "Lunch at the Cathedral"** — slot 3.1 (chapter 3, turn 1); `when: flag.first_budget_signed`; location Sugar Bay cathedral refectory; cast Therecio, Mertens. Shows the old church's patience and its fear of losing the poor to the Tabernacle. The Holy Father wants to visit, and the parishes can run kitchens. Tone: courteous, worldly, a little sad.
1. "Receive the Holy Father as a state guest." `holy_visit = state`, `+2 RELIG`, Communion opinion +3 (large), FFF opinion −2 (redline), FC cost explicit (security and ceremony), `faith_unrest` +1.5.
2. "He's welcome as a pastor; the state stays out of it." `holy_visit = pastoral`, `+0 RELIG`, Communion +1.
3. "Not this term." `holy_visit = declined`, `-1 RELIG`, Communion −1 ("only frowns").
4. Kitchens (`[once]`, any of the above): "Send your parish kitchens to the municipality." `communion_kitchens_offered = true`. **Change** the centre's inline line to `initiative.transfers || communion_kitchens_offered`.
Consumers: centre, `faith_unrest`, epilogue, campaign Mognagna. Skipped: the Communion proposal still appears at 4.2 via transfers; the Holy Father is not mentioned again (a news item says the visit was postponed).

**CHANGE `party-fff-centre`** (4.2). (a) Widen `when` so a health cut doesn't close the arc: `flag.first_budget_signed && (flag.budget.health != 'cut' || flag.centre_audit_substantiated || flag.promised_tabernacle_visit || opinion.fff >= 0)`. (b) Give `centre_grant_request` readers: `costed` → creates `fff_grant_due` at 7.1 (the FFF trade route); `municipal` → the volunteer's register appears in the epilogue; `existing` → Muul's bench −1. (c) After a Communion approval, Muul says one line (the Archbishop's kitchens open before his) and `fff opinion -2`. (d) Make submit and revise differ: `submitted` → `fff_deal = grant`; `revise` → `fff_deal = open_rules` + `muul_bridge_possible`. (e) Location: a municipal community centre background; name the Communion representative as Therecio's vicar. Skipped (gate false): N2 and N4 still give FFF contact; the endorsement gate is widened (below).

**NEW N2 `party-fff-donations` "The Donations Clause"** — slot 5.2; `when: chapter == 5 && turn >= 2` (always offered; a second CA–FFF fight); location Senate committee room; cast Kaval or a CA senator, Muul, Fontes. CA files an amendment to treat large church donations as taxable income and require registers. Fontes notes the revenue in money terms; Muul says what it does to the Wednesday meal halls. Tone: procedural, close-quarters.
1. "Back the clause." Bill `church_donations` goes to the floor (FFF −0.9, CA +0.9, CP −0.2, OPP 0, PM +0.2, CV +0.4, NF −0.3). Passed: `-2 RELIG`, small FC per turn, FFF loyalty −3 (large), `faith_unrest` +3.
2. "Registers only; no tax." `church_donations_scope = register`, `-1 RELIG`, FFF −1, corruption-arc tie (Baal's accounts become visible).
3. "Withdraw it, and ask the FFF for its votes on [next bill]." `fff_deal = donations`, FFF loyalty +2, the next bill gets a free FFF `deal`, `+1 RELIG`, CA −2.
4. "Leave it to the Senate." No position. The bill is voted on its base positions (probably fails).
Consumers: `faith_unrest`, epilogue, N4 (Baal reacts), corruption arc. Skipped: equals 4.

**NEW crisis scene N3 `term-crisis-vigil` "Wednesday on the Esplanade"** — fires from the `faith_unrest` meter (chapter ≥ 5, once); location capital, Federal Esplanade at night; cast Muul, Baal (on a sound truck), Kesht or Voss, a Communion priest handing out water. Shows sincere believers and paid buses side by side. Tone: tense, humane, no caricature.
1. "Meet Muul inside, without Baal." `muul_bridge = true`, `faith_unrest` −2, FFF split (Baal's faction hostile, `fff_baal_hostile`); requires giving one thing (registers stay, tax dropped).
2. "Grant a concession: a holiday or tax relief for church kitchens." `faith_concession = holiday|kitchens`, `+1 RELIG`, FFF +2, CA −2, Kaval −1.
3. "Let it run; police keep the road open." `+1 FORCE`, FFF −2, approval in Tapira/Mognagna small −; a second vigil is possible (meter not reset).
4. "Have the police clear it." `+2 FORCE`, `+1 STRUCT`, FFF −4, Tapira/Mognagna approval medium −, Communion −1.
Consumers: endorsement, epilogue, nationalism arc (Solano's speech). Skipped: does not fire below threshold; the signal news item still prints at 0.6.

**NEW N4 `party-fff-baal` "Pastor Baal's Offer"** — slot 6.2; `when: (flag.fff_negotiating_relationship || flag.tabernacle_visit_status == 2 || compass.RELIG >= 2) && !flag.fff_baal_hostile`; location Tapira, the Tabernacle's broadcast studio; cast Baal, Elom Durres (introduced: a young televangelist Baal is grooming), Muul at the edge. Baal offers a pulpit tour of Tapira and Mognagna churches with Durres beside Lara, in exchange for a "family hour" in the basic curriculum or a new national holiday. Tone: warm, glossy, transactional.
1. "Accept the tour and the family hour." `pulpit_tour = true`, `faith_concession = curriculum`, `+2 RELIG`, `campaign.tapira += 2`, `campaign.mognagna += 1`, Kaval loyalty −3 (her redline: N5 fires), Ibicuí approval small −.
2. "The tour, but not the schools: a holiday instead." `pulpit_tour = true`, `faith_concession = holiday`, `+1 RELIG`, `campaign.tapira += 1`.
3. "Not the platform; my door stays open to Pastor Muul." `muul_bridge_possible = true`; Baal cold (FFF −1).
4. "No." FFF −2, `fff_baal_hostile = true`.
Consumers: endorsement, N5, epilogue, `pastor_mandate_seeded`. Skipped: Baal sends a note; the endorsement remains possible through Muul.

**CHANGE `term-mandate-education-late` (N5, reuse)** — slot as today; add a branch when `faith_concession == 'curriculum'`: Kaval asks Lara to withdraw the "family hour" or accept her resignation. Choices: withdraw (`faith_concession = withdrawn`, Baal −2); keep it (`kaval_resigned`, education arc consequences); "a voluntary hour outside class time" (compromise: Kaval stays at −1, Baal −1). Skipped: no branch without the concession.

**CHANGE `party-fff-endorsement`** (8.2). (a) Widen `when`: `fff_negotiating_relationship || pulpit_tour || muul_bridge`. (b) The written terms depend on history: grant filed → Muul asks only to keep it; `fff_deal = donations` → recall the favour; `pulpit_tour` → Baal reads the statement and Durres stands beside him. (c) Counteroffer now works if `muul_bridge` or `fff_deal == open_rules` (Muul carries it, `campaign.tapira += 1`); otherwise it is refused. (d) If declined, or if the scene is never reached while `opinion.fff < 0`, set `fff_endorses = solano` (read by the election, §6). (e) `fff_campaign_appropriation_promised` → epilogue line and handover note.

**CHANGE `party-tabernacle-visit` / `-rescheduled`**. Merge them into one scene with a `[if]` for the second attempt. Status 1 at the second attempt → status 3 ("the pastor stops asking"). Status 2 or 3 → Celia line in `personal-celia-call` or the next Celia visit. Status 2 → `tabernacle_reach` −1 locally (the hall feels seen).

**CHANGE `term-epilogue`**: add 5–7 one-line reads keyed to the stance flags: the donations register on Ezequiel's door; Celia at the parish kitchen; Kaval's resignation letter or the unchanged timetable; the holiday on the calendar; the promised appropriation still unfiled; Durres on the platform (`pastor_mandate_seeded`); the Holy Father's visit photograph (`holy_visit = state`).

New scene count: 4 (N1, N2, N3, N4). Changes: 7 existing scenes plus 1 merge.

## 6. Balance notes

- RELIG reach: today −0/+2 over the term. Target: about −4 for a firm secular president, about +5 for the pulpit path. Steps are ±1 (small) and ±2 (large) as listed. Election fit then moves Ibira strongly (w 0.8, RELIG −8), Tapira/Mognagna moderately (w 0.5) and Ibicuí/Tekoku lightly. That is the intended price of each stance, with no new code.
- FFF loyalty: swings of ±2 to ±4 per scene. Because `projectVote` uses compass alignment (`kVote 0.03`), RELIG alone moves FFF bill positions very little; the FFF deal from N2 option 3 is the meaningful vote lever. Leave `TUNING.alignment.kVote` unchanged.
- New election input (`src/game/election.ts` `ElectionTuning`): `faithEndorsement` ≈ 1.5 points added to Solano in Tapira and Mognagna when `fff_endorses == 'solano'`. This makes canon's "more natural leverage for Solano" bite when Lara ignores or opposes the churches. Mirror existing `campaign.*` keys for Lara's endorsement (keep `campaign.tapira += 2`, add `campaign.mognagna` on the pulpit path).
- Crisis `faith_unrest`: accumulating, threshold about 7, from chapter 5. Calibrate so that "ignore + education cut + southern CoL falling" fires by 6.2, and "basic education funded + Muul bridge" never fires. Add one route test per stance in `tests/routes/` (a `religion.test.ts` next to `communion.test.ts`).
- Money: Holy Father state visit (explicit FC, one-off, small); FFF grant `fff_grant_due` (2 units of the services appropriation, recurring through the arrears ledger); donations tax (small positive FC per turn from the next budget).
- Communion faction opinion: start writing it (N1, centre, N3). Read it in one campaign line in Mognagna and in the epilogue.
- Kaval loyalty: RELIG −6 (w 0.7) already makes her drift away as RELIG rises; N5 makes it explicit.

## 7. Cross-arc dependencies

- **Education and technology**: owns `initiative.basic_education` (dampens `tabernacle_reach`, the GDD rule) and Kaval's late mandate scene (N5 branch). Needs a `kaval_resigned` reader.
- **Corruption**: the centre's duplicate voucher is already corruption content. N2's donation registers expose Baal's accounts; Baal's opportunists are a natural corruption target. Hand-off: `church_donations_scope`, `fff_baal_hostile`.
- **Nationalism and identity**: Solano is canon's natural user of religion (NF RELIG +4). Wants `fff_endorses = solano` and the N3 vigil as a Solano speech hook. The St. Veldra renaming (`TERM-PARTIES.md` § The name on the envelopes) is a saint's name, and the Communion should have a line there.
- **Cartels and security**: the GDD links the Tabernacles to the Coronéis in Tapira and Mognagna (land reform). N3 police options touch FORCE/STRUCT and the armed-forces/civilian-authority meter.
- **Market economy path**: the CP wing can move to the FFF (`fff_cp_offer`). Fix the `party-capital-chairs` precedence. The CP is the Communion's natural ally.
- **State-led economy path**: Communion kitchens vs municipal delivery depend on `initiative.transfers`; the FFF grant enters the services appropriation.
- **Great powers and debt**: the donations tax is a small revenue source; the FFF grant is a recurring cost through the arrears ledger.
- **Regional foreign politics**: the Holy Father is foreign (seat undefined; see Q2). Mondrath's RELIG +4 (w 0.3) would make a state visit a diplomatic signal.
- **Great Projects**: none.

## 8. Open questions for the author

1. **Who is Elom Durres?** Recommended default: a young Tabernacle televangelist whom Baal is grooming as the FFF's future face. He appears in term 1 only in N4, the endorsement and the epilogue. The "pastor-mandate" (Durres as Lara's running mate or successor) is a term-2 path seeded by `pastor_mandate_seeded`.
2. **Where is the Holy Father's see?** Recommended default: outside Kunasai, in no country already in the game, so the visit is a church event with only light diplomatic weight.
3. **Is the FFF's heartland Tapira, Mognagna, or both?** Recommended default: both. The Tabernacles are strongest in Tapira and the FFF vote is largest in poor Mognagna; the endorsement pays Tapira first, and the pulpit tour adds Mognagna.
4. **Can the FFF nominate Lara?** Recommended default: no in term 1 (a PM president running as the pastors' candidate breaks the PM base and canon's FFF profile). The FFF is an endorser or coalition partner only.

## Review of merged proposal, draft 1

**Verdict: whole, with three small repairs.** All four new religion scenes survive in their slots: `party-communion-therecio` at 3.1, `party-fff-donations` at 5.2, `party-fff-baal` at 6.2, and the `faith_unrest` meter from 5.1. The changes to existing scenes are accepted by default. Each stance (secular, church services, FFF trade, pulpit, ignore) keeps a seed, an escalation, a decision and a read. Theocratic drift as a second-term seed matches this dossier.

### 1. Whole?

Yes. No stance breaks outright. Two stances are at risk from the merge rules: the secular stance and the ignore stance depend on `faith_unrest` actually firing, and the pulpit stance depends on Kaval's curriculum answer. Both are covered in section 2 below.

### 2. Damage and smallest repairs

1. **Kaval's curriculum answer may come before the ask.** Section 5 keeps Baal at 6.2 "because it triggers the education scene of the same turn". But `term-mandate-education-late` has 6.2 frontmatter, and the player may play it before `party-fff-baal` in that turn. Once played, it never replays, so `faith_concession == 'curriculum'` would go unanswered. The same scene is also meant to answer the NF curriculum ask, but `party-nf-terms` is at 6.3, after it.
   - Repair: host the single Kaval curriculum section in `term-late-services` (7.2). That scene is already widened to every government and already writes `kaval_resigned`. Its `when` adds `flag.faith_concession == 'curriculum' || <NF curriculum flag>`.
   - `term-mandate-education-late` keeps the section only when `done.party-fff-baal` at entry, so whichever Kaval scene comes first after the ask answers it. The rule "first trigger hides the second" stays.
2. **One crisis per turn can starve the vigil.** From 5.1, `faith_unrest` (threshold about 7) competes with `cartel_war`, `cartel_dominance`, `nf_mobilization`, `brain_drain`, legitimacy and the barracks meter, under "highest meter first". Raw meters are on different scales, so a lower-threshold meter would always win.
   - Repair: rank crises by meter ÷ threshold, not by the raw value. A crisis that waits keeps its 0.6 signal news running each turn.
   - The vigil carries the secular and ignore routes, so a game where it never fires loses their escalation. Re-check the route test for "ignore + education cut" after the one-per-turn rule lands.
3. **`fff_endorses = solano` needs an engine writer.** My CHANGE sets it in `party-fff-endorsement` "if declined, or if the scene is never reached". An unreached scene writes nothing.
   - Repair: one line in `prepareStoryTurn` at 8.2 (before the forum): `if (!flag.fff_endorsement_announced && !flag.fff_endorsement_counteroffer && opinion.fff < 0 && seats.fff > 0) fff_endorses = 'solano'`.
   - Also list `faithEndorsement` (about +1.5 to Solano in Tapira and Mognagna) inside the election package VF so it is calibrated in the same pass as the other combined inputs. Today it is in the index (line 434) but not in section 3.

**Lesser points:**
- **4.2 is crowded.** Today 4.2 holds the tax reform (required), `power-pryce-return`, `diplomacy-veldmoor-academy`, the port gate, `p3-celia-ill`, `party-fff-centre` and `party-tabernacle-visit`: seven interactions against a cap of six.
  - Fix (merge by meeting): Pastor Ezequiel says the invitation inside `p3-celia-ill` ("he asks whether you'll still come on Sunday"), and the merged visit moves to 4.3, with its second attempt at 5.1.
  - The bedside also gives Ezequiel the presence the 6.3 farewell assumes.
- **Celia's death and the epilogue.** If Celia dies at 6.2, the religion epilogue lines that use her ("Celia at the parish kitchen", the Wednesday hall) need a version without her: Ivone or Ezequiel speaks instead.
- **`party-capital-chairs` regate.** Keep the FFF line and the precedence fix `(fff_cp_offer || fff_bill_position == 'submitted') && seats.fff > 0` when it becomes Lucas Belzens's 5.3 appearance, because `fff_cp_offer` is still the only writer for the CP wing moving to the FFF.
- **Optional link.** `party-ca-terms` (3.3) can name the Civic Alliance's intention to file the donations clause, so the 5.2 clause has a visible origin. This costs one line and adds no scene.

### 3. Wrong or unstated

- Section 2 never names the vigil scene. Please confirm that `term-crisis-vigil` is one of the "6 crisis-only scenes".
- Section 5's reason for keeping Baal at 6.2 is only true with the ordering repair above.
- Section 1 moves chapter 3 to Year 1, but D1-2 still stands: `p2-celia` (3.2, 17 July) opens "It is a Sunday in May". Either the text says July, or 3.2 is dated in May.
- Nothing else in the proposal about religion is wrong about the repo or about this dossier.

## Review of the skeleton pass, round 2

**Verdict: satisfied, with three fixes.**
1. Lara can become the Front's ally without acting, and the endorsement scene skips the pulpit path.
2. The Communion side never gets a payoff.
3. "The Front" means both the Faith and Family Front and the National Front in player-facing text.

**1. Is the chain complete?** Yes, for every stance. Each one runs from the inaugural greeting and Celia, through the cathedral lunch (3.1), the centre (4.2), the visit (4.3) and the donations clause (5.3), to the vigil, Baal (6.2), Kaval, the endorsement and the epilogue. Kaval's ordering problem is repaired. Broken links:
- `pulpit_tour` is read by nothing but a readable. The 8.2 endorsement only opens on `fff_negotiating_relationship || coalition_offer.fff`. So Baal's pulpit-tour president never gets the endorsement scene, though Baal's notes say Durres "returns at the endorsement".
- Still dead: `centre_grant_request` (the notes claim 7.1 collects `costed`; nothing does), `church_donations_scope`, `muul_bridge_possible`, `pastor_photo_refused`, `fff_deal = donations` (deferred).
- `vigil_response` is read only by the donations clause, so the epilogue never mentions the vigil.
- `pastor_mandate_seeded` was never built.
- The Communion faction's opinion is written five times and read nowhere.

**2. Does each decision matter?** The compass directions are all right. Secular choices lower RELIG; courting raises it; meeting Muul moves nothing; clearing the Esplanade moves FORCE and STRUCT. People come back for most choices (Muul, Kaval, Telves, Salgado). The gaps:
- The Communion stance gets no person back at all. It pays with the Faith and Family Front's hostility but earns nothing: no Mognagna campaign line, no line from Therecio.
- The epilogue's default line ("No church was given state money…") shows even when parish kitchens run on municipal money, when church kitchens were freed of fees, or when a day of prayer was added.
- There are no epilogue lines for the donations register, a cleared vigil, the holiday or Durres.

**3. What is wrong or contradicts canon?**
- `party-fff-baal`: the tour starts "in St. Veldra", which is in Ibicuí, but the tour is Tapira and Mognagna. Its notes date the endorsement 8.1; it is 8.2.
- Elom Durres has no entry in `content/characters.json`.
- `_HANDOFF.md` §7 item 3 still says the Solano threshold is "−3 or lower", but `record.ts` uses 0.
- Nothing about Lucas or Solano is invented in this arc.

**4. The three changes I would make first:**
1. **Make an alliance an act, not an opinion level.** In `src/game/record.ts` (`faithAllied`), the Front stays with Lara if any of these is set: `fff_endorsement_announced`, `coalition_offer.fff == 'accepted'`, `pulpit_tour`, `muul_bridge`, `fff_deal`, or a `faith_concession` that wasn't withdrawn. Otherwise it reads Solano's name. Widen the `party-fff-endorsement` gate to include `pulpit_tour || muul_bridge`, and put Durres in the room on the tour path.
2. **Give the Communion its answer.** In `term-campaign-mognagna`, Therecio's vicar or a parish line reads Communion opinion, `holy_visit` and `communion_kitchens`. In `term-epilogue`, fix the default line and add one line each, built from existing flags, for the register, the holiday, a cleared vigil and Durres.
3. **Fix the names.** Keep "the Front" for the National Front only, and write "Faith and Family" in the Faith and Family Front's player-facing lines:
   - `term-crisis-vigil:21`
   - `term-campaign:35`
   - `term-epilogue:359` and `:361` (line 355 is the National Front, two lines above)
   - `term-record-review:150` (the heading)
   - `p1-panorama:145`, which teaches "the Front is its party"

   `term-files-reckoning:67` uses "the Front" for the National Front.

**On the extra question.** Opinion at 0 or more is the wrong test. The Front starts at −2, and the personal Celia choices (photo +1, promise to visit +2) plus the Mognagna festival speech (+1) can reach 0 by chapter 3 with no political alliance at all. Meanwhile a counteroffer at 8.2 cancels the Solano reading at any opinion. With the act-based rule from change 1, both other presidents reach a coherent ending:
- **Secular president:** the Front reads Solano's name in Tapira and Mognagna, and Lara gains fit in Ibira and Ibicuí. If basic schooling is funded, the vigil never fires.
- **Communion-close president:** the state visit costs the Front's goodwill and sends its pastors to Solano. Today that president gets nothing back; change 2 adds the payoff.

**Verdict in one line:** satisfied with the listed fixes.

## How it feels now (2 December)

Faith runs through the Archbishop's lunch, Celia's church, the Tabernacle's meal centre and Sunday service, the donations clause, Pastor Baal's studio, Kaval's objection, and in the last year a municipal count where both churches bring their kitchen books to one table; underneath, the Tabernacle grows wherever the state provides little. A secular president finds the two rivals sitting together against her while the pastors preach for Solano. One who courts the pulpit signs on Baal's camera as the Archbishop is erased in his own city. One who stood with the old church is thanked by it and resented by the halls. A patient middle course puts both names over one hall door. Still weak: the vigil can follow a count that showed the churches calm without her.

## Problems in the night's additions (3 December)

1. `party-faith-count` room-quiet was written for the president who ignored faith, but on that route the vigil fires at the 7.2 turn end, after the count, so Muul's vigil lines can never show there and the player sees the churches calmly settling things without her just before forty thousand pray outside the palace.
2. In `party-faith-count` room-pulpit Muul says the bench "voted as it promised" after the donations clause was withdrawn (`fff_deal == 'donations'`), but no vote reads that favour yet, so he claims a vote the game never held.
3. `party-faith-count` routes a president whose only act was receiving Muul alone at the vigil (`fff_baal_hostile` from that branch) into room-law, where Baal says "you have told each of us no", which is false for the one president who made a deal with the Front's bench.
4. If Dara left at the 6.2 coalition calendar, `acting.ts` swaps his speech and portrait in `party-faith-count` and its host `term-late-services` ("Dara's last service run"), but the narration ("Dara has the car take you", "Dara looks at you once") still names him.
