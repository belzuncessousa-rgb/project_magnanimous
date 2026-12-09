# Scene file format (contract between writers and the engine)

Scenes live in `content/scenes/**/*.md`. The format mirrors the author's Notion "Scene Formatting Convention"
(docs/gdd/06-scenes/index.md) so scenes can be copied between Notion and the repo with minimal edits.
All player-facing text is **English**, second person, present tense.

## Characters in the room

List the scene participants in `portraits`, with the principal characters first. Use `supportingPortraits` for people shown only in the margin. For a scene with arrivals, set `openingCast` to the IDs present when it opens. An empty list opens on an empty room. Put the stage direction on the paragraph where the person enters or leaves, for example `[room: delmar]` or `[room: -delmar]`, enclosed in backticks like other scene tokens. A location change can replace the whole group with `[room: reset amanda]`. Conditional prose applies its direction only on the path where the paragraph appears. For a menu that resumes without repeating its introduction, `resetCastAt: [corridor]` restores the opening group on return.

## File layout

```markdown
---
id: p1-inauguration            # unique, kebab-case
chapter: 1
turn: 1                        # turn inside the chapter where it becomes available
title: Inauguration Address    # shown on the map marker tooltip
kind: fixed                    # fixed | conditional | personal | briefing | ambient | crisis
location: capital              # map anchor: region id, country id, or point id from public/map/regions.json
order: 1                       # optional: forced position (fixed scenes that must play first)
when: "!flag.tutorial_skipped" # optional availability expression (see Expressions)
portraits: [mertens]           # character ids that can appear
background: palace-doors       # optional background id
---

## opening

Narration paragraph (plain text).

*Thought paragraph — Lara's private voice (italic, no quotes).*

> **Caio Mertens:** "Speech by an NPC (blockquote, bold name)."

> "Speech by Lara (blockquote without a name)."

1. **You are still in this for them** `[+1 WELF]` `[CoL +1 @ all]`
   ↳ *The work toward a more equal country is yours for life.*
2. **"Spoken option in quotes"** `[flag: promised_CoL = true]` `→ balcony`
   ↳ > Accompanying speech after choosing.

→ balcony
```

### Beats
- `## beat-id` starts a beat. The first beat in the file is the entry point. Optional display title after `|`:
  `## topic-econ | Work`.
- A beat plays its prose blocks in order, then shows its choice list (if any).
- After a choice: its `↳` accompanying blocks play, its effects apply, then it jumps to its `→ target`
  if given, otherwise falls through to the beat's trailing `→ target`, otherwise to the next beat in the file.
- A beat with no choices and no `→` ends the scene. `→ END` also ends the scene explicitly.
- Cross-scene: `→ scene:p1-cabinet` ends this scene and immediately starts another (rare; normally scenes return to the map).

