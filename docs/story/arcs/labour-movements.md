# Labour and the social movements: arc dossier

Read-only audit of branch `story/first-term-backbones` (HEAD 5e92148). Scope: the unions (Dorival Sena's National Workers' Confederation) and the Katanaí port workers; the Ibicuí strikes crisis and its pressure meter; Marco Prestes, his kitchen, the late bus; the port gate and rota; the port strike that holds rail exports; the Communist Vanguard's "critical support"; the landless movement and land titles in Mognagna (the Coronéis, migration, relocation, register, title report); Tapira's farmers and farm workers; the Katanaí Voice.

## 1. Verdict

The seed and the trigger work. Marco warns at 1.3 (`p1-tamarin`) and 3.1 (`p3-marco`). The hidden meter in `content/crises.json` › `strikes` fires at the end of 3.1 for a player who does nothing, at about 8.9 against a threshold of 7.5. Any one lever pulls it under: palliatives, compact talks, project 6, or the free port talks. After the trigger the arc stops. `strike_outcome` (1 package, 2 decree, 3 force, 4 unresolved) has no reader. The decree's "ninety days, then Congress" never comes back. An unresolved strike has no scene and no end, only a permanent growth drag and, if a rail export exists, a suspended export. Marco's loyalty moves in eight places and is read nowhere: after Lara has him arrested he still welcomes her warmly at 6.3. The compact is funded at 2.3 and nothing happens on screen until registration at 6.2. Nobody ever holds either side to it. Mognagna's land thread reaches a clear bureaucratic outcome (7.3 report, epilogue, campaign). But the Coronéis and the landless movement never appear on screen, and the "empower the Coronéis" stance gives nothing back. Tapira has a single seed: a farm-workers' representative at 7.2 who asks when the crews get paid, with no consequence. Ibira has no labour or land thread at all. The Katanaí Voice publishes nothing after chapter 4, because no news files exist past `c3t3`. Verdict: complete for the money stance in chapter 3; incomplete for the ignore, compact, strike-breaking and pro-employer/Coronel stances; Marco's friendship cannot break or hold for political reasons.

### Stance table (today)

| Stance | Seed | Escalation | Decision | Consequence in daily life | Nomination (PM / CV) | Election | Epilogue |
|---|---|---|---|---|---|---|---|
| Ignores the movements | 1.3 Marco, readables `i3-dock-slowdown`, `i7-night-buses`, `sig-strikes-vote` | Meter fires end of 3.1 | Forced: `p3-crisis-strikes` (crisis is a required kind) | Only through the choice taken inside the crisis | None | None beyond Ibicuí CoL | None for the strike |
| Pays (palliatives, decree, package) | Same | Averted, or package/decree | 3.1 or the crisis | CoL +2 Ibicuí once; the palliatives never expire | CV opinion +2 if the package passes | Indirect (CoL, coalition via CV ≥ 4) | None |
| Compact | 2.3 mandate, `rep5-labour-talks` | Silent until 6.2 | `term-labor-compact` register / defer | Ibicuí CoL +0.5 per turn after registration | CV gate opens | `coalitionCount` +1 | Amanda line |
| Breaks the strike | Same | Crisis | "Reopen the port" | Arrests; Marco charged or released (both flags dead) | CV opinion −4 (closes the gate) | Small Tekoku/Tapira approval | None; Marco's kitchen note may still appear |
| Sides with port employers / Coronéis | `p3-marco` "can't buy every strike" | Port gate "existing agreement"; Mognagna route "current", title "held" | Same scenes | Estate keeps the water list; claims stay filed | None | None | Amanda "applications still on file" |

## 2. The arc today

