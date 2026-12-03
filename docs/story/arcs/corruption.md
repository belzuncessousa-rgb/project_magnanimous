# Arc audit: corruption

Read-only audit of branch `story/first-term-backbones` (2026-11-30). Covers Pelan Avros and the PM bench, the two inherited scandals, port and district patronage, the Great Project contractor, the envelope, Kesht, Salgado's department, the accountant, the registrar, the committee case and hearing, the removal ending, and Lara's own money and favours.

Evidence used beyond reading: the trace matrix in `tests/routes/avros-entry.test.ts` (`TRACE=1`, 32 routes), and two probe routes run through `tests/routes/harness.ts` from a scratch script (nothing in the repo changed).

---

## 1. Verdict

The arc is complete for one stance only. That stance is the president who funds Salgado's department and then makes the bargain with Avros (`avros_outcome = 3`). For that president the arc runs: seed (envelope, Corvel binder, quiet amendments), crisis, case, hearing, resignation, epilogue line.

Every other stance is broken somewhere:
- **Clean president.** The arc ends at the immunity vote. Avros's trial, the new bench leader and the cost to the party are never shown, and the +3 approval from lifting immunity has decayed by election day.
- **President who tolerates Avros.** Without the department nothing ever happens to her, and with it the arc stops at the crisis.
- **Deliberate patronage.** The port appointment and private district money only help: they add coalition points at the ballot, and Kesht's port deputy is never linked back.
- **President who takes for herself.** This stance does not exist. Lara has no way to receive a personal benefit. `personal_balance` only grows from salary and a legal share sale, and that alone pays for the luxury exile.
- **President who builds the institutions that investigate her.** Her own department can only reach her through the Avros crisis. Removal at the hearing needs corruption ≥ 5 while the PM and OPP are both hostile. Corrupt routes please exactly those parties, so removal is practically unreachable, and no route test reaches it.

The arc does keep the separate facts apart well: appointment (`port_appointed`), inducement (`corruption`), referral (`accountant_review`), notice (`avros_notice_status`) and public finding (`hearing_*`). Only the personal-benefit fact is missing. Burying the scandal costs nothing at all, which is not a believable cost.

## 2. The arc today

Scenes with a `when` that are not in `content/chapters.json` play at the chapter and turn in their front matter once the condition holds.

