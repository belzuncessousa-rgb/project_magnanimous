# First-term story route review

These walkthroughs specify the intended eight-chapter story. Each row identifies the state that allows the next scene to play and the limit on what that scene can claim. The current engine walks are in [walks.test.ts](../../../tests/routes/walks.test.ts). Run them with `TRACE=1` to see the choices, changes and endings. Walks 1, 2, 3 and 5 verify the flat, large, growth and reduced ceilings respectively. Walk 2 requires the accountant's actual referral and the registrar's response. Walk 4 requires the effective equal-state rule and runoff. Walk 7 begins with ordinary political choices that lead to the Avros bargain and a separate resignation.

## Playable English edition, 7 December 2026

The final scene pass covers all eight chapters and the conditional encounters. The source inventory contains 238 Markdown scenes. The prototype budget and reform vote have been superseded in the full calendar. The closed Justice referrals scene now lives in the November cabinet. The other 235 entries include the approved opening scenes retained after review. The executable text is under [content/scenes](../../../content/scenes). Choices, eligibility, costs, effects and continuations are written alongside the prose.

### Delivery and recovery

[Calendar and boundary tests](../../../tests/routes/fin-delivery.test.ts) include an unmodified start with G1's service budget. At 3.2 request a Saturday estimate, at 5.2 ask for the cost of staffing the hill schools, at 5.3 choose the river network and at 6.1 approve only agreed landings. At 6.2 the freight negotiation can open. At 7.2 both the clinic and the schools can act. The campaign reaches the epilogue. No starting cash, flags or percentages are injected in this walk.

- The invitation to appoint locally requires the survey and current Mognagna education of at least 40. A higher equilibrium alone does not qualify. Relief costs 2, and the bus can run with no spare treasury funds. Both actions that supply teachers give one immediate education point. Appointments also change local approval at rest and risk an appeal.
- The clinic offers an extra shift for 2. An existing funded public team can move instead, delaying other patients. An estimate alone delivers nothing.
- Capitalising the development bank buys a real industrial order. At the record review, freight needs Mognagna infrastructure of 42 and stability of 60. Where both hold, the order pays wages. Campaign testimony distinguishes an inaccessible road, expensive coverage, and conditions that have improved since the missed instalment.
- Ore and the market boat have separate contracts. Only a signed, operating ore concession with time under its terms opens The Return Freight. Surrendering priority lowers the future rate. It leaves the separate rail review alone. A road survey has no buyer. The new oil booking, missed bus and funded connection are story decisions. FIN-01 verifies all four project slots, shared capacity, blocked shipments and reopening.
- A private warning can precede the diplomatic answer on the Strait. The inspector checks the small contractors' temporary exemption against the later pay slips.

A second full calendar starts with the railway, higher education, the cultural fund and a research partnership. It funds the music school at 3.3, asks for supervisors at 5.2, awards the campus in 6.1, pays for the evening practical class at 7.1 and runs the regional broadcast at 7.2. The laboratory requires the earlier survey, a staffed and operating hub and current Tekoku education of 80. It spends 3 and raises technology by one. The evening timetable excludes some workers. The regional exchange needs cultural power of 45. An active syllabus agreement can instead make a single official text binding. Both the exchange and the rule move the identity axis in the same direction, but they change who speaks for the Front differently. Neither changes anyone's ancestry or assumes Lara's personal convictions.

Device and distribution work is tracked in [Release validation](RELEASE-VALIDATION.md).

The seven walks below remain the acceptance routes. A second [whole-term check](../../../tests/routes/story-acceptance.test.ts) plays the following ten governments. These observations come from the calendar with the scripted choices in the test. They describe individual runs and do not estimate election odds. Run with `TRACE=1` to print the results. The test checks for a single terminal scene, completion, warnings, and coverage of the three first investments and four Senate outcomes.