| Slot | Scene | What happens | Flags / effects written | Read by |
|---|---|---|---|---|
| 1.3 | `p1-tamarin` § marco | Marco warns about the slopes and the strike | `marco_deadline`, `warned_marco`, `tamarin_names`, marco loyalty ±, unions +1 | `warned_marco`: strike meter (+1). `marco_deadline`, `tamarin_names`: **no reader** |
| 1.x–3.3 | readables | Census of the slopes, dock slowdown, night buses, `sig-strikes-vote` (shown at meter ≥ 4.5, which is the baseline, so it always shows) | — | — |
| 2.1 | `term-port` | Port director appointment (merit / OPP / acting) | `port_appointed`, `port_staff_decision` | `region-ibicui-port-gate` (gates the permanent offer), `term_budget` bill, `coalitionCount` |
| 2.3 / 6.2 | `term-mandate-justice(-late)` | "Open compact negotiations" | `mandate.labor_compact` → `initiative.labor_compact` | Meter (3 → 1.5), `term-labor-compact`, `p2-celia`, `rep5-labour-talks` |
| 2.3 | `term-mandate-justice` | "Strengthen judicial capacity" (no target) | `initiative.judicial` → `landless opinion +1` once | `landless` opinion: **no reader**. `judicial_target` is written only in `p2-budget`, which is not on the calendar: **dead** |
| 3.1 | `p3-marco` (optional) | Kitchen, Sena losing the port union. Palliatives 20 / meals 10 / talks (free) / refuse | `strike_palliatives`, `port_talks`, `path_harden`, marco/unions/cp/business opinion | Palliatives −4, talks −1.5 on the meter only. `seen_marco`: no reader |
| 3.2 | `p2-celia` § marco | Marco reports on the slopes; reads the compact and project 6 | — | — |
| 3.2 | `p2-dry-season` | Mognagna drought: federal / army / state first | `famine_relief` 1/2/3, `famine_pressure` | `famine_relief == 3` → strike meter +2; relief chain. `famine_pressure`: **no reader** |
| crisis (from end 3.1) | `p3-crisis-strikes` | Port stops. Package vote / decree 30 FC / force / go to the gates | `strike_outcome`, `strike_force_used`, `lara_at_gates`, `marco_released`, `marco_charged`, `strike_unresolved` | `strike_unresolved`: growth drag, rail export suspension. `strike_force_used`: CV −1.2 in `strike_package`, **unreachable** (force never leads to the vote). All others: **no reader** |
| 4.2 | `region-ibicui-port-gate` (when `done.p3-marco` or the crisis fired) | Sunday shift: temporary / existing / permanent (needs a non-acting director) | `ibicui_port_rota` | `port-rota`, `marco-bus`, campaign |
| 4.2–4.3 | `fiscal-relief-review`, `fiscal-relief-order` | Second relief round for Mognagna | `fiscal_relief_*` | Epilogue, campaign |
| 4.3 | news `c3t2-*-strike` | Three papers on the strike | — | — |
| 5.1 | `region-ibicui-port-rota` | Payroll dates / mediation / schedule | `ibicui_port_notice` | `term-labor-compact` line, campaign line |
| 5.2 | `region-mognagna-relocation` | Voluntary relocation / costed water / status quo | `mognagna_relocation` | `region-mognagna-arrivals` |
| 5.2 | `region-mognagna-route` | Estate representative's delivery sheet versus the public list | `mognagna_route` | Route notice, title report, campaign |
| 5.2 | `term-tapira` | Grower: planting measure 9 FC or wait | `planting_order`, `planting_wait` | Results, trial. `planting_wait`: no reader |
| 6.2 | `term-labor-compact` | Register the compact for contractors / defer | `labor_compact`, `labor_compact_status` | Nomination (CV), `coalitionCount`, `senate_reform` CV +0.3, ministry per-turn effect, epilogue. `labor_compact_status`: no reader |
| 6.2 | `region-mognagna-arrivals` | Confirm moves / water repairs | `mognagna_arrivals` | Engine, epilogue, campaign |
| 6.3 | `personal-marco-kitchen` | Closing the kitchen; ask about the last bus | `marco_kitchen_help`, `marco_route_enquiry` | Epilogue note; `region-ibicui-marco-bus` |
| 6.3 | `region-mognagna-land-register` | Tenants' receipts versus the estate deed: hearings 12 FC / voluntary sale / hold | `mognagna_title` → engine `mognagna_title_resolution` | Title report, epilogue |
| 7.x | `region-ibicui-marco-bus` | Later bus 2 FC / post the times | `marco_route_result` | Campaign Ibicuí, epilogue |
| 7.1 / 7.2 | `term-tapira-results`, `region-tapira-planting-estimate` | Planting list; bank letter; workers' representative asks about wages; intake repairs 9 FC | `planting_report`, `tapira_intake_repairs` | `tapira_intake_repairs`: **no reader** |
| 7.3 | `region-mognagna-title-report` | Panel findings; publish / estimate / notices; water referral | `mognagna_title_report`, `mognagna_title_water` | Campaign, epilogue |
| pool | `term-export-port-clearance` | Rail loads stuck at the half-working port (only if `strike_unresolved`) | `rail_export_port_clearance` | Engine, epilogue |
| 8.1 | `term-nomination` | CV invitation if `opinion.cv >= 3 && (term_districts == national || labor_compact)` | `candidate` | Election (`candidacy.cv −7`, `cvBlend`) |
| 8.2 | `term-campaign-ibicui` | Port worker lines: later bus, Sunday rate | `campaign.ibicui` | Election |
| 8.3 | `term-epilogue` | Compact, relief, Mognagna title, late bus, Marco's note | — | — |

## 3. Canon and author constraints

- `docs/DECISIONS.md`, crisis model ("Crisis model APPROVED"): the strike meter is built from periphery infrastructure and CoL, decentralisation, an unfunded compact, CV relation and union mood, and it is mitigated by palliatives and approval. The player sees only signals.
- `docs/DECISIONS.md`, "Lara's personal arc (topic 8)": Marco is an old periphery organizer near CV, arrested three times, who **joins the strikes if they fire**. Personal and political must cross-affect.
- `docs/DECISIONS.md`, "Politics": CV backed Lara, got no ministry and gives critical support case by case, at a high price.
- `docs/DECISIONS.md`, "Newspapers (topic 9)": the Katanaí Voice presses Lara from the left, and the papers are the main channel of indirect feedback.
- `docs/gdd/03-world/3.1-kunasai-regions-and-history/ibicui.md`, "Arcs involving Ibicuí": without decentralisation, radicalised strikes fire unless remedial measures are paid for. Strike modifiers then hit Ibicuí infrastructure and stability, at a quarter of the strength if the palliatives were paid.
- `docs/gdd/.../unions.md`, "Internal divisions": the compact decision is partly about **which wing Lara legitimises**, the moderate PM-aligned leadership or the radical CV-aligned base.
- `docs/gdd/.../cv-communist-vanguard.md`, "Cabinet & Coalition": CV breaks over "no compromise or better" on workers' and landless rights. Strong nationalisation with rising CoL, or strong privatisation with falling CoL, both raise CV near the elections.
- `docs/gdd/.../landless-movement.md`: agrarian reform in **Tapira and Ibira**; opposed to the CP, agribusiness and the military.
- `docs/story/NARRATIVE-CANON.md` §28: the Coronéis are cross-party brokers (OPP, PM populists). Lara can dismantle them through land and judicial reform, tolerate them, or empower and negotiate with them. Costly social progress should show human change. A respected Coronel may be one person.
- §29: clientelism is harmful; do not invent redeeming downsides. Tapira's land distribution and technology are independent dimensions. The drought, the bailout and elite power stay.
- §32: each major first-term arc reaches a recognisable finale, even an unsuccessful one.
- §15–16 and "Election design review": Lara can seek a viable CV nomination. Campaign answers backed by a locally visible result.
- Author rules in the brief: no numbers in player text, hidden locks, back to the map between scenes, few new chains, refusal or deferral must always lead somewhere.