| Slot | Scene | What happens | Flags and effects written | Read by |
|---|---|---|---|---|
| 1.1 | `p1-inauguration` | Optional promise: appointments on merit | `promised_integrity` | `p1-panorama`, `p1-first-night`, `term-port` |
| 1.1 | `p1-panorama` | Odel's port price; one line names the CP government's port bribery scandal | `opp_price_1` 1–4 | `p1-first-night`, `term-port`, `term-budget-bargain`, `bills.json`, `crises.json` |
| 1.2 | `p1-treasury-briefing` | Corvel binder (Luz's sanitation contract) | `corvel_to_salgado` / `corvel_held` / `corvel_costed`; `path_*` | `corvel_to_salgado` is read by the crisis meter and `p1-planning-briefing`. **`corvel_held` and `corvel_costed` are never read.** |
| 1.2 | `p1-justice-briefing` | Salgado's three programmes; the unopened envelope | `avros_envelope` 1 open / 2 closed until budget / 3 Lara keeps it; `avros suspicion +10` (open) | Crisis meter (weight 2 only for `==1`); one question in `p3-crisis-avros`. **Custody (2, 3) has no follow-up.** |
| 1.3 | `p1-avros-bench` | Amendments; Corvel warning | `amendments` 1–4 (2 = quiet, `corruption +1`); `shielded_avros` / `warned_avros` | Crisis meter, `term-budget-bargain` lines, `p3-tax-reform` |
| 2.1 | `p2-kesht` | Three Red Tree informants, one a port deputy | `informants` 1–4, `cartels_provoked` | `institution-kesht-referral`, palace safeguard in `term-story.ts`, readables |
| 2.1 | `term-port` | Port director: merit, OPP nominee or acting director; staff; publish reasons | `port_appointed`, `port_staff_decision`, `port_assessment_public` | `p2-kesht` line, `term-budget-bargain`, `region-ibicui-port-gate`, `term-public-record`, election `coalitionCount` (+1) |
| 2.1 | `personal-declaration` | Lara's asset declaration; partnership buyback | `personal_declaration` (**never read**), `personal_sale_authorized` leads to `personal_balance +8` | Epilogue departure |
| 2.2 | `term-budget-bargain` (+ vote deals) | District money: public / private / national. OPP `medium-fc` and `high` deals add `corruption +1` each | `term_districts`; `corruption` | Election `coalitionCount`, `term-nomination`, CP platform |
| 2.3 | `term-mandate-justice` | Staff the anti-corruption department | `mandate.anticorruption` becomes `initiative.anticorruption` + `anticorruption_formed`; per turn `avros suspicion +3` | Crisis gate and meter, `institution-justice-referrals`, palace safeguard, `centre_audit_substantiated` (4.2) |
| 2.3 | `term-mandate-intelligence` | Domestic monitoring unit | `domestic_monitoring`; `media suspicion +1` per turn | **`domestic_monitoring` is never read.** |
| 2.3 onward | budget tier | **Planning `high` adds `corruption += 0.2` every turn** (`content/ministries.json`) | `corruption` | Everything below |
| 3.1 | `p2-contractor` | Contractor for the first project; option 1 is fast and corrupt | `contractor` 1–3; `corruption +1` (option 1); `corvel_lawsuit` (**never read**) | `institution-accountant`, incident, epilogue |
| 3.2+ | `p3-crisis-avros` (crisis, threshold 9, needs department) | Salgado's department asks Congress to lift Avros's immunity | `avros_outcome` 1 lift / 2 no position / 3 bargain (`corruption +2`, `salgado_resigned`); `avros_charged` | `term-case`, `term-nomination`, `institution-registrar`. **`salgado_resigned` is never read.** |
| 3.2+ | `p3-crisis-impasse` | Buy procedure from the OPP or Avros | `corruption +1`; `shielded_avros` | Crisis meter (−3) |
| 3.3 | `institution-justice-referrals` | Complaint receipts | `justice_referral_action` (**never read**) | none |
| 4.1 | `p3-project-incident` | Local arrangement / hush the trench | `corruption +1`; `cartel_toll`, `trench_hushed` (**never read**) | none |
| 4.1 | `institution-kesht-referral` | Kesht's envelope under custodian rules | `kesht_review_action` (**never read**) | none |
| 4.2–4.3 | `p3-celia-ill`, `personal-specialist-appointment` (4.3–7.1) | Lara may ask for Celia to jump the queue, then keep, return or report it | `celia_preference_requested`, `celia_priority_decision` | `term-late-family`, epilogue. **Not connected to any exposure route.** |
| 4.3 | `institution-accountant` (needs project awarded, `contractor == 1`, `corruption ≥ 2`) | Accountant's two payment references | `accountant_review` referral / audit / receipt | Registrar, nomination, election exposure 0.25 |
| 6.1 | `institution-registrar` | Registrar's copy; with the PEC immunity clause, a Senate notice to Avros | `registrar_followup` (tests only), `avros_notice_status`, `avros_notice_public` | `term-case`, `term-public-record`, election exposure 0.5 |
| 7.3 | `term-case` (needs `crisis_avros` and outcome 3 or `corruption ≥ 3`) | Committee asks for records | `hearing_requested`, `hearing_counsel` (**never read**) | `term-hearing`, election exposure 1 |
| 8.1 | `term-nomination` | Avros present or absent; his delegates block Lara only if he was charged **and** the accountant referred | `nomination_*` | Election |
| 8.1 | `term-hearing` | Answer or resign | `hearing_answered` / `term_ending = resigned` | `term-hearing-finding`, epilogue |
| 8.2 | `term-hearing-finding` | Removal if `corruption ≥ 5 && opinion.pm ≤ −2 && opinion.opp < 0` | `term_ending = removed` / `hearing_closed` (**never read**) | Epilogue (Salgado's two lines) |
| 8.3 | election (`src/game/election.ts`) | `scandal = corruption × 3 × exposure + 8` if hearing | — | — |
| epilogue | `term-epilogue` | Salgado's removed or resigned line; exile if `personal_balance ≥ 5 / 12` | — | — |

**What the trace shows** (`avros-entry` matrix):
- Without the department the crisis never fires, so there is no case and Lara is always reelected, whatever her corruption.
- With the department and an opened envelope, the crisis fires at 3.2 and every such route ends **defeated**, including zero-exposure routes with corruption 1.
- The probe compared the same route with and without the crisis. Approval is unchanged (the +3 has decayed). Growth over the term falls from 13.5% to 10.0% because the generic crisis growth shock in `src/game/growth.ts` applies to a political scandal, and that flips the result.
- Corruption never exceeds 3 on these routes, so removal is not reached.

## 3. Canon and author constraints that apply

- `docs/DECISIONS.md`, "Debt (topic 2)" and "Great projects (topic 3)": two inherited scandals. Luz's overpriced work is GP6, and choosing it means "your own party's tainted work". The CP government had a plain bribery scandal. Projects never fail; follow-ups "can involve corruption".
- `docs/DECISIONS.md`, "Light themes & crises (topic 7)": crises run on hidden pressure meters. The Avros scandal is a crisis "if Salgado's anti-corruption dept was funded". Cartel dominance raises the corruption bar (scandal and impeachment ammunition) and angers Salgado.
- `docs/DECISIONS.md`, "Facts confirmed…": early ending Impeachment means corruption plus the press freedom irony.
- `docs/DECISIONS.md`, "Lara's personal arc (topic 8)": harden / corrupt / hold the line all stay open. Amanda records everything.
- `docs/gdd/07-endings/7.2-ending-scenarios.md`, "Impeachment": a free press enables it and a captured press suppresses it. This is a deliberate tension "worth making legible".
- `docs/story/production/TERM-ENDINGS.md`, "The committee's request": the source may be independent reporting, a referral or the committee's own material. Pressure on the press can limit which facts become public but cannot erase a document held independently. The current canon does not make a free press a mandatory trigger.
- `docs/story/NARRATIVE-CANON.md`, "09 — Personal wealth": a personal wealth dimension with kickbacks as a possible source, and an exile ending after defeat or impeachment. Country outcome and personal outcome stay independent.
- `NARRATIVE-CANON.md`, "13–14 — Lara's career and investigation": Lara's fame comes from a cross-party corruption investigation. The network survived, and some members may be her allies.
- `NARRATIVE-CANON.md`, "48 — Renata Salgado": a former colleague from that investigation, anti-corruption, protective of judicial independence. Conflicts over corruption in Lara's own government carry particular weight.
- `NARRATIVE-CANON.md`, "17–23 — Parties": Avros is the statist bench leader with corruption connections. The OPP lives on patronage and appointments. `pm-popular-movement.md` (Cabinet & Coalition): the party and public opinion drop if Lara reveals corruption inside her own party.
- `NARRATIVE-CANON.md`, "55 — First sample approved": distinguish legitimate party appointments from actual corruption.
- `NARRATIVE-CANON.md`, "60 — Independent production": corruption needs actual downstream resolution. Immoral routes must not be made impossible.
- `NARRATIVE-CANON.md`, "Foundational creative direction": do not impose Lara's motives. Avoid forced moral labels (this bears on the `path_corrupt` and voice lines).
- `docs/story/production/FIRST-TERM-ROUTE-REVIEW.md`, walks 2 and 7: appointment, inducement, personal benefit, referral and public finding need separate evidence. Funding an agency, offending a bloc or receiving an allegation is not enough to remove her. Removal is never automatic.
- `docs/story/production/WRITING-EXCHANGE.md`, "only exposed corruption counts": undiscovered corruption costs nothing at the ballot. The thresholds are: accountant 2, case 3, removal 5.
- Author rules from the brief: no numbers in player text; hide locked options; return to the map between scenes; reuse scenes; refusal, failure and deferral each have a way forward; exactly one effective ending.

## 4. Gaps and defects, ranked

1. **Personal benefit is missing (the fourth stance).** No scene offers Lara money, property or a favour for herself. `corruption` measures the government's arrangements, not Lara's own gain. The exile option is reachable on clean money alone (6 + 8 = 14 ≥ 12). Celia's queue jump is the only personal favour, and it never meets any exposure route.
2. **Removal is practically unreachable.** `term-hearing-finding` needs corruption ≥ 5 **and** PM and OPP opinion negative. The corrupt choices (quiet amendments, shielding Avros, district money, buying the impasse) all raise PM and OPP opinion. No route test reaches a corruption removal; `endings.test.ts` covers only the military removal. The press freedom irony is absent from the logic.
3. **Only one investigator exists, and only the Avros crisis opens the case.** Without the department, `crisis_avros` never fires, so `term-case` and the hearing never play. That is a guaranteed immunity for any president who skips one budget line. The canon offers independent reporting and the committee's own material as other sources.
4. **The Avros crisis carries the generic economic shock.** In the probe this was 3.5 points of term growth, and it flips a winning route to a loss even when the clean option is taken and exposure is zero. Combined with the decaying approval, the clean president's price is invisible and arbitrary (an economy hit) rather than political (the bench and the nomination).
5. **A minor-looking choice dominates: Planning `high` adds `corruption +0.2` per turn.** Over about 18 turns this is +3.6, enough to open the accountant (2) and the case (3) and to multiply the ballot penalty. Funding a ministry generously quietly makes Lara corrupt. That breaks "appointment ≠ offence" and is never shown to the player.
6. **Salgado keeps working after resigning.** `salgado_resigned` is never read. She still appears in `institution-justice-referrals` (3.3), `institution-kesht-referral` (4.1), `institution-accountant` (4.3), `institution-registrar` (6.1) and `term-epilogue`.
7. **Burying costs nothing.** The accountant's "acknowledge receipt only" option, closing the envelope, `corvel_held`, `trench_hushed` and `cartel_toll` have no later reader and no reaction from Salgado, despite her redline.
8. **The clean outcome has no aftermath.** `avros_outcome = 1` sets `avros_charged`, which is read only for Avros's absence at the nomination and the registrar gate. There is no trial, no new bench leader and no bench-leader fight. The PM's anger (opinion −4) is real, but its only scripted consumer needs the accountant referral as well.
9. **The inherited CP bribery scandal is a single line in `p1-panorama` and never returns.** The department's per-turn `vando suspicion +3` feeds no scene I could find.
10. **Envelope custody is undeveloped.** `avros_envelope = 2` ("until the budget has passed") never comes back after the budget. `= 3` (Lara keeps it) is never read as a liability.
11. **Patronage has only upside.** `port_appointed = opp` and `term_districts = private` each add a coalition point. That is right, since an appointment is not an offence, but no scene ever tests a patronage appointee. Kesht's port deputy line reads `port_appointed` once and stops there.
12. **Dead flags** (written, never read): `corvel_held`, `corvel_costed`, `corvel_lawsuit`, `salgado_resigned`, `hearing_counsel`, `hearing_closed`, `kesht_review_action`, `justice_referral_action`, `personal_declaration`, `trench_hushed`, `cartel_toll`, `impasse_outcome`, `domestic_monitoring`, and `registrar_followup` (tests only). `path_hold`, `path_corrupt` and `path_harden` are read only in `p2-reform-vote`, which is not in `chapters.json`; please verify whether anything schedules it. **Reads with no writer:** none found (`constitution.immunity` comes from `pec_immunity` via `advanceTermRecords`).
13. **Canon and continuity slips.**
    - `institution-registrar` calls him "Senator Avros", but `p1-avros-bench` makes him leader of the PM's 24 deputies.
    - `term_ending = removed` is shared by the military and corruption removals, and the epilogue's Salgado line does not tell them apart.
    - `c3t2-ledger-avros` is marked 3.2 in its front matter but listed under 4.3 news.
    - Calendar dates outside this arc: chapter 4 turns 1–2 (21 Feb and 19 May, Year 2) fall before chapter 3 turn 1 (24 May, Year 2), and chapter 3 starts a year after chapter 2. Handed to the orchestrator.

## 5. Proposed skeleton

Principle: keep one `corruption` counter for the government's knowing arrangements, as now, and add one flag for Lara's own gain, `lara_benefit` (a number). Every exposure route reads the two separately. Four new scenes; the rest are changes.

### Stance map after the proposal

| Stance | Seed | Escalation | Decision | Consequence | Nomination / election / epilogue |
|---|---|---|---|---|---|
| Clean, pays the price | Opens the envelope; Corvel to Salgado; published amendments; merit port | Department funded; crisis fires | Lift immunity | NEW `term-bench-after-avros`: the bench elects a Statist heir or Lara's candidate; the PM grudge is shown | Delegates' hostility if the heir wins; small clean-government gain in Tekoku and Ibicuí; epilogue: Avros's trial date, the department's caseload |
| Tolerates Avros | Envelope closed; quiet amendments; `shielded_avros` | Crisis (if department) or Avros's later ask (NEW aftermath, outcome 2) | No position / bargain, or shield him again | Salgado cools or resigns (now read); the bargain becomes evidence | Avros carries the nomination; the case is possible; epilogue: Avros still in his office, Amanda's notebook |
| Deliberate patronage | OPP port, private districts, FC deals, national contractor | Kesht's port deputy is linked to the OPP director (CHANGE kesht-referral); NEW press question | Defend the appointments on the record or lean on the press | Coalition points kept; exposure only if the press or department finds an inducement | Coalition helps the ballot; Ledger story costs exposure 0.5; epilogue: the port's published assessments or the deputy's case |
| Takes for herself | NEW `personal-consultancy-offer`; Celia's queue jump; private declaration page | NEW Salgado's own file or press question | Cooperate, delay, or shut down the department or the press | `lara_benefit` opens removal at the hearing; exile money becomes real | Exposure multiplies `lara_benefit` ×2; epilogue: exile with or without companions, proceedings continue |
| Builds institutions that investigate her | Department funded; justice referrals; accountant referral | NEW `institution-salgado-own-file` opens the case without the Avros crisis | Hand over records / ask her to wait / dismantle the department | The case and hearing are reachable; removal only with Lara's own benefit and a lost blocking minority | Hearing at 8.1; finding at 8.2; final address fragment "decisions still before institutions"; epilogue: the department outlives her |

### NEW `personal-consultancy-offer`: "A Consultancy for the Firm"
- **Slot:** 4.1. **When:** `done.personal-declaration && (flag.contractor == 1 || flag.port_appointed == 'opp' || flag.term_districts == 'private' || flag.amendments == 2)`. **Location:** residence. **Cast:** Amanda, plus a partner from Lara's old firm (unnamed at first).
- **Shows:** a contractor near the government offers her old firm a large retainer. The partner makes clear the money is meant for Lara, or for Celia's private care.
- **Tone:** ordinary and polite. The offer is never called a bribe.
- **Choices:**
  1. "Decline and send the letter to Justice." `lara_offer = reported`; Salgado loyalty +1 (small); feeds the department meter.
  2. "Decline." `lara_offer = declined`.
  3. "Accept through the firm." `lara_benefit += 2`, `personal_balance += 10` (money cost explicit), `lara_offer = accepted`; Amanda notes the date.
  4. "Let it pay for Celia's care." `[show if: done.p3-celia-ill]` `lara_benefit += 1`, `celia_private_care_paid = true`.
- **Consumers:** `personal-declaration` gains a meaning (a filed public copy means an accepted payment must be hidden on the private page; `personal_declaration == review` is where it hides). Also `institution-salgado-own-file`, the press question, `term-hearing-finding`, `term-epilogue` (exile, Celia).
- **If skipped or the condition fails:** no personal benefit; the arc continues on government corruption only.

### NEW `institution-salgado-own-file`: "Her Own Department"
- **Slot:** 6.1. **When:** `flag.anticorruption_formed && !flag.salgado_resigned && (flag.lara_benefit > 0 || flag.corruption >= 3 || flag.accountant_review == 'receipt' || flag.celia_priority_decision == 1)`. **Location:** president's office. **Cast:** Salgado alone.
- **Shows:** the department has opened a file touching the presidency's own decisions. She names which decision, not its conclusion.
- **Tone:** formal and personal at once (former colleagues).
- **Choices:**
  1. "Give the department what it asks for." `own_file = cooperate`; opens `term-case` at 7.3 without `crisis_avros`.
  2. "Ask her to wait until after the election." Salgado resigns (redline); `salgado_resigned`; `corruption +1`; the file still exists (`own_file = pending`) and the committee can reach it.
  3. "Fold the department back into the ministry." `initiative.anticorruption = false`; Salgado resigns; CA −, media − (medium); `own_file = suppressed`; the press question becomes likely.
- **Consumers:** `term-case`, press question, nomination (CA/CP lines), epilogue.
- **If skipped:** it is required when eligible, since a minister forcing a meeting is not optional. With no department it never plays.

### NEW `press-ledger-question`: "The Ledger's Question" (the press channel and the irony)
- **Slot:** 7.1. **When:** `(flag.accountant_review == 'receipt' || flag.trench_hushed || flag.cartel_toll || flag.lara_benefit > 0 || flag.own_file == 'suppressed' || (flag.port_appointed == 'opp' && flag.informants == 1)) && !flag.press_story_closed`. **Location:** capital. **Cast:** Livia, plus a Ledger reporter by phone.
- **Shows:** a reporter has a document the government does not control and asks for comment.
- **Tone:** procedural.
- **Choices:**
  1. "Answer with the record." `press_story = published`; exposure 0.5.
  2. "No comment." `press_story = published`; exposure 0.5; media − (small).
  3. "Ask the owner to hold it." `[show if: flag.domestic_monitoring || opinion.cp >= 2]` `press_story = held`; media − (medium); `press_pressured = true`. The story dies; Amanda records it; if `own_file` or a hearing later exists, `press_pressured` becomes an exhibit.
- **Consumers:** `exposure()`, `term-hearing-finding` (a free press lowers the bar, a pressured one raises it, but the documents still count), `term-epilogue`.
- **If skipped:** the condition simply holds; nothing is published.

### NEW `term-bench-after-avros`: "The Bench Without Its Leader" (or with him)
- **Slot:** 4.3. **When:** `flag.crisis_avros`. **Location:** Congress. **Cast:** Livia, plus a PM deputy (the Statist heir), and Avros himself if outcome 2.
- **Shows:** the bench's price for what happened.
  - Outcome 1: the bench chooses a successor and Lara may back one.
  - Outcome 2: Avros survives weaker and asks for a favour (protect his cousin's contract).
  - Outcome 3: his heir takes over and the acting Justice minister is introduced.
- **Tone:** quiet bookkeeping of loyalty.
- **Choices:**
  - Outcome 1: "Back a reformer" (PM −, nomination harder; `bench_leader = reformer`) or "Let the Statists choose" (PM +; `bench_leader = statist`).
  - Outcome 2: "Grant the favour" (`corruption +1`, `shielded_avros`) or "Refuse" (Avros loyalty −, PM −).
  - Outcome 3: "Confirm the heir" or "Ask for a vote" (PM split).
- **Consumers:** `term-nomination` (delegate lines per `bench_leader`), the Avros trial line in the epilogue, `term-case`.
- **If skipped:** it is required once the crisis has fired; with no crisis Avros stays leader to the end.

### CHANGE `term-hearing-finding` (removal rule)
- Replace `corruption >= 5 && opinion.pm <= -2 && opinion.opp < 0` with:
  - Lara's own exposure: `lara_benefit >= 2`, or `corruption >= 4 && hearing_counsel` absent.
  - **and** no blocking minority: not (PM loyalty ≥ 3 and OPP loyalty ≥ 2).
  - with the press as a modifier: `press_pressured` raises the corruption bar by 1; `press_story == 'published'` lowers it by 1.
- The coalition can still save her, at the price of the bargain, which is already counted in `corruption`. This makes removal reachable but never automatic. Read `hearing_counsel` and `hearing_closed` (final address, epilogue).
- Add a route test for a corruption removal and a resignation.

### CHANGE `term-case` (more than one source)
- **When:** `(flag.crisis_avros && (flag.avros_outcome == 3 || flag.corruption >= 3)) || flag.own_file == 'cooperate' || flag.own_file == 'pending' || (flag.press_story == 'published' && flag.lara_benefit > 0)`.
- Add opening lines per source: the department's file, the newspaper's document, or the bench's instructions.

### CHANGE `p3-crisis-avros` and the crisis entry
- Exclude `avros` from the generic growth shock in `growth.ts`. A scandal is political: use a per-crisis `economic: false` field, or skip it by id.
- Make outcome 1's gain lasting, as a small flag read by the election (`clean_case = true`, +1 in Tekoku and Ibicuí; −1 in Mognagna, Avros's home).
- Have later scenes read `salgado_resigned`.

### CHANGE: Salgado after resignation
- `institution-accountant`, `institution-registrar`, `institution-kesht-referral`, `institution-justice-referrals` and `term-epilogue`: speaker becomes "the acting Justice minister" when `salgado_resigned`.
- `institution-accountant` adds `[salgado loyalty -2]` on the receipt-only option, and sets `accountant_buried = true` (read by `institution-salgado-own-file` and the press question).

### CHANGE `term-mandate-justice` (envelope custody)
- Add line: `[if: flag.avros_envelope == 2]` Salgado: the budget has passed, the envelope is still sealed. Choices: open it now (`avros_envelope = 1`, from now on) or keep it sealed (`envelope_sealed_after_budget = true`, Salgado −).
- `avros_envelope == 3` makes `term-case` ask for "the envelope the President took" (exhibit; raises the bar against Lara by 1 if never opened).

### CHANGE `institution-kesht-referral` (intelligence track)
- `[if: flag.port_appointed == 'opp' && flag.informants == 1]`: the arrested port deputy implicates no one but sits under the OPP director. Mertens asks for a quiet transfer: `port_director_moved` vs `port_director_kept`, read by the press question.
- `[if: flag.domestic_monitoring]`: Kesht offers a private file on Avros's calls. Taking it sets `kesht_avros_file`, which lets `term-bench-after-avros` or `term-budget-bargain` discipline the bench (PM +) but adds `corruption +1` and is an exhibit if a case opens. This is the "harden" route.

### CHANGE: budget and contractor
- Remove `[flag: corruption += 0.2]` from Planning `high` in `content/ministries.json`. If irregularities from speed are wanted, write `project_irregularities += 0.2`, read only by the accountant's `when` and the incident.
- Keep `p2-contractor` option 1 at `corruption +1`.
- The second project round has no contractor choice. Add the national-firm option to the round-2 award scenes, or let `p3-project-incident` repeat for round 2 (see Great Projects).

### CHANGE: inherited CP scandal
- When `anticorruption_formed`, add a 5.2 news item: the CP-era port case reaches court (`popularity.cp -1`, reads `vando`).
- `term-campaign`: Lucas can be attacked with it only if Lara's own `exposure()` is 0.

### CHANGE `term-final-address` and `term-epilogue` (corruption fragment)
Wire the manuscript fragment ("decisions still before institutions") to `hearing_closed` / `own_file`. Add epilogue lines for:
- Avros's trial, or Avros still in office;
- the department surviving Lara, or being folded;
- Amanda's notebook (if `lara_benefit > 0`);
- exile companions (if `lara_offer == 'accepted'`);
- Celia's care paid privately, or a reported queue jump.

## 6. Balance notes

- **Election** (`src/game/election.ts`):
  - Change `exposure()` so `press_story == 'published'` gives 0.5 and `own_file` gives 1 once a hearing exists.
  - Change `scandal()` to `(corruption + 2 × lara_benefit) × scandalPerCorruption × exposure + scandalPublic`. Keep the coefficients.
  - Add `clean_case` +1 / −1 regional as above.
  - Keep `port_appointed` and `term_districts` in `coalitionCount`. Patronage should help unless an inducement is shown.
- **Growth** (`src/game/growth.ts`, `GROWTH_TUNING.crisisShock` / `crisisDrag`): exempt `avros` (and any future scandal crisis). The probe shows the generic shock costs about 3.5 points of term growth and decides the election by itself.
- **Avros crisis meter** (`content/crises.json`): keep threshold 9. Add `flag.lara_benefit` with weight 1 and `flag.accountant_buried` with weight 1. Keep the department gate, because the new own-file and press scenes remove the single-investigator immunity.
- **Removal:** as in the `term-hearing-finding` CHANGE. Target: about 1 in 4 deliberately corrupt routes with the department, a free press and a broken coalition end in removal. Near zero without personal benefit.
- **Resources:** the consultancy pays `personal_balance +10` (named in the scene). Pressuring the press costs media opinion (medium). Dismantling the department costs CA and media (medium) plus Salgado.
- **Salgado:** loyalty −2 on burying the accountant; resignation is final and read.

## 7. Cross-arc dependencies

- **Cartels and security:**
  - `cartel_toll` (the project incident) and `informants` are read by my press question and `kesht-referral`.
  - Cartel dominance should raise `corruption` (DECISIONS topic 7). I need the cartel arc's dominance flag name.
  - Kesht's GDD option to assassinate Avros is left out of this skeleton.
- **Religion:** Tabernacle pastors' corruption is theirs. The department's caseload line in the epilogue can include a pastor if that arc supplies a flag.
- **Nationalism and identity:** none.
- **Education and technology:** none.
- **Regional foreign politics:** none directly.
- **Great powers and debt:** the Zharani and Halvard contractor choices stay as they are. The Fund deferral is not corruption.
- **Great Projects:**
  - GP6 is Luz's tainted work (Corvel). `corvel_held`, `corvel_costed` and `corvel_lawsuit` should be read by that arc's sanitation scenes.
  - Round-2 awards need a contractor or irregularity hook.
  - Projects never fail: the accountant and the incident add cost, not failure.
- **Market economy path:** private district money and the CP platform are already linked in `term-nomination`. A privatisation kickback could reuse `personal-consultancy-offer`'s condition if that arc has a sale scene.
- **State-led economy path:** national consortium / direct contracts and quiet amendments are the Statist patronage route. That arc should not add separate corruption increments without telling this one.
- **Mognagna colonels:** Avros's contracts are in Mognagna. A tolerated colonel network could share `shielded_avros`.
- **Orchestrator:** fix the chapter 3/4 calendar dates; confirm whether `p2-reform-vote` is scheduled anywhere.

## 8. Open questions for the author

1. **Should Lara be able to take money for herself in term 1, or only in term 2?** Default: yes, once (`personal-consultancy-offer`), because canon session 09 names kickbacks and the exile ending already exists.
2. **Should a government with no anti-corruption department be investigable at all?** Default: yes, through the press and the committee (TERM-ENDINGS canon), but only after Lara's own benefit or a buried accountant. The department stays the only route to Avros himself.
3. **Should the coalition be able to block removal?** Default: yes, a blocking minority of PM + OPP loyalty, so tolerating Avros is a real insurance policy with a cost in `corruption`.
4. **Does Avros's case reach a verdict within the term?** Default: no. Trial date only, with the verdict in the epilogue, so the term never resolves a case off-screen.

---

## Review of merged proposal, draft 1

Read against `_MERGED-PROPOSAL.md` (sections 0–6) and the corruption rows of `_PROPOSAL-INDEX.md`. Verdict: **damaged, repairable with three small changes.** Every corruption scene and rule I asked for is placed or accepted by default (consultancy in `p3-year-end` 4.3, own file inside `term-files-reckoning` 6.1, Ledger call at the end of `term-record-review` 7.1, `term-bench-after-avros`, wider `term-case`, my removal rule, the Avros growth exemption, the Planning `high` removal via index C1-21/line 588, `scandal()` with `lara_benefit`). Two merges and one adopted election rule need fixing.

### 1. Whole?

| Stance | After the merge |
|---|---|
| Clean, pays the price | **Breaks** on election rule V7/R4 (see 2a): lifting Avros's immunity is what sets `avros_charged`, so the clean choice now buys half exposure |
| Tolerates Avros | Whole if the aftermath can play when the crisis fires late (2b) |
| Deliberate patronage | Whole (port deputy survives as the Piranhas contact in `p2-kesht`, so the port branch of `institution-kesht-referral` and the press gate still have their fact) |
| Takes for herself | Whole; skipping `p3-year-end` (optional) means no offer, which is a valid route |
| Builds the institutions | Whole; own file at 6.1 → case 7.3 → hearing 8.1 → finding 8.2 gives the required one-turn warning |
| Ignores the arc | Whole: no department, no benefit, no buried evidence → nothing fires, election counts only what was exposed |

### 2. Damage and smallest repairs

**a. "A charged ally counts as half exposure" (section 3, election VF; `mechanics-election.md` R4).** R4 returns 0.5 when `avros_charged && corruption > 0`. `avros_charged` is written only by the *clean* option of `p3-crisis-avros` (outcome 1), and `corruption` is already 1 on routes with no corrupt choice (trace matrix, "corrupt 0" rows). So the president who lifts immunity is scored as half-exposed, while the one who bargains (outcome 3) is not. That inverts the arc and the canon line in `election.ts` ("a clean Lara whose own department exposed Avros is not punished"). Repair: key R4 on Lara's complicity with the charged man, not on the charge:
`exposure 0.5 when flag.avros_charged && (flag.amendments == 2 || flag.shielded_avros || flag.avros_envelope == 2 || flag.corvel_held || flag.impasse_outcome == 6)`. This still closes G10 (that route used quiet amendments) and keeps `clean_case` (+1 Tekoku and Ibicuí, −1 Mognagna) as the only effect on a clean route.

**b. `term-bench-after-avros` pinned to 4.3.** The crisis can fire from the end of 3.2 to chapter 7, and the new one-crisis-per-turn rule (section 1) will delay it further whenever the strike or impasse meter is higher. If it fires at the end of 4.3 or later, the aftermath never plays and the tolerate and clean stances lose their consequence. Repair: make it floating, `when: flag.crisis_avros && !done.term-bench-after-avros`, chapter/turn window 4.1–7.1, required once eligible (it plays on the first turn after the crisis). `term-nomination` already reads `bench_leader` with a default.

**c. Avros crisis under the one-crisis queue.** Its pressure keeps rising while queued; that is fine. But `term-case` needs `crisis_avros` on the Avros source, and the case slot is 7.3. Repair: no crisis other than terminal ones may displace `avros` after 6.3, or `term-case` reads the department's file (`own_file`) as today's proposal already allows. The second is already in the merge, so only state it: the Avros branch of the case is lost if the crisis has not fired by the end of 7.2, and the own-file and press branches remain.

### 3. Wrong or worth checking

- Section 3 "Security and endings" says removal needs "Lara's own benefit or high government corruption without a blocking coalition". Correct. The endings dossier's competing condition (`corruption >= 4 && opinion.pm <= -2 && (opinion.opp < 2 || anticorruption_formed)`) should be dropped, not merged; it keeps the PM-hostility clause that makes corrupt routes unreachable.
- Cartels' C1-16 (count `cartel_toll` and dominance in `scandal()`): only acceptable as a multiplier on an existing exposure route; a hidden toll must cost nothing at the ballot ("only exposed corruption counts"). Please say so in the tuning pass.
- `p3-year-end` hosting the consultancy: put the offer before Amanda's reading of the course, so her reading can see the answer; the Celia option needs `done.p3-celia-ill` (4.2), which holds at 4.3.
- `institution-salgado-own-file` hosted in a required scene: keep its own gate (`!salgado_resigned`); the acting Justice minister must not inherit the conversation, because its point is the former colleague.
- The merge does not mention `institution-kesht-referral` (4.1). By section 0's default its CHANGE stands; note that its Kesht line should name the Piranhas, not the Red Tree, once the cartels split the list.

---

## Review round 2 (commit cd6f6fa)

Read `_HANDOFF.md`, the 1 December answers in `docs/AUTHOR-DIRECTION-2026-11-30.md`, and the arc's live scenes. I ran four probe routes through `tests/routes/harness.ts` from a scratch script; nothing in the repo changed.

### Probe routes

| Route | Result |
|---|---|
| Accept the 4.3 letter; Ledger "no comment" (default) | `press_story = published` → `case_source = press` → hearing → **removed** (PM 6.6, OPP 1.1, so no blocking minority) |
| Same, with the department mandate picked | Same; the department was not formed on the default budget (the Justice tier does not allow it), so the own-file branch was not exercised naturally |
| Quiet amendments, envelope opened, Avros bargain picked, no department | Crisis never fires; corruption 3, nothing exposed → ordinary **defeat** |

### 1. Complete?

Mostly. Seed (1.2 envelope, 1.3 bench, 2.1 port, 2.2 districts, 3.1 contractor) → crisis (from 3.2) → `term-bench-after-avros` (floating) → 4.3 offer → 6.1 own file → 7.1 Ledger → 7.3 case → 8.1 hearing → 8.2 finding → epilogue. Every link has a reader.

Weak links:
- **The enrichment road ends almost automatically.** One accepted letter, then the default "no comment", leads to removal unless the coalition holds a blocking minority. The only way to bury it is "call the owner", which needs `domestic_monitoring` or Capital Party opinion ≥ 2. The scandal cannot stay buried at a believable cost for most players.
- **The political road without the department never reaches an ending of its own.** That is by design: it is the "hidden corruption" election family. But nothing between 4.3 and 8.3 reminds her it is there.
- `accountant_buried` (the cost of burying the accountant) was not built.

### 2. Do decisions matter?

People do come back:
- Avros at the aftermath and the nomination.
- Salgado at 6.1.
- Amanda at 4.3 and 6.2.
- The Ledger at 7.1.
- The clerk at 8.1 and 8.2.

Compass marks:
- The Avros crisis, the port, the accountant and the case carry none.
- `term-files-reckoning` marks FORCE, which belongs to the files items, not the own-file beat.

Recommendation: mark the own-file and press choices on STRUCT with the sign already used for the Jaguars and domestic monitoring. Folding the department and calling the owner move toward executive control. Cooperating, answering with the record and lifting immunity move the other way. The bench and contractor choices can stay unmarked (the dossier's "weak case").

### 3. Wrong or against canon

- **Lara never had a firm** (`NARRATIVE-CANON.md` "13–14": law, public prosecutor, NGO legal aid, senator). Five places assume one:
  - `p3-year-end` firm-letter;
  - `personal-declaration` holdings ("buy back your partnership share");
  - `term-record-review` line 192;
  - `term-hearing-finding` line 22;
  - `personal-amanda-crossroads` note.

  `term-files-reckoning` line 155 is neutral ("a firm that holds federal contracts").
- The letter's gate includes `corruption >= 1`. Corruption is 1 or more on almost every route, so the gate is effectively always open.
- "10.0 a year" and "eight thousand" are writer figures (balance pass).

### 4. Replacement for the firm's letter (keeps every reader of `lara_benefit` / `lara_offer`)

**The giver is Pelan Avros, through his cousin's company.** Both are canon and live:
- the cousin's accounts in `p3-crisis-avros`;
- the cousin's paving contract in `term-bench-after-avros`;
- the Statists' creed in `pm-popular-movement.md` ("we grant ourselves a generous retirement").

**At 4.3, inside Amanda's folder:**
- Face A, while Avros still leads the bench (`!avros_charged && avros_outcome != 3`): a sealed envelope from Avros. It is the 1.2 envelope motif returned, now from him. The cousin's company has set aside "the President's share" of the works margin. It can be paid to her, or "toward whatever your mother needs".
- Face B, if Avros is already gone and a contractor exists (`contractor == 1` or sanitation with Corvel): the Corvel director named in Salgado's Avros file makes the same offer.
- If neither holds, there is no offer.

The four choices, their flags and amounts stay as they are. Only the giver changes.

**The tie that fixes the "automatic" problem.** The press gate for `lara_benefit` becomes "the network breaks": the Ledger gets the document only when one of these holds:
- `avros_charged`;
- `avros_outcome == 3`;
- the cousin's firm was refused (`bench_after == 'refused'` in the aftermath);
- `own_file`;
- `amanda_status == 'witness'` or `'her_call'`.

Until then Avros holds the receipt. Burying it then has a believable price that is already in the game: keep Avros in his chair (`shielded_avros`, the aftermath favour, Avros on the Movement ticket on the Capital Party route).

**Lines to change** (flags unchanged):
- `p3-crisis-avros` gains one line when `lara_offer == 'accepted'`: Salgado's bank records include a transfer from the cousin's account. Lifting immunity now risks her own file.
- `term-record-review` 192: "It concerns Pelan Avros's cousin's company. And a payment to you."
- `term-hearing-finding` 22: "The finding rests on the payment from that company."

**`personal-declaration` holdings.** Replace the partnership buyback with an asset Lara can plausibly hold. Recommended: the sale of her flat in Ibicuí, now that she lives at the residence (a minimal invention, to confirm with the author). Keep the amount and `personal_sale_*`, so the clean exile money still works.

**Market face (optional, no new scene).** If the 5.1 asset sales or the 7.2 concession terms are signed, the buyer's success fee can write `lara_benefit` through the same four choices, hosted in `term-katanai-terms`.

### 5. Both roads to an ending

- **Enrichment:** offer → own file or press → case → hearing → removal or resignation. It is playable today (the probe reached removal), and with the gate above it is no longer automatic. Exile on the money comes in the epilogue.
- **Political ends:**
  - Quiet amendments, deals, buying the impasse and the Avros bargain lead, with the department, to the bench case → resignation (`avros.test.ts`) or removal (corruption ≥ 4, or ≥ 3 with a published story).
  - Without the department they lead only to the election (scandal by exposure).
- The two roads add together in `corruptionUnits`, so they are not exclusive.

## How it feels now (2 December)

Corruption lives in meetings with Pelan Avros, Salgado and Amanda: a sealed envelope, the bench's district money, who builds the works, then a private envelope from Avros offering her a share. Underneath, what she arranges stays harmless until someone holds the paper. A president who opens the envelope and funds Salgado sees Avros charged, loses his bench and pays at the nomination. One who keeps Avros close and takes his money stays safe while he stands, but if his network breaks, the Ledger prints it and the hearing can remove her or let her resign and leave rich. One who trades favours only for votes usually just faces the election. Still weak: without Salgado's department, political arrangements stay invisible until the count.

### After the vote and the crises were moved into the simulation (4 December)

Corruption now has a figure behind it. What she tolerates adds to graft at once; a Justice department left without money lets it grow by itself, quietly, and funding the courts brings it down again; cartels she has an understanding with add to it. None of it costs a vote while it is hidden. When a story is printed or a case reaches a hearing, every state turns against her that week, and the hearing's weight fades only slowly. The hearing's finding reads the same figure, so a clean president with a broke Justice department can still be found wanting.