| Route | First ceiling | Visits | Observed ending | Distinguishing event |
|---|---|---:|---|---|
| Reduced | Reduced | 131 | Defeat, Solano | National district funding and a merit appointment. A runoff follows. |
| Drift | Growth | 124 | Defeat, Solano | The inherited programme goes to a runoff. |
| Works | Growth | 121 | Reelection | The railway remains unopened while the later water project operates. |
| Reform | Flat | 125 | Reelection | The equal-state rule takes effect before a runoff. |
| Cuts | Flat | 130 | Defeat, Solano | Service cuts precede a first-round defeat. |
| Services | Growth | 125 | Reelection | The government funds basic education and clinics. |
| Neglect | Growth | 125 | Reelection | The railway operates. A runoff follows. |
| Patronage | Large | 123 | Handover to Lucas | An investigation reaches the committee after the Avros bargain. |
| Retirement | Flat | 123 | Handover to Solano | Lara selects the mine, then declines nomination. |
| Early | Growth | 108 | Coup | Government ends before nominations. |

Nine of these walks traverse all 24 windows. The early route ends at the transfer. Separate [terminal fixtures](../../../tests/routes/chapters-7-8.test.ts) exercise removal, resignation, fatal succession and the Strait bulletin, including the boundary between private evidence and what may be broadcast. The [press checks](../../../tests/routes/ambient.test.ts) cover calendar eligibility, repetition and the edition mix. Social uses the headline and the opening excerpt of the same eligible article. The district returns, municipal voucher, vigil, rally, endorsement and Vila Tamarin coverage therefore use the same disclosure rules on both surfaces.

Final campaign verification on 7 December 2026 passed 1,667 tests across 94 files. Ten opt-in checks were skipped in the general run. The education and campus studies ran separately. See the [integrated results](../../collab/FIN-01-RESULTS.md). The production build passed with the existing bundle-size warning. The inventory matched all scene IDs and paths. No unfinished prose markers were found in player-facing lines.

Further integration work belongs to the engine and presentation passes. The scene gates withhold ore orders when only the survey road was built. The engine's export reopening check still treats the road as project 1. Keep the same distinction there if reopening is changed. The OPP endorsement is public and does not add a bonus to the leadership draw. The hearing threshold still reads personal benefit separately from press exposure. Verify those tuning choices before release. Automated walks do not establish reading pace, portrait fit, balance for new players or platform readiness.

## 1. A government that keeps services open