### Prose blocks
| Markdown | Role |
|---|---|
| plain paragraph | Narration |
| `*italic paragraph*` | Thought (Lara's inner voice) |
| `> **Name:** "text"` | NPC speech (`Name` must match a character display name or id) |
| `> "text"` | Lara's speech |
| `> text` continuation lines | same speech block |
| `⚙️ ...` line | designer note — ignored by the engine |

Inline `*italic*` inside narration/speech is allowed.

### Choices
- Numbered list items. Label in `**bold**` (keep to one line). Spoken options use quotes inside the bold.
- Tokens after the label, each in backticks, any order.
- Accompanying text: indented lines beginning with `↳` (a speech `↳ > ...`, a thought `↳ *...*`, or narration).
  Multiple `↳` lines allowed.

### Tokens (mechanics)
| Token | Meaning |
|---|---|
| `[+2 ECON]` `[-1 STRUCT]` `[0 FORCE]` | compass shift. Axes: ECON WELF IDEN FORCE STRUCT RELIG |
| `[approval +5 @ ibicui]` | regional index delta: the day's reaction, a shock that drifts back. Indices: approval, stability, education, infrastructure, health, household, output |
| `[approval_rv +3 @ ibicui]` `[stability_rv -2 @ ibira]` | a lasting move of the rest value: use it for a commitment or a standing condition (a pact, a programme, a law, a base, a renamed city, a broken promise). A speech, a visit or a scandal breaking is a reaction: no `_rv` |
| `[health +4 @ mognagna]` `[household +4 @ ibicui]` `[infrastructure +2 @ ibira]` `[education +1 @ tekoku]` | stocks: what is built or provided stays. Health (clinics, water, sanitation) and household income (wages, transfers, prices and charges) are inputs of living conditions: 4 points of either are 1 point of living conditions. Do not write `[col ...]`: nothing adds to living conditions directly, a scene moves the input it really changes |
| `[nation culture +1]` `[nation military +0.3]` `[nation technology +0.2]` | figures of the whole country: cultural power, the armed forces' strength (which deters neighbours), technology (each point is 1% of output potential everywhere) |
| `[approval -5 @ ibicui, mognagna, ibira]` | several regions |
| `[household +2 @ all]` | all regions (`@ national` = all regions too) |
| `[mertens opinion +5]` / `[mertens loyalty +5]` | character loyalty (opinion = loyalty); `[cp opinion_rv -1]` moves where it rests, for a commitment or a standing condition |
| `[mertens suspicion +10]` / `[cartels capacity -5]` | character/faction suspicion or capacity |
| `[OPP capacity -2]` `[OPP opinion +1]` | party/faction indices (ids: pm, opp, cp, nf, cv, ca, fff, armed_forces, communion, media, business, unions, indigenous, landless, cartels) |
| `[federation relation +1]` | foreign diplomatic relation (country ids from regions.json) |
| `[flag: name = true]` `[flag: name = 3]` `[flag: name += 1]` | set/increment a global flag |
| `[cost: 2 PT]` `[cost: 1 IPI, 2 FC]` | resource cost (PT, FC, IPI, EPI); choice is disabled if unaffordable |
| `[gain: 1 IPI]` | resource gain |
| `[show if: expr]` | option hidden unless expr true |
| `[lock if: expr]` | option shown greyed (with lock) when expr true |
| `[if: expr]` on a `↳` line or token group | only applies/plays when expr true. Among a choice's effect tokens it is sticky: it conditions every effect token after it until the next `[if:]` (write `[if: true]` to end it), and it is evaluated token by token, so an earlier effect can change it |
| `[once]` | in a hub, option disappears after being chosen once (sets flag `seen.<beat>.<n>`) |
| `[news: paper-id headline-id]` | queue a newspaper item (see content/news) |
| `[pop: popup-id]` | queue an ambient map pop-up |
| `→ beat-id` | jump target |

Old-Notion aliases accepted: `capital` = FC in `[cost: 2 capital]`; `@ Ibicuí` (display names / accents) map to ids.

### Expressions
`flag.name`, `!flag.name`, `flag.count >= 2`, `approval@ibicui < 40`, `loyalty.mertens > 3`, `compass.ECON > 2`,
`resource.PT >= 2`, `chapter == 1`, `turn >= 2`, `&&`/`&`, `||`/`|`, `!`, parentheses, numbers, true/false.
Unknown flags are false/0.

## Other content files
- `content/characters.json` — characters (id, name, role, party, portrait id, loyalty, capacity, suspicion, compass, relevance).
- `content/world.json` — regions & countries starting indices (from docs/gdd), parties/seats, factions.
- `content/chapters.json` — chapter/turn structure: per turn a date label (irregular dates), list of scene ids
  available, ambient pop-ups, news editions.
- `content/news/*.md` — newspaper items (front-matter: paper, when, priority; body: headline + short text).
- `content/popups.json` — ambient map pop-ups (id, location, when, text).
- `content/free-actions.json` — free actions (id, label, cost, targeted?, valid targets, effects tokens, when, cooldown).

## Additions (round 2)

### Locations
`location:` should be where the event happens: a point id from `public/map/regions.json` `points`
(capital, katanai, st-veldra, vila-tamarin, atiaiaba, sugar-bay, mognagna-sertao, tapira-mines, upper-ibira,
taua-hills, strait), a region id, or a country id. Optional `token:` front-matter picks the marker icon
(congress, palace, education, health, treasury, project, security, foreign, personal, news, strike, crisis).

### Tutorial highlights
`[highlight: <ui-id>]` on a prose line (or as a standalone token line) highlights a UI element while that block is
shown. ui-ids: `hud`, `hud-pt`, `hud-fc`, `hud-ipi`, `hud-epi`, `hud-approval`, `hud-date`, `map`, `map-toggle`,
`markers`, `readables`, `actions`, `agenda`, `end-turn`. Flag `tutorial_done` is set by the tutorial scene;
the engine hides costs on choices until `flag.tutorial_done`.

### Readables (small optional items on the map between scenes)
`content/readables.json`: array of `{ id, chapter, turn, location, kind: "reaction"|"note"|"report"|"incident",
title, from?, when?, text }`. Shown as small pins at `location`; clicking opens a short paper card. No choices, no
effects (except an optional `flags` object set when read). Existing `content/popups.json` items are treated the same.

### Ministries & budget (chapter 2)
`content/ministries.json`: `[{ id, name, minister, tiers: { cut: {fc_per_turn, effects}, low:{...}, regular:{...},
high?:{...} }, initiatives: [{ id, name, summary, effects_per_turn: "<tokens>", once?: "<tokens>" }] }]`.
A scene token `[open: budget]` opens the budget screen; the player picks a tier per ministry and, for Low, which
initiative. Result flags: `budget.<ministry> = cut|low|regular|high`, `initiative.<id> = true`.
Recurring effects apply each turn update; FC per turn is deducted at turn start.

### Congress votes
`content/bills.json`: `[{ id, title, summary, positions: { <party>: { base: -1..1, ifs?: [{ when, delta }] } },
whip_costs?: { <party>: "<cost tokens>" } }]`. Seats come from world.json. Token `[vote: <bill-id>]` in a scene
opens the vote screen: shows the projected count per party (as words: for / leaning / undecided / against), lets the
player spend IPI/FC/PT on whip deals per party (OPP prices per GDD: small=IPI, medium=more IPI or FC with corruption,
high=FC + ministry promise), then resolves. Result flag `vote.<bill-id> = passed|watered|failed`, and
`vote.<bill-id>.margin` = yes seats − 50.

Constitutional texts (`term_pec`, `term_lessa`, `term_lessa_return`, the Tekoku bills) need sixty yes votes and
follow three more rules (`CONSTITUTIONAL` in src/game/politics.ts): favours on at most two benches per vote, each
bench's opinion of Lara added to its position (0.03 a point, capped at 0.15), and red lines.
- `red: { <party>: "<reason>" }` on a bill is that bench's red line on the whole text. No deal is offered to it and the
  vote screen row reads "Against: <reason>", until the bench's goodwill reaches the line's price (agreeability,
  `AGREEABILITY` in src/game/politics.ts: its opinion of Lara, her compass against its own, its entries for the other
  filed clauses). In the clause table a red line may name its price: `{ red: "<reason>", price: 1.25 }` (default 1).
- `clauses: { <area>: { flag: "<draft flag>", alternatives: { <id>: { label, value?, positions: { <party>: delta |
  { red: "<reason>" } } } } } }` is the clause table of the constitutional package. The first alternative of an area
  is the current rule. A scene files an alternative by writing the area's draft flag (`value` defaults to the
  alternative id); the filed alternative moves each bench by its delta or fixes it with a red line. The vote screen
  lists the filed clauses (`label`, one line each) and offers "Back to the draft" once in the term.