## 4. Gaps and defects, ranked

1. **The strike has no middle and no end.** `strike_outcome` has no reader. The decree's 90-day clause never returns. An unresolved strike (failed package) keeps `strike_unresolved` forever: a growth drag (`growth.ts` `strikeUnresolvedDrag`) and a rail suspension, with no scene where it ends unless the player happens to have a rail export (`term-export-port-clearance`). `region-ibicui-port-gate` is the natural follow-up but never mentions the strike. It is also locked to chapter 4, so a strike that fires in chapter 5 or later gets no follow-up.
2. **Marco's friendship is mechanically inert.** Marco's loyalty is never read (`query.ts` would accept `loyalty.marco`, but no expression uses it). `marco_charged`, `marco_released`, `lara_at_gates`, `marco_deadline` and `tamarin_names` have no reader. `personal-marco-kitchen` (6.3) and the epilogue note greet Lara warmly even after she had him arrested and charged. There is no political breaking point outside the strike.
3. **The compact has no middle and no enforcement.** Talks open at 2.3 and the next scene is registration at 6.2, four chapters later. The GDD question, which wing gets legitimised, is absent. After registration nobody tests it: no employer breach, no wildcat walkout. "Holds both sides to it" cannot be played.
4. **A free choice dominates.** In `p3-marco`, "Renata opens wage talks" costs nothing and gives −1.5. Against a baseline of about 8.9, that lands at about 7.4, just under 7.5. A zero-cost line averts the chapter's crisis on its own whenever Ibicuí CoL or approval has not slipped. Nothing reads `port_talks` afterwards.
5. **The palliatives never expire.** `strike_palliatives` (−4) is permanent, so 10 FC of meals buys four years of social peace. Sena says "That buys time" and the GDD calls them palliatives. The meter is recomputed every turn (not accumulated), so an expiry is easy to add.
6. **Pro-employer and pro-Coronel stances have no payoff and no price.** The port gate's "existing agreement", the Mognagna route "current" and the title "held" change nothing beyond a filing line. Canon §28 says empowering the Coronéis guarantees political support and deepens the CoL ceiling. Neither side is implemented. The Coronéis appear only as an anonymous "estate representative".
7. **The landless movement exists only in data.** The `landless` faction (Bento Arruda, Landless Workers' Front, in `characters.json`) is written once (`judicial` initiative +1) and never read. `judicial_target` (cartels or landowners) is set only in `p2-budget`, which is off the calendar. The tenants at the 6.3 register have no organisation behind them.
8. **Tapira and Ibira lack their own threads.** Tapira's only labour beat is the 7.2 representative's question, with no consequence (`tapira_intake_repairs` is unread). `term-tapira` (5.2) has no drought framing, no landlords and no bailout, all of which the GDD requires. Ibira has none: its CV base (18%) and the landless claim on Ibira have no scene.
9. **The Katanaí Voice disappears.** `content/news/` stops at `c3t3`, and no news item reacts to chapters 4–8. The strike items are queued at 4.3 whenever the strike fired.
10. **The nomination and election read the arc thinly.** The CV gate reads `labor_compact` and CV opinion; a passed package (+2) or force (−4) only moves opinion. The PM side (Sena is a PM member) never reacts. The Ibicuí campaign reads the bus and the rota, but not the strike. The epilogue has no line for the strike, its outcome or Marco's arrest.
11. **Smaller defects.**
    - `sig-strikes-vote` (at 0.6 × 7.5 = 4.5) always shows, so it signals nothing.
    - The meter's `!(great_project == 6)` rewards a priority, not a project (see `great-projects.md`).
    - `project1_awarded == 6` (−1) cannot help at the 3.1 evaluation, since the award is at 3.3.
    - Calendar dates run backwards: chapter 3 is "May–November Year 2" and chapter 4 is "February–December Year 2". The strike text says "by Christmas" and "into December".
    - `labor_compact_status`, `famine_pressure`, `planting_wait`, `seen_marco` and `seen_crisis_strikes` are dead.
    - `region-tapira-trial` says "Senate" (already reported in `education-technology.md`).

## 5. Proposed skeleton

Five new scenes, nine changed scenes, one engine hook and news items. Every scene can be skipped (`required: false`) unless stated otherwise.

### CHANGE `p3-marco` (3.1, `!flag.crisis_strikes`, vila-tamarin; Marco, Sena)
- Shows the same breakfast queue. Add one line reading `marco_deadline` ("You said until the budget") and one reading `tamarin_names` (Marco points out two of the names from January).
- Talks option: costs **1 PT**, writes `port_talks = true`. Meter weight drops from −1.5 to **−1**, so talks alone no longer avert the strike. Talks plus compact or meals do.
- Palliative options also write `strike_palliatives_until = turnIndex + 4` (engine). The meals option writes `strike_palliatives = 'meals'`, housing `'housing'`.
- Refusal: keep it. It writes `marco_stance = 'refused'` (read at 6.3).
- If skipped: the meter decides alone. That is the ignore stance and it is valid.

### CHANGE `p3-crisis-strikes` (crisis, any chapter ≥ 3)
- Keep the four decisions. Fixes:
  - Every exit writes `strike_outcome`. The gates branch writes nothing new; it reaches `decide`.
  - The decree also writes `strike_decree_due = turnIndex + 2`.
  - Force writes `marco_arrested = true`.
  - Replace the bill's unreachable `strike_force_used` CV term with `flag.warned_marco` (−0.3).
- Engine hook (`term-story.ts` record): after this scene, `strike_followup_due = turnIndex + 1`.
- Text: drop "by Christmas" and "into December", or make them read the date.

### CHANGE `region-ibicui-port-gate`: the strike's middle (unlocked from chapter 4)
- `when`: `(done.p3-marco && chapter >= 4 && !flag.crisis_strikes) || (done.p3-crisis-strikes && turnIndex >= flag.strike_followup_due)`. Remove `chapter: 4`; keep `turn` unset.
- Location katanai; cast: the port director (or the acting director), the workers' delegate, Sena. Marco is present unless `marco_arrested && !marco_released`.
- Shows the same table, now one or two months after the strike. Conditional openings:
  - package passed: the housing list is posted, the wage supplement is on the slips;
  - decree: the 90 days are running out;
  - force: the port works, nobody talks to the director, 41 files are with the prosecutor;
  - unresolved: half capacity, the Confederation is negotiating without the strikers;
  - no strike (talks or palliatives): today's Sunday-shift text.
- Tone: tired, procedural, people counting hours.
- Choices (the existing three stay for the no-strike branch):
  1. "Put the settlement into the port's agreement": show if strike_outcome 1, 2 or 4 and the director is not acting. Writes `strike_settlement = agreement`, `ibicui_port_rota = pending`. Clears `strike_unresolved`. Unions +small, business −small, cost 6 FC for the decree case (it replaces the expiring decree).
  2. "Let the decree lapse; the port's old terms stand": show if outcome 2. Writes `strike_settlement = lapsed`. Unions −medium, CV −small, Marco −1. Shows the deferral route.
  3. "Fold their demands into the compact talks": show if `initiative.labor_compact`. Writes `strike_settlement = compact`, `compact_partner = delegates` (see below). Clears `strike_unresolved` at registration.
  4. "Ask Renata to drop the road-obstruction charges": show if `marco_arrested`. Writes `strike_amnesty = true`. Salgado −1, unions +small, CV +small, Marco +2. Charges kept: `strike_amnesty = false`, Marco −1.
  5. "Hold the line; the port is open": show if outcome 3 or 4. Writes `strike_settlement = held_out`. Business +small; `strike_unresolved` stays for outcome 4.
- Consumers: `region-ibicui-port-rota`, nomination, campaign Ibicuí, epilogue, Voice news.
- If skipped: an unresolved strike stays unresolved and `term-export-port-clearance` is the only exit; the epilogue says so.

### CHANGE `region-ibicui-port-rota`: the strike's end (5.1 → `turnIndex >= strike_followup_due + 1`)
- Same scene, with one opening line per `strike_settlement`. "Agreement" gives the payroll date: the rate arrives, and the worker at the gate reads it without his gloves.
- The existing choices stand. Add `strike_settled = true` when the notice is published under an agreement or the compact.

### NEW `term-compact-table`: the compact's middle (4.2, `when: initiative.labor_compact && !flag.labor_compact`)
- Location capital (Labour mediation room); cast Salgado, Sena, Lucia Brandt (Katanaí Industrial Federation), a port delegate.
- Shows both sides' first texts on one table. Brandt wants small contractors exempt for a year. Sena wants the Confederation to sign alone. The port delegate wants the port and the night buses in the text.
- Tone: the GDD's "which wing do you legitimise", without speeches.
- Choices:
  1. "The Confederation signs for the workers." `compact_partner = confederation`. PM +small, CV −small, cheaper and faster (registration is offered from 5.2).
  2. "Seat the port delegates beside the Confederation." `compact_partner = delegates`. CV +small, unions +small, business −small; registration from 6.2.
  3. "Give small contractors the year they ask for." `compact_exemption = true`. Business +small, unions −small. Combinable through one follow-up question.
  4. "Pause the talks." `compact_paused = true`. The meter goes back to 3, and registration is not offered. Refusal route: the epilogue line "Justice has the papers".
- Consumers: `term-labor-compact` (an opening line plus its availability slot), `term-compact-breach`, nomination (Keln reads `delegates`; the Popular Movement delegate reads `confederation`), epilogue.
- If skipped: today's behaviour (registration at 6.2).

### CHANGE `term-labor-compact` (5.2 or 6.2)
- Remove `chapter: 6`. Use `when: initiative.labor_compact && !labor_compact && !compact_paused && (chapter >= 6 || compact_partner == 'confederation')`. Read `compact_partner` and `compact_exemption` in the text.
- Registering writes `labor_compact = true`. If `strike_settlement == 'compact'`, it also clears `strike_unresolved`.

### NEW `term-compact-breach`: holding both sides (7.2, `when: flag.labor_compact`)
- Location katanai; cast Salgado, an inspector, Brandt or the delegate.
- Shows that one side broke the text: a contractor kept two payrolls, and a section walked out without notice over it. The inspector holds both files.
- Choices:
  1. "Fine the contractor and register the walkout as a dispute." `compact_enforced = both`. Business −small, unions +small, CV +small.
  2. "Fine the contractor; discipline the section." `compact_enforced = employers_first`. Neutral.
  3. "Settle quietly with the contractor." `compact_enforced = waived`. Business +small, unions −medium; the Voice runs it.
- Consumers: campaign Ibicuí (a worker brings the fined contractor's slip), nomination (the CV clause "inspectors after the election"), epilogue.
- If skipped: `compact_enforced` is unset; the epilogue line "the inspectorate has the file".

### CHANGE `personal-marco-kitchen` (6.3; keep its `when`)
- Opening branches:
  - `marco_arrested && !strike_amnesty`: Marco stays behind the counter and a volunteer serves Lara;
  - `strike_settlement == 'lapsed'` or `marco_stance == 'refused'`: polite, short;
  - otherwise: today's text.
- Add a "bond" question for the arrested or lapsed cases: "I'd do it again" (`marco_bond = broken`) / "I was wrong about the charge" (`marco_bond = strained`, Marco +1, path_hold) / silence (`marco_bond = strained`). Otherwise `marco_bond = held` if Marco loyalty ≥ 2.
- Keep the bus thread.
- Consumers: `personal-marco-platform`, campaign, epilogue (the coat note only if `marco_bond == 'held'`).

### NEW `personal-marco-platform`: the political break (7.3, `when: done.personal-marco-kitchen || done.p3-marco`)
- Location vila-tamarin; cast Marco, and Ziara Keln if `opinion.cv >= 2`.
- Shows Marco asking Lara to sign the Vanguard's workers' and landless clauses before the conventions. Keln has the sheet, and Marco has told the slopes he will ask.
- Tone: an old friend asking for something he knows is political.
- Choices:
  1. "Sign it." `marco_platform = signed`. CV +medium, PM −small, CP −small, `+1 WELF`. Marco campaigns with her in Ibicuí.
  2. "I'll keep the compact, not sign their programme." `marco_platform = declined`. Marco +0; he says he'll vote but not stand on the stage.
  3. "Don't campaign against me, Marco." Show if `marco_bond != 'held'`. `marco_platform = warned`. Marco −2, path_harden; Marco speaks for the CV candidate (Voice item).
- Consumers: nomination (CV invitation shows if `marco_platform == 'signed'` as a third gate alternative), campaign Ibicuí (+2 if signed and the bond held; −2 if warned), epilogue line.
- If skipped: `marco_platform` is unset, Marco neutral.

### CHANGE `term-mandate-justice` (2.3) and `-late` (6.2)
- Split "Strengthen judicial capacity" into "… against the cartels" and "… against land fraud in Mognagna and Tapira", writing `judicial_target = 1|2`. This revives the dead flag; cartels-security needs the same flag.
- `judicial_target == 2` lowers the 6.3 hearings cost (12 → 8 FC) and opens the occupation's "registry hearing" option.

### CHANGE `region-mognagna-land-register` (6.3)
- Name the two sides. The tenants come with Bento Arruda's Landless Workers' Front. The deed belongs to a Coronel. Author to name; canon §28 suggests a locally respected patron who also runs the water trucks.
- Keep the three options. Add a fourth: "Leave the Coronel's estate out of the docket and take his help with the water route." `coronel_pact = true`, `mognagna_title = held`. Effects: OPP +small, Porper +1, Mognagna approval +small now, Mognagna CoL rest value −small (the ceiling deepens), landless −medium, CV −small, `corruption += 0` (it is legal, not corrupt).
- Hearings write `coronel_challenged = true`. Its price: OPP −small; the Coronel's people sign nothing at the next water list.
- Consumers: occupation, title report, campaign Mognagna, epilogue.

### NEW `region-mognagna-occupation`: the landless outcome (7.2, `when: (flag.mognagna_title == 'held' || flag.coronel_pact || (done.p2-dry-season && !done.region-mognagna-land-register))`)
- Location mognagna-sertao; cast Arruda, the justice officer, a police commander; the Coronel's foreman on the phone.
- Shows forty families who have planted beans on a fallow corner of the estate after the register held their claim. The foreman wants them out before harvest.
- Choices:
  1. "Order the eviction." `occupation = evicted`. Stability +small, landless −large, CV −medium, path_harden.
  2. "Open a registry hearing for the occupied parcel." Show if `initiative.judicial`. `occupation = hearing`, cost 6 FC, sets `mognagna_title_resolution` to `heard` on the next turn. Coronel/OPP −small.
  3. "Buy the parcel for settlement." Cost 10 FC. `occupation = settled`. Landless +medium, Mognagna CoL rest value +small, CP −small. This is the small land reform.
  4. "Leave it to the state police." `occupation = left`. Porper decides; the Voice prints the photo of the tents.
- Consumers: title report (a line), campaign Mognagna (a new resident line per outcome), CV nomination (Keln reads `evicted`), epilogue.
- If skipped: `occupation` is unset; the epilogue says the families are still on the parcel.

### CHANGE `term-tapira` (5.2): the drought, the bailout and the crews
- Reframe as the GDD drought (period 5): the growers' association (CP, Trembolo's people) asks for a bailout. A crew foreman waits outside for the unpaid harvest wages.
- Choices:
  1. "Bail out the growers." Cost 15 FC. CP +medium, stability +small; `tapira_bailout = plain`.
  2. "Bail out on condition the crews' back pay comes first." Cost 15 FC. `tapira_bailout = crews_first`. CP −small vs option 1, landless +small, unions +small.
  3. The existing costed planting measure (9 FC; 5 FC if `tapira_trial_recorded`, per `education-technology.md`). `planting_order`.
  4. "No bailout." `tapira_bailout = refused`. Tapira approval −medium, stability −small, output rest value −small (GDD).
- Consumers: `region-tapira-planting-estimate` (the representative's line resolves: paid Friday / still waiting), campaign Tapira (a worker line), epilogue.

### CHANGE `region-tapira-planting-estimate` (7.2)
- Read `tapira_bailout`. Add "Make the intake repairs conditional on posting the crews' pay date." `tapira_crews_posted = true`, unions +small.
- `tapira_intake_repairs` gets a reader: campaign Tapira, "the intake is open".

### NEW `region-ibira-camp`: Ibira's land thread (6.1, `when: flag.project1_awarded == 1 || flag.project2_awarded == 5 || flag.project2_awarded == 1 || chapter >= 6`)
- Location upper-ibira; cast Arruda, a council member of the Ibira Peoples' Council, the federal land officer.
- Shows settler families, landless from Tapira's estates, camped on public land beside the new road. The council says the camp's edge crosses its claimed boundary.
- Choices:
  1. "Title the public plots outside the claimed boundary, after consultation." Cost 8 FC. `ibira_camp = titled`. Landless +medium, indigenous +small, Ibira CoL rest value +small.
  2. "Move the camp off the road." `ibira_camp = cleared`. Stability +small, landless −medium, CV −small.
  3. "Leave it." `ibira_camp = left`. The cartels' recruitment flag goes up (hand to cartels-security).
- Consumers: campaign Ibira (one resident line), epilogue, cartels meter.

### NEWS: the Katanaí Voice (no scenes)
Twelve items in `content/news/`, each reading one flag:
- `strike_settlement` (four variants);
- `compact_partner`;
- `compact_enforced == waived`;
- `marco_arrested`;
- `marco_platform == warned`;
- `occupation` (evicted / settled);
- `tapira_bailout == plain`;
- `ibira_camp == cleared`;
- a quiet-term item `!crisis_strikes && strike_palliatives` ("the meals continue; the pipe doesn't").

Each is one paragraph, from the left, with no numbers.

### CHANGE `term-nomination` (8.1)
- CV invitation gate: `opinion.cv >= 3 && (term_districts == 'national' || labor_compact || strike_settlement == 'agreement' || marco_platform == 'signed')`, and hidden if `occupation == 'evicted' && marco_bond == 'broken'`.
- Keln lines: compact inspectors, `marco_platform`, `occupation`.
- PM: Sena's delegates. If `strike_outcome == 3 && !strike_amnesty`, a line that the Confederation's delegates abstain, and PM opinion −1 applied at 7.3 (so it counts in the gate).

### CHANGE `term-campaign-ibicui` / `-mognagna` / `-tapira` / `-ibira` (8.2)
- One resident line and at most one +2 option each, reading the following:
  - Ibicuí: `strike_settlement`, `compact_enforced`, `marco_platform` (Marco on stage).
  - Mognagna: `occupation`, `coronel_pact`.
  - Tapira: `tapira_bailout`, `tapira_crews_posted`.
  - Ibira: `ibira_camp`.

### CHANGE `term-epilogue` (8.3)
Amanda lines for `strike_settlement` (or "the port file still lists the strike" if unresolved), `compact_enforced`, `occupation`, `coronel_pact`, `tapira_bailout`, `ibira_camp`. The Marco note becomes conditional on `marco_bond == 'held'`; otherwise a Voice clipping on the desk.

## 6. Balance notes

- **Strike meter** (`content/crises.json` › strikes):
  - `port_talks` −1.5 → −1.
  - `strike_palliatives` −4 only while `turnIndex < strike_palliatives_until` (one expression term: `flag.strike_palliatives && turnIndex < flag.strike_palliatives_until`; `query.ts` already exposes `turnIndex`). Then a second risk window opens around chapter 5 unless the compact, project 6 or the settlement holds.
  - Add `strike_settled` −4 (a closed strike does not re-fire; the meter stops anyway once fired, this matters only for the averted route).
  - Add `compact_paused` +1.
  - Adopt great-projects' replacement for `!(great_project == 6)`.
  - Raise `sig-strikes-vote` to `at: 0.8` so it signals only real risk.
  - Target: ignore → fires end of 3.1; one lever → averted until about 5.1; two levers or the compact → averted for the term.
- **Indices** (all small unless stated):
  - Ibicuí CoL: agreement +1 once; compact +0.5 per turn (exists).
  - Ibicuí stability: force +5 once (exists), then −1 per turn for three turns (GDD modifier, quarter strength).
  - Mognagna CoL rest value: settled +1, coronel_pact −1.
  - Tapira output rest value: no bailout −1.
  - Ibira CoL rest value: titled +0.5.
- **Factions now read:**
  - `unions` (meter, plus a −2 floor that blocks the CV invitation text).
  - `landless`: the occupation and camp effects; read by the nomination's CV gate as `opinion.landless >= 0`, as an OR with the others.
  - `business`: read by `term-compact-breach` openings.
- **Election:** no new formula. Add `strike_settlement == 'agreement' || compact_enforced == 'both'` as one entry in `coalitionCount` (replacing nothing; still capped at 3). Campaign options carry the rest.
- **Tuning:** `growth.ts` `strikeUnresolvedDrag` 0.2 stays, but now has an exit. `ELECTION_TUNING.candidacy.cv` (−7) stays.

## 7. Cross-arc dependencies

- **great-projects:** the meter term for project 6 (their replacement); the 6+security combo (`periphery_security`) as a meter term; Mognagna water handover reading `coronel_pact`.
- **cartels-security:** `judicial_target` restored at 2.3 and 6.2 (shared). The night buses are a Piranhas fact: the late bus and `periphery_security` should cross-read. `ibira_camp == left` feeds their recruitment pressure.
- **education-technology:** their Tapira trial move to 4.2 and 5.1, and the cheaper planting measure, fit inside the changed `term-tapira`.
- **representation-parties:** the CV nomination gate and Keln's lines; the PM delegates (Sena); the `strike_package` CV whip term.
- **personal-arc:** Marco's bond, the kitchen and the coat note; Celia's savings at the kitchen (`celia_savings == 2`) could add a line.
- **economy-state / economy-market:** decree, package and bailout prices; `tapira_bailout` against the debt; privatisation of the port, if proposed, is a CV redline and should write `marco_stance = 'privatised'`.
- **foreign-regional / great-powers-debt:** the rail export clearance at the port; Zharan's reserved slots squeeze the cooperatives (already there).
- **endings-reachability:** the strike's force branch adds `path_harden` and armed-forces deployment. Check against the coup and palace meters.
- **pacing-quiet-government:** the Voice news supply for chapters 4–8; the calendar date order (chapter 3 versus chapter 4).

## 8. Open questions for the author

1. **The Coronel's name and face.** Canon §28 invites one respected Coronel. Default: one named Coronel in Mognagna's interior (author to name), no portrait required, voiced through his foreman.
2. **Should a strike be able to fire twice in a term?** Default: no. Once fired, it stays fired; the palliatives' expiry only matters for an averted strike.
3. **Can Lara run with the CV after breaking the strike?** Default: only if she granted the amnesty and signed Marco's platform.
4. **Ibira's land thread: landless settlers or indigenous claim first?** Default: the settlers' camp, with the council as the boundary voice. The indigenous territory arc stays with whoever owns Ibira.

## Review of merged proposal, draft 1

Verdict: **whole, with five small repairs.** The merges keep every beat this arc needs. The seed (1.3, 3.1), the trigger (end of 3.1), the middle (the 4.2 port table), the end (port rota 5.1), the compact's test (7.2 Katanaí terms), Marco's break (6.3), the Mognagna land outcome (7.3), the Ibira camp (5.2 visit) and the Tapira crews (5.2, 7.2) all have a host. Five details would each break one stance.

### 1. The port deal flag loses the strike's bad endings
§4 merges `strike_settlement` into `port_settlement` = `strike / compact / indexed / wage_floor / plain`. Those values all describe a deal that was made. My port-gate choices also end a strike **without** a deal:
- the decree lapses;
- Lara holds the line after force;
- the strike stays unresolved because the package failed and the player skipped the table.

Those are the refusal, strike-breaking and ignore stances, and they lose their flag and their epilogue, Voice and campaign lines. **Repair:** add `port_settlement = lapsed / held_out`. For a strike that stays unresolved, leave `port_settlement` unset while `strike_unresolved` is set, and treat that as the unresolved state. One flag, still one fact. Also rename the value `strike`, which reads as "there was a strike", to `strike_deal`.

### 2. The port table is pinned to 4.2; the strike is not
The strike can now fire later than the end of 3.1:
- the one-crisis rule can defer it a turn;
- the palliatives (and the operators' lever, below) expire around 5.1, which reopens the meter.

A strike that fires at 4.2 or later gets no settlement face. **Repair:** the strike face of `region-ibicui-port-gate` keeps the floating gate from my dossier, `done.p3-crisis-strikes && turnIndex >= strike_followup_due`, with no chapter lock. The two other faces (compact talks, contract) stay at 4.2 and 5.1. **Face order:** strike > compact talks > contract. When a strike and compact talks coincide, the talks appear as the "fold their demands into the compact" choice, not as a second face.

### 3. The occupation's host gate excludes the ignore stance
`region-mognagna-title-report` plays only when `mognagna_title_resolution` is set. That needs the 6.3 register to have been played and decided. My occupation exists precisely for the player who never sat at the register (`done.p2-dry-season && !done.region-mognagna-land-register`). **Repair:** the title report's `when` becomes `flag.mognagna_title_resolution || <occupation gate>`. Inside the report, the occupation's "registry hearing" choice should resolve the parcel **in the same scene** (`mognagna_title_resolution = heard`); there is no "next turn" left at 7.3. The route-notice fold is fine.

### 4. Keln asks three times; the CV's price needs one flag
The platform ask moves into the 6.3 kitchen, and the wage floor becomes the CV's price at 7.1 (`term-record-review`). That works only if they are one fact. **Repair:** Marco's platform and Keln's wage floor write one flag, `cv_price = signed / declined / warned`. If Lara signed at 6.3, Keln's 7.1 branch opens with "you already signed it" and asks nothing new. If she declined, Keln asks once more at 7.1, with the wage floor as the smaller version. The nomination reads `cv_price`, not `marco_platform`.

### 5. The new operators' lever must not become the free averter
"Let the operators pay" (economy-market, −3 on the meter) costs the state nothing. Without a counterweight it dominates, exactly as the free port talks do today. **Repair:**
- Brandt's price is visible: business support for a later ask, or the `indexed` productivity clause the workers dislike, so unions −small.
- Like the palliatives, it expires (`turnIndex < flag.port_wage_floor_until`) unless the compact or a port deal is registered.

Keep port talks at −1 and 1 PT as in my dossier.

### Smaller points
- **`personal-celia-farewell`** replaces the kitchen when Celia has died. It must carry the bond question (`marco_bond`) as well as the platform ask, or the arrest stance loses its personal consequence on that route.
- **`region-ibira-camp` as a section of the 5.2 visit:** drop its old `chapter >= 6` clause so it appears on both faces at 5.2. Otherwise fine.
- **`term-tapira` (5.2):** my bailout reframe and education's cheaper planting measure combine without conflict. The trial discount applies to the planting option only, not to the bailout.
- **Wrong about the repo:** nothing material. Two clarifications:
  - Section 2 does not say when `term-labor-compact` (registration) is offered. My dossier allows 5.2 if `compact_partner == 'confederation'` and otherwise 6.2. Economy-state's 4.3 is acceptable only for the `confederation` path, since the talks face is at 4.2.
  - `strike_package`'s CV term on `strike_force_used` is unreachable today. Replace it as in my §5.

### Stance check after the merge (with the repairs)
| Stance | Seed → escalation → decision → end | Reads |
|---|---|---|
| Ignore | 1.3, 3.1 → fires end 3.1 → crisis → port table (floating) or unresolved → title report occupation for the Mognagna ignore case | `port_settlement` unset + `strike_unresolved`; Voice; epilogue |
| Money | palliatives or the operators' lever → expiry around 5.1 → contract face at 5.1 or a later strike | `port_settlement = plain / wage_floor` |
| Compact | 2.3 → 4.2 talks face → registration → 7.2 Katanaí terms | `compact_partner`, `compact_enforced`, `cv_price` |
| Breaks the strike | crisis force → port table amnesty or `held_out` → kitchen or farewell bond | `marco_bond`, nomination gate |
| Sides with employers / Coronéis | port table `held_out` / `lapsed`; register `coronel_pact` → occupation → evict | `occupation`, `coronel_pact` |

## Review round 2 (skeleton pass, commit cd6f6fa)

Verdict: **satisfied with the listed fixes.** The strike now has a start, a middle and an end:
- the kitchen at 3.1;
- the crisis;
- the port table with four faces;
- the rota at 5.1;
- the Katanaí terms at 7.2.

Two later sittings also read the outcome: Keln at the 7.1 record review, then the nomination and the campaign. Marco's bond and `cv_price` are one thread from 6.3 to 8.2. The occupation sits inside the title report.

Five problems remain:

1. **`coronel_pact` has no writer.** The title report, Arruda's line and the epilogue all read it, but `region-mognagna-land-register` has only three options and the Coronel never appears. The stance of siding with the Coronéis does not exist. Fix: add the fourth option from the dossier ("leave his estate out of the docket; take his trucks") to the land register at 6.3, with Porper present.
2. **The release contradicts the amnesty.** In `p3-crisis-strikes` § force, "Release him today" writes `marco_released` (Salgado releases all forty-one), but the port table's `charges` section and the kitchen's `arrested` branch read only `marco_arrested && !strike_amnesty`. Marco then says "nine days in the lock-up". Fix: the release writes `strike_amnesty = true`; `charges` skips when `marco_released`.
3. **The lever's expiry is unfair as built.** With `leverTurns: 4`, a lever taken at 3.1 expires at the end of 4.2. The port table is offered "4.2 to 5.1", so a player who defers it to 5.1, as the gate allows, is struck without warning. The strike signal is once-only and is skipped when the meter jumps past it. Fix: `leverTurns` 5, so the window and the expiry agree. Sena also says one line at 4.1 (in `term-results` or a Voice item at 4.1 keyed to `turnIndex == strike_palliatives_until - 2`): "the housing ends this season." The warning comes from a person, and the rule then holds.
4. **Tapira's crews never come back.** `tapira_bailout` is read only by news and readables. Neither `region-tapira-planting-estimate` nor `term-campaign-tapira` reads it. Fix: the 7.2 representative's opening line reads it ("paid Friday" / "still waiting"), and the Tapira stop gets one worker line.
5. **The Movement side is silent on the Capital Party ticket.** Avros runs for the Popular Movement and only the Ledger and the epilogue notice. Fix: a Voice item at 8.1 (`candidate == 'cp'`) and one line at the Ibicuí stop in which Sena says whom the Confederation backs. He backs Avros unless `port_settlement` is a signed deal and `marco_bond == 'held'`, in which case the Confederation stays neutral.

Marco carries the arc: he comes back at 1.3, 3.1, the strike, the port table, 6.3, 7.1 through Keln, the nomination, 8.2 on stage, and in the epilogue. The one hole: a market president (`port_settlement == 'wage_floor'`, a privatised port) is greeted warmly at 6.3, because only an arrest, a lapse or a refusal cools him. Add `port_settlement == 'wage_floor' || control.port_authority == 'private'` to the "ten minutes" opening.

## How it feels now (2 December)

The arc is the port of Katanaí and Marco Prestes. In his kitchen Lara chooses who pays to keep the docks working: the Treasury, the operators, talks, or nobody. Each lasts a season, and a government that runs clinics and schools holds out longer. At the port table she makes it a contract or lets it lapse; the housekeeper's brother says how it landed. Marco answers at his counter, with the Vanguard's sheet, on the campaign stage. One who signs a compact and holds both sides to it gets the Vanguard's ticket. One who breaks the strike loses Marco. One who sells the port, then takes it back, hears Marco call from the gate. Still weak: the land threads of Mognagna, Tapira and Ibira stay brief, told by clerks.

## Problems in the night's additions (3 December)

1. In the housekeeper's brother lines (`household-quiet-evening` and `household-third-year`), an unresolved strike is described as "the port is still stopped, he has been home since the strike began". That contradicts the crisis scene's "half capacity". The same lines play after Lara told the port table "the port is open and it stays open", because holding the line leaves the unresolved flag set.
2. In `term-emergency-orders`, Salgado's "It is the one we used at the port" assumes the strike decree. Only a route that met the strike and chose the decree had one, so the line should be gated on that, with a neutral wording otherwise.
3. The state's provision now moves the strike of a state government that skips the port table to the end of 6.2. The crisis then plays at 6.3 in the same turn as Marco's kitchen, which has no line for a strike under way. It can ask for his signature on the Vanguard's sheet while he is sitting at the gate, and after a same-turn arrest it says "nine days in the lock-up".
4. In `household-quiet-evening`, the brother's "on the register at the port" reads the registered compact. The compact registered at the pay register covers Ibicuí's public contractors, not the port, so a port left to its operators gets the wrong line. The gate should read a compact signed at the port table instead.
5. In `household-quiet-evening`, "three weeks without a day's pay" also plays after a strike broken by force at the next dawn. It can play in the same turn as the strike scene, before Lara has met it, when the strike fired at the end of 4.2.