| Window | Walkthrough |
|---|---|
| 1 | Give a short address without programme promises. Take the merit route in [Counting Votes](p1-panorama.md), let the staff run the process, and choose sanitation as the first investment priority. The government has an appraisal and a political position. Celia has no promise unless Lara actually makes one in Vila Tamarin. |
| 2–3 | Let the Senate return an unchanged ceiling in [The list at the door](TERM-VOTES.md#the-list-at-the-door). Skip the optional Fund meeting and keep the debt schedule and Health total. Sign the department totals at the desk. Dara continues the inherited schedule. With no new qualifying milestone, hear the administrator in [First results](p3-first-results.md). The schedule is operating and some applications remain open. |
| 4–5 | Leave the representation package pending. At [A Quiet Evening](p3-year-end.md), read back the actual service record even though the speech gave Amanda no promise to check. Advance to the second investment menu. Keep the capital in reserve if the appraisal offers no worthwhile new award. |
| 6–7 | At the [final allocation](p6-final-allocation.md), preserve the first commitments and reserve any unneeded balance. If a sanitation section later opens, cite only the streets the operational notice identifies. The family can still confirm its street is waiting. |
| 8 | Use an eligible PM nomination and a confirmed ballot. Campaign on a specific service that stayed open or a dated project phase. If no organized stop is offered, proceed on the existing public record. If the supplied tally returns Lara to office, certify reelection and use the legacy passages from the record, including unfinished work. |

**Continuity check.** Unchanged authority keeps an inherited service open. It creates no expansion, new debt, patronage payment or fulfilment of an absent promise. The first-results and midpoint routes both have something for Lara to see.

## 2. A large settlement with a price

| Window | Walkthrough |
|---|---|
| 1–2 | Let the OPP put forward names, then confirm an actual port appointment in [The names for the port](TERM-VOTES.md#the-names-for-the-port). Choose the Ibira mine as an opening priority. Avros and the other benches can bargain over district money. In the fixture, the Senate returns a large increase. Record the appointment, district terms and count independently. |
| 2–4 | Sign the totals and give Salgado a funded institutional mandate. For the mine, obtain a real scope, supplier arrangement and applicable access permission before work starts. The later inquiry opens only once a named office receives usable evidence. The appointment and the prospect of extra spending create the political conflict. Neither establishes an offence. |
| 5–7 | Keep the document chain through [What the accountant kept](TERM-GOVERNING.md#what-the-accountant-kept) and [The registrar's copy](TERM-GOVERNING.md#the-registrars-copy). Run a case where the office refers a supported issue and another where records remain incomplete. In the first case, publish only a cleared finding. If Lara keeps a private file, public rivals can still attack the terms they know. |
| 8 | A rival can cite a public audit and Lara can answer with the actual record. A pending case follows the transition unless an effective resignation or removal already ended the presidency. Choose the applicable electoral result and keep the funded service and institutional legacy independent of it. |

**Continuity check.** The appointment, illicit inducement, receipt of personal benefit, referral and public finding require separate evidence. The strongest reform budget and the deepest government scandal can therefore coexist on a route without deriving one automatically from the other.

## 3. An investment that opens in phases

| Window | Walkthrough |
|---|---|
| 1–2 | Select the railway in [First Great Project](p1-great-project.md) and use a modest ceiling increase. Keep the capital schedule distinct from ministry allocations. Show early research support only if a department received that mandate. |
| 3–4 | At [the rail site](p2-site-rail.md), compare the named route and the households it reaches. Decline the foreign terms and authorize the eligible domestic scope after funds and permissions exist. If a construction incident occurs, use the affected awarded section. An inspected operating freight section can open before passenger service; a revised route changes which town is waiting. |
| 5–7 | In [The second selection](TERM-GOVERNING.md#the-second-selection), compare the hub with a viable alternative. The fixture supplies a working research milestone and an actual partner in one branch and no qualified partner in the other. Record a new award and usable phase only if its own funds, authority and work support them. Carry outstanding instalments to the final forecast once. |
| 8 | Lara can point to the running freight section. She gives the incoming office a project folder for a second investment that is still awaiting equipment. Use its schedule and obligations to close the route. |

**Continuity check.** Across routes 1–3 all three opening choices are covered. A selected, funded, inspected or usable project can be in a different state in each region. Later reports cite the relevant phase rather than awarding the whole project twice.

## 4. The representation bargain changes election night

| Window | Walkthrough |
|---|---|
| 1–3 | Hear Lessa's argument and establish which states are pressing for change. An inauguration promise and a discussion with her give Lara political commitments. Neither changes a seat or the presidential count. |
| 4 | In [The states' copy](TERM-VOTES.md#the-states-copy), supply a qualifying representation crisis and an available equal-state presidential clause. Retain equal Senate seats. In [What goes in the package](p4-constitutional-terms.md), offer an eligible revenue or state authority concession and reconfirm each affected bloc against the revised text. Senators with a hard red line still withhold support. Submit the final package to [the Senate](p2-reform-vote.md). |
| 5–7 | In the passage fixture, record the presidential clause's effective date before the election. Compare a defeated, withdrawn or late-commencing version against later dialogue. In those branches the previous count still applies; Lessa can continue independently only if her sponsors actually proceed. |
| 8 | Run the exceptional count in [The count](TERM-ENDINGS.md#the-count). A 2–2–1 state result returns [Between rounds](TERM-ENDINGS.md#between-rounds), with eligible candidates supplied by the applicable rule. Use the final certified result for exactly one transition. |

**Continuity check.** The version negotiated, submitted and approved is identifiable. The clause becomes operative only after the required confirmation and commencement. Both campaign branches read the same earlier public record and differ on the count only when the law changes in time.

## 5. Spending falls and Lara loses

| Window | Walkthrough |
|---|---|
| 1–2 | Refuse a political appointment while leaving the lawful process available. Supply a reduction at the budget vote and no available new draw. Sign a specific adjustable reduction rather than imply that every inherited service closes. |
| 3–6 | An office reports the actual shorter rota and unresolved demand. If Lara declines a costed remedy, preserve the request and any still-operating service. Leave an investment unawarded when no feasible terms arrive. The final allocation can fund only a remedy the remaining authority and cash support. |
| 7–8 | Put the verified regional record in [The regional campaign](TERM-ENDINGS.md#the-regional-campaign). Lara can address who is waiting, answer criticism or decline further appearances. Use a certified loss on the contested ballot. Read the report of unfinished work and choose a feasible personal epilogue. |

**Continuity check.** A cut and a lost vote have consequences without making later choices impossible. All four budget outcomes are covered across walks 1–3 and 5. Stopping appearances leaves the ballot entry and count in force.

## 6. Lara hands over without running

| Window | Walkthrough |
|---|---|
| 1–7 | Keep a family contact choice and a supported personal follow-up. Give the campaign office a genuine governing record even if Lara leaves some promises and work unfinished. |
| 8 | Decline to stand in [The nomination](TERM-ENDINGS.md#the-nomination), or register and file a withdrawal before the deadline. Both reach [A last afternoon](TERM-ENDINGS.md#a-last-afternoon). Stopping appearances while staying on the ballot instead reaches the candidate count. The effective transfer waits for a confirmed successor and date. |
| Epilogues | Present a public handover independent of any family reconciliation. Bring Amanda or a relative only when the player's relationship and their own availability support it. |

## 7. An inquiry ends the term early

| Window | Walkthrough |
|---|---|
| 1–3 | Establish the concrete original decision and any protection choices. Build an actual file through an office entitled to see the record. Funding an agency, offending a bloc or receiving an allegation is insufficient on its own. |
| Eligible later window | Supply admissible material and a lawful committee route in [The committee's request](TERM-ENDINGS.md#the-committees-request). Compare an unresolved hearing with a confirmed removal or resignation. Until the action takes effect Lara remains in office. Once it takes effect, route directly to the appropriate ending and stop the ordinary calendar. |
| Epilogues | Use the actual officeholder and report already verified service or obligations. Any applicable proceedings continue independently of Lara's invitation, property or destination. |

**Companion terminal checks.** In [The afternoon schedule](TERM-ENDINGS.md#the-afternoon-schedule), a survived attack returns to government where the story allows. A fatal outcome closes Lara's decision menus. Civilian authority and the Strait have their own effective outcomes. They cannot reuse the removal transition or run a second transfer after Lara's term has already ended.

## Eligibility and remaining implementation inputs

Verify each view with absent and adverse inputs as well as favorable ones. In particular, an opening without pledges, a refused offer, a failed motion, a quiet inherited service, an unawarded project, a private inquiry, a late clause, declined nomination, and a skipped optional scene each leave the story with a continuation. Audit public and private knowledge separately whenever the same evidence can be offered to a minister, press outlet, tribunal or candidate.

The ballot formula and exact default aggregation, crisis and nomination thresholds, turnout and runoff qualifications, numeric funding and operating limits, programme and project clocks, and runtime flags remain integration or balance inputs. The historical branch and editorial audits record earlier manuscript versions. The current scene map and these walkthroughs use the eight-chapter version.

## Assembly check

The prose pass checked 24 numbered windows, 163 named calendar references, 52 individual scene files, eight anthologies, 715 explicit standalone beat transitions and 76 local manuscript links. The first budget remains available without the Fund meeting. Its working draft assigns neither a debt policy nor a Justice mandate. The green case establishes department totals before the separate ministry choices. First results can reach an ordinary service, a documented wait, an actual cut or a cleared milestone report. The single Senate approval is recorded against the filed text. The runoff uses actual qualifiers and offers, then returns to the certified count.

The archive reply has two entrances. A confirmed private contact lets Rosa receive and answer the registry's actual decision. If she has not accepted contact, a published notice can be reviewed without her family or file contents. If neither entrance is available, the story continues without the encounter. A registry acknowledgment can follow a petition without a commissioned study.

## Rivals in Lara's campaign

Keep both men legible as opponents in this game. Neither needs a separate appointment, a teaser or knowledge of a future campaign. The scene details below are writing choices for this pass.

- Lucas can secure an order and count the jobs correctly while missing what happened to the people who founded the shop. Only asking about the order in the Capital Party meeting opens this thread at the forum. His daughter designs cooling equipment in Arenza. He keeps finding her jobs at home. Whether she ever wants to return stays open.
- Solano's party opposes disclosure. His own reason to consult the records belongs to his family. Only attending and promising discretion earns the memory of his uncle. Neither his name nor his fate is established.
- Political disagreement leaves the personal channel intact. An insult or exploiting a confidence overrides earlier warmth. An apology can reopen a conversation without adding affection. The forum truce requires trust. The ticket, electoral count and transfer still follow the campaign rules.
