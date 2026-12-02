# Arc audit: Lara's personal arc

Specialist dossier, read-only pass on `story/first-term-backbones`. Scope: the theme "what power does to an honest person" (harden / corrupt / hold the line), the voice, Amanda, Celia and the family, Marco, Mertens's evening, Livia, personal money and the declaration, the voluntary departure, and the personal epilogues.

## 1. Verdict

The family and friendship strand is the most carefully wired personal material in the game, but it is a care-logistics story, not the theme. Celia's admission, calls, specialist, rides, Saturday lunch and the clinic promise all have writers and readers through to the epilogue, and Amanda has a real separate friendship (office, café, epilogue call, the trip abroad). The theme does not exist in live play. `path_hold`, `path_harden`, `path_corrupt` and `voice` are written by about twenty choices in chapters 1–4 and by the money whip deals, but the only live reader is one thought line in `p1-tamarin` at 1.3; Amanda's verdict on Lara's course sits in `p2-reform-vote`, which is no longer on the calendar. So no player can travel any of the three directions past chapter 1 and be told which one they are on, Amanda never notices a compromise, the mother cannot die, chapters 2, 5 and 6 have no guaranteed private scene, and ignoring the family ends with no acknowledgement at all. Six changes and four new scenes fix this (section 5).

## 2. The arc today

Live calendar from `content/chapters.json`; unscheduled scenes are offered by `src/game/game.ts` `isAvailable` from their `chapter`/`turn` while `when` holds. "Dead" means written and never read anywhere in `content/` or `src/`.