### Crises
`content/crises.json`: `[{ id, scene, threshold, from_chapter?, signals: [{ at, readable }], pressure: [{ expr, weight }] }]`
— pressure is recomputed each turn update as Σ weight·value(expr); crossing `threshold` makes `scene` available
(kind crisis); crossing each `signals.at` publishes that readable/news item.
Optional `fire_when: "<expr>"`: the meter is kept and its signals publish as usual, but the crisis fires only while the
expression also holds. Used by the two endings that need a spoken warning first (`civilian_authority`: `barracks_warned`;
`legitimacy`: `legitimacy_warned`). `terminal: true` marks a crisis that can end the term (it outranks ordinary ones).
Optional `neglect: "<expr>"` on an ordinary crisis (author D6, 1 December 2026): while the expression holds (the arc's meetings
were never taken, its letters never answered) the meter gains `TUNING.crisis.neglectPerTurn` of its threshold at every
turn end, on top of its terms; the count starts again from nothing the turn the arc is engaged. Write it over flags the
scenes already set (`!flag.nf_channel`, `!done.<scene>`); it must be false for a president who attended, whatever she answered.
From chapter 5 an ordinary crisis that has `signals` fires only after one of them was published at an earlier turn end.
Optional `flags: { ... }` are set when the crisis fires (`strait_war` ends the term this way and has no scene).

