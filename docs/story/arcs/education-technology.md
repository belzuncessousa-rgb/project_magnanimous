# Arc audit: Education and technology

Read-only audit of branch `story/first-term-backbones` (HEAD 5e92148). Scope: Education ministry (Helena Kaval), brain drain, schools, the Tekoku library, Strawberry, the Tech and University Hub (GP2), the Ballistics Institute, the Tapira transgenic trial, Veldmoor, the education gate on rare earths, and the Canopy Review.

Slot notation is `chapter.turn`. "Dead" means the flag is written and nothing in `content/`, `src/` or a route test reads it.

---

## 1. Verdict

The arc is **incomplete**. Only one stance works from start to finish: research plus the hub. Its whole route runs through one gate, higher education at 2.3, then the Strawberry partnership at 3.3, then the hub at 5.3 and the award at 6.1. Even that route has no hub follow-up event, no site and no epilogue line. Its only visible payoff is one campaign option in Tekoku at 8.2. The other stances do not finish:

- **Ignoring education** (or cutting it) has no consequence anyone can see. The only effects are a small hidden growth drag and an unread loyalty change.
- **Basic schooling only** gets one mid-term scene, `institution-school-term` at 5.2. Its flag is dead, and the stance never returns before the election or in the epilogue.
- **Buying technology abroad** (`strawberry_open`) leads nowhere. The Federation's market-access thread fires only for players who chose the research partnership, which is the opposite stance.

Brain drain is a world flag that nothing reads. It has one face, the physics student at 1.3, and she never comes back. Three features are design-only, with no code or content: the education gate on rare earths, the Ballistics Institute's twelve-turn milestone, and transgenics making the drought cheaper.

### Stance by stance (today)

| Stance | Seed | Escalation | Decision point | Visible consequence | Election read | Epilogue read |
|---|---|---|---|---|---|---|
| Ignore / cut | Blue room, 1.1; briefing, 1.3 | none | budget tier, 2.2/2.3 | **none** (hidden growth −0.1%/turn; `kaval loyalty -1` is unread) | none | none |
| Basic schooling only | 1.3 option 3 (`education_floor_first`, dead) | none | mandate, 2.3 | `institution-school-term`, 5.2 (one line) | hidden: Education raises CoL in Mognagna and Ibira (+~3 CoL by 8.3, via `colFormula` weight 0.35), so roughly +2 to +3 election points there | none |
| Research + hub | 1.3 briefing | Strawberry, 3.3 | hub, 5.3; award, 6.1 | CoL and growth only; no hub scene | `term-campaign-tekoku` option 1 (+5) | generic "works open" line only |
| Buy abroad (Federation / Zharan / Veldmoor) | Veldmoor letters, 2.1 and 3.3 (no choice) | none | Strawberry "open market", 3.3 | **none** (`strawberry_open` dead) | none | none |

---

## 2. The arc today