| Slot | Scene | What happens | Flags / effects written | Read by |
|---|---|---|---|---|
| 1.1 | `p1-first-night` | Residence, Amanda's sandwiches, the jacket memory, port callbacks; call from Celia with father, brother and sister present; the sewer sign | `amanda_jacket_callback` 1/2/3; `mother_invited_residence` (dead); `promised_mother_street`; `mother_visit_next_month`; `first_night_activity` (dead); `seen_first_night` (dead) | jacket → `personal-amanda-office`, `personal-amanda-afternoon`; `promised_mother_street` → `p2-site-tamarin`; `mother_visit_next_month` → `p1-tamarin`, `term-story.ts` `mother_opening_visit` → `p2-celia` |
| 1.2 | `p1-treasury-briefing`, `p1-justice-briefing`, `p1-defense-jaguars`, `p1-health-briefing` | Political scenes that carry the theme counters | `voice +=1`, `path_* +=1` on about ten choices | Only `p1-tamarin` (`voice >= 3`) |
| 1.3 | `p1-avros-bench` | Same | `path_*`, `voice` | Same |
| 1.3 | `p1-tamarin` | Celia's savings (keep / Marco's kitchen with Lara's promise / pay for the street), Marco's strike warning | `celia_savings` 1/2/3 (only 3 read, by news `c1t3-voice-celia`); `mother_street_guaranteed`; `marco_deadline` (dead in live `crises.json`); `warned_marco` (strikes meter); `tamarin_names` (dead); `seen_tamarin` (dead); `celia`/`marco` loyalty (never read); `path_*`, `voice` | voice line at `voice >= 3` |
| 2.1 | `personal-declaration` | Asset declaration, firm buyback offer | `personal_declaration` (dead); `personal_sale_authorized` → `personal_sale_due` → `personal_balance +8` | Epilogue departure |
| 2.2 | — | **No private scene** | | |
| 2.3 | — | **No private scene** (`p2-reform-vote`, Amanda's six-month reading, is off the calendar) | | |
| 3.1 | `p3-marco` | Kitchen with Sena, only if strikes have not fired | `strike_palliatives`, `port_talks`, `path_harden`, `seen_marco` (dead) | Strikes meter |
| 3.2 | `p2-celia` | Celia fainted at church; doctor / August appointment / move; pastor's photograph; Marco on the slopes; dinner | `celia_doctor` (dead), `mother_asked_to_move` (dead), `pastor_photo` (news), `pastor_photo_refused` (dead), `promised_tabernacle_visit`, `stayed_for_dinner` (dead), `seen_celia_may` (dead), `path_*`, `voice` | `party-tabernacle-visit` (4.2), news |
| 3.3 | — | **No private scene** | | |
| 4.2 | `p3-celia-ill` | Katanaí General, father at the bedside; care preference; Dara and the queue; stay the day (1 PT); next-day call (1 PT) | `celia_ill`, `celia_private_care_intent`, `celia_public_ward`, `celia_move_offer_status = 2`, `celia_specialist_requested`, `celia_preference_requested`, `celia_neighbour_request`, `stayed_with_celia` (dead), `celia_ward_call_status` | Specialist, rides, late family, epilogue; readable `r8-katanai-hospital` (see defect 9) |
| 4.3 | `p3-year-end` | Mertens's list and family plans; Amanda's folders; "stay a little longer"; Celia's message | `mertens_break_protected` (epilogue), `mertens_petition_route`, `midpoint_record` (dead), `amanda_private_contact`, `celia_call_status = 1` | Epilogue, `personal-amanda-office`, `personal-celia-call` |
| 4.3–7.1 | `personal-specialist-appointment` | Dara's reply; keep / return / report the queue jump | `celia_specialist_priority_status`, `celia_priority_decision` | `term-late-family`, epilogue (Salgado) |
| 5.1 | `personal-celia-call` | Call home; **both options cost 1 PT and the scene is hidden at PT 0** | `celia_call_status = 2`; else `term-story.ts` sets 3 after 5.1 | `term-late-family`, epilogue |
| 5.1+ | `personal-celia-rides` | Pay 2 from own money or let the sister drive | `personal_balance -2`, `celia_ride_arrangement` | Late family, epilogue |
| 5.x | — | **Nothing guaranteed** (call and rides are conditional) | | |
| 6.3 | `personal-marco-kitchen` | Closing the kitchen; dry dishes (1 PT); bus question | `marco_kitchen_help`, `marco_route_enquiry` | Epilogue; `region-ibicui-marco-bus` (7.x, 2 FC) |
| 6.x | — | Otherwise **nothing**; no Amanda scene between 4.3 and 7.2 | | |
| 7.2 | `personal-amanda-office` | Amanda's own job; asks how far she may decide; lunch invitation | `amanda_diary_instruction`, `amanda_lunch = agreed` | `personal-amanda-diary`, `personal-amanda-afternoon`, `term-story.ts` (missed at ch8) |
| 7.2 | `term-late-family` | Saturday lunch: father, sister, brother's baking dish; calls remembered; residence dates; care outcomes; sanitation street; sister's application; clinic promise | `late_family_visit`, `celia_move_offer_status 3/4`, `sister_application` (dead), `celia_clinic_commitment` | Epilogue, memorial |
| 7.3 | `personal-amanda-afternoon` / `personal-amanda-diary` | Café; district clerks | `amanda_lunch = attended`, `amanda_lunch_again`, `amanda_diary_result` | Epilogue |
| 8.2 | `term-last-interview` | Handover question (political, not personal) | `interview_record` | Epilogue |
| 8.3 | `term-last-afternoon` | Livia's handover notice (no candidacy) | `handover_notice` (dead) | — |
| end | `term-epilogue` | Reelected: Celia, Amanda, Marco lines and the clinic morning. Defeated / handover / hearing removal / resignation: home for lunch, Amanda's call, constituency office, voluntary departure (5 or 12 of own money), Amanda for the first week | `epilogue_personal`, `amanda_travel_answer`, `amanda_epilogue_plan` (dead), `celia_clinic_commitment` kept/released/missed | End |
| end | `term-memorial` | Fatal ending: one Amanda line | — | End |

Other characters in scope. **Mertens's quiet evening** is `p3-year-end` (family plans, `mertens_break_protected`, thanked in the epilogue): complete and small. **Livia** has an office and party arc (`party-livia-conference` 7.3, `party-livia-handoff` 8.1, `party-livia-first-agenda` 8.2, departure logic in `term-story.ts`); it is political and works; it has no personal moment with Lara and does not need one for this pass.

## 3. Canon and author constraints

- `docs/DECISIONS.md`, "Lara's personal arc (topic 8 — closed)": three directions open; the voice appears when she compromises, tone shifts, no number; Amanda records everything; the mother may die in term 1; personal scenes cost no PT to watch, decisions inside can cost; personal and political must cross.
- `docs/story/NARRATIVE-CANON.md`, "Foundational creative direction" (latest, overrides the BIBLE): fixed biography, player-defined motives; "do not impose internal thoughts or emotions; allow optional thought choices"; the voice and the `path_*` framing "need review; not a commitment to remove"; avoid forced moral labels on ambiguous choices.
- Same file, "10–12 — Lara's personal life and family": Lara 42; both parents and two siblings (working ages: father 69, mother 65, brother 47, sister 33); ordinary family scenes, not allegory; wealth, attention and nepotism may touch the family; "existing Celia illness, father absence … and voice plot must not constrain the redesign".
- Same file, "45 — Amanda Troes": friendship and professional loyalty are distinct; she may resign and stay a friend, or become estranged; not an unconditional loyalist or a permanent moral commentator. "10–12": possible outcomes friendship, disagreement, estrangement, complicity or resignation.
- Same file, "09 — Personal wealth": a personal money dimension independent of FC, with uses besides accumulation (family, causes, campaign, lifestyle); kickbacks a possible source; the abroad ending after defeat or impeachment; country outcome and personal outcome independent.
- Same file, "Author direction — extensive scene personalization": endings carry conditional companions and callbacks; do not make companionship automatic.
- Same file, "46 — Caio Mertens": professional relationship from the Senate; may become friendship or contempt; he dislikes rigid refusal of every concession.
- Same file, "58": fewer mandatory choice interruptions; two options are enough.
- `docs/story/BIBLE.md`, "Lara Vento" and "Personal cast": voice tone tiers (0–1 tentative, 2–4 fluent, 5+ bored; smaller and sarcastic if hold leads; drops "just" if harden leads; one line per scene). Amanda's redline: being asked to destroy a record. Celia's death "never before chapter 3". Parts of this section are superseded by canon 10–12 (widow, seventies).
- `docs/story/production/FIRST-TERM-HANDOFF.md`, "Next writing and design pass": a personal choice must matter on a politically quiet term. "Known incomplete areas": personal finances, departure companions, residence and care arrangements.
- Author rules in the task brief: no numbers in player text (money may be explicit), locked options hidden, back to the map between scenes, prefer reuse to new chains, refusal and deferral need a way forward, exactly one effective ending, personal epilogues independent of the election.

## 4. Gaps and defects, ranked

1. **The theme has no reader (blocker).** In live play `path_hold`, `path_harden`, `path_corrupt` are read nowhere, and `voice` only at `p1-tamarin` (`voice >= 3`, one line, 1.3). `p2-reform-vote`, the only scene where Amanda says which course Lara is on, has `scheduled: true` and is not listed in `chapters.json`, so `isAvailable` hides it in the full term. After 1.3, nothing in the game reflects the direction.
2. **No writes after chapter 4.** No scene in `content/scenes/term/` writes `path_*` or `voice`. Only the money whip deals (`src/game/politics.ts` `whipOptions`, `medium-fc` and `high`) keep raising `voice` and `path_corrupt`. So the direction is set by ch1 briefings and then frozen, except for buying votes.
3. **Amanda never notices a compromise.** Her loyalty starts at 9 and nothing lowers it; `loyalty.amanda < 7` (the cooler line in `personal-amanda-office`) is unreachable. No scene puts her redline (destroying a record) in play. Her canon outcomes (complicity, resignation, estrangement) have no route.
4. **Celia cannot die, and there is no "she lives" counterpart that knows it was a risk.** No scene, flag or meter. The ward scene (4.2) is a recovery by construction.
5. **Family contradictions.** `p1-first-night`, `p3-celia-ill`, `personal-celia-call`, `personal-celia-rides` and `term-late-family` have a living father and two siblings (canon 10–12). `p1-tamarin` gives Celia's age as 74 and her savings as "from my pension and from your father"; `p2-celia` has Celia talk "about your father for the first time in years". Both read as a widow (old BIBLE). `p2-celia` also opens "a Sunday in May" in the 17 July slot.
6. **Empty chapters.** No private scene at all in chapter 2 (`personal-declaration` is a form) and none guaranteed in chapters 5 and 6. A quiet-term player who did not pick `celia_call_status = 1` at 4.3 or private care at 4.2 gets nothing between 4.3 and 6.3.
7. **`personal-celia-call` charges PT to watch.** Both options cost 1 PT and the `when` hides the scene at `PT < 1`. That breaks "personal scenes cost no PT to watch" and silently converts a short purse into a missed call.
8. **Ignoring the family has no voice.** If `p1-tamarin` and `p2-celia` are skipped and `p3-celia-ill` is closed at "Ask my father to call", `term-late-family` still opens (its `when` includes `flag.celia_ill`), but if all are skipped it never appears, the epilogue "home for lunch" is hidden, and no one says anything about the absence.
9. **Readable timing.** `r8-katanai-hospital` and `r8-katanai-military` (`content/readables.json`) sit at 3.2 but `p3-celia-ill` plays at 4.2; `celia_privileged` has no writer at all. `r9-tamarin-pipe` reads the prototype `great_project == 6`.
10. **Personal money has one source and few uses.** `personal_balance` = 6 at chapter 2, +8 from the buyback; spent only on rides (2) and the departure (5 / 12). No salary accrual, no family help, no donation, no campaign use, and no way to earn it dishonestly (the corruption dossier's finding 1). Clean money alone (6 + 8 = 14) buys the longer lease, so the "rich exile" ending is not a corrupt ending.
11. **Personal epilogue not fully independent of the ending.** The choice block (`## requests`) is shown for defeated, handover, hearing removal and resignation. Removal by `term-civilian-authority` sets neither `ending_free_to_travel` nor `ending_private_contact_available`, so that Lara gets no personal options. Reelected gets lines, no choice. `term-memorial` has one Amanda line; `term-strait-bulletin` has none.
12. **Choices with no consequence (dead flags).** `mother_invited_residence`, `first_night_activity`, `seen_first_night`, `celia_savings` 1, `tamarin_names`, `seen_tamarin`, `marco_deadline` (live `crises.json` no longer reads it; only the test fixture does), `celia_doctor`, `mother_asked_to_move`, `pastor_photo_refused`, `stayed_for_dinner`, `seen_celia_may`, `seen_marco`, `stayed_with_celia`, `seen_celia_ill`, `midpoint_record`, `personal_declaration`, `sister_application`, `handover_notice`, `amanda_epilogue_plan`, and the `celia` and `marco` loyalty changes (no `loyalty.celia` or `loyalty.marco` reader). `mother_visits_promised` (BIBLE, DECISIONS example) has no writer.
13. **Forced moral labels.** `p2-celia` "Leave before dinner" writes `path_harden`; `p2-celia` "August appointment" writes `path_hold`; `p1-tamarin` "It's your money" writes `voice`. Leaving for work, or respecting a mother's decision, is not hardening or compromise (canon foundational direction).
14. **A minor-looking choice that dominates.** `p1-tamarin` choice 2 (`mother_street_guaranteed`) quietly decides which sanitation lane Planning offers in `p2-site-tamarin` and Celia's last word on the street in `term-late-family`. That is good crossing, but it is the only personal choice with a long political tail; it carries more weight than the hospital or the queue jump. Keep it; give the others comparable tails (section 5).

What works and should be kept: the care chain (ward → specialist → rides → lunch → clinic morning) and its health-budget crossing; Amanda's café and the trip abroad; Marco's bus; Mertens's weekend; the reelected epilogue lines.

### Can a player travel each direction and be told?

| | Seed | Deepens | Point of no return | Told by | Personal epilogue |
|---|---|---|---|---|---|
| **Hold the line** | 1.1–1.3 refusals (port price, envelope opened, savings kept) | nothing after 4.x | none | nobody after 1.3 | none specific |
| **Harden** | 1.2–1.3 (envelope taken, amendments cut, Marco warned) | 3.1 (`p3-marco` refusal), strikes by force (not tagged) | none | nobody | none |
| **Corrupt** | 1.2 (envelope closed, Corvel held) | money whip deals (live), contractor, hushed trench | none; no personal gain exists | nobody | exile exists but is reachable clean |

Answer: **no**. Each direction has a seed and, for corrupt, a live engine; none is read, none has a point of no return, and no person names it.

### Crossings today

Personal → political (live): `celia_savings == 3` → Katanaí Voice story; `pastor_photo` / `promised_tabernacle_visit` → FFF opinion and the Tabernacle visit; `mother_street_guaranteed` → sanitation lane; `warned_marco` → strikes meter; `celia_priority_decision == 3` → Salgado's hospital review; `marco_route_enquiry` → late bus (2 FC); `amanda_diary_instruction` → district clerks (1 PT). Political → personal (live): `budget.health` and `initiative.public_health` → specialist date and clinic letters; sanitation order and operation → Celia's street; strikes fired → no `p3-marco`; `ibicui_port_rota` → bus. Both directions have at least three. None touches the theme or Amanda.

## 5. Proposed skeleton

Four NEW scenes, eight CHANGEs, one engine helper. All flags named here are new unless marked existing.

### ENGINE `lara_course` (in `prepareStoryTurn`, `src/game/term-story.ts`)

- At the start of chapters 3, 5 and 7 compute `lara_course` from existing counters: `hold = path_hold`, `harden = path_harden`, `corrupt = path_corrupt + lara_benefit*2` (`lara_benefit` from the corruption dossier). Leader by 2 or more → that value; otherwise `'open'`.
- Set `lara_course_locked = lara_course` at 7.1 if the lead is 3 or more, or earlier by the points of no return below. After lock, `lara_course` stops moving (epilogue stability).
- Never shown. Read only by voice lines, Amanda, Celia and Marco lines, and the epilogue.
- If skipped (never implemented): everything below degrades to the `'open'` variants.

### CHANGE tagging pass (several existing scenes)

- Remove forced labels: `p2-celia` "Leave before dinner" (drop `path_harden`), "August appointment" (drop `path_hold`), `p1-tamarin` "It's your money" (drop `voice`).
- Add tags to term scenes whose meaning is unambiguous: `personal-specialist-appointment` "Keep Celia's earlier date" → `path_corrupt +1`, `voice +1`; "send the record to Renata" → `path_hold +1`. `personal-declaration` "review the private page first" → `voice +1` only if a hidden payment exists (corruption dossier). Strikes by force (`p3-crisis-strikes` option 3, `strike_force_used`) → `path_harden +1`. `term-hearing` "Sign the resignation" → no tag. Corruption-dossier new scenes (`personal-consultancy-offer` accept, press held) → `path_corrupt`, `voice`. Labour and cartel dossiers' coercive choices (army on the port, mass detention) → `path_harden`.
- Rule for writers: tag only trading or concealing (corrupt), overriding people by force or command (harden), and refusing a trade at a visible cost (hold). Leave ambiguous choices untagged.

### CHANGE the voice (rule, applied in about five places)

- Shows: one italic line right after a compromising choice, in Lara's own words of the reason she just gave. No feelings, no orders, no number. To meet canon's "optional thought", the line follows only a choice the player made; it never appears in a scene where she compromised nothing.
- Tiers (BIBLE): `voice` 1 tentative; 2–4 fluent and practical; 5+ bored. `lara_course == 'hold'` → shorter, almost sarcastic; `'harden'` → drops "just".
- Places: `p1-justice-briefing` (envelope closed), `p2-contractor` (pay their prices), `p3-project-incident` (keep it quiet), `personal-specialist-appointment` (keep the earlier date), `personal-consultancy-offer` accept (corruption dossier). Keep the existing `p1-tamarin` line but move its trigger to the car only if one of the 1.2–1.3 compromises was taken.
- Tone: quiet, plain, never explained.
- Skipped: no voice; the theme is still carried by Amanda and Celia.

### CHANGE `p3-year-end` (4.3): Amanda reads the year back

- Reuse the approved "totals" passage from the dead `p2-reform-vote` (three variants by course) as a new option in the residence hub: "What have you written down?" `[once]`.
- Variants by `lara_course`: hold ("You've said no more often than yes. It's cost you some friends."), harden ("You've stopped asking me what I think before you decide."), corrupt ("Each arrangement has a good reason in my notebook. I wrote the reasons as you gave them."), open (she reads one specific promise kept and one missed, from existing flags).
- Choices: "Keep writing everything." `amanda_record = full` / "Some things don't need to be in it." `amanda_record = partial`, `voice +1` / "Why do you keep it?" `amanda_record = asked` (she answers: protection, not a weapon).
- Consumers: `personal-amanda-crossroads`, epilogue. Skipped: `amanda_record` unset = `full`.
- Also: drop the dead `midpoint_record` or have the epilogue read it.

### NEW `personal-family-call` — "Sunday Call" (2.2)

- `when`: `done.p1-first-night`. Location: residence (telephone). Cast: Celia, father, brother. Free to watch.
- Shows: an ordinary call during budget week; the brother's shop is stuck on a municipal permit and he grumbles about bureaucracy; Celia asks when Lara will visit again. Ordinary family, not allegory.
- Tone: warm, a little noisy, everyone talking at once.
- Choices: (a) "I'll come once a month." `mother_visits_promised = true` — enables a free action "Visit Vila Tamarin" (1 PT, chapters 3–7; each visit `celia_visits += 1`, small Ibicuí approval as people see her on the street). (b) "I'll come when I can." nothing. Permit: (c) "I'll ask someone to look at it." `brother_permit = asked`, `path_corrupt +1`, `voice +1` (nepotism seed) / (d) "Go through the office like everyone else." `brother_permit = ordinary` / (e) let it pass.
- Consumers: `personal-celia-sunday`, `term-late-family` (visits kept or broken; the brother's permit came through "faster than anyone's"), Clarion or Voice news (`brother_permit == 'asked'` from 4.x: small media and PM cost, a corruption-arc press question if the department exists).
- Skipped: no promise, no permit story.

### CHANGE `personal-celia-call` (5.1)

- Add a free third option ("Just to say hello.", no PT, `celia_call_status = 2`, no loyalty) and drop `PT >= 1` from `when`. Keep the 1 PT options as the longer call.

### NEW `personal-celia-sunday` — "Second Sunday" (5.3)

- `when`: `!flag.celia_died && (done.p2-celia || done.p3-celia-ill || flag.mother_visits_promised)`. Location: Vila Tamarin. Cast: Celia, father, sister; Ivone in the doorway; Marco if `marco_kitchen_help` or `done.p3-marco`. Free to watch.
- Shows: the mid-term family beat for every route, quiet or not. Celia's health in passing, from care flags (rides, residence stay, specialist). One family member raises the government in their own voice, keyed to course: the sister on nepotism if `brother_permit == 'asked'` or `celia_priority_decision == 1`; the father proud of a refusal if `lara_course == 'hold'`; Celia, sharp, if `lara_course == 'harden'` ("You talk to us like a briefing now."). If `mother_visits_promised` and `celia_visits < 2`, Celia says she stopped keeping the afternoons free.
- Tone: domestic, funny, one honest line.
- Choices: (a) Celia's own money for a cause: her church's kitchen, Marco's kitchen, or nothing (`celia_gift = church | kitchen | none`; church → small FFF warmth and a Tabernacle newsletter; kitchen → small unions and CV warmth). (b) Lara's own money to help: pay the sister's course or the brother's debts (`personal_balance -2`, `family_helped = true`). (c) Stay the evening (1 PT, `celia_visits += 1`).
- Consumers: `celia_health` (below), `term-late-family`, epilogue. Skipped: `celia_visits` unchanged; late family reads absence.

### ENGINE `celia_health` meter and NEW `personal-celia-farewell` — "Katanaí, in the Rain" (6.3)

- Meter (hidden, computed at 6.2 in `prepareStoryTurn`, built like the crisis meters): `budget.health == 'cut'` (+2), `celia_specialist_priority_status == 3` (+1), no `celia_ride_arrangement` and no residence stay (+1), `!initiative.public_health` (+1), `celia_doctor` (−1), `celia_private_care_intent` or `celia_move_offer_status == 3` (−1), `celia_visits >= 2` (−1). Then `storyRoll(state, 'celia_health')` against a chance of about 5% at the floor rising to about 35% at the top. Sets `celia_died = true` (never before chapter 6; requires `celia_ill`).
- Scene `when`: `flag.celia_died`. Location: Katanaí, the church and the house. Cast: father, sister, brother, Amanda, Marco, Ivone; Pastor Ezequiel if `pastor_photo` or `promised_tabernacle_visit`. Free to watch.
- Shows: the funeral and the afternoon after. The house is full. People Lara met at the kitchen come. The press waits at the bottom of the hill.
- Tone: plain, unhurried; grief shown by people, never by narration of Lara's feelings.
- Choices: (a) private funeral, press kept out (`funeral = private`; small media cost); (b) open funeral (`funeral = public`; national sympathy, small approval everywhere for one chapter; FFF warmer if the pastor leads it); (c) Lara pays it from her own money or lets the family share (`personal_balance -3` or `funeral_shared`). Then one line with Amanda: she stays until the last guest leaves.
- Consumers: `term-late-family` becomes "Saturday at your father's" (below), campaign Ibicuí stop (one line), epilogue (`celia_died` variants), memorial.
- If she lives: no scene. Celia's survival is acknowledged at `term-late-family` by a line that knows the scare (`celia_ill`).

### CHANGE `term-late-family` (7.2)

- `when`: add `|| flag.mother_visits_promised || done.personal-family-call` so a quiet family-ignoring route still gets the lunch.
- If `celia_died`: father hosts; the sister has Celia's clinic card; the clinic-promise branch becomes "Would you come with Dad to his check-up?" (same flag `celia_clinic_commitment`).
- Add an absence line: if Lara missed most offers (`!done.p2-celia && celia_ward_call_status != 2 && celia_call_status != 2 && (celia_visits ?? 0) == 0`), the father says it plainly once, without anger.
- Read `brother_permit`, `family_helped`, `celia_gift`, `sister_application` (the last one gains a reader at the epilogue: she got the job or not, and whether people say it was the surname).

### NEW `personal-amanda-crossroads` — "The Grey Notebooks" (6.2)

- `when`: `done.p1-first-night`. Location: Amanda's office, evening. Cast: Amanda. Free to watch. Two variants.
- **Variant A, a record is asked for** (`lara_course` is `corrupt` or `harden`, or `amanda_record == 'partial'`, or `celia_priority_decision == 1`, or `lara_benefit > 0`, or `press_story == 'held'`): Livia's office (or the corruption department, or a hearing clerk if `hearing_*` is open) has asked for the president's diary and notes for a period. Amanda has them. She asks one question: what does Lara want her to do.
  - "Hand over everything." `amanda_status = witness`, `path_hold +1`. If a hearing follows, her notes are an exhibit (corruption dossier reads `amanda_witness`).
  - "Hand over the diary. Keep the notebooks." `amanda_status = shield`, `voice +1`.
  - "Lose the pages from that week." Her redline. `amanda_status = resigned` if `amanda_private_contact || amanda_lunch == 'attended'`, else `estranged`; `path_corrupt +1`. She resigns as secretary; she does not destroy anything.
  - "Do whatever you think is right." `amanda_status = her_call`; she keeps everything and tells Lara so.
  - Point of no return for corrupt (resigned or estranged plus `lara_benefit > 0` → `lara_course_locked = corrupt`).
- **Variant B, nothing asked** (otherwise): Amanda has an offer of her own, to run the district office network or a public post (her independent ambition, canon 45). Choices: "Take it." `amanda_status = moved_on` (she stays a friend; the café lunch still happens) / "Stay until the end of the term." `amanda_status = stayed`. If `lara_course == 'hold'` she says why she stayed; if `harden`, she says she would like to be asked before decisions again (`amanda_asked_back`).
- Effects of losing her (`resigned`, `estranged`, `moved_on`): `personal-amanda-office` and `personal-amanda-diary` do not play (or play with her successor: diary changes cost 1 PT more), `amanda_lunch` only if friendship survives.
- Consumers: `personal-amanda-office`, `personal-amanda-afternoon`, `term-hearing`/`term-hearing-finding` (corruption dossier), epilogue, memorial.
- Skipped: cannot be skipped by choice (it is a personal scene in the required kind); if not reached, `amanda_status` unset = `stayed`.

### CHANGE `p1-tamarin` and `p2-celia` (continuity)

- `p1-tamarin`: Celia's age to the canon range (mid-sixties), savings "from my pension and what your father put aside" (living father); father present briefly or "at the market".
- `p2-celia`: "a Sunday in July"; replace "talks about your father for the first time in years" with an ordinary story about him; the doctor choice `celia_doctor` gains a reader (meter above); `mother_asked_to_move` read by `p3-celia-ill` (Celia: "You asked me in July. The answer is still no.").

### CHANGE `term-epilogue` (personal block for every ending)

- Show the `## requests` personal options for every non-terminal ending, including `removed` by `term-civilian-authority` (set `ending_free_to_travel` and `ending_private_contact_available` there) and reelected (as a short "first weekend" choice: family, Amanda, the kitchen).
- Add one `## record` beat before `closing`, read on every ending including `term-memorial`: Amanda's last notebook (if `amanda_status` is `witness`, `shield`, `stayed` or `her_call`), or a letter from her (if `resigned` or `moved_on`), or nothing (if `estranged`). Its content keyed to `lara_course_locked ?? lara_course`:
  - **hold**: the promises still open, listed by name; she kept them for the next office.
  - **harden**: what got done and the people it was done to, one of each.
  - **corrupt**: the reasons as Lara gave them, in order; Amanda does not comment.
  - **open**: one kept promise and one broken.
- Departure: make the longer lease cost more than clean money can reach (see section 6), so `abroad_lease` needs `lara_benefit`; companions follow canon (Amanda only if `amanda_lunch_again` and not `estranged`; Celia is never a companion; the corruption dossier's associates if alive).
- If `celia_died`: the "home for lunch" option goes to the father's house.

### CHANGE `term-memorial` (fatal)

- Add family lines (father, siblings; Celia if alive) and Amanda per `amanda_status`. Keep it to three lines.

## 6. Balance notes

- **Personal money** (`personal_balance`, explicit sums are allowed): salary +1 at the start of each chapter from 3 (about +6 over the term). Uses: rides −2, family help −2, funeral −3, Marco's kitchen or Celia's church donation −2 (new free action, chapters 4–7, read by unions or FFF opinion, small), campaign donation −3 (small boost to one campaign stop). Departure: small rental stays at 5; longer lease from 12 to about 24, so clean money (6 + 8 + 6 = 20) falls short and only `lara_benefit` (corruption dossier, +10) reaches it. Constants live in scene text today; move them to `TUNING.personal` in `src/core/tuning.ts` (`salaryPerChapter: 1`, `rentalCost: 5`, `leaseCost: 24`).
- **Presidential Time**: personal scenes free to watch; optional deeper moments cost 1 PT (stay the day, longer call, evening at Tamarin, monthly visit free action). Expected spend for a family-minded player: about 4–6 PT over the term, comparable to one ministry mandate.
- **Indices**: open funeral small approval everywhere for one chapter; monthly visits small Ibicuí approval per visit (cap 2); `brother_permit == 'asked'` small media and PM loss when reported; Celia's gift small FFF or unions opinion.
- **Crisis meters**: restore `marco_deadline` to the strikes meter as a small negative weight (live `crises.json` dropped it; only the fixture keeps it) or delete the flag.
- **Election inputs**: none from the personal arc directly beyond the funeral and visits; keep the election independent of family, as canon asks.
- **`celia_health`**: chance floor about 5%, ceiling about 35%; named in `TUNING.personal.celiaRisk`.
- **Epilogue lines**: `lara_course_locked`, `amanda_status`, `celia_died`, `family_helped`, `brother_permit`, `epilogue_personal`.

## 7. Cross-arc dependencies

- **corruption** (`docs/story/arcs/corruption.md`): I rely on its `personal-consultancy-offer` (4.1), `lara_benefit`, `institution-salgado-own-file`, `press_story`. In return: `amanda_status == 'witness'` / `amanda_witness` as hearing evidence; `brother_permit == 'asked'` and `celia_priority_decision == 1` as press-question material; `personal_declaration == 'review'` as the hiding place. Do not double-count: `lara_benefit` feeds `lara_course` here, removal there.
- **labour-movements**: tag the coercive strike choices with `path_harden`; Marco should appear in `p3-crisis-strikes` aftermath and in `personal-celia-sunday` per `strike_force_used`.
- **religion**: `celia_gift == 'church'`, the funeral pastor, and the missing reader for `tabernacle_visit_status` 2/3 (Celia can mention it at `personal-celia-sunday`).
- **great-projects / sanitation**: keep `mother_street_guaranteed` and `sanitation_first_service`; fix the `r9-tamarin-pipe` readable to read `project1_operating == 6 || project2_operating == 6`.
- **cartels-security, armed-forces-files**: tag force choices (`path_harden`), concealment choices (`path_corrupt`).
- **pacing-quiet-government**: the four new scenes fill chapters 2, 5 and 6; please confirm the calendar dates (4.1 is dated before 3.3: 8 November Year 2 → 21 February Year 2).
- **endings-reachability**: needs the `term-civilian-authority` ending flags and the reelected personal choice; exactly one ending still holds.
- **economy-state**: `budget.health` and `initiative.public_health` now feed `celia_health`.

## 8. Open questions for the author

1. **Can Celia die, and should it depend on care?** Default: yes, at most once, chapter 6 only, from a hidden meter weighted by health policy and family care, with a small floor so it never reads as a pure punishment.
2. **The voice: keep it as narration after a chosen compromise, or turn it into an optional thought choice?** Default: narration of the reason Lara just gave, never feelings, at most one line per scene, only after her own choice.
3. **Can the course lock?** Default: yes, at 7.1 or at the Amanda notebook scene, only for the epilogue text; choices stay open to the end.
4. **Should clean money alone buy the long lease abroad?** Default: no; the comfortable rental stays honest, the lease needs personal gain.

## Review of merged proposal, draft 1

Verdict: **whole, with four small repairs.** Every personal stance (hold, harden, corrupt, ignoring the family, losing Amanda, Celia dying or living) still has a seed, a middle, a decision and an epilogue read after the merge. The damage is in timing and in two shared scenes, not in what was cut.

### 1. Whole?

- Hold / harden / corrupt: yes, provided `lara_course` is current when Amanda reads it (repair A).
- Ignoring the family: yes (`personal-family-call` optional at 2.2, the absence line in `term-late-family`, the late-family `when` widened).
- Celia dies: breaks one thread. When `personal-celia-farewell` replaces `personal-marco-kitchen` at 6.3, the kitchen's `marco_route_enquiry` is never written, so `region-ibicui-marco-bus` (7.x) cannot open. Marco's platform ask (labour) would also land at a funeral (repair B).
- Amanda leaves at 6.2: one reader is wrong (repair C).

### 2. Damage and the smallest repairs

- **A. `lara_course` timing.** Section 3 and index line 499 compute it at the start of chapters 3, 5 and 7. The reading at 4.3 would then miss everything from chapters 3–4, including the consultancy letter that now plays in the same scene. Repair: recompute at the start of every turn (lock unchanged at 7.1). Have `p3-year-end` show the firm's letter inside Amanda's folder section, before her reading, so `lara_benefit` counts. That is also more natural: she hands it over.
- **B. Farewell and Marco.** Repair: the farewell keeps Marco only as a mourner ("I'll come by the kitchen next week"). `personal-marco-kitchen` gets a second slot, 7.1, with `when: flag.celia_died && !done.personal-marco-kitchen`. It carries the bus question and the platform ask unchanged. No new file.
- **C. `term-record-review` (7.1).** Its cast rule reads "Amanda by phone unless done.personal-amanda-office", but that office scene is at 7.2, so she is always by phone. It also ignores the 6.2 outcome. Repair: Amanda attends if `amanda_status` is `stayed`, `witness`, `shield` or `her_call`. If it is `moved_on`, she is by phone. If it is `resigned` or `estranged`, her successor attends.
- **D. Day off as Celia Sunday's other face.** `day_off` must still be written by both faces (pacing reads it at `term-late-family` and the epilogue). Repair: in `personal-celia-sunday`, "stay the evening" writes `day_off = taken`; leaving early writes `day_off = cut_short`. The no-family face keeps the pacing scene's three choices. Gate the face on `!flag.crisis_strikes_active`, as pacing asked.

### 3. Wrong or duplicated

- Index F1-19 adds `record.personal` (largest `path_*` at 8.2). That gives the course two names. Repair: `record.personal = lara_course_locked ?? lara_course`.
- Index line 1360: `amanda_witness` and `amanda_status == 'witness'` are the same fact. Keep `amanda_status` only, under section 4's rule.
- Section 2, 2.2: `personal-family-call` is "the only private beat of the chapter". That is right in substance; `personal-declaration` (2.1) is a form and stays.
- Section 3: "voice beats gated on `lara_course`". They also need the `voice` count for the tone tiers, and the beat follows only Lara's own compromising choice. Gating on the course alone would put the voice into scenes where she compromised nothing.
- Pacing note: 6.2 now holds the coalition calendar (possibly a minister asking to go), Amanda's crossroads and the Celia roll. Amanda is not a minister, so the "acting minister" mechanism must not apply to her. Her successor is handled inside her own scenes.

### 4–5. Numbers and measurements

These are unchanged by section 0: `leaseCost` 24, salary +1 per chapter from 3, consultancy +10, `celia_health` chance from about 5% to about 35%. After implementation, rerun the departure and family route tests (`tests/routes/departure.test.ts`, `family.test.ts`). Add one walk per course, checking that the 4.3 reading and the 6.2 variant match it, and one walk where Celia dies, checking that the bus and the platform ask still play at 7.1.

## Review of the skeleton pass, round 2 (commit cd6f6fa)

Verdict: **satisfied with the listed fixes.** The chain now runs from the first night to the epilogue on every route: the 2.2 call, 3.2 Sunday, 4.2 ward, 4.3 reading, 5.3 Sunday or the day off, 6.2 roll, 6.3 crossroads or funeral, 7.1 review, 7.2 lunch, and the epilogue. `lara_course` is recomputed every turn (`src/game/course.ts`). Celia lives unless she was neglected (`src/game/celia.ts`). Every later family line has a version without her. Amanda's status is read by her office, the review, the hearing, the epilogue and the memorial.

### Missing or broken links

1. **The old firm is not canon, and it appears twice.** The 4.3 letter (`p3-year-end` `## firm-letter`) and the 2.1 buyback (`personal-declaration` `## holdings`, `personal_sale_*`) both assume a law partnership. Canon ("13–14", NARRATIVE-CANON) gives prosecutor, legal-aid NGO, senator. The texts that name the firm: `term-files-reckoning:155`, `term-hearing-finding:22`, `term-record-review:192`, and `term-epilogue:623` ("the buyer's payment").
2. **The Lucas letter at the funeral misfires.** `personal-celia-farewell:61` tests `flag.lucas_favour`, which is also true when she declined or refused the physician. The letter then thanks her for "the physician he sent". It should test `== 'accepted'`.
3. **Two care choices do not reach Celia's health.** The roll ignores `celia_private_care_paid` (the 4.3 care answer) and `lucas_favour == 'accepted'` (the physician). Both are decisions about her care that a person later names.
4. **`personal-celia-call` was not changed.** It is still hidden at PT 0, and both answers cost 1 PT. That breaks "personal scenes cost no PT to watch".
5. **`brother_permit` has no political reader.** The family-call note promises the Ledger at 7.1 and a Voice or Clarion item from chapter 4. Neither exists; only the 7.2 lunch reads it.

### Canon

- The epilogue's course sentences (`term-epilogue:527–533`, for example "bent the rules where it served you") are a narrator's verdict on Lara's motives. Canon's foundational direction says do not impose motives or moral labels; the player learns from people. The same judgment belongs in Amanda's last folder, a few lines below, in her words: what she wrote down, not what Lara is.
- `p3-celia-ill:134`, Lucas's "family has a physician who has looked after us for many years", is small invented family detail for Lucas. Keep the beat, and mark the detail for the author or ChatGPT as with the other D3 beats. He is also addressed as "Senator" (`:140`); confirm his office.
- The father, brother and sister speak without character entries, as the handoff notes. That is acceptable under canon "10–12" (working proposal).

### Replacement for the old firm: Mertens carries an offer from his Federation friends

Canon facts used: `docs/gdd/04-characters/4.2-vice-presidents.md`, Mertens's hidden agenda ("undeclared contact with Arennian Federation financiers; not an agent, but the relationship exists"); BIBLE § Vice President ("a courier who regrets the weight of the parcel"); canon "46" (his passion is politics, not money; rigid refusal of his proposals alienates him); canon "09" (gifts and kickbacks as sources; the luxurious life abroad). Mertens already opens `p3-year-end`. Pryce's Federation visit is the turn before (4.2).

- **Beat** (same section, same order, same gate): the envelope in Amanda's folder was left by Mertens on his way out to the family weekend: "He said you would know what it concerned." Inside is a note from a finance house in the Federation. When her term ends it would pay Lara for a seat on an advisory board, and it offers to open the account now. The first year can be paid at once, to her or toward her mother's care in the capital. Amanda: "I have put the date on it." Mertens profits nothing and says so in one line, if asked, at 6.2.
- **Choices, same flags:**
  - decline (`lara_offer = declined`; nothing more);
  - decline and send it to Justice (`reported`; Salgado +1; **Mertens −2**, because his contact is now on a file);
  - accept (`accepted`; `lara_benefit += 2`; `personal_balance += 10`, said to be "held in the Federation"; Mertens +1; Federation relation small +);
  - let it pay for her care (`care`; `lara_benefit += 1`; `celia_private_care_paid`).
- **Readers change their words only.** Salgado at 6.1: "A payment held for you abroad by a Federation finance house." Livia at 7.1 (OPP, a Harvan): "It concerns Caio's friends in the Federation. And an account." The hearing: "the account opened in the Federation". The epilogue departure: the account abroad pays the lease. `lara_benefit`, `lara_offer`, `personal_balance` and their thresholds stay as they are.
- **The ties it buys:** the Vice President's hidden fact pays off, and the Federation arc gets a personal face. Holding the line costs Mertens, which is canon. The exile ending gets its money from abroad.
- **The 2.1 buyback** becomes a legitimate investment from the prosecutor's years, a small fund the registrar values at 8.0, which she can keep or sell. Same flags, no new person. The epilogue line becomes "the sale of the fund appears as a cleared receipt".
- **Fallback, if the author does not want Mertens's contact surfaced in term 1:** the Corvel Consortium (BIBLE; the 1.2 binder). It offers through the Vila Tamarin works to pay for her mother's care and the street connection, and a fee to the Ibicuí legal-aid NGO that would pay Lara after the term. Same flags, weaker ties.

### First three changes

1. `p3-year-end` `## firm-letter` and its four readers: Mertens's envelope, as above. Then `personal-declaration` `## holdings`: the prosecutor's fund.
2. `src/game/celia.ts` `celiaRisk`: −1 for `celia_private_care_paid` and −1 for `lucas_favour == 'accepted'`. Fix `personal-celia-farewell:61` to `== 'accepted'`.
3. `term-epilogue` 525–533: move the course sentence into Amanda's last folder, as what she wrote, and drop the narrator's verdict. Then free `personal-celia-call` (a no-PT "Just to say hello"; drop `PT >= 1`). Give `brother_permit == 'asked'` one Voice or Clarion item at 4.x, so the favour is seen by someone outside the family.

## How it feels now (2 December)

The personal arc is a run of small private scenes, free to watch: the first night with Amanda, Sundays and a hospital ward with Celia and the family, Marco's kitchen, Amanda's notebook in the second and third years, and now a housekeeper at the residence whose family shows how ordinary life goes. Underneath, the choices that bend rules, force outcomes or hold lines add up to a course that Amanda names aloud and the epilogue keeps. It can end at a family table after a defeat, with Amanda still a friend. It can end with Celia buried after neglected care, and Amanda gone because Lara asked her to lose pages. Or it can end abroad, on money from Avros's envelope. Still weak: few political scenes notice what Lara is becoming.

## Problems in the night's additions (3 December)

1. `household-third-year` (6.3): on the night of Celia's funeral it opens with the candle line, but then offers the same port, rent and south chat as any evening; on that route it should stop after the candle.
2. `term-epilogue`, housekeeper lines (around lines 574 and 592–600): they are gated on the first-morning scene having been played, which is also true when Lara took her cup and left. A player who never asked about her family then reads about "the housekeeper's niece" and her mother as if they knew them.
3. The housekeeper's mother at the clinic and her brother on the docks mirror Lara's own mother's clinic thread and Lara's brother. Under a health cut, the housekeeper's mother "defends" Lara while Celia's care is the thing that failed, and no line links the two households.