### Acting ministers
When a minister has left (`voss_resigned`, `salgado_resigned`, `kaval_resigned`, `dara_resigned`), every scene started
afterwards gives that minister's lines to "Acting … Minister" and drops the portrait (src/game/acting.ts); write the
scene with the minister's own name. Livia (`livia_resigned` / `acting_chief_of_staff`) is replaced only in scenes whose
front matter has `chief_of_staff: true`. Front matter `former_ministers: true` opts a scene out (the former minister
appears in person).

### Debt screen (round 4)
`[open: debt]` opens the debt screen. Money (FC) is in billions. Options: pay down the principal (slider: bn per
turn, up to 25% of the discretionary income), borrow more from the Fund (slider: one-off amount up to 15% of the
balance; cash now, balance grows), status quo. Live preview of balance, next interest and treasury.
If the scene has already set `flag debt_policy` (1 pay down / 2 borrow / 3 status quo), only that option is shown,
so the choice's prose and reactions stay consistent. The engine keeps `debt_policy` and stores the pay-down amount
(`nation.amortization`); interest = 4% of the balance every turn.

### Money units (round 4)
`FC` in `[cost: …]`, `[gain: …]`, `fc_per_turn` and `whip_costs` is money in **billions** and may have decimals
(`[cost: 12.5 FC]`). 1 old FC ≈ 10 bn.

## Desk documents (author direction 2026-11-28, docs/DECISIONS.md "Desk documents")

Budget documents show **names and costs only**: no explanations and no effects. The briefing scene sets the
expectations; the document is short.

| Token | What the player gets |
|---|---|
| `[open: budget]` | The formal green **document case** opens immediately: one sheet per ministry (tiers with per-period cost, programme names, one-time cost if the initiative has `cost_once`), then a signature sheet. "Sign the budget" applies it. |
| `[open: budget-draft]` | The **simulation**: the same pages as a loose stack of working papers. Nothing is applied; the player can only close it. |
| `[leave: budget]` | The case is **left on Lara's desk** (e.g. after Fontes says he'll leave it to be signed). A green case appears beside the tablet; End Turn is blocked ("The budget is waiting for your signature") until the player opens it and signs. Sets/clears flag `desk_budget`. |

To move the final budget out of the scene as the author wants, `p2-budget` would replace `[open: budget]` with a line
from Fontes and `[leave: budget]`. Choices that read `flag.initiative.*` or `flag.budget.*` after that point must then
move to a later scene. That is for the narrative track; the UI supports both.

Initiatives may add `"cost_once": <bn>` in `content/ministries.json`; the budget sheet shows it next to the programme.
The `summary` text is no longer shown to players.

### Meetings (`follows`, revision of December 2026)
Front matter `follows: <scene id>` (or a list `[a, b]`) says a scene belongs to another scene's meeting: the same people,
the same room, the same point in the story, whatever the topic. While the meeting it names is open in the same turn the
scene has no marker of its own; it plays straight after that scene, without a return to the map (the last button of the
first scene reads "Continue"). It keeps its own id, title, cast, background, `when` and flags, and `done.<id>` works
as before. When the meeting is not on the calendar that turn (another route, an earlier turn) the scene stands alone.
A required scene is never hidden behind an optional meeting. Several scenes may follow one meeting; they play in
calendar order, and a scene may follow a scene that itself follows another.
Use it to merge by meeting instead of adding a stop: the Treasury sitting of 5.1 is `term-debt-second`, then
`term-midterm-allocation`, `fiscal-revised-estimate` and the ministers whose totals were raised.
The harness (tests/routes/harness.ts) and the app (src/ui/app.ts) both play meetings this way; a test that walks
`availableScenes()` by itself simply finds the follower on the map once the meeting is over.