| Slot | Scene / item | What happens | Writes | Read by |
|---|---|---|---|---|
| 1.1 | `p1-blue-room` | Kaval's introduction: unequal schooling, graduates leaving | — | — |
| 1.1 | news `c1t1-canopy-arvane` | Canopy world item | — | — |
| 1.3 | `p1-education-briefing` | Physics class in Atiaiaba: 34 of 61 graduates have offers abroad; a student with a Moreya lab offer; two programmes; Strawberry; the link to rare earths; Kaval's son in Veldra | `approval @tekoku ±`, `kaval loyalty`, IDEN/WELF, `education_floor_first`, `seen_education_briefing` | **both flags dead**; `kaval loyalty` never read |
| 1.3 | `p1-planning-briefing` | Marne: the mine needs engineers "we don't have", so foreign partners | — | — |
| 2.1 | readable `n4-veldmoor` | Veldmoor Academy offers 20 research places "if your Ministry wishes" | — | no choice anywhere |
| 2.2–2.3 | `term-first-allocation` | Education tier: cut 0 / low 3 / regular 6 FC per turn. `mandate_room` is 0, 1 or 2 | `budget.education`, `mandate_open.education` | `growth.ts` (tier), mandates |
| 2.3 | `term-mandate-education` | Choose basic education or higher education. **The title says "Nadia Daes", a name found nowhere else.** The higher-ed reply mentions "the host" (copied from Ballistics) | `mandate.*` → `initiative.basic_education` / `initiative.higher_ed` (`src/game/term.ts:52`) | see below |
| per turn | `content/ministries.json:101–106` | basic: education +0.5 in Mognagna and Ibira. Higher: education +0.5 in Tekoku and Ibicuí, plus `research += 1` | `research` | **`research` dead** |
| 2.3 | `term-mandate-defense` | Ballistics Institute: education +0.5 in Tekoku, `military_prowess += 0.3` | `initiative.ballistics_institute` | `military_prowess` dead; no twelve-turn milestone in code |
| 3.3 | readable (Veldmoor season's greetings) | "The first twenty researchers selected" (unconditional) | — | contradicts the absence of any acceptance |
| 3.3 | `p3-strawberry` | Works asks for a tariff and more graduates. Options: tariff / research partnership (only if `initiative.higher_ed`) / open market | `strawberry_protected`, `strawberry_research`, `strawberry_open`, `seen_strawberry`, `tax trade +1%`, `works loyalty` | only `strawberry_research` is read (hub gate, Tapira trial, market access). The other three are dead |
| 4.1 | news `c3t1-clarion-strawberry` | Clarion: "Strawberry: Kunasai's own" | — | condition is on tax reform, not on the Strawberry choice |
| 4.1 | `institution-defense-report` | Institute needs a host and instructors | `defense_report_action` | dead |
| 5.2 | `institution-school-term` | Kaval: attendance and vacancies (needs either initiative) | `school_term_followup` | **dead** |
| 5.2 | `term-tapira` | Planting measure (the drought response) | `planting_order` | trial gate |
| 5.3 | `term-project-second` | Hub option shown only if `initiative.higher_ed && strawberry_research` | `great_project2 = 2` | `term-award-2-2` |
| 6.1 | `term-award-2-2` | Sign for 50 FC or hold. Round 2 builds in about 1 turn (`term.ts` `recordTermDecision`) | `project2_awarded = 2` → `project2_operating = 2` | growth +0.4%/turn in Tekoku, +0.15% spillover; `PROJECT_PAYOFFS` education +3 in Tekoku, +1 in Ibicuí; `term-campaign-tekoku` |
| 6.2 | `term-mandate-education-late` | Same scene as 2.3 (same title bug). Too late to open the hub | as 2.3 | — |
| 6.2 | `diplomacy-strawberry-terms` | Federation handset pilot. Requires `strawberry_research && higher_ed && pryce_tone == 3` | `market_access_instruction` | `diplomacy-strawberry-reply` |
| 6.2 | `region-tekoku-library` (after `term-tekoku`) | Festival grant 7 FC / museum and school loans 12 FC / hold | `tekoku_heritage` → `_delivered` (next turn) | `-report`, campaign, epilogue |
| 7.1 | `region-tapira-trial` | Limited trial vote (`tapira_trial_plot`); needs higher_ed, the partnership or the planting order. **Text says "Senate"** | `vote.tapira_trial_plot`, `tapira_trial_held` | `-record`; `tapira_trial_held` dead |
| 7.2 | `region-tapira-trial-record` | Register reading; `education RV +1 @ tapira` | `tapira_trial_recorded` | dead; no effect on the drought, which already happened at 5.2 |
| 7.2 | `diplomacy-strawberry-reply` | Federation answer | `market_access_reply` | **dead** ("legislate" leads to no vote) |
| 7.2 | `region-tekoku-library-report` | Library use | `tekoku_heritage_report` | campaign Tekoku, epilogue |
| 7.3 | `term-delivery-late` | Generic GP2 handover | `project_handover` | — |
| 8.2 | `term-campaign-tekoku` | Its preamble says "people from the university" have a question, **but no university line exists**. Option 1 needs the hub (or GP1 = 2) | `campaign.tekoku` | `election.ts` |
| 8.3 | `term-epilogue` | Library lines only (`:107`, `:109`) | — | — |

**Canopy Review:** 11 editions exist. None is about education, research, brain drain, Strawberry or Veldmoor. All are rains, mercury, tobacco, the sertão and the Ibira river.

**Tests:** `tests/routes/investment.test.ts:92` covers the hub route (rail at GP1, then research, then the partnership, then the hub signed). No test covers a refused hub, a basic-only route or the open-market route.

---

## 3. Canon and author constraints that apply

- `docs/DECISIONS.md`, "Great projects (topic 3)". GP2 unlocks only with earlier tech or knowledge investment. Projects never fail: follow-up events add or save cost. Side effects go through the index system, not new chains. The 1+2 combo (national chips and Strawberry) and 5+2 (cheap energy) are kept.
- `docs/story/NARRATIVE-CANON.md` §254. Second selection with the hub gated by prior investment. The calendar moved it to **5.3** (`REWRITE-CALENDAR.md` 5.3). DECISIONS still says "chapter 4"; the calendar wins as the later decision.
- `REWRITE-CALENDAR.md` 5.3 and `TERM-GOVERNING.md` "second-selection-hub" (line 626 ff.). The hub is "gated on the requisite education and industry preparation, **taking the actual Strawberry outcome into account**", with a variant "viable without Strawberry participation". Live content makes Strawberry a hard gate instead, which contradicts this.
- `DECISIONS.md`, "Light themes & crises (topic 7)". Each theme gets a briefing, ambient news, a budget tier and small decisions. Crises fire from hidden pressure meters built from several indices and flags, and the player sees only signals.
- `docs/gdd/03-world/3.1-…/tekoku.md`, "Arcs involving Tekoku". Brain drain is a slow decline where inaction makes Strawberry or Tekoku Money relocate or shrink. Three levers: economic, diplomatic (Veldra), identity (festivals and museums; the museum also raises education slightly). There is a "Strawberry competition" thread with the superpowers. Tekoku can become a tech powerhouse or host great-power headquarters.
- `tapira.md`. Education unlocks transgenics, which goes through a congressional discussion. **If transgenics are adopted, the drought costs much less.** The drought is in "the 5th period".
- `NARRATIVE-CANON.md` §40 (Veldmoor). Values-oriented, high standards, judges the actual record, offers research cooperation as a smaller alternative to the superpowers. §174: Veldmoor's contribution to the bloc is knowledge and research growth.
- `NARRATIVE-CANON.md` §146. Zharan offers affordable technology that improves living standards but threatens Strawberry. Neither power should be plainly right.
- `NARRATIVE-CANON.md` §20 and §232. A minor AI or research bill is allowed as a short decision tied to Tekoku and Strawberry.
- `NARRATIVE-CANON.md` §77. CA is the education and meritocracy party and Tekoku is its base.
- `DECISIONS.md`, "Facts confirmed…": rare minerals in Ibira are gated by education or foreign concessions. `ministries.json` `higher_ed` summary: "needed for clean mining in Ibira".
- `DECISIONS.md`, "Politics & representation": Congress is unicameral for every vote; the Senate exists only as the subject of the reform. So `region-tapira-trial` must not say "Senate".
- `SCENE-STATE-HANDOFF.md` row "B • Education and Defense". A late Ballistics Institute starts its own twelve-turn clock; the milestone needs dated evidence. `FIRST-TERM-REWRITE-PLAN.md` §4: the payoff "never triggers on signature".
- `STYLE-GUIDE.md` §1, §3, §9. Few names, proper introductions, layered reactivity. Author rules from the task: no numbers in player text, locked options hidden, return to the map between scenes, refusal, failure and deferral each need a way forward.

---

## 4. Gaps and defects, ranked

1. **Brain drain has no mechanism and no second appearance.** The `brain_drain` region flag (`content/world.json:46`) is never read. Higher ed's "slows the departure of graduates" does nothing. The physics student never comes back. The ignoring stance therefore has no consequence.
2. **The Strawberry choice at 3.3 silently dominates the hub.** A president who funded research but chose the tariff, or kept the market open, loses GP2 at 5.3, and nothing tells them why (the option is hidden). This contradicts `TERM-GOVERNING.md`, where the Strawberry outcome sets the hub's size, not whether it exists. The chapter-1 education choice (`education_floor_first`) has no effect at all.
3. **The buy-abroad stance has no route.** `strawberry_open` is dead. The only foreign technology thread, `diplomacy-strawberry-terms`, needs `strawberry_research` and `pryce_tone == 3`, which belong to the opposite stance. There is no Zharan technology offer. Veldmoor's exchange has no acceptance decision, but the 3.3 letter assumes one.
4. **The hub has no follow-up.** It goes straight from award to operating, with no incident, no site and no cost event, against "projects never fail; follow-up events add or save cost". `p3-project-incident` covers only round 1. `term-project-access-reply` covers 6, 4 and 1.
5. **The slow payoff is invisible before the election.** Education improves CoL and output only through hidden formulas. No scene between 5.2 and 8.2 shows schools, graduates or placements. `school_term_followup` is dead. The 8.2 Tekoku meeting promises a university question and never asks it. The epilogue has no education line.
6. **Transgenics come after the drought.** The trial is at 7.1 and the drought response (`term-tapira`) at 5.2. `tapira_trial_recorded` is dead, so the GDD's "drought much cheaper" can never happen.
7. **Rare-earth education gate is missing.** The mine (GP1 option 1 or GP2 option 1) never reads `initiative.higher_ed`. The concession-or-engineers trade-off promised in `p1-planning-briefing` is never paid out.
8. **Ballistics Institute: no twelve-turn milestone.** `military_prowess` is dead, and so is `defense_report_action`.
9. **Market access is a dead end.** `market_access_reply = legislate / original / reciprocity` leads to no vote and no effect.
10. **A minor-looking choice has a national effect.** The Strawberry tariff applies `tax trade +1%`, which is the national trade tax. Through `updateCountry` it suppresses trade with every partner and can lower relations above the threshold. That is a large side effect for one factory meeting. Recommend replacing it with a handset-only flag effect (`strawberry_protected`) plus small Federation and Zharan relation changes. The tariff's cost should be paid through the brain-drain meter and later market-access pressure instead.
11. **Text defects.** "Nadia Daes" in both mandate titles. The higher-ed mandate reply says "the host". `region-tapira-trial` says "Senate". `diplomacy-strawberry-terms` front matter is 6.2, the calendar says 6.3.
12. **Dead flags (full list):** `seen_education_briefing`, `education_floor_first`, `research`, `military_prowess`, `strawberry_protected`, `strawberry_open`, `seen_strawberry`, `school_term_followup`, `defense_report_action`, `market_access_reply`, `tapira_trial_held`, `tapira_trial_recorded`, world flag `brain_drain`. Actor stats written but never read in a condition: `kaval loyalty`, `works loyalty`.
13. **Reads with no writer:** none found inside this arc. `pryce_tone` and `planting_order` both have writers.

---

## 5. Proposed skeleton

Three NEW scenes, one NEW crisis meter, and changes to existing scenes. Every NEW scene has a skip route.

### Gate model (used below)

Two derived flags, set in `prepareStoryTurn` (`src/game/term-story.ts`) or computed in the `when` expressions:

- `knowledge_base`: true if `initiative.higher_ed` started by the end of chapter 3, **or** `initiative.ballistics_institute` started by then **and** `veldmoor_exchange == 'accepted'`. This is the only gate for the hub. The Ballistics plus Veldmoor path gives a second, defence-flavoured way into the hub, and keeps "earlier knowledge investment" honest without forcing the Education mandate.
- `hub_partner`: `strawberry` if `strawberry_research`; `strawberry_small` if `strawberry_protected`; `foreign` if `strawberry_open` and a foreign tech deal (`tech_partner`, below) exists; otherwise `none`. This sets the hub's **size and cost**, not whether it is offered.

### CHANGE `p1-education-briefing` (1.3, scheduled)

- Office beat: Kaval adds that a university and industry hub in Tekoku "could go to the second round of works, if a research programme is already running by then". This is the honest seed.
- The student: give her a role-name (e.g. "the student from Mognagna"). The speech choice writes `grad_student = asked_stay | come_back | floor_first`. Options 1–3 otherwise keep their present effects.
- Readers: `institution-school-term` (5.2), `term-strawberry-move` (crisis), `term-epilogue`.
- Tone: unchanged; quiet, institutional.

### CHANGE `term-mandate-education` (2.3) and `-late` (6.2)

- Fix the title to Helena Kaval and the higher-ed reply ("I'll ask the university what it can staff").
- If `education_floor_first`, Kaval's opening line remembers the 1.3 speech.
- New `[once]` side question, 2.3 only: **"Veldmoor's Academy offered twenty places."** Choices: *accept* (`veldmoor_exchange = accepted`, `veldmoor relation +small`, no FC) / *decline* (`veldmoor_exchange = declined`). The 3.3 Veldmoor readable then needs `when: flag.veldmoor_exchange == 'accepted'`. Add a sibling readable for decline (a polite note). If the scene is skipped (no mandate room), the flag stays unset and is treated as declined.
- Late version (6.2): no hub effect (state this in Kaval's line: "it helps the next government more than this one").

### CHANGE `p3-strawberry` (3.3, scheduled)

- Keep three stances and add the production-manuscript option **"Investigate the dumping claim first"** (`strawberry_trade_review = true`, deferral; resolves in the crisis or the market-access scene).
- Tariff: replace `tax trade +1%` with `[flag: strawberry_protected = true]`, Federation and Zharan relation −small, `approval @tekoku +medium`. Works's reply asks for graduates "in return".
- Partnership option: show if `initiative.higher_ed || initiative.ballistics_institute` (the Institute can supply engineers).
- Open market: Works's reply names the foreign brands that will come in. Writes `strawberry_open` (now read by the meter, market access and the epilogue).
- Readers: the brain-drain meter, `hub_partner`, `diplomacy-strawberry-terms`, `term-strawberry-move`, epilogue.

### CHANGE `institution-school-term` (5.2) as the mid-term education beat

- `when`: drop the requirement, so it always plays (`chapter: 5, turn: 2`). Variants:
  - basic: the vacancy list, with the first named teachers in Ibira and Mognagna
  - higher: placements, and whether the student from 1.3 stayed (`grad_student == asked_stay` and higher_ed → she is a supervisor's assistant; otherwise Kaval has a postcard from Moreya)
  - cut or none: Kaval brings the list of posts left unfilled and a resignation letter she has not sent (`kaval_letter = held`)
- Choices write `school_term_followup` (staffing / supervisors / dates / `none`). For cut or none, a new choice: *"Restore a minimum at the next allocation"* (`education_restore_promise`, read by `term-final-allocation` as a Kaval line) or *"Keep the budget as it is"* (raises the meter).
- Readers: `term-late-services` (7.2), epilogue.

### CHANGE `term-project-second` (5.3)

- Hub option: `[show if: flag.project1_awarded != 2 && flag.knowledge_base]`. Marne's line varies by `hub_partner` (Strawberry list / smaller intake / foreign firm's placements).
- When the hub is not offered, Marne adds one line: "Kaval asked me to appraise a university hub. Without a research programme already running I couldn't sign it." This is how the player learns why, from a person, with no lock shown.
- Readers: unchanged.

### CHANGE `term-award-2-2` (6.1)

- Cost by `hub_partner`: Strawberry 50 FC; Strawberry small or foreign partner 55; none 60. These are explicit money costs, which the rules allow.
- New `[once]` choice before signature: *"Ask the firms for paid placements"* (saves cost but lowers the hub's local growth, so `hub_scope = industry`) or *"Keep it public"* (`hub_scope = public`).
- Readers: `term-hub-intake` (new), campaign, epilogue.

### NEW `term-hub-intake` (7.1), the GP2 follow-up event

- `when`: `flag.project2_awarded == 2 || flag.project1_awarded == 2`
- Location: Atiaiaba, a converted monastery wing. Cast: Kaval, Marne, a placement officer, and Works if `hub_partner` starts with strawberry.
- Shows: the first intake. It has more applicants than places, and part of the lab equipment is stuck at customs, from the Federation or Zharan depending on `tech_partner`.
- Tone: practical good news with a snag.
- Choices:
  1. **Pay to clear the equipment now.** FC −medium; the hub opens on schedule; `hub_intake = full`.
  2. **Open with borrowed rooms and a smaller first class.** No cost; Tekoku approval +small instead of +medium; `hub_intake = reduced`.
  3. *(if `veldmoor_exchange == accepted`)* **Ask the returning Veldmoor researchers to teach the first term.** Saves cost; `hub_intake = returnees`; Veldmoor relation +small.
- Effects: the hub always opens (never fails).
- Readers: `term-campaign-tekoku`, epilogue.
- Skip: if unplayed, `hub_intake = reduced` by default.

### NEW crisis `brain_drain` and scene `term-strawberry-move` (from chapter 6)

New `content/crises.json` entry, computed like `strikes`. Threshold about 5.5, `from_chapter: 6`, one signal readable at 0.6 (a Canopy item, see section 6).

| Pressure expression | Weight |
|---|---|
| `true` (base, the Tekoku world flag) | 3 |
| `flag.budget.education == 'cut'` | +2 |
| `!flag.initiative.higher_ed` | +2 |
| `flag.strawberry_open` | +1.5 |
| `flag.strawberry_protected` | −1 |
| `flag.strawberry_research` | −1.5 |
| `flag.project1_awarded == 2 \|\| flag.project2_awarded == 2` | −3 |
| `flag.veldmoor_exchange == 'accepted'` | −0.5 |
| `flag.tekoku_heritage_delivered` | −0.5 |
| `flag.initiative.ballistics_institute` | −0.5 |
| `35 - approval@tekoku` | ×0.05 |

Expected outcomes: ignoring or cutting ≈ 8.5 to 9, so it fires. Basic-only plus tariff ≈ 4.5 to 5, which is borderline and can be saved by the museum. Research ≈ 2.5, which never fires. Buy-abroad ≈ 7.5, which fires in its own variant.

**Scene `term-strawberry-move`:**

- Slot: crisis, earliest 6.3, latest 7.3. Location: Strawberry factory. Cast: Works, Kaval.
- Shows, by variant:
  - ignoring or basic-only: Strawberry moves its design office to Moreya and the graduate from 1.3 has gone with it
  - open market (`strawberry_open`, with `tech_partner`): a Federation or Zharan brand opens its regional headquarters in Atiaiaba, and Strawberry is cut back to an assembly contractor. This is the GDD's "host great powers' headquarters".
- Tone: a factory floor going quiet; no villain.
- Choices:
  1. **Offer a retention package.** FC −large; `strawberry_status = retained`; meter resets.
  2. **Let it go and court the newcomer.** Tekoku output down a little, then the newcomer's spillover (+small growth); `strawberry_status = relocated`; approval in Tekoku −medium; a sovereignty line for the great-powers arc.
  3. **Tie a smaller package to university places.** Show only if `initiative.higher_ed` started late (6.2). FC −medium; `strawberry_status = shrunk`.
- Readers: `term-campaign-tekoku`, `term-final-address` (no new topic; one line), epilogue, NF and CA party scenes (cross-arc).
- If the crisis never fires: `strawberry_status = stayed`.

### NEW `diplomacy-tech-offer` (4.1), the buy-abroad decision

- `when`: `done.p3-strawberry && !flag.knowledge_base`, or `flag.strawberry_open`. That is: the president who did not grow knowledge gets offered it for sale.
- Location: the presidential office. Cast: Celeste Aroun, plus the envoy whose relation is higher (Federation / Zharan), plus a Veldmoor note if `veldmoor_exchange == accepted`.
- Shows: a licensing package of handsets, a school tablet programme and mining chemistry. Zharan's version is cheap equipment with a port or maintenance clause. The Federation's version is tied to Strawberry's market opening and to Zharan exclusion. Veldmoor's version is smaller and conditional on governance.
- Tone: a polite sales meeting.
- Choices:
  - **Federation package:** `tech_partner = federation`, Federation relation +medium, Zharan −small, CoL +small nationally (tablets)
  - **Zharan package:** `tech_partner = zharan`, opposite relation changes, FC −small
  - **Veldmoor research agreement:** show if `veldmoor_exchange == accepted`; `tech_partner = veldmoor`, smaller CoL, Veldmoor +medium
  - **Decline:** `tech_partner = none`
- Later consumers: `hub_partner = foreign` (which makes the hub reachable with Ballistics plus Veldmoor), the rare-earth gate, `diplomacy-strawberry-terms` (widen its `when` to `flag.strawberry_research || flag.tech_partner == 'federation'` and drop `pryce_tone == 3`), `term-strawberry-move` variant, epilogue.
- If skipped: `tech_partner` unset, which is treated as none.

### CHANGE `region-tapira-trial` and `-record`, moved to 4.2 and 5.1

- Trial moves to **4.2** (the slot only holds `p3-tax-reform` and `p3-celia-ill`). `when`: `flag.initiative.higher_ed || flag.strawberry_research || flag.tech_partner || flag.veldmoor_exchange == 'accepted'` (drop the dependency on `term-tapira`). "Senate" becomes "Congress".
- Record moves to **5.1** and writes `tapira_trial_recorded`.
- `term-tapira` (5.2) reads it: if `tapira_trial_recorded`, the planting measure costs **5 FC instead of 9**, and the grower mentions the trial plots. This is the GDD's cheaper drought.
- If the trial is held or skipped, nothing changes (`tapira_trial_held` is read by the 5.2 grower as one line).

### CHANGE the rare-earth gate (`p3-project-incident` mine branch, `term-award-2-1`)

- If `initiative.higher_ed` (or `tech_partner == 'veldmoor'`), the mine's monitoring is staffed by Kunasaian chemists: the incident costs less, a smaller environmental hit.
- Else, if `tech_partner` is the Federation or Zharan, the foreign partner staffs it and takes an output share or toll (`mine_concession = <power>`).
- Else: the full incident cost.
- One prose variant and one cost change per branch, no new scene. Hand the detail to the Great Projects arc.

### CHANGE `institution-defense-report` and the Ballistics milestone

- `prepareStoryTurn`: when `initiative.ballistics_institute.started` is first seen, set `ballistics_due = turnIndex + 12`. On arrival, set `ballistics_milestone = true`. This needs no new scene.
- Readers:
  - one Canopy edition (the first graduating cohort)
  - the Tekoku campaign line
  - the `knowledge_base` second path
  - `military_prowess`, handed to the security and great-powers arcs as the deterrence input, or deleted
- Funded at 2.3, it lands about 6.3; funded at 6.2, it never lands before the election, and the epilogue says "the first cohort is due under the next government".

### CHANGE `term-late-services` (7.2)

- Widen `when` to `flag.initiative.transfers || flag.initiative.basic_education || flag.initiative.higher_ed || flag.kaval_letter`.
- Education variant: the first-year teachers' results in an Ibira district (basic), or the placements filled (higher), read by `school_term_followup`. For `kaval_letter`, Kaval sends the letter now (`kaval_resigned = true`, an acting minister in later lines), unless `education_restore_promise` was kept.
- This is the "felt before the election" beat.

### CHANGE `term-campaign-tekoku` and `term-campaign-mognagna` (8.2)

- Tekoku: add the promised university question, varying by `strawberry_status`, `hub_intake`, `ballistics_milestone` and `grad_student`. Option 1 also shows for `strawberry_status == retained`, with `campaign.tekoku += 3`.
- Mognagna: a teacher line if `initiative.basic_education` (+2 option, "the posts that are filled").

### CHANGE `term-epilogue` (8.3)

Amanda's lines, each one sentence, gated by:

- the hub (`hub_intake`)
- basic schools ("the first class that stayed to the last grade starts next year")
- `strawberry_status`
- the trial
- Veldmoor returnees
- `grad_student`: where the physics student is now
- Kaval resigned
- the Ballistics cohort

---

## 6. Balance notes

- **Indices:** the existing per-turn education gains (+0.5) are enough. The hub's `PROJECT_PAYOFFS` (`term.ts:201`, Tekoku +3, Ibicuí +1) is fine. Add `hub_intake = full` → Tekoku approval +2 once.
- **Growth** (`src/game/growth.ts`): `projects[2].local 0.4` is low next to the mine's 0.9. Since the hub opens late (about 6.2), raise it to **0.6** (spillover 0.2) so 7 to 8 operating turns show in Tekoku output before 8.3. `educationGain 0.03` is fine. `education.cut −0.1` is fine, now that the meter carries the cost of cutting.
- **Money:** hub 50 / 55 / 60 FC by partner; retention package −large (about 20 FC); tech package Zharan −about 5; trial makes the 5.2 measure 9 → 5.
- **Crisis meter:** the `brain_drain` table above, threshold about 5.5, from chapter 6, one signal at 0.6. It shares the drag rules (`crisisShock`, `crisisDrag`) already in `growth.ts`.
- **Election (`election.ts`):** no new constant. The arc moves the CoL gain (education), approval in Tekoku and `campaign.tekoku`. Expected size: research and the hub add about +3 to +5 points in Tekoku. Ignoring costs about −3 to −5 there (the crisis plus the approval loss). Basic schooling adds about +2 to +3 in Mognagna and Ibira through CoL.
- **Epilogue:** eight short conditional lines (section 5).
- **News, the Canopy Review as this arc's paper.** Five editions, all `when`-gated:
  - 3.3: "Twenty researchers to Veldmoor", or "Academy places go unused"
  - 4.2: trial plot debate
  - 5.3: hub appraisal or "no hub this round"
  - about 6.3: brain-drain signal (the meter's readable)
  - 7.3: Ballistics cohort, or hub first intake

  Clarion `c3t1-clarion-strawberry` should be gated on the Strawberry choice, not on tax reform.

---

## 7. Cross-arc dependencies

- **Great Projects:** the hub gate, cost and follow-up; the rare-earth staffing branch in `p3-project-incident`; GP2 growth constant. The `contractor` flag from round 1 currently sets round-2 pace too (`term.ts` `recordTermDecision`); confirm that is intended.
- **Great powers and debt:** `diplomacy-tech-offer` (Federation and Zharan packages), the new gate on `diplomacy-strawberry-terms`, the market-access dead end (`market_access_reply` needs a vote or effect), `mine_concession`. Also the decision whether `military_prowess` from the Ballistics Institute feeds deterrence.
- **Regional foreign politics (Veldmoor):** `veldmoor_exchange`, `tech_partner = veldmoor`, the returnees. Veldmoor should cool if cartel dominance is on (DECISIONS topic 7), which blocks the Veldmoor option.
- **Nationalism and identity:** the Tekoku library (festival vs museum) is a brain-drain lever. `strawberry_status = relocated` with a foreign headquarters is NF ammunition. The CA base reacts to the hub and to education cuts.
- **Cartels and security:** Ballistics Institute ownership (Voss); basic schools in Ibira as a long-run counter to cartel recruitment (an epilogue line only).
- **Market economy path:** open market, foreign headquarters, the Federation package.
- **State-led economy path:** tariff, retention package, public hub (`hub_scope = public`).
- **Corruption:** the hub's paid-placement scope (`hub_scope = industry`) is a natural place for a CP-donor favour (Works is a CP donor). Hand to the corruption arc if wanted.
- **Religion:** none needed.

---

## 8. Open questions for the author

1. **Should the Ballistics Institute plus the Veldmoor exchange count as knowledge investment for the hub?** Recommended default: yes, as the second path, so the defence-minded president can still reach the hub.
2. **Should Kaval be able to resign if Education is cut and the promise to restore it is broken?** Canon says cabinet changes come late or "as specific events with costs". Recommended default: yes, at 7.2 only, replaced by an acting minister.
3. **Is the open-market stance allowed to end with a foreign brand's headquarters in Atiaiaba?** The GDD Tekoku arc lists this as an outcome. Recommended default: yes, as the buy-abroad consequence. It is not a failure state: output up a little, Tekoku approval down, a sovereignty line.

---

## Review of merged proposal, draft 1

Reviewed `_MERGED-PROPOSAL.md` (draft 1) against this dossier and the relevant rows of `_PROPOSAL-INDEX.md` (4.2-a/b/c, 6.1-c, 6.2-d, E2-2, Part F).

### 1. Whole?

**Damaged, but each break can be repaired with a gate or a slot.** No standalone scene needs to come back. With the six repairs below, all four stances close:

- **Ignore:** seed 1.3; Canopy signals; Kaval's held letter at 5.2; resignation at 7.2; brain-drain crisis from 6.x; campaign line at 8.2; epilogue.
- **Basic schooling only:** school term at 5.2; late services at 7.2; Mognagna campaign line; epilogue.
- **Research and hub:** hub at 5.3; site visit and award at 6.1; first intake at 7.1; campaign; epilogue.
- **Buy abroad:** Federation package at 4.2, or Veldmoor academy at 4.2, or Zharan package at 4.3; then the Strawberry sitting or the crisis at 6.3; epilogue.

Without the repairs, the stances that break are **ignore** (repairs 1 and 2: the crisis never gets a scene) and **buy abroad** (repair 3: the package can be hidden, or shown to the wrong president).

### 2. Damage and smallest repairs

1. **The brain-drain crisis is hosted in a scene its own stances never reach.** `diplomacy-strawberry-terms` plays only with `strawberry_research || tech_partner == 'federation'` (even after my widening). The crisis fires mainly for ignore, basic-only and open-market routes, so on those routes the host never plays and the crisis has no face.
   **Repair:** make `diplomacy-strawberry-terms` the crisis scene in `crises.json` (`scene: diplomacy-strawberry-terms`). OR its `when` with "the `brain_drain` crisis has fired", and add a crisis section (the relocation, or the foreign headquarters) that opens before the market-access agenda. Let the scene float to the turn after firing (6.2 to 7.3), not only 6.3. Aroun's presence is fine for the foreign-headquarters face. Works and Kaval carry the relocation face.
2. **The one-crisis-per-turn rule can starve `brain_drain`.** Chapters 6–7 also hold cartel war or dominance, `nf_mobilization`, `faith_unrest`, the Tarev border, legitimacy and the barracks meter, and nothing may fire at 8.3. A starved meter erases the ignore stance's consequence.
   **Repair:** in `prepareStoryTurn` at 8.1, if `brain_drain` is at or above its threshold and has not fired, set `strawberry_status = 'leaving'`, which means announced but not yet done. `term-campaign-tekoku` and the epilogue read it. One flag, no scene.
3. **The technology offer is split across three hosts.** The Federation package goes to `power-pryce-return` (4.2), the Zharan package to `power-sadrah-port` (4.3), the Veldmoor research agreement to `diplomacy-veldmoor-academy` (4.2). The split itself is acceptable.
   **Repair:**
   - The package option in each host is `[show if: (!flag.knowledge_base || flag.strawberry_open) && !flag.tech_partner]`. Without this gate the buy-abroad option shows to research presidents and can be pre-empted.
   - In `power-pryce-return`, Aroun says Zharan's envoy is expected next month, so declining the Federation package is a deferral and not a refusal.
   - Note: `power-sadrah-port` needs `done.p2-sadrah`. A player who skipped Sadrah at 3.1 still has the Federation and Veldmoor packages, which is enough.
4. **The Tapira trial has no slot.** Section 2 never places `region-tapira-trial` or its record, and 4.2 is already full (six offered, including two `tech_partner` writers in the same turn, which the trial's `when` reads).
   **Repair:** trial at **4.3**, record at **5.1**. `term-tapira` stays at 5.2 with the 9 → 5 FC saving. 4.3 holds three or four offered scenes, so it has room.
5. **The late Kaval scene can disappear.** Section 2 makes `term-mandate-education-late` (6.2) the single Kaval scene for both curriculum asks (FFF and NF), but its live `when` is `flag.second_budget_signed && flag.mandate_open.education` (repo, front matter). A president with no Education room, which is exactly the ignore stance and the stance religion targets, never sees it, so both curriculum asks and Kaval's exit vanish.
   **Repair:** OR the `when` with the curriculum triggers (`faith_concession == 'curriculum'`, the NF curriculum flag). Hide the mandate options when there is no room. `kaval_resigned`, first trigger hides the second: my 7.2 exit stays the fallback.
6. **`term-late-services` "one ministry reports" can drop Education.** Pacing's single face may never pick Education.
   **Repair:** `kaval_letter` (a broken restore promise) takes precedence. Otherwise use one section per funded programme, two at most, with Education first when it was the only programme funded.

### 3. Wrong or needing correction

- **`hub_partner` re-pointing (section 4).** Agreed: `hub_partner` is the player's choice at the 6.1 site visit, and my derived value becomes `hub_readiness`. Re-point my readers:
  - `term-project-second` (5.3) reads `knowledge_base` (whether the hub is offered) and `hub_readiness` (Marne's line). It cannot read `hub_partner`, which does not exist until 6.1.
  - `term-project-site-second` hides the "Strawberry-led" option unless `strawberry_research || strawberry_protected` and `strawberry_status` is not relocated. It hides "Veldmoor" unless `veldmoor_terms == 'academy'` or `veldmoor_exchange == 'accepted'`. "University" is always shown.
  - `term-award-2-2` prices by the chosen `hub_partner`: Strawberry 50, university 55, Veldmoor 55 FC.
  - `term-hub-intake` reads `hub_partner == 'strawberry'` instead of "starts with strawberry".
  - Drop my `hub_readiness = foreign` value. A Federation or Zharan `tech_partner` gives one Marne line only.
- **Veldmoor flags (section 4).** `veldmoor_exchange` and `veldmoor_terms` are correct. `diplomacy-veldmoor-academy` should read `veldmoor_exchange`: if accepted, the twenty are mid-programme and the envoy opens warmer; if declined, a cooler opening. My `knowledge_base` second path reads `veldmoor_exchange == 'accepted' || veldmoor_terms == 'academy'`.
- **Section 2 at 2.3** ("hosts Veldmoor's twenty places") is correct. The `n4-veldmoor` readable stays as the seed. The 3.3 "researchers selected" readable needs `when: flag.veldmoor_exchange == 'accepted'`.
- **Calendar move (section 1).** Chapter 3 moving to Year 1 does not change the arc. The Ballistics milestone is counted in turns (2.3 → 6.3) and stays the same.
- **Section 0** (populations, GDP motion, Tekoku's money grievance): no effect on this arc. Tekoku's money and autonomy grievance and brain drain both feed `nf_mobilization`. Keep `strawberry_open` at +1 there and do not add `strawberry_status` a second time.

---

## Review of the skeleton pass, round 2

**Verdict: satisfied with the listed fixes.** The three most important points: Kaval's unsent letter has no writer, so the ignore stance loses her return; Works's offer to move comes from Veldmoor, which contradicts canon; and nothing reads the voluntary hour, so as built the decision is empty. Read-only review; nothing changed.

**1. Is the chain complete?**

It is complete for three stances:
- **Research and hub:** 1.3 → 2.3 → 3.3 → hub at 5.3 → 6.1 → intake at 7.1 → campaign lecturer → epilogue.
- **Buy abroad:** Pryce, Sadrah or the academy → the crates at customs in the hub intake.
- **Ignore:** the meter → Works's offer → campaign, final address and epilogue, with the 8.1 `leaving` fallback.

Missing links:
- **Kaval's letter.** `term-late-services` reads `kaval_letter == 'held'`, but nothing writes it. `institution-school-term` (5.2) is unchanged: it plays only when a programme is funded, has no cut face, and the student never appears even though the 1.3 `⚙️` promises her there.
- **The student has no last line.** The epilogue does not read `grad_student`.
- **The deferral is never answered.** "Investigate the dumping claim" only leads to a map note. Works never answers it, and neither the meter nor the hub gate counts it.
- **The Ballistics twelve-turn milestone** is still not built.

**2. Does each decision matter?**

Mostly yes. The 1.3 speech now comes back four times, and the compass moves are consistent: tariff +ECON +IDEN, open market −ECON, retention +ECON, Veldmoor −IDEN. One defect: the basic-schools epilogue line is hidden whenever a hub or Strawberry line prints, so a president who built schools and a hub gets no school line.

**3. What is wrong or contradicts canon**

- **Works's offer comes from Veldmoor** (`diplomacy-strawberry-terms`, move beat). In canon the drain goes to Veldra and Moreya (`tekoku.md`), and Veldmoor is the standards partner (canon §40) offering the academy in the same term. Making it the poacher wipes out that role, and contradicts a player who signed the academy.
- **The Veldmoor hub option shows on a refusal.** In `term-project-second` it is gated on `flag.veldmoor_terms`, which is also true after "declined".
- **A voluntary hour lets the history syllabus through.** Once `curriculum_answer` is set, the National Front's history syllabus deal from 6.3 (`party-nf-terms` option 4) is never put to Kaval. She stays in office, silent, while a party writes history.
- **Still open:** the tariff still raises the national trade tax (acknowledged as waiting for the joint tuning pass), and `market_access_reply` still has no reader.

**4. The three changes I'd make first**

1. **`institution-school-term` (5.2):** always plays. The cut face writes `kaval_letter = held` and offers the restore promise. Add one student line by `grad_student`. This ties the ignore stance to Kaval's 7.2 return.
2. **`diplomacy-strawberry-terms` move beat:** the offer comes from a Moreyan firm, or from the dumping Arennian or Zharani brand after an open market. Works opens with the investigation's finding when `strawberry_trade_review` is set. That closes the deferral and joins the dumping claim to brain drain.
3. **`term-epilogue`:** one line for the student, by `grad_student` crossed with `hub_intake` or `strawberry_status`. Make the basic-schools line independent of the others.

**Kaval's voluntary hour**

It is true to her. Her red line is the classroom, not the building: "A room after four o'clock, and no teacher of mine in it" is a reply she would give. But as built it empties the decision: nothing reads `voluntary`. Pastor Baal never comes back, and the epilogue is silent, even though she warns him it is "less than he was promised".

Keep it, and give it a cost:
- The Faith and Family Front's endorsement at 8.2 treats it as a half-kept promise.
- One epilogue line records it.
- The curriculum section reopens if the syllabus deal is made later.

**Does the technology line end in something visible?**

Yes. The hub intake reaches the campaign and the epilogue. Strawberry's fate reaches the address, campaign and epilogue, and the Canopy carries the drain signal and the hub. The academy is the exception: after Veldmoor's 7.3 answer it has no closing line of its own.

## How it feels now (after the simulation pass, 3 December)

Kaval still takes Lara to a physics class half bound for abroad and to a school in the sertão on the first morning of term; Martin Works still asks for protection; the hub's first class still crowds an old cloister; Kaval may still leave over the curriculum. Schooling now does something inside the term. The Education total builds or wears schooling in every state, and what a state can produce rises with it. The universities programme builds technology, a figure for the whole country: each point lifts every state's output by about one percent, and the hub adds a point the day it opens. A president who funds expanded Education and the universities ends with about three more points of schooling and one and a half of technology; one who cuts Education loses about four points in every state. The epilogue now says it: more children finish school than four years ago, or the schools are worse than she found them. Still weak: the student's fate is told in lines that sometimes contradict each other, and technology is shown on no screen.

## Problems in the night's additions (3 December)

1. `term-epilogue` has two blocks of lines for the physics student. Both print, so every route gets the student twice, and for "come back" with a hub they contradict each other: "has not yet said when" and "is in the hub's first class".
2. The cut face of `institution-school-term` (5.2) says the student Lara asked to stay took a post in Moreya. But on that same cut route Kaval later says, in `diplomacy-strawberry-terms`, that she stayed and is on Works's list, and the epilogue says she is teaching in Atiaiaba.
3. The housekeeper's school gauge (her niece with no mathematics teacher) is answered only on the face gated on the state-provision level and the Health budget, never by Lara's own Education choices, so funding or cutting schools does not reach that line.
4. The new sertão school at 5.2 has no line for the president who told the class at 1.3 that her first duty was "to the children who never got as far as this room". This is the one scene that could answer that speech, and it stays silent.
