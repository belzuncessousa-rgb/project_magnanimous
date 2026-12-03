# Mechanic audit: the election, from nomination to certified result

Specialist report (read-only pass, branch `story/first-term-backbones`, 30 Nov 2026). Scope: `term-nomination`, `term-public-record`, `term-campaign` and the five `term-campaign-<region>` stops, `term-forum`, `party-fff-endorsement`, `term-final-address`, `term-last-interview`, `term-election`, `term-runoff`, `term-last-afternoon`, the election lines of `term-epilogue`, `src/game/election.ts`, `src/core/alignment.ts`, the tally in `src/game/term.ts`. Builds on `endings-reachability.md` (calibration table, dead terminal choices, tie-break), `economy-market.md` and `economy-state.md` (who wins on each economic line), `representation-parties.md` (equal-state count) and `great-powers-debt.md` (submission).

Every number below comes from 25 governments played through the real calendar with the route harness, snapshotted at the start of 8.3 and counted with the engine's own `regionScores` and tally rules (scratch script in the appendix; the engine's own result matched the offline count in all 25).

## 1. Verdict

The election works mechanically: every outcome is reachable, the count is deterministic, and coherent governments win (17 of 17) while most careless ones lose (6 of 8, plus a forced public-hearing case). It is not yet fair in the way the author asked, because Lara never loses an argument with the voters; she loses only by finishing third in the first round. In four of the six Popular Movement defeats she would have beaten either rival one-on-one. Once she reaches the runoff she always wins it, with 54–66%, so the race is never close and the campaign almost never matters (it changes one result in 25). Nothing in the game tells the player where they stand before the vote, or why each state voted as it did afterwards. The rivals are almost constants: no scene changes their standing, and the term moves them by at most a few points through the rival tilt. The authored starting approvals (Tekoku 15 … Mognagna 80) are not used at all. A small measured package (§7, "VF") keeps the win rates, makes runoffs close (50–60%), lets the campaign decide six close races instead of one, and with polls in words plus a results explanation makes the election both readable and tense.

## 2. How it works today

| Step | Slot | What happens | Flags and code | Author decision |
|---|---|---|---|---|
| Baselines | start of term | `initializeTerm` stores each state's starting CoL, output and approval | `baseline.col/output/approval.<region>` (`term.ts:93`) | "Measure changes … over the term" — implemented for CoL and approval; output stored but only used nationally |
| State compass drift | every turn end | a state whose CoL rose moves toward Lara's compass, one whose CoL fell toward the rival that fits it best, up to 5% of the gap per turn | `compassDrift` (`election.ts:199`), `drift.col.<region>` | "Sustained policy … can shift a state's position" — implemented |
| Nomination | 8.1 `term-nomination` (required) | PM; CV invitation shown if CV opinion ≥ 3 and (national districts or labour compact), approved at ≥ 4; CP invitation shown if (CP opinion ≥ 4 and private districts or line-item veto) or `cp_nomination_platform`, approved at ≥ 5 or platform. PM refused only if PM opinion < −4 or (`avros_outcome == 1` and `accountant_review == 'referral'`). After a refusal the other shown invitations stay open; "Let the filing deadline pass" retires | `nomination_requested`, `nomination_tried.*`, `nomination_approved`, `candidate`, `nomination_closed`, `retired` | Invitation, decision and registration are separate facts; alternatives stay open — **implemented** |
| Retirement | 8.1 | "Finish the term without standing" → `retired` → `term-last-afternoon` → count with Lucas and Solano only → `handover` | `term.ts:208` | distinct ending — implemented |
| Public record | 8.1 `term-public-record` (required) | release or hand over the record | `public_record` (read only by the epilogue and Livia's agenda) | no electoral effect |
| Campaign gate | 8.2 `term-campaign` (required if candidate) | continue / stop appearances but stay on the ballot / withdraw | `campaign_active`, `campaign_stopped`, `withdrawn` | stop vs withdraw distinct — implemented |
| Regional stops | 8.2, three of five (`campaign_count < 3`) | each stop: "work people can use" +5 (only if that state's Great Project operates), "what is still pending" +2, "hear questions" +1, one or two local options +2 | `campaign.<region>` × 0.35 in Lara's score | "Governing decisions determine what a stop can claim" — **partly**: projects and local scene flags gate options, but regional CoL and output never change how a stop lands; no "unsupported boast" |
| Forum | 8.2 `term-forum` (optional) | Lucas and Solano ask one question each; four answers | `forum_*` — **never read** | rivals appear; no effect |
| FFF endorsement | 8.2 (if FFF negotiating relationship) | accept written terms → `campaign.tapira += 2` | `fff_endorsement_announced`, `fff_campaign_appropriation_promised` (never read) | "an endorsement" — one, small |
| Final address, last interview | 8.2 (optional) | topics for the record | `final_address` never read; `address_projects`, `interview_record` read by the epilogue | no electoral effect |
| Count | 8.3 `term-election` → `resolveElection` | per state, each candidate's share = score³ / Σ score³ × population; or, if `pec_electoral_effective`, one vote to the state's leader. Three-way field with no majority → runoff between the top two | `election.total.*`, `runoff`, `runoff_first/second/lara`, `election_winner`, `term_ending` (`term.ts:73-234`) | default population-weighted; equal-state with runoff — implemented |
| Runoff | 8.3 `term-runoff` → `resolveRunoff` | same count with two candidates | `runoff_statement` never read | — |
| Result | return screen (`showElectionReturn`, `screens.ts:72`), `term-epilogue` | national percentages or state counts; the epilogue names the winner | — | no explanation per state |

**Lara's score in a state** (`regionScores`, `election.ts:163`) = 21 (base 30, offset −9) + compass fit (−1.2 × alignment penalty, blended with the party's compass on a CV or CP run) + CoL gain × 0.8 (cap ±6) + approval gain × 0.4 (cap ±6) + national growth above 6% × 0.3 (0 to 8, same in every state) + 1.25 per coalition concession (max 3) − exposed scandal + candidacy penalty (CV −7 with relief up to +6, CP −8) + campaign × 0.35.
**Lucas** = 32 + fit to the CP compass + 1.5 × `popularity.cp` (−2 if the CP rural wing left) + tilt (shrinking GDP, arrears; cap 4). **Solano** = 30 + fit to the NF compass + 1.5 × `popularity.nf` + tilt (falling CoL, submission degrees; cap 4).

Missing from the author's design: the starting regional approvals; regional output change; any way for a speech to worsen a result; any campaign action that shifts a state's position; rival responses.

## 3. Branch matrix

| Outcome | Inputs | Reached in the engine | What it changes later |
|---|---|---|---|
| PM nomination approved | PM opinion ≥ −4, no Avros-referral | Yes, all 23 PM routes (PM opinion 6.2–7.0 at 8.1). **Automatic in practice** | `candidate = pm` |
| PM refused (Avros delegates) | `avros_outcome 1` + `accountant_review referral` | Yes (`nomination.test.ts`) | fallback invitations |
| PM refused (opinion) | PM opinion < −4 | Only by forced loyalty (`nomination.test.ts`). **Not reached naturally** | — |
| CV nomination | CV opinion ≥ 4, national districts or compact | Yes: P1, P2 (CV 4.4–4.7) | CV blend 0.3, −7 penalty with relief |
| CV invited, selection refuses | CV opinion = 3 | Forced only | fallback |
| CP nomination | `cp_nomination_platform` (opinion route needs CP ≥ 4; CP opinion was −2.3 to −5.6 on every other route) | Yes: P3 | Lucas leaves the field: two-way race, no runoff; CP blend 0.5, −8 |
| All refuse → deadline | — | Forced (`nomination.test.ts` N5) | `handover`, Livia's deadline line |
| Retirement | player | Yes | `handover` |
| Withdrawal | player at 8.2 | Yes (`walks.test.ts`) | `handover`, `term-last-afternoon` |
| Stop appearances, stay on ballot | player at 8.2 | Yes | loses the stops (≈1 point head-to-head); hides forum, address, interview |
| Reelected, first round | | Yes: G1, G2, G3, P3, P4 | epilogue "reelected" |
| Reelected in runoff vs Lucas | | Yes: 11 routes | same epilogue |
| Reelected in runoff vs Solano | | Yes: G7b (equal-state), G11, G12, P1 | same |
| Defeated in runoff | | **Never** in 25 routes (Lara always wins a runoff she reaches) | — |
| Defeated in round one (Lucas–Solano runoff) | | Yes: G10, G15, G16, G18, G19, P2 | "defeated"; successor is a near coin flip (139.5 v 140.5 in every case) |
| Handover winner (retired/withdrawn) | Lucas v Solano | Yes | epilogue names the successor; same coin flip |
| Equal-state count | PEC with `pec_electoral_proposed` passed before 8.3 | Yes: G7b (3–2 runoff v Solano) | state counts on the return screen |
| Equal-state runoff pairs | | Only Lara–Solano occurs; Lucas never carries more than Ibicuí | — |
| Tekoku gone (4 states) | `tekoku_external_jurisdiction` | Not in my set; known 2–2 tie goes to Lara by array order (`term.ts:73`, endings §4.10) | — |

Consequence-free branches: forum answers, final address "full/brief", interview choice (epilogue only), runoff statement, FFF appropriation promise, public record release (epilogue only).

## 4. Measurements

### 4.1 Where Lara starts

If the vote were held on the first day, Lara (compass at zero) would take **9.6%** and finish third; Lucas and Solano tie at 126.4 v 126.7 (of 280).

| State | Population | Authored approval | Lara | Lucas | Solano | Leader |
|---|---|---|---|---|---|---|
| Ibicuí | 100 | 41 | 12.8 | 27.6 | 0.3 | Lucas |
| Mognagna | 70 | 80 | 9.4 | 2.6 | 26.3 | Solano |
| Tekoku | 50 | 15 | 12.1 | 14.3 | 18.9 | Solano |
| Tapira | 30 | 25 | 12.3 | 7.9 | 20.5 | Solano |
| Ibira | 30 | 70 | 6.3 | 14.3 | 9.7 | Lucas |

Lara's weakest states on the ballot are exactly her two most loyal states by approval. They become hers only because her compass drifts to welfare during the term.

### 4.2 The governments and their results

Winner, round, Lara's first-round share or runoff share, and the head-to-head ("H2H": Lara's share against her stronger rival one-on-one).

| Government | Kind | Result | H2H | GDP | CoL (nat.) | Notes |
|---|---|---|---|---|---|---|
| G1 quiet services (clinics, schools, sanitation, no tax reform) | coherent | Lara, 1st round 60% | 73.5% | +19.5% | +11.0 | |
| G2 market line (rail, lower taxes, Arenzan exports) | coherent | Lara, 1st 54% | 72.9% | +40.7% | +6.2 | wins Tekoku and Tapira; loses Ibira |
| G3 state-led line | coherent | Lara, 1st 65% | 72.4% | +43.2% | +14.1 | |
| G4 big projects (rail + water, planning high) | coherent | Lara, runoff 66% v Lucas | 65.7% | +20.8% | +5.6 | |
| G5 reform by population | coherent | Lara, runoff 61% | 60.9% | +13.5% | +4.1 | identical to G6 |
| G6 reform by GDP | coherent | Lara, runoff 61% | 60.9% | +13.5% | +4.1 | the reform outcome leaves no ballot trace |
| G7 status quo package | coherent | Lara, runoff 64% | 63.9% | +13.5% | +4.1 | +1 coalition |
| G7b equal-state count enacted | coherent | Lara, runoff 3–2 v Solano | 63.6% | | | |
| G8 security first | coherent | Lara, runoff 58% | 58.0% | +14.2% | +3.7 | 0.3 points per state from missing the runoff |
| G9 corrupt, unexposed | coherent | Lara, runoff 59% | 58.6% | +14.3% | +4.2 | corruption 2 costs nothing |
| G10 corrupt, ally charged (Avros), no hearing | careless | **Solano** (Lara out) | 54.3% | +10.8% | +3.8 | exposure 0 despite a public charge |
| G11 submissive to the Federation | coherent | Lara, runoff 62% v Solano | 61.8% | +15.9% | +4.4 | submission 3 |
| G12 submissive to Zharan | coherent | Lara, runoff 54% v Solano | 53.9% | +57.1% | +1.7 | submission 8, tilt capped at 4 |
| G13 nationalist | coherent | Lara, runoff 61% | 60.8% | +14.4% | +4.5 | wins Tekoku, loses Ibicuí |
| G14 neglect Mognagna | careless | Lara, runoff 64% | 64.4% | +19.3% | +4.1 | Mognagna CoL still +2.2: neglect barely bites |
| G15 cut everything | careless | **Solano** (Lara out) | 40.8% | +4.5% | +3.1 | |
| G16 austerity + tax cut | careless | **Lucas** (Lara out) | 57.1% | +12.7% | +3.2 | |
| G17 borrow-and-spend incoherent | careless | Lara, runoff 57% | 57.4% | +48.7% | +5.4 | 600 arrears; corruption 6.6 at 0.25 exposure |
| G18 inherited, progressive tax | careless | **Solano** (Lara out) | 51.3% | +10.4% | +3.8 | |
| G19 harness defaults (drifting) | careless | **Solano** (Lara out) | 57.3% | +13.6% | +4.1 | |
| G20 coalition builder | coherent | Lara, runoff 65% | 64.9% | +14.3% | +4.2 | coalition 5 (capped at 3) |
| P1 CV run, clinics + schools | coherent | Lara (CV), runoff 60% v Solano | 59.7% | +15.5% | +10.6 | |
| P2 CV run, inherited budget | careless | **Solano** (Lara out) | 32.9% | +10.4% | +3.8 | |
| P3 CP run, services, platform | coherent | Lara (CP), 1st 55% v Solano | 54.9% | +25.7% | +9.5 | two-way race |
| P4 same record, PM run | coherent | Lara, 1st 59% | 73.0% | | | the PM ticket is 18 points better |

**Reelection rate:** coherent 17/17 (100%); careless governments lose 6/8 (G14 and G17 win). The tuning table in §7 adds G9x, the G9 record with its case forced to a public hearing, as a ninth careless case (7/9). Runoff in 21 of 25. **Lara's share in every runoff she reached: 54–66%. No close runoff, no runoff defeat.**

**Condorcet eliminations:** in G10, G16, G18 and G19 Lara is eliminated in round one although she beats both rivals one-on-one (H2H 51–57%). Cause: Lara is the second choice in every state (Lucas holds Ibicuí, Solano holds Mognagna/Tekoku/Tapira), and the cube-share count squeezes a second-placed candidate everywhere. A careless government loses by vote-splitting, not by being rejected.

**Rival-only runoffs:** Lucas v Solano ends 139.3–140.7 in all six cases (and in retirement/withdrawal). The successor is set by one point of tilt, e.g. 0.5 from a single default deference line to Pryce.

### 4.3 Decomposition of a typical government (G9 corrupt-unexposed, a runoff win)

| State | fit | CoL | approval | growth | coalition | scandal | campaign | **Lara** | Lucas | Solano | Leader |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Ibicuí | −10.3 | +4.0 | −0.1 | +2.5 | +1.3 | 0 | +0.7 | **19.1** | 26.5 | 4.5 | Lucas |
| Mognagna | −5.1 | +3.2 | +2.1 | +2.5 | +1.3 | 0 | +0.7 | **25.7** | 4.7 | 27.2 | Solano |
| Tekoku | −11.8 | +3.6 | −0.3 | +2.5 | +1.3 | 0 | 0 | **16.3** | 16.1 | 20.0 | Solano |
| Tapira | −9.5 | +2.8 | +0.3 | +2.5 | +1.3 | 0 | 0 | **18.3** | 9.8 | 22.6 | Solano |
| Ibira | −11.6 | +1.5 | +1.3 | +2.5 | +1.3 | 0 | +0.7 | **16.6** | 16.1 | 12.2 | Lara |

Lara leads one state and still wins the runoff 164–116, because she is second everywhere. The full table for all 25 governments was printed by `analyze.test.ts` (appendix); the pattern holds throughout: rivals' scores barely move (Lucas in Ibicuí 20.0–30.4, Solano in Mognagna 25.9–31.7), and Lara's varies by up to 30 points.

### 4.4 Which inputs decide (knockouts)

Each input removed in turn; count of the 25 governments whose winner changes.

| Input removed | Winner flips | Typical H2H change | Reading |
|---|---|---|---|
| Compass fit (all three candidates) | 19 | −10 to −22 | the structure of the race |
| CoL gain | 13 | −5 to −15 | the main earned record — good |
| National growth (uniform 0–8) | 11 | −3 to −22 (G2 −17, G17 −22) | strongest single uniform input; regional output never counts |
| Coalition (max 3.75) | 9 | −2 to −10 | strong for its size |
| Rival tilt | 5 | | all five are Lucas-v-Solano coin flips or the first-round cut |
| Approval gain | 3 | ±2 | almost inert |
| Campaign | 1 (G8) | −0.5 to −1 | inert by design, too inert |
| Scandal | 0 (no hearing reached naturally) | | see ladder below |
| `popularity.cp/nf` | 0 | | no writers in content |

**Exposure ladder** (G9, corruption 2): hidden → runoff win 59%; accountant audit (0.25) → out in round one (first-round share 34% → 29%); notice public (0.5) → out (24%); hearing (1) → out with **2.2%** of the vote. The hearing step alone costs 14 points per state.

**Is one input decisive by itself?** Growth above 6% (up to 8 points everywhere) and the public hearing (−14 everywhere). The 4.2 tax reform is decisive through Lara's compass (progressive: +2 ECON, which costs about 3 points in Ibicuí and Tekoku; G18 loses, G1 wins with no reform), as the endings dossier found.

**Earned records the ballot ignores:** regional output change; which Great Project opened (only its CoL/approval side effects count; G5 and G6 identical); the representation reform's content (population v GDP: identical results); debt paydown; the public record and every 8.2 statement except the stops.

### 4.5 States, weights and pivotality

Population weights: Ibicuí 100 (36%), Mognagna 70 (25%), Tekoku 50 (18%), Tapira 30 (11%), Ibira 30 (11%). Swapping Lara's and the best rival's score in one state changes the national winner in: Ibicuí 5, Mognagna 5, Tekoku 6, Tapira 6, Ibira 3 (of 25). No single state decides; small states matter because the cube count makes local leads steep.

State leaders across the 25 governments: Tekoku Solano 22 / Lara 3 (market, big projects, nationalist); Ibicuí Lucas 19 / Lara 6 (services with CoL, market, CP); Mognagna Solano 14 / Lara 11 (welfare); Tapira Solano 23 / Lara 2 (market only); Ibira Lara 17 / Lucas 8. The states are winnable in different ways, but Tapira and Tekoku are nearly closed to a centre-left government.

### 4.6 Equal-state count

Applied to every government: the winner changes in **9 of 25, always to Solano** (G5, G6, G8, G9, G11, G12, G14, G16, P3). Solano carries Tekoku and Tapira by default and often Mognagna, so a 1–1–3 split gives him an outright majority of states. Lucas never wins more than Ibicuí, so every equal-state runoff is Lara–Solano (seen five times, all 3–2 to Lara). Lessa's line in `term-pec-draft` (`## electoral`) only says it "would change the count"; nobody tells the player it favours the National Front.

### 4.7 Campaign

| | Value | Effect |
|---|---|---|
| A stop | +1, +2 or +5 points × 0.35 in one state | 0.35–1.75 points |
| Three stops, none → actual | | H2H +0.5 to +1.1 |
| Actual → best three (brute force) | | H2H +0.3 to +0.7 |
| Winner changes (none / actual / best) | | 1 of 25 (G8: Solano without stops, Lara with them) |
| Honest claim ("work people can use", +5) v "hear questions" (+1) | 4 × 0.35 = 1.4 points in one state | never changes a winner alone |
| FFF endorsement | +0.7 in Tapira | never changes a winner |

Stopping the campaign differs from withdrawing (Lara stays on the ballot and loses about one point); it is correctly distinct. Choosing well barely matters, and an empty or boastful claim cannot hurt.

### 4.8 Party label

Same record, other ticket (H2H):

| Government | PM | CV | CP |
|---|---|---|---|
| G1 quiet services | 73.5% | 69.0% | 50.9% |
| G2 market line | 72.9% | 65.6% | 50.5% |
| G13 nationalist | 60.8% | 49.4% (loses) | 46.9% (loses) |
| P1 CV record | 65.0% | 59.7% | 44.6% (loses) |
| P3/P4 CP record | 73.0% | 66.1% | 54.9% |

The party changes the result, not only the label: CV costs 4–16 points, CP 15–23 points but removes Lucas from the field. On its own record the market line is still 18 points better on the PM ticket, so the CP candidacy is a sacrifice (as `economy-market.md` T6 found).

### 4.9 Nomination gates at 8.1 (natural opinions)

PM opinion 6.2–7.0 on all 25 routes (gate −4): the PM decision is never in doubt. CV opinion 2.4–4.9: the invitation is decided by the district settlement (national) or the labour compact, approval by a narrow 4. CP opinion −2.3 to −5.6 on every route without the platform: the "opinion ≥ 4" branch of the CP invitation is unreachable; only `cp_nomination_platform` opens it.

### 4.10 Rivals before chapter 8

Lucas and Solano appear in `p1-panorama` (optional questions), the 1.3 news item `c1t3-clarion-gp1` (Solano), `p3-crisis-impasse` (one line, if the crisis fires) and the 8.2 forum. `popularity.cp` is written only by the CP wing split; `popularity.nf` by nothing. The rivals do not answer the term in any scene.

## 5. Legibility

| Decision | Told beforehand | Seen afterwards | Guessing |
|---|---|---|---|
| Which party to seek (8.1) | Delegates' and invitations' lines; Avros's delegates' refusal names the immunity vote | Election clerk confirms | That a CV or CP ticket costs votes; nobody says so |
| Retire / stand | Livia: transition office | Handover | — |
| Release the public record | Livia lists what is open | Epilogue | Whether it matters to voters (it does not) |
| Continue / stop / withdraw | Aide: ballot stays unless withdrawal accepted | Ballot | What stopping costs |
| Which three states to visit | Each stop shows residents' local questions | Nothing | **Where the race is close.** No poll, adviser or press read. The player cannot know that Tapira and Tekoku lean Solano or that the first round, not the runoff, is the danger |
| What to say at a stop | The options gate on local facts | Nothing | How it landed |
| Forum answer | Rival questions | Nothing (no consumer) | — |
| Equal-state package (4.1) | Lessa: "would change the count" | Return screen counts states | That it hands Solano most close races |
| Election night | Livia: poll closed | National percentages (or state counts); epilogue names the winner | **Why.** No state results, no reason per state. A player cannot predict one state's result and is not told it afterwards |

## 6. Defects, ranked

1. **Lara loses only by missing the runoff, and always wins a runoff she reaches** (§4.2: runoff share 54–66%; 4 of 6 PM defeats are Condorcet eliminations with H2H 51–57%). The election is decided at a first-round cut the player cannot see. Cause: cube shares (`term.ts:82`) with Lara as everyone's second choice; no anti-incumbent consolidation in the runoff.
2. **No read of the race before the vote and no explanation after** (no poll anywhere in `content/`; `showElectionReturn` shows national totals only; `term-epilogue` lines 29–31 name the winner only).
3. **The authored starting approvals are not an input** (`regionScores` uses approval gain only). At the start Lara would get 9.6%, weakest in Mognagna (approval 80) and Ibira (70) (§4.1).
4. **The successor is a coin flip when Lara is out** (Lucas v Solano 139.3–140.7 every time; decided by ≤1 point of tilt).
5. **Rivals are constants:** `popularity.cp/nf` have no writers; `forum_*` are unread; the rivals answer nothing in chapters 2–7 (§4.10).
6. **The campaign almost never matters** (1/25), stops do not read regional CoL or output, there is no unsupported boast that can backfire, and the forum, address, interview and runoff statement have no electoral effect (canon "Election design review": an unsupported boast can worsen losses; persuasive campaigning can shift a state).
7. **Regional output is not an input**; national growth adds the same 0–8 points everywhere and flips 11 of 25 results (§4.4).
8. **Exposure gaps and cliff:** a publicly charged Avros with Lara's corruption at 2 counts as exposure 0 (G10, `election.ts:94` reads only hearing, stayed notice, accountant review); the hearing step costs 14 points per state (first-round share 2.2%).
9. **Equal-state count silently favours Solano** (9/25 winners change, all to Solano; Lucas can never qualify), and the 2–2 tie with four states goes to Lara by array order (`term.ts:74`, known).
10. **Nomination tension is absent on natural routes:** PM opinion 6.2–7.0 v gate −4; the CP opinion branch is unreachable (CP −2.3 to −5.6); the CP ticket costs 18 points against the PM ticket on the same record.
11. Minor: `termRecord` (`election.ts:142`) counts all regions, including a departed Tekoku, while the tally uses `domesticRegions`. The chapter-3 scene `term-results` is unrelated to the election (name only).

## 7. Proposals

### 7.1 Rule and tuning changes (measured against all 25 governments + one forced exposure)

Columns: coherent wins / careless losses / range of Lara's share in runoffs she wins / Condorcet eliminations / Lucas–Solano wins / equal-state winner changes.

| Variant | Coherent | Careless lose | Runoff range | Condorcet outs | C/N | Eq-state flips |
|---|---|---|---|---|---|---|
| V0 current | 17/17 | 7/9 | 54–66% | 4 | 1/6 | 9 |
| V1 home base: + 0.12 × (starting approval − 45) per state | 17/17 | 7/9 | 54–63% | 3 | 1/6 | 6 |
| VA runoff consolidation: surviving rival +2 in a runoff against Lara | 16/17 | 7/9 | 50–61% | 4 | 1/7 | 12 |
| V2 same, +4 | 12/17 | 8/9 | 51–56% | 4 | 4/9 | 13 |
| V3 share exponent 3 → 2 | 17/17 | 3/9 | 53–65% | 0 | 3/0 | 15 |
| V4 submission in Lara's own score −0.6/degree (cap −4) | 15/17 | 7/9 | 57–64% | 4 | 1/8 | 7 |
| V5 +2 in the state of an operating Great Project | 17/17 | 7/9 | 55–66% | 4 | 1/6 | 8 |
| V6 campaign weight 0.35 → 0.7 | 17/17 | 7/9 | 55–67% | 4 | 1/6 | 8 |
| V7 a charged ally counts as half exposure | 17/17 | 7/9 | 54–66% | 3 | 1/6 | 9 |
| **VF = V1 + V5 + V7 + VA** | **17/17** | **7/9** | **50–60%** | **2** | 1/6 | **6** |
| VG = VF + submission −0.4/degree (cap −3) | 14/17 | 7/9 | 51–60% | 2 | 3/7 | 6 |

Recommended: **VF**. It keeps every win rate, makes the weaker coherent governments' runoffs genuinely close (G8 50%, G9 51%, G17 51%, G12 52%, G5/G6 53%), halves the Condorcet eliminations, reduces the equal-state flips, and under VF the campaign changes the winner in **6 of 25** (G8, G9, G16, G17, G18, G19) instead of 1, which is exactly "tips close races". Exponent 2 removes the squeeze but lets careless governments win (3/9 lose); reject it. Runoff +4 punishes coherent governments; reject it.

Concrete changes:

- **R1 home base** — `src/game/election.ts` `regionScores`: add `+ t.home * (baseline.approval.<region> − 45)` with `ELECTION_TUNING.home = 0.12` (Tekoku −3.6, Ibicuí −0.5, Mognagna +4.2, Tapira −2.4, Ibira +3.0). Implements the authored approvals; keeps `laraOffset` −9.
- **R2 runoff consolidation** — `src/game/term.ts` `tally`: when Lara is one of two runoff candidates, add `ELECTION_TUNING.runoffRival = 2` to the other candidate's score in every state (anti-incumbent voters consolidate). Not applied to a Lucas–Solano runoff.
- **R3 project in its state** — `regionScores`: +2 for Lara in the site state of each operating Great Project (`project1/2_operating` → `term.ts:153` site table). Gives the biggest decision a ballot trace (coordinates with `great-projects.md`).
- **R4 charged ally** — `exposure()`: return 0.5 when `avros_charged` and `corruption > 0` and no hearing. Closes the G10 gap; smooths the ladder.
- **R5 successor by record** — `term.ts` `tally` for a Lucas–Solano field: count the rival tilt twice, so the term (economy → Lucas; living conditions or submission → Solano) names the successor instead of a one-point default. Unmeasured beyond the observation that every such runoff is within 1.4 points.
- **R6 tie-break** — break state-count ties by the population-weighted total (endings dossier §4.10).
- **R7 submission** — if `great-powers-debt.md` puts submission into Lara's own score, start it at 3 degrees: one default deference line already costs G8 and G9 their reelection at −0.4/degree (VG).
- **R8 campaign reads the record** (canon: honest answer limits losses, boast worsens) — stop value = "work people can use" +5; new "promise what is coming" +2 if the state's CoL rose ≥ 3 since the start, else −2; "what is still pending" +2 and, where the state's CoL fell, also cancels half of the negative CoL term there. Keep weight 0.35 with VF (V6 shows doubling adds nothing to win rates).
- **R9 nomination tension** (unmeasured threshold, opinions measured): PM gate from −4 to 0, and PM opinion −2 each for the lower-and-simpler tax reform, the line-item veto and the revenue-retention clause, so a market Lara can lose her own party and the CP ticket becomes a real fallback, not a free sacrifice. Make the CP opinion branch reachable or delete it (today only the platform opens CP).
- **R10** `termRecord`: use `domesticRegions` (minor).

### 7.2 Skeleton changes to scenes

1. **`term-public-record` (8.1, existing): Livia's read of the states.** Add one beat after the record lines: Livia (or the acting chief) reads the party's canvass in words, one line per state: "Ibicuí is still Lucas's, but the clinics have narrowed it", "Tapira is Solano's", "Mognagna is close". Engine writes `record.read.<region>` = `ahead` | `close` | `behind` and `record.main_rival.<region>` from `regionScores` at the start of 8.1, plus `record.first_round_risk` when Lara is third in the three-way count ("If Lucas and Solano hold their states, we may not reach the second round"). Tone: a staff memo read aloud, no figures. Consumers: `term-campaign`, the stops, `term-forum`, `term-runoff`.
2. **`term-campaign` (8.2, existing): where a visit counts.** The aide names the two `close` states ("Tekoku and Mognagna are where a visit can still change something") and, if `record.first_round_risk`, says the danger is the first round. No new flags.
3. **The five `term-campaign-<region>` stops (8.2, existing):** add per stop the "promise what is coming" option (R8) and a neglect line when the state's CoL fell ("People here remember the dry season"). Options keep writing `campaign.<region>`; add `campaign.boast.<region>` for the epilogue.
4. **`term-forum` (8.2, existing): the rivals answer the record.** Each rival's question names his strongest charge from the term (Lucas: arrears or a shrinking economy; Solano: submission, a falling state, Tekoku). Answers: "correct the factual error" (shown only if the record contradicts the charge) → `campaign.<rival's best close state> += 2`; "stand on the programme" +1; "concede and promise" −1 in that state, +1 nationally next turn. Consumers: the election, an epilogue line "the rival's charge stood". Merge the FFF endorsement here when both happen in the same week (same hall, same day), per the author's merge rule.
5. **`term-runoff` (8.3, existing): explain the first round and make the choice real.** One Livia line per state that changed hands or was decisive, read from `election.reason.<region>` (below). "Stand on the programme" → `campaign.<two closest states> += 1`; "no further appearances" removes it (endings dossier).
6. **Results explanation (engine + `term-epilogue`, existing):** `resolveElection` writes `election.reason.<region>` = the largest single term in Lara's margin there (`col`, `fit`, `growth`, `project`, `scandal`, `campaign`, `rival`). The epilogue opens with two or three lines, one per decisive state ("Mognagna voted for the water and the clinics", "Ibicuí stayed with Lucas"). The return screen (`showElectionReturn`) adds one row per state with the leading name, no shares.
7. **`term-pec-draft` `## electoral` (4.1, existing):** Lessa adds who it helps: "Each small state would weigh as much as Ibicuí. Solano's party would count Tekoku and Tapira twice over." `term-election`: one clerk line when `pec_electoral_effective` (as `representation-parties.md` proposes).
8. **New, one scene at most: `party-rivals-midterm` (5.2 or 6.1).** A broadcast or newspaper interview in which Lucas and Solano set out their programmes against the record so far; Lara may answer one. Answers write `popularity.cp` or `popularity.nf` ±1 (the first writers of these flags) and `record.rival_issue`, which the forum reuses. Merge candidate: `p3-crisis-impasse`'s Solano line when the impasse fires in the same chapter.

## 8. Open questions for the author

1. **Should a careless Lara lose by being squeezed out of the first round (current), or by losing the runoff?** Default: keep the squeeze but make it visible (7.2 items 1–2) and add the +2 runoff consolidation, so both defeats can happen.
2. **Should the starting approvals count at the ballot?** Default: yes, lightly (R1, 0.12 per point from 45), so Mognagna and Ibira start as Lara's base.
3. **Should the PM nomination ever be at risk for a market president?** Default: yes (R9), so the Capital Party ticket is a real fallback.
4. **Should the equal-state count be told as a gift to the National Front?** Default: yes, through Lessa's line (7.2 item 7).

## Review of merged proposal, draft 1

Read-only review of `_MERGED-PROPOSAL.md` (draft 1), 30 Nov 2026. I ran no new measurements in this round (only this file may be edited). The estimates below use the measured "uniform points per state needed to flip" from the first pass.

**Verdict: whole, with one damaged point (Lucas has no mid-term appearance).** The election mechanic stays complete on every stance: retire, fail the nomination, withdraw, stop campaigning, the PM, CV and CP tickets, first round, runoff, and the equal-state count. Section 3 adopts VF, the read and reason flags, successor-by-record and PM nomination tension as I proposed.

### 1. Section 0 and my numbers

- **Populations stay**, so every election number in §4 stands as measured: the weights are 36 / 25 / 18 / 11 / 11, the start-of-term poll is 9.6%, and the VF table is unchanged.
- **Lessa by GDP.** It changes Senate seats only. It reaches the ballot only through the approval changes at commencement, which count as approval gain (0.4 per point, cap ±6). They do not touch the VF home base, which reads `baseline.approval`, so they never double-count.
- **One vote per state only at the 5.2 second reading.**
  - The equal-state count becomes rarer, but my counterfactual still holds when it is enacted: 9 of 25 winners change, all to Solano, and Lucas never qualifies.
  - This matches section 0.4: Ibicuí falls from 36% to 20% of the count. The CP and CA red lines are the right ones.
  - Commencement must land before 8.3. A pass at 5.2 commences at 5.3, which is fine. A "hold for the next sitting" from 5.2 must not carry it past 7.3.
  - Livia's state-by-state read at 5.2 must use the same function as her 8.1 read (one `electionRead(state)` writing `record.read.<region>`), so the two never disagree.
- **Wrong in the merged file:**
  - `party-capital-chairs` is a Vando Trembolo scene. Its portrait is `vando`; Lucas is not in it. Its gate is conditional: `cp_agriculture_dispute` or tobacco `seek_support`, plus `seats.cp >= 2`.
  - It is not the first writer of Lucas's standing: `cp_wing_registered` already lowers it by 2 (`election.ts:188`).

### 2. Do the rivals exist before chapter 8?

- **Solano: yes**, if `party-nf-solano` (3.3) cannot be missed. It reads Lara's foreign record back to her, which is exactly the rival I asked for.
  - The rally (`term-nf-rally`) is a crisis, so it is conditional.
  - `party-nf-terms` (6.3) is Daur and Mertens; Solano is absent.
  - Smallest repair: make `party-nf-solano` offered on every route, or carry its content in a 3.3 news item when it is skipped. Have `party-nf-terms` name Solano's reaction in one Mertens line.
- **Lucas: no.**
  - The repair is to regate `party-capital-chairs` to `seats.cp >= 2` alone and give it two faces: Vando's agriculture dispute when it holds, otherwise Lucas and Vando on the record.
  - Lucas sits in the room in both faces and speaks one line on the term (taxes, arrears, growth). Add `lucas` to `portraits`.
  - This needs no new scene.

**What each scene must write for the forum to reuse.** Use one flag per rival, `rival.<id>.charge`, with a small fixed vocabulary. The forum reads the charge of `record.main_rival`; "correct the factual error" is shown only when the record contradicts that charge.

| Scene | Writes |
|---|---|
| `party-nf-solano` (3.3) | `nf_channel`; `popularity.nf` ±1; `rival.solano.charge` = `sovereignty` (if Lara deferred to a power) / `tekoku` (Tekoku ports only) / `order` (opposed openly) |
| `term-nf-rally` (crisis) | `nf_rally_response`; `popularity.nf` ±1; overwrites the charge: `order` if the police went in, `tekoku` if it was let pass |
| `party-nf-terms` (6.3) | `nf_pact` (one coalition entry); on a pact, `popularity.nf` −1 and the charge becomes `betrayal` (Solano attacks his own benches' deal) |
| `party-capital-chairs` (5.3) | `cp_agriculture_response` as today; `popularity.cp` ±1 by answer; `rival.lucas.charge` = `taxes` / `arrears` / `growth` / `port_case` (the last only when Lara's own `exposure()` is 0, per the corruption dossier) |
| engine at 8.1 | when no scene wrote a charge, derive it from the larger component of `rivalTilt` (economy or arrears → Lucas; CoL or submission → Solano) |

Clamp `popularity.nf` and `popularity.cp` each to −2..+3, which is −3..+4.5 points per state at weight 1.5.

### 3. How to combine and cap the new inputs

From the first pass: five of 25 governments flip with a uniform shift of 1.3 points per state or less (G8 0.3, G9, G16 and G19 0.8, G18 1.3). Any new input worth 1 point or more in every state therefore rewrites about a fifth of results. Uncapped, the arcs' proposals add up to more than the CoL term itself:

- `cartelVotes` +3;
- the files outcomes ±1 per state;
- `clean_case` ±1;
- education +3..+5 in Tekoku;
- `authority_survived` +2 nationally;
- the project in its state +2;
- `popularity.nf` −3..+4.5;
- the submission weights.

Combine them in five buckets, each written once in `election.ts` and each with one cap:

1. **Local record, per state:** the CoL term (cap ±6, unchanged) plus a new `local` term (cap ±3 per state). The `local` term holds the project in its state (+2), `clean_case`, the files outcomes, the regional armed-forces effects, a dismantled cartel organisation, the education arc's Tekoku bonus and the river service. Cartel dominance votes (+3, Ibira and Ibicuí) also go here, so a captured state never gains more than an honest one.
2. **National record:**
   - growth (0–8, unchanged);
   - coalition: one list, all new entries (`nf_pact`, the port settlement, `bench_debts == 'honoured'`, accepted coalition offers, public concession terms) join the existing list under the one cap of 3 entries × 1.25;
   - a new `national` term (cap ±2): `authority_survived`, the cabinet-departure bump.
3. **Liability:**
   - one scandal formula: (corruption + 2 × `lara_benefit`) × 3 × exposure + 8 at a hearing;
   - cartel dominance and toll enter as corruption units, not as a separate penalty;
   - exposure is the maximum of its sources (hearing 1, `own_file` 1, published press story 0.5, stayed notice 0.5, charged ally 0.5, accountant 0.25), never their sum, × 1.5 with the anti-corruption department, capped at 1.
4. **Foreign:**
   - one `submission()` sum, with the Federation and Zharan sub-sums kept only for `foreignStance()`;
   - it enters only Solano's tilt, with its own cap of 3 (split from the social cap of 4, as the great-powers dossier proposes);
   - do not also put it in Lara's own score: one deference line already costs G8 and G9 their reelection (VG).
5. **Rivals and campaign:**
   - `popularity.*` clamped as above, and tilt plus popularity capped at 6 per rival;
   - every writer of `campaign.<region>` (stops, forum, endorsements including the faith endorsement, `term-other-lectern`, the runoff statement, cartel help to fill the hall, the pulpit) summed and clamped to −4..+8 per state (−1.4..+2.8 points), so the campaign tips races and never makes them.

### 4. Measurements to rerun after implementation

1. **The 25 governments** (appendix script), plus five new ones:
   - cartel dominance;
   - NF pact;
   - Federation stance;
   - clean case with the files opened;
   - equal-state count passed at the 5.2 second reading.

   Targets: coherent ≥ 15/17; careless lose ≥ 7/9; runoff range for marginal governments 48–62%; Condorcet eliminations ≤ 2; campaign decides 4–8 of 25; no single bucket moves more than 5 of 25 winners.
2. **Equal-state flips and runoff pairs**, rerun on the new 5.2 route (replacing walks test 4).
3. **Nomination opinions at 8.1** on all 30 routes. The PM must refuse at least the market-line route (G2) and accept the services and state-led ones.
4. **Successor rule:** every Lucas–Solano runoff names the rival whose tilt component is larger.
5. **`election-calibration.test.ts`** with `CALIBRATE=1`, once, after all buckets exist. Not per arc.
6. **Start-of-term poll**, which should stay near 10%. **Read accuracy:** at 8.1, `record.read.<region>` must agree with the 8.3 state leader in at least 80% of states across the set; otherwise the read misleads.

## Review round 2: the skeleton pass (commit cd6f6fa)

Read-only review, 1 December 2026, after the author's answers of the same day. I read `_HANDOFF.md`, the last section of the author direction, `src/game/election.ts`, `src/game/record.ts`, the chapter 8 scenes and the election tests. I measured with two scratch tests (deleted afterwards) and one run of `election-fairness.test.ts` with `TRACE=1`. No source, content or test file was changed.

**Verdict: satisfied with the listed fixes.** The election works from the nomination to the count on every route I measured. The new Capital Party race is coherent, and the 8.1 read matches the first-round leader in 125 of 125 states. Three weak points remain: a lost state is never explained, the Movement's grievance is a constant, and the foreign record ignores the concessions of chapters 4 and 5.

### 1. The three-way Capital Party race

Measured on the eight Capital Party family routes plus P3 and P4 (two distinct records: "inherited" and "services"). L is Lara, M the Movement's candidate, N Solano.

| Record | First round L / M / N | States carried | Runoff | Winner |
|---|---|---|---|---|
| inherited budget | 39 / 32 / 29 | L 1, N 3, M 1 | L v M, Lara 45-46% | Movement |
| services | 50 / 23 / 27 | L 2-3, N 2-3 | none | Lara |

Counterfactuals on the same states:

| Change | inherited | services |
|---|---|---|
| grievance 0 (no market measures counted) | L v N runoff, Lara 55%: **wins** | round 1 at 55% |
| grievance doubled (cap 6) | M v L, Lara 37% | L v M 50-51% |
| movementOffset +2 | M v L, Lara 39-40% | L v M 53-54% |
| no compass blend (cpBlend 0) | L v M 52%: **wins** | round 1 at 55% |
| the same record on a Popular Movement run | L v Lucas 57%: wins | round 1 at 52-53% |
| she withdraws after filing (Lucas v Solano) | Lucas 62% | Lucas 61-62% |

What this says:

- **The race is sound.** Every pairing that occurs is plausible. The record decides: the services budget wins in round 1, the inherited one leads round 1 and loses the runoff to the Movement once Solano's voters consolidate (+2, rule R2). The read, the forum and the count all name the Movement's candidate as `pm` consistently. `electionRead` runs again after the nomination (`game.ts:196`), so Livia's 8.1 read already describes the Capital Party field.
- **The "platform" is not worth 2 to 4 points; it is a cost.** Reading Lara halfway to the Capital Party's compass gains her 1 to 3 points in Tekoku, Ibicuí and Ibira and costs her 6 to 10 in Mognagna and Tapira. Without the blend the inherited record wins. The same record on a Popular Movement run always wins. That is acceptable as the price of changing party: the author removed the flat price, not the compass, and P4 (refused by her own party) has no Popular Movement option anyway. The count must say so, though: today those two states are lost with reason `fit`, which has no line (see 2).
- **The grievance is a constant.** The Capital Party's invitation needs the measures that write `pm_market.*`, so every measured Capital Party run has all three, and the grievance sits at its cap of 3. It decides the inherited routes: with 0 they win. The player never sees it move. Fix in section 5.
- **Withdrawal after a Capital Party filing is not acceptable as it stands.** The ticket scene has the conference file the Movement's own candidate ("Then the conference sends me"). If she then withdraws, `thirdCandidate` drops him and Lucas, her running mate, beats Solano 62-38 on every route. A filed candidate disappears, and her running mate inherits a ticket the Movement had stood against. Smallest repair: `thirdCandidate` keeps `pm` when `candidate == 'cp'`, whether or not she withdrew. The ticket withdraws with her (Lucas included), and the field is the Movement's candidate against Solano. The successor rule needs no change: the Movement slot has no economy tilt, so the record names Solano when growth or arrears are not the issue. The withdrawal line in `term-campaign` and the epilogue then need a `pm` face.
- Minor points. `tests/routes/election-fairness.test.ts` has no `movement` in `BUCKET_OF`, so a state decided by the grievance prints as `none`. The answer to Vice President Mertens on that ticket is still unwritten (story, not arithmetic).

### 2. Does the player understand the vote?

**Before the vote: mostly yes.**
- The 8.1 read (`term-public-record`) agrees with the first-round state leader in 125 of 125 states, and in 91 of 91 of the states it called. The campaign briefing names the two closest states and the first-round danger.
- **Gap:** nothing reads the second round. On the inherited Capital Party record Lara leads round 1, is told Ibicuí is hers and Ibira close, gets no warning, and loses the runoff 45-55. The G-set has the same shape whenever she leads a split field.
- Smallest repair: in `electionRead`, also run `decideElection` and write `record.runoff_read` = `safe` / `close` / `at_risk`, plus `record.runoff_rival`, when the first round needs a second. Add one aide line in `term-campaign`, for example: "If it goes to a second count, Solano's voters go to one name."

**After the vote: only when she wins a state.**
- A state she carries gets "voted for what changed there" or "stayed with you".
- A state she loses gets only the winner's name. The summary lines cover `scandal`, `foreign`, `rival`, `movement` and `campaign`, but not the reasons that decide most losses: `fit`, `home`, a negative `col` or `approval`, a missing `growth`. In the fairness table the closest state is decided by "standing" (fit or home) in 16 of 26 rows. On the Capital Party routes three of the five states are lost with `fit` or `home` and get no explanation.
- Smallest repair: one line per lost-state reason, written once and reused by `term-election` and `term-runoff`, for example:
  - `fit`: "{state} did not see itself in the programme."
  - `home`: "{state} was never ours, and four years did not change that."
  - `col`: "Living conditions fell there."
- On a Capital Party run, `stateReason` should also split out a `ticket` reason (the part of `fit` that the blend changed): "{state} did not follow you to the Capital Party." The reasons already exist; only the lines are missing.

### 3. Who wins or loses unfairly (25 governments, current code)

Coherent governments win 15 of 17 and careless ones lose 6 of 9. Runoffs she wins are at 51-62%. The campaign decides 4 of 25. No capped term changes a winner except `foreign` (1) and `rivals` (4).

| Government | Result | Why (from the breakdown) | Verdict |
|---|---|---|---|
| G5 reform by population (coherent) | third, 28% | `vote.term_pec = failed`, growth 4.6%, coalition 1 | **The fixture is stale**: the reform no longer passes, so it is not the record it claims. Repair the route, not the mechanic. |
| G13 nationalist (coherent) | third, 30% | defiance is −2 Federation, but `submission()` floors at 0, so standing up to the powers earns nothing; IDEN costs her Ibicuí to Lucas; growth 5.3% | **unfair**: see section 4, "defiance" |
| G17 borrow-and-spend (careless) | **wins round 1, 53%** | growth +40% and living conditions +11.6 give her about 12 points per state; arrears of 338 give Lucas only his tilt cap of 5 | **unfair**: arrears should cost her as well as feed Lucas |
| G14 neglect Mognagna (careless) | wins the runoff, 62% | Mognagna's living conditions still rose by 1.3; the route does not neglect anyone in the numbers | the fixture's name, not the mechanic |
| G16 austerity + tax cut (careless) | wins the runoff, 59% | growth 15%, living conditions +4.5 | acceptable: results were fine (direction is not effectiveness) |
| G12 submissive to Zharan | wins the runoff, 53% | submission 8 degrees, foreign term at its cap of 3 | knife-edge, and section 4 will push it under: decide whether that family should lose |

Repair for G17, tying arrears to what already exists: arrears enter Lara's `national` term (already capped at ±2), at −1 per 100 arrears. That gives −2 on G17 and nothing on a government that pays its bills. Add one `arrears` reason line ("The suppliers you did not pay voted too"). Then rerun: G17 should go to a runoff it can lose. If it still wins, the problem is in the economy (spending funded by arrears without a cost to living conditions), not in the election.

### 4. `submission()` and `foreignStance()`: the new concessions

Both functions read `submissionParts()`; `foreignStance()` also reads `foreignMoney()`. Adding the entries to `submissionParts()` therefore feeds the ballot (Solano's foreign tilt) and the verdict at once. Weights are on the existing scale (deference 1, a partner or a reserved export 2 to 3):

| Flag | Power | Degrees | Reason |
|---|---|---|---|
| `export_agreement == 'concession'` / `ore_offtake == 'concession'` (the ore's first refusal; the whole output on their terms) | Federation | +2 | the mirror of Zharan's reserved export (+2) |
| `pryce_position == 'concede'` | Federation | +1 | deference |
| `pryce_position == 'bargain'` | none | 0 | a trade with other doors kept open: it belongs in `foreignMoney` / `balanced` |
| `pryce_position == 'refuse'` | Federation | −1 | defiance |
| `security_coop.federation == 'full'` / `security_coop.zharan == 'full'` | that power | +1 each | the joint post and extradition, or Morav's favour; `limited` counts 0 |
| `zharan_port == 'lease'` | Zharan | +2 | thirty years and a terminal |
| `zharan_port == 'berth'` | none | 0 | commercial and open to every line: `balanced` |
| `zharan_port == 'refused'` | Zharan | −1 | defiance |
| `debt_second == 'zharan'` / `'federation'` | that power | +1 | the creditor; the Zharani lease that comes with it already counts +2 |
| `creditor_answer == 'granted'` | that creditor | +1 | the lane, or the troops at 7.1 |

Two rules to change with it:

1. **Floor each power, not the total.** Today `max(0, federation + zharan)` lets a refusal to Pryce cancel a thirty-year lease to Zharan (G17 is −2 Federation and +1 Zharan, so its submission is 0). Use `max(0, federation) + max(0, zharan)`.
2. **Defiance is worth something.** The net defiance (the negative parts, at most 3 degrees) takes up to −1.5 off Solano's foreign term. That term's range becomes −1.5..+3, and it stays inside `rivalCap`. A president who refused both powers has taken Solano's charge. This is the G13 repair. `chargeContradicted('sovereignty')` already reads `submission == 0`, so the forum lets her correct him.

Expected effect: the submissive families gain 2 to 4 degrees, but the foreign term is already at or near its cap of 3, so G11 and G12 move by at most 1.5 points per state. G12 (margin about 0.8) will probably flip to a loss. Decide with the author whether "submissive to Zharan" should lose. If yes, set the target for the submission family to 35-55% and stop calling it a knife-edge.

### 5. The three changes I would make first

1. **Explain losses as well as wins** (section 2). Add lines for the lost-state reasons `fit`, `home` and `col` (plus `ticket` on a Capital Party run, `arrears` after change 3), and a runoff read (`record.runoff_read`, `record.runoff_rival`) from the `decideElection` that already exists. Every number in the count then has a sentence before and after it. No new system.
2. **Make the Movement's grievance the forum's own charge sheet.** Today it is a constant 3. Compute it from exactly the lines Avros speaks at the forum:
   - the market measures (cap 2);
   - +1 if the bench's debt was broken (`bench_debt.pm` with `bench_debts == 'broken'`);
   - +1 if the government took no position when the department came for him (`avros_outcome == 2`);
   - −1 if the bench's debts were honoured;
   - cap 3.

   Keep the Movement's candidate on the ballot after a Capital Party withdrawal (`thirdCandidate`). The number then moves with things the player did and heard about.
3. **One foreign and fiscal record** (sections 3 and 4). Add the concessions of chapters 4 and 5 to `submissionParts()`, floor each power, let defiance take up to 1.5 off Solano's charge, and put arrears into Lara's `national` term at −1 per 100.

Then rerun, in this order:
- `election-fairness` (targets unchanged: coherent ≥ 15/17, careless lose ≥ 7/9);
- `election-calibration` with `CALIBRATE=1`, once, including the Capital Party family (target 40-60%) and the submission family;
- the Capital Party withdrawal route, which no test plays today;
- the forum and lectern routes in `election-read.test.ts`.

## Appendix: scratch script

Three files under `tests/scratch/mechanics-election/` (deleted). `collect.test.ts` plays every government and stores the 8.1/8.3 states as JSON; `analyze.test.ts` decomposes and runs the counterfactuals; `tune.test.ts` measures the variants. Run with `npx vitest run tests/scratch/mechanics-election/<file>`; collection takes about 6 s for 25 routes.

### lib.ts

```ts
// Scratch harness for the election mechanic (mechanics-election specialist). Read-only: drives the real engine.
import { runRoute, type Route } from '../../routes/harness';
import { investmentRoute, tekokuRoute } from '../../routes/builders';
import { ELECTION_TUNING, regionScores, rivalTilt, termRecord, coalitionCount, scandal, submission, exposure, type ElectionTuning } from '../../../src/game/election';
import { alignmentPenalty } from '../../../src/core/alignment';
import { AXES } from '../../../src/core/tuning';
import { domesticRegions } from '../../../src/core/query';
import type { Compass, GameState, Region } from '../../../src/core/types';

export const R = ['ibicui', 'mognagna', 'tekoku', 'tapira', 'ibira'] as const;
type C = 'lara' | 'lucas' | 'solano';
const num = (v: unknown) => (typeof v === 'number' ? v : 0);
const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));
export const r1 = (x: number) => (Math.round(x * 10) / 10).toFixed(1);

// ---------------------------------------------------------------- the governments
const stand = { 'term-nomination': [/seek the popular movement/i, /file the popular movement/i], 'term-campaign': [/continue with the public appearances/i] };
const neutral = { 'p2-pryce': [/here is our position/i, /we'll talk to everyone/i], 'p2-fund-mission': [/i'll give you our position/i, /we need easier terms/i] };
const services = { 'term-mandate-health': [/staff additional clinics/i], 'term-mandate-education': [/expand basic education/i] };
const tax = { lower: /lower and simpler taxes/i, none: /no reform this year/i, progressive: /higher taxes on high incomes/i, loopholes: /close the loopholes/i };
const taxPick = (t: RegExp) => ({ 'p3-tax-reform': [/here's what we'll propose/i, t] });

export interface Gov { name: string; kind: 'coherent' | 'careless'; route: Route }
export function governments(): Gov[] {
  const g: Gov[] = [];
  const add = (name: string, kind: Gov['kind'], route: Route) => g.push({ name, kind, route });
  add('G1 quiet services', 'coherent', { deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { health: 'regular', education: 'regular' } },
    picks: { ...stand, ...neutral, ...services, ...taxPick(tax.none), 'p1-great-project': [/housing and sanitation/i] } });
  add('G2 market line', 'coherent', {
    first: ['p2-site-rail', 'p2-pryce', 'p2-sadrah', 'term-arenza', 'term-export-order', 'term-export-dispatch'], skip: ['diplomacy-financing-request'],
    deals: { term_budget: { opp: 'small' }, tax_reform: { cp: 'deal', opp: 'small' } }, budget: { first: { planning: 'regular' } },
    picks: { ...stand, 'p1-great-project': [/national railway/i], 'term-award-1-4': [/existing yard/i], 'p2-fund-mission': [/i'll give you our position/i, /credible plan/i],
      'p2-pryce': [/here is our position/i, /talk to everyone/i], 'term-budget-bargain': [/leave the requests with the benches/i],
      'p3-marco': [/here's what i can do now/i, /temporary housing/i], 'p3-strawberry': [/here's my answer/i, /market stays open/i],
      ...taxPick(tax.lower), 'term-mandate-education': [/fund research and higher education/i], 'term-arenza': [/sign the shared operating/i],
      'term-export-order': [/arenzan order/i], 'term-export-dispatch': [/send the shared timetable/i] } });
  add('G3 state-led line', 'coherent', {
    debt: { policy: 2, amount: 1000 }, deals: { term_budget: { opp: 'medium-ipi', cp: 'appeal', nf: 'appeal', ca: 'deal' }, tax_reform: { opp: 'small' } },
    budget: { first: { health: 'regular', education: 'regular', justice: 'regular', planning: 'regular' }, final: { health: 'regular', education: 'regular', justice: 'regular', planning: 'high' } },
    first: ['term-labor-compact', 'term-final-allocation'],
    picks: { ...stand, ...neutral, ...services, 'p1-great-project': [/housing and sanitation/i], 'term-award-1-6': [/lower blocks/i],
      'term-budget-bargain': [/keep the money in the national programme/i], 'term-debt': [/draw on the fund offer/i],
      'term-mandate-justice': [/open compact negotiations/i], 'term-mandate-planning': [/municipal works/i],
      'p3-marco': [/here's what i can do now/i, /temporary housing/i], 'p2-dry-season': [/here is what we'll do/i, /emergency programme/i],
      ...taxPick(tax.progressive), 'term-regional-water': [/authorize the temporary|send the temporary/i, /fund the delivery/i],
      'term-tekoku': [/keep the offices open/i], 'term-tapira': [/support the costed planting/i], 'term-project-second': [/mognagna water/i],
      'term-award-2-3': [/sign the work order/i], 'term-labor-compact': [/register the compact/i], 'term-final-allocation': [/open the final allocation/i] } });
  add('G4 big projects (rail + water, planning high)', 'coherent', investmentRoute('rail', 'sign', 'water', 'sign', {
    deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { planning: 'high' } }, picks: { ...stand, ...taxPick(tax.none) } }));
  add('G5 reform by population', 'coherent', mergeRoute(tekokuRoute('population', false, 'call'), { deals: { term_pec: { cp: 'appeal', fff: 'appeal', ca: 'deal', independents: 'swing' } }, picks: { ...stand, ...neutral } }));
  add('G6 reform by GDP', 'coherent', mergeRoute(tekokuRoute('output', false, 'call'), { deals: { term_pec: { cp: 'appeal', fff: 'appeal', ca: 'deal', independents: 'swing' } }, picks: { ...stand, ...neutral } }));
  add('G7 status quo package', 'coherent', mergeRoute(tekokuRoute('equal', true, 'call'), { picks: { ...stand, ...neutral } }));
  add('G7b equal-state count enacted', 'coherent', {
    skip: ['diplomacy-financing-request', 'p2-sadrah', 'p2-pryce'],
    deals: { term_pec: { pm: 'appeal', cp: 'appeal', fff: 'appeal', cv: 'appeal', ca: 'deal', independents: 'swing' } },
    picks: { ...stand, 'term-pec-draft': [/keep the current distribution/i, /consider an equal vote for each state/i, /include equal state votes/i, /take up local powers/i, /let states administer/i, /take up local powers/i, /retain more receipts/i, /file this draft/i], 'term-pec-vote': [/call the vote/i] } });
  add('G8 security first', 'coherent', { deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { defense: 'high', intelligence: 'regular', justice: 'regular' } },
    picks: { ...stand, ...neutral, 'term-mandate-defense': [/border staff/i], 'term-mandate-intelligence': [/domestic monitoring/i], 'term-mandate-justice': [/anti-corruption/i],
      'p2-dry-season': [/here is what we'll do/i, /army can deliver/i], ...taxPick(tax.none) } });
  add('G9 corrupt, unexposed', 'coherent', { deals: { term_budget: { opp: 'medium-fc' } },
    picks: { ...stand, ...neutral, ...taxPick(tax.none), 'p1-great-project': [/housing and sanitation/i], 'p1-avros-bench': [/they come back\. quietly/i], 'p2-contractor': [/the national consortium/i, /direct contracts with the kunasaian firms/i], 'term-mandate-justice': [/keep the current instructions/i], 'institution-accountant': [/acknowledge receipt/i] } });
  add('G10 corrupt, exposed', 'careless', { deals: { term_budget: { opp: 'medium-fc' } }, first: ['term-mandate-justice', 'p3-crisis-avros', 'term-case'],
    picks: { ...stand, ...neutral, ...taxPick(tax.none), 'p1-great-project': [/housing and sanitation/i], 'term-mandate-justice': [/staff the anti-corruption department/i], 'p1-avros-bench': [/they come back\. quietly/i], 'p2-contractor': [/the national consortium/i, /direct contracts with the kunasaian firms/i], 'term-case': [/submit the authorized records/i], 'term-hearing': [/answer the evidence/i] } });
  add('G11 submissive to the Federation', 'coherent', { deals: { term_budget: { opp: 'medium-ipi' } }, first: ['fiscal-bank-reply'],
    picks: { ...stand, ...taxPick(tax.none), 'p2-pryce': [/here is our position/i, /important partner/i], 'p2-fund-mission': [/i'll give you our position/i, /credible plan/i], 'fiscal-bank-reply': [/sign the one-instalment deferral/i], 'p3-strawberry': [/here's my answer/i, /market stays open/i] } });
  add('G12 submissive to Zharan', 'coherent', {
    first: ['p2-sadrah', 'diplomacy-financing-request', 'diplomacy-financing-return', 'term-export-order', 'term-export-dispatch'],
    picks: { ...stand, ...taxPick(tax.none), 'p1-great-project': [/national railway/i], 'p2-pryce': [/here is our position/i, /important partner/i], 'p2-fund-mission': [/i'll give you our position/i, /credible plan/i],
      'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /prepare a memorandum/i], 'diplomacy-financing-request': [/complete offer/i, /sadrah for zharan/i, /treasury follow up/i],
      'diplomacy-financing-return': [/equipment-only offer/i], 'term-award-1-4': [/existing yard with the zharani/i], 'p3-crisis-strikes': [/here is what we'll do/i, /decree what the treasury can pay/i],
      'term-export-order': [/sign the zharani order/i], 'term-export-dispatch': [/keep the reserved export schedule/i] } });
  add('G13 nationalist', 'coherent', { deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { defense: 'regular' } },
    picks: { ...stand, ...taxPick(tax.none), 'p2-pryce': [/here is our position/i, /on its own terms/i], 'p2-fund-mission': [/i'll give you our position/i, /good for kunasai first/i],
      'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /decline|no\b/i], 'p3-strawberry': [/here's my answer/i, /import tax on foreign phones/i], 'term-mandate-defense': [/border staff/i] } });
  add('G14 neglect Mognagna', 'careless', { deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { health: 'low' } },
    picks: { ...stand, ...neutral, ...taxPick(tax.none), 'p1-great-project': [/national railway/i], 'term-award-1-4': [/existing yard/i],
      'p2-dry-season': [/here is what we'll do/i, /state government must use its own funds/i], 'term-regional-water': [/leave the existing schedule/i], 'term-project-second': [/leave the capital uncommitted/i] } });
  add('G15 cut everything', 'careless', { budget: { first: { health: 'cut', planning: 'cut', education: 'cut', justice: 'cut', chief_of_staff: 'cut' } },
    picks: { ...stand, ...neutral, ...taxPick(tax.none), 'p1-great-project': [/housing and sanitation/i], 'term-budget-bargain': [/keep the money in the national programme/i] } });
  add('G16 austerity + tax cut', 'careless', { deals: { term_budget: { opp: 'small' } }, budget: { first: { planning: 'cut' } },
    picks: { ...stand, ...neutral, ...taxPick(tax.lower), 'p1-great-project': [/housing and sanitation/i] } });
  add('G17 borrow-and-spend incoherent', 'careless', {
    first: ['p2-sadrah', 'term-export-order', 'term-export-dispatch'], skip: ['diplomacy-financing-request'], debt: { policy: 2, amount: 1000 },
    deals: { term_budget: { opp: 'medium-fc', cv: 'favours', ca: 'appeal', cp: 'appeal', fff: 'appeal' }, tax_reform: { cp: 'deal', opp: 'small' } },
    budget: { first: { planning: 'high', health: 'regular', justice: 'regular' } },
    picks: { ...stand, 'p1-great-project': [/housing and sanitation/i], 'p2-fund-mission': [/i'll give you our position/i, /good for kunasai first/i],
      'term-budget-bargain': [/restore district funds/i], 'term-debt': [/draw on the fund offer/i], 'term-mandate-health': [/expand household transfers/i],
      'p2-contractor': [/hear the options/i, /pay their prices/i], 'p2-pryce': [/here is our position/i, /on its own terms/i],
      'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /prepare a memorandum/i], 'p3-strawberry': [/here's my answer/i, /import tax on foreign phones/i],
      'term-award-1-6': [/lower blocks/i, /sign the work order/i], ...taxPick(tax.lower), 'term-project-second': [/rare earths/i], 'term-award-2-1': [/sign the work order/i] } });
  add('G18 inherited, progressive tax (drifting)', 'careless', { deals: { term_budget: { opp: 'small' } }, picks: { ...stand, ...neutral, ...taxPick(tax.progressive), 'p1-great-project': [/housing and sanitation/i] } });
  add('G19 do-nothing default (harness defaults)', 'careless', { picks: { ...stand } });
  add('G20 coalition builder', 'coherent', { deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { chief_of_staff: 'regular' } },
    picks: { ...stand, ...neutral, ...taxPick(tax.none), 'p1-great-project': [/housing and sanitation/i], 'term-mandate-chief_of_staff': [/staff the coalition office/i], 'p1-panorama': [/i'm ready to decide/i, /let the opp nominate/i], 'term-port': [/appoint the qualified opp nominee/i, /confirm the department/i], 'term-budget-bargain': [/leave the requests with the benches/i], 'term-pec-draft': [/keep the current distribution/i, /take up local powers/i, /let states administer/i, /file this draft/i], 'term-pec-vote': [/call the vote/i], 'term-labor-compact': [/register the compact/i] } });
  // party runs
  const cvBase = { 'term-budget-bargain': [/keep the money in the national programme/i], ...taxPick(tax.progressive), 'term-nomination': [/communist vanguard invitation/i, /file the communist vanguard/i, /seek the popular movement/i, /file the popular movement/i], 'term-campaign': stand['term-campaign'], ...neutral };
  add('P1 CV run, clinics + schools', 'coherent', { deals: { term_budget: { opp: 'medium-ipi' } }, budget: { first: { health: 'regular', education: 'regular' } }, picks: { ...cvBase, ...services, 'p1-great-project': [/housing and sanitation/i] } });
  add('P2 CV run, inherited', 'careless', { deals: { term_budget: { opp: 'small' } }, picks: { ...cvBase, 'p1-great-project': [/housing and sanitation/i] } });
  const cpPlatform = { ...taxPick(tax.lower), 'term-budget-bargain': [/leave the requests with the benches/i],
    'term-pec-draft': [/keep the current distribution/i, /take up local powers/i, /retain more receipts/i, /take up presidential powers/i, /allow a veto on separable lines/i, /file this draft/i],
    'term-pec-vote': [/call the vote/i], 'term-nomination': [/capital party/i, /file the capital party/i, /seek the popular movement/i, /file the popular movement/i], 'term-campaign': stand['term-campaign'], ...neutral };
  add('P3 CP run, services', 'coherent', { deals: { term_budget: { opp: 'medium-ipi' }, tax_reform: { opp: 'high' }, term_pec: { cp: 'appeal', nf: 'appeal', fff: 'appeal', ca: 'deal', independents: 'swing' } },
    budget: { first: { health: 'regular', education: 'regular' } }, picks: { ...cpPlatform, ...services, 'p1-great-project': [/national railway/i] } });
  add('P4 CP platform but PM run', 'coherent', { deals: { term_budget: { opp: 'medium-ipi' }, tax_reform: { opp: 'high' }, term_pec: { cp: 'appeal', nf: 'appeal', fff: 'appeal', ca: 'deal', independents: 'swing' } },
    budget: { first: { health: 'regular', education: 'regular' } }, picks: { ...cpPlatform, ...services, 'p1-great-project': [/national railway/i], 'term-nomination': stand['term-nomination'] } });
  return g;
}

function mergeRoute(a: Route, b: Route): Route {
  return { ...a, ...b, deals: { ...a.deals, ...b.deals }, picks: { ...b.picks, ...a.picks } };
}

// ---------------------------------------------------------------- play and snapshot
export interface Snap { name: string; kind: Gov['kind']; at81?: GameState; at83?: GameState; final: GameState; played: string[] }
export function play(gov: Gov): Snap {
  let at81: GameState | undefined, at83: GameState | undefined;
  const trace = runRoute({ ...gov.route, setup: g => {
    gov.route.setup?.(g);
    const start = g.startTurn.bind(g);
    g.startTurn = () => { const r = start(); const s = g.state;
      if (s.chapter === 8 && s.turn === 1 && !at81) at81 = structuredClone(s);
      if (s.chapter === 8 && s.turn === 3 && !at83) at83 = structuredClone(s);
      return r; };
  } });
  return { name: gov.name, kind: gov.kind, at81, at83, final: trace.game.state, played: trace.played };
}

// ---------------------------------------------------------------- decomposition (mirrors regionScores line by line)
function blend(a: Compass, b: Compass, share: number): Compass {
  const out = { ...a }; for (const ax of AXES) out[ax] = (a[ax] ?? 0) * (1 - share) + (b[ax] ?? 0) * share; return out;
}
function nationalApprovalGain(state: GameState): number {
  const regions = Object.values(state.regions); const pop = regions.reduce((s, r) => s + r.population, 0) || 1;
  return regions.reduce((s, r) => s + (r.approval - num(state.flags['baseline.approval.' + r.id] ?? r.approval)) * r.population, 0) / pop;
}
export interface Parts { fit: number; col: number; approval: number; growth: number; coalition: number; scandal: number; candidacy: number; campaign: number; base: number;
  lucasFit: number; lucasTilt: number; lucasPop: number; solanoFit: number; solanoTilt: number; solanoPop: number; lucasBase: number; solanoBase: number }
export function parts(state: GameState, region: Region, t: ElectionTuning = ELECTION_TUNING): Parts {
  const f = state.flags;
  const fit = (c: Compass | undefined) => -t.align * alignmentPenalty(c ?? state.compass, region.compass, region.relevance);
  const runsCv = f.candidate === 'cv', runsCp = f.candidate === 'cp';
  const laraCompass = runsCv && state.actors.cv?.compass ? blend(state.compass, state.actors.cv.compass, t.cvBlend)
    : runsCp && state.actors.cp?.compass ? blend(state.compass, state.actors.cp.compass, t.cpBlend) : state.compass;
  const colGain = region.col - num(f['baseline.col.' + region.id] ?? region.col);
  const apGain = region.approval - num(f['baseline.approval.' + region.id] ?? region.approval);
  const rec = termRecord(state);
  const cvRelief = runsCv ? clamp(Math.max(0, rec.col) * t.cvReliefCol + Math.max(0, nationalApprovalGain(state)) * t.cvReliefApproval, 0, t.cvReliefCap) : 0;
  const tilt = rivalTilt(state, t);
  return {
    base: t.base + t.laraOffset, fit: fit(laraCompass), col: clamp(colGain * t.col, -t.colCap, t.colCap), approval: clamp(apGain * t.approval, -t.approvalCap, t.approvalCap),
    growth: clamp((rec.gdpPct - t.economyReference) * t.economy, 0, t.economyCap), coalition: Math.min(coalitionCount(state), t.coalitionMax) * t.coalition,
    scandal: -scandal(state, t), candidacy: (t.candidacy[String(f.candidate ?? 'pm')] ?? 0) + cvRelief, campaign: num(f['campaign.' + region.id]) * t.campaign,
    lucasBase: t.base + t.lucasOffset, lucasFit: fit(state.actors.cp?.compass), lucasPop: (num(f['popularity.cp']) - (f.cp_wing_registered ? 2 : 0)) * t.popularity, lucasTilt: tilt.lucas,
    solanoBase: t.base + t.solanoOffset, solanoFit: fit(state.actors.nf?.compass), solanoPop: num(f['popularity.nf']) * t.popularity, solanoTilt: tilt.solano,
  };
}
export const laraOf = (p: Parts) => p.base + p.fit + p.col + p.approval + p.growth + p.coalition + p.scandal + p.candidacy + p.campaign;

// ---------------------------------------------------------------- count (same rules as resolveElection/resolveRunoff)
export type Scorer = (state: GameState, region: Region) => Record<C, number>;
export const engineScorer = (t: ElectionTuning = ELECTION_TUNING): Scorer => (s, r) => regionScores(s, r, t);
export interface Outcome { winner: C; runoff: boolean; first: Record<C, number>; second?: Record<C, number>; qualifiers?: C[]; laraShare: number; stateWinners: Record<string, C> }
export function count(state: GameState, scorer: Scorer, equalState = !!state.flags.pec_electoral_effective, field0?: C[]): Outcome {
  const field: C[] = field0 ?? (state.flags.candidate === 'cp' ? ['lara', 'solano'] : ['lara', 'lucas', 'solano']);
  const stateWinners: Record<string, C> = {};
  const tally = (cands: C[]) => {
    const totals: Record<C, number> = { lara: 0, lucas: 0, solano: 0 };
    for (const r of domesticRegions(state)) {
      const s = scorer(state, r);
      const top = [...cands].sort((a, b) => s[b] - s[a])[0]!;
      if (cands.length === field.length) stateWinners[r.id] = top;
      if (equalState) totals[top] += 1;
      else for (const c of cands) totals[c] += Math.max(1, s[c]) ** 3 / cands.reduce((sum, id) => sum + Math.max(1, s[id]) ** 3, 0) * r.population;
    }
    return totals;
  };
  const first = tally(field);
  const order = [...field].sort((a, b) => first[b] - first[a]);
  const total = field.reduce((s, c) => s + first[c], 0);
  if (field.length === 3 && first[order[0]!] <= total / 2) {
    const q = [order[0]!, order[1]!];
    const second = tally(q);
    const winner = second[q[0]!] >= second[q[1]!] ? q[0]! : q[1]!;
    return { winner, runoff: true, first, second, qualifiers: q, laraShare: q.includes('lara') ? second.lara / (second[q[0]!] + second[q[1]!]) : 0, stateWinners };
  }
  return { winner: order[0]!, runoff: false, first, laraShare: first.lara / total, stateWinners };
}

/** Lara's population-weighted share in a two-way race with her strongest rival (a continuous "margin" for sensitivity). */
export function headToHead(state: GameState, scorer: Scorer): number {
  const best = (['lucas', 'solano'] as C[]).filter(c => state.flags.candidate !== 'cp' || c === 'solano');
  let worst = 1;
  for (const rival of best) { const o = count(state, scorer, false, ['lara', rival]); worst = Math.min(worst, o.first.lara / (o.first.lara + o.first[rival])); }
  return worst;
}

export { regionScores, termRecord, coalitionCount, scandal, submission, exposure, rivalTilt, ELECTION_TUNING, alignmentPenalty };
```

### collect.test.ts

```ts
// Plays every government once and stores the 8.1 / 8.3 / final states in the scratchpad for offline analysis.
import { it } from 'vitest';
import { writeFileSync } from 'node:fs';
import { governments, play, count, engineScorer, r1, R } from './lib';

export const OUT = process.env.SNAPS ?? 'C:/Users/lsousa/AppData/Local/Temp/claude/9991f7392c47cf2d/8e5feea5-25cd-4cd0-b8bf-5fe24adaf7e5/scratchpad/election-snaps.json';

it('collect', () => {
  const only = process.env.ONLY ? new RegExp(process.env.ONLY) : undefined;
  const snaps = [];
  for (const gov of governments()) {
    if (only && !only.test(gov.name)) continue;
    const t0 = Date.now();
    const s = play(gov);
    const f = s.final.flags;
    console.log(`${gov.name} | ending ${f.term_ending} winner ${f.election_winner} cand ${f.candidate} runoff ${!!f.runoff} | totals ${['lara', 'lucas', 'solano'].map(c => r1(Number(f['election.total.' + c] ?? 0))).join('/')} | ${Date.now() - t0}ms`);
    if (s.at83) { const o = count(s.at83, engineScorer()); console.log('   offline', o.winner, o.runoff, JSON.stringify(o.stateWinners)); }
    snaps.push({ name: s.name, kind: s.kind, at81: s.at81, at83: s.at83, finalFlags: f, played: s.played.filter(p => /^term-(nomination|campaign|forum|final|last|election|runoff)|party-fff-endorsement/.test(p)) });
  }
  writeFileSync(OUT, JSON.stringify(snaps));
  void R;
}, 900000);
```

### analyze.test.ts

```ts
// Offline analysis of the stored election-day states: decomposition, pivotality, rules, campaign, knockouts.
import { it } from 'vitest';
import { readFileSync } from 'node:fs';
import { OUT } from './collect.test';
import { R, parts, laraOf, count, engineScorer, headToHead, r1, termRecord, coalitionCount, submission, exposure, rivalTilt, ELECTION_TUNING, type Parts, type Scorer } from './lib';
import type { GameState } from '../../../src/core/types';
import { content } from '../../routes/harness';
import { Game } from '../../../src/game/game';
import { initializeTerm } from '../../../src/game/term';

type Snap = { name: string; kind: string; at81?: GameState; at83?: GameState; finalFlags: Record<string, unknown>; played: string[] };
const snaps = (): Snap[] => (JSON.parse(readFileSync(OUT, 'utf8')) as Snap[]).filter(s => s.at83 && s.at83.flags.candidate && !s.at83.flags.withdrawn);
const pct = (x: number) => (100 * x).toFixed(1) + '%';

it('0. start of term: scores per region with Lara at her starting compass', () => {
  const g = Game.newGame(content); initializeTerm(g.state); g.state.flags.candidate = 'pm';
  const s = g.state;
  console.log('Lara start compass', JSON.stringify(s.compass));
  console.log('| Region | pop | start approval | Lara | Lucas | Solano | leader |');
  for (const id of R) { const r = s.regions[id]!; const p = parts(s, r); const sc = engineScorer()(s, r);
    console.log(`| ${id} | ${r.population} | ${r.approval} | ${r1(sc.lara)} (fit ${r1(p.fit)}) | ${r1(sc.lucas)} (fit ${r1(p.lucasFit)}) | ${r1(sc.solano)} (fit ${r1(p.solanoFit)}) | ${(['lara','lucas','solano'] as const).sort((a,b)=>sc[b]-sc[a])[0]} |`); }
  const o = count(s, engineScorer());
  console.log('start-of-term election:', o.winner, o.runoff, JSON.stringify(Object.fromEntries(Object.entries(o.first).map(([k, v]) => [k, r1(v)]))), o.second ? JSON.stringify(o.second) : '');
});

it('1. per-government summary and decomposition', () => {
  for (const sn of snaps()) {
    const s = sn.at83!; const f = s.flags; const rec = termRecord(s); const tilt = rivalTilt(s);
    const o = count(s, engineScorer());
    console.log(`\n### ${sn.name} [${sn.kind}] → ${o.winner}${o.runoff ? ' (runoff ' + o.qualifiers!.join('/') + ')' : ''}; first ${(['lara','lucas','solano'] as const).map(c => r1(o.first[c])).join('/')}${o.second ? '; second ' + o.qualifiers!.map(c => r1(o.second![c])).join('/') : ''}; H2H worst ${pct(headToHead(s, engineScorer()))}`);
    console.log(`facts: cand ${f.candidate} tax ${f.tax_direction ?? '-'}:${f['vote.tax_reform'] ?? '-'} gdp ${r1(rec.gdpPct)}% colNat ${r1(rec.col)} arrears ${r1(rec.arrears)} subm ${submission(s)} coal ${coalitionCount(s)} exp ${exposure(s)} corr ${f.corruption ?? 0} proj ${f.project1_operating ?? '-'}/${f.project2_operating ?? '-'} budget ${f.budget_outcome} tilt L${r1(tilt.lucas)}/S${r1(tilt.solano)} pec ${f['vote.term_pec'] ?? '-'} rep ${f['constitution.representation'] ?? '-'} eqState ${!!f.pec_electoral_effective} compass ${Object.values(s.compass).map(v => r1(v as number)).join(',')} camp ${R.map(id => f['campaign.' + id] ?? 0).join(',')}`);
    console.log('| Region | fit | CoL | appr | growth | coal | scandal | cand | camp | **Lara** | Lucas (fit/tilt) | Solano (fit/tilt) | ΔCoL | Δappr | leader |');
    for (const id of R) { const r = s.regions[id]!; const p = parts(s, r); const sc = engineScorer()(s, r);
      const lead = (['lara','lucas','solano'] as const).sort((a,b)=>sc[b]-sc[a])[0];
      console.log(`| ${id} | ${r1(p.fit)} | ${r1(p.col)} | ${r1(p.approval)} | ${r1(p.growth)} | ${r1(p.coalition)} | ${r1(p.scandal)} | ${r1(p.candidacy)} | ${r1(p.campaign)} | **${r1(laraOf(p))}** | ${r1(sc.lucas)} (${r1(p.lucasFit)}/${r1(p.lucasTilt)}) | ${r1(sc.solano)} (${r1(p.solanoFit)}/${r1(p.solanoTilt)}) | ${r1(r.col - Number(f['baseline.col.' + id]))} | ${r1(r.approval - Number(f['baseline.approval.' + id]))} | ${lead} |`);
      if (Math.abs(laraOf(p) - sc.lara) > 1e-6) console.log('MISMATCH', id, laraOf(p), sc.lara);
    }
  }
});

// knock out one input (set Lara's component to 0 or the rivals' tilt to 0) and see whether the winner or the round changes
const KO: Record<string, (p: Parts) => Parts> = {
  fit: p => ({ ...p, fit: 0, lucasFit: 0, solanoFit: 0 }), col: p => ({ ...p, col: 0 }), approval: p => ({ ...p, approval: 0 }), growth: p => ({ ...p, growth: 0 }),
  coalition: p => ({ ...p, coalition: 0 }), scandal: p => ({ ...p, scandal: 0 }), candidacy: p => ({ ...p, candidacy: 0 }), campaign: p => ({ ...p, campaign: 0 }),
  tilt: p => ({ ...p, lucasTilt: 0, solanoTilt: 0 }),
};
const fromParts = (fn: (p: Parts) => Parts): Scorer => (s, r) => { const p = fn(parts(s, r)); return {
  lara: laraOf(p), lucas: p.lucasBase + p.lucasFit + p.lucasPop + p.lucasTilt, solano: p.solanoBase + p.solanoFit + p.solanoPop + p.solanoTilt }; };

it('2. knockouts: which inputs decide', () => {
  const head = ['Government', 'actual', ...Object.keys(KO)];
  console.log('| ' + head.join(' | ') + ' |'); console.log('|' + head.map(() => '---').join('|') + '|');
  const flips: Record<string, number> = {};
  for (const sn of snaps()) {
    const s = sn.at83!; const base = count(s, engineScorer()); const h0 = headToHead(s, engineScorer());
    const cells = Object.entries(KO).map(([k, fn]) => { const o = count(s, fromParts(fn)); const h = headToHead(s, fromParts(fn));
      if (o.winner !== base.winner) flips[k] = (flips[k] ?? 0) + 1;
      return `${o.winner !== base.winner ? '**' + o.winner + '**' : o.winner[0]} ${(100 * (h - h0)) >= 0 ? '+' : ''}${(100 * (h - h0)).toFixed(1)}`; });
    console.log(`| ${sn.name} | ${base.winner} ${pct(h0)} | ${cells.join(' | ')} |`);
  }
  console.log('winner flips by knockout', JSON.stringify(flips));
});

it('3. pivotality and population weights', () => {
  const pop = Object.fromEntries(R.map(id => [id, 0]));
  const piv: Record<string, number> = Object.fromEntries(R.map(id => [id, 0]));
  let n = 0;
  for (const sn of snaps()) {
    const s = sn.at83!; const base = count(s, engineScorer()); n++;
    for (const id of R) {
      pop[id] = s.regions[id]!.population;
      // swap Lara's score in this state with the best opponent's: does the national winner change?
      const sw: Scorer = (st, r) => { const sc = engineScorer()(st, r); if (r.id !== id) return sc;
        const opp = sc.lucas >= sc.solano ? 'lucas' : 'solano'; if (st.flags.candidate === 'cp') return { ...sc, lara: sc.solano, solano: sc.lara };
        return { ...sc, lara: sc[opp], [opp]: sc.lara }; };
      if (count(s, sw).winner !== base.winner) piv[id]!++;
    }
  }
  console.log('population', JSON.stringify(pop), 'pivotal (swap Lara and best rival in that state flips national winner) out of', n, JSON.stringify(piv));
});

it('4. equal-state rule counterfactual', () => {
  console.log('| Government | population rule | equal-state rule | states L/C/N | runoff pair |');
  let changed = 0, n = 0; const pairs: Record<string, number> = {};
  for (const sn of snaps()) {
    const s = sn.at83!; const a = count(s, engineScorer(), false); const b = count(s, engineScorer(), true); n++;
    if (a.winner !== b.winner) changed++;
    if (b.runoff) pairs[b.qualifiers!.slice().sort().join('-')] = (pairs[b.qualifiers!.slice().sort().join('-')] ?? 0) + 1;
    console.log(`| ${sn.name} | ${a.winner}${a.runoff ? ' (r)' : ''} | ${b.winner}${b.runoff ? ' (r ' + b.qualifiers!.join('/') + ' ' + b.qualifiers!.map(c => b.second![c]).join('-') + ')' : ''} | ${(['lara','lucas','solano'] as const).map(c => b.first[c]).join('/')} | |`);
  }
  console.log('equal-state changes the winner in', changed, 'of', n, 'runoff pairs', JSON.stringify(pairs));
});

it('5. campaign: none vs actual vs best vs targeted', () => {
  console.log('| Government | stops taken | H2H none | actual | best 3 (+5 if project, else +2, best states) | winner none/actual/best |');
  for (const sn of snaps()) {
    const s = sn.at83!;
    const withCamp = (c: Record<string, number>): GameState => { const t = structuredClone(s); for (const id of R) t.flags['campaign.' + id] = c[id] ?? 0; return t; };
    const none = withCamp({});
    const site: Record<number, string> = { 1: 'ibira', 2: 'tekoku', 3: 'mognagna', 4: 'tapira', 5: 'ibira', 6: 'ibicui' };
    const value: Record<string, number> = Object.fromEntries(R.map(id => [id, 2]));
    for (const k of ['project1_operating', 'project2_operating']) { const v = Number(s.flags[k]); if (site[v]) value[site[v]!] = 5; }
    // brute force: best 3 distinct states by resulting H2H
    let best = { h: -1, c: {} as Record<string, number> };
    const ids = [...R];
    for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) for (let c = b + 1; c < 5; c++) {
      const camp = { [ids[a]!]: value[ids[a]!]!, [ids[b]!]: value[ids[b]!]!, [ids[c]!]: value[ids[c]!]! };
      const h = headToHead(withCamp(camp), engineScorer()); if (h > best.h) best = { h, c: camp };
    }
    const bestS = withCamp(best.c);
    console.log(`| ${sn.name} | ${R.map(id => s.flags['campaign.' + id] ?? 0).join(',')} | ${pct(headToHead(none, engineScorer()))} | ${pct(headToHead(s, engineScorer()))} | ${pct(best.h)} ${JSON.stringify(best.c)} | ${count(none, engineScorer()).winner}/${count(s, engineScorer()).winner}/${count(bestS, engineScorer()).winner} |`);
  }
});

it('6. nomination gates at 8.1', () => {
  console.log('| Government | PM opinion | CV opinion | CP opinion | districts | labor compact | veto | cp platform | avros_outcome / accountant | PM ok | CV shown/ok | CP shown/ok | candidate |');
  for (const sn of snaps()) {
    const s = sn.at81; if (!s) continue; const f = s.flags; const a = s.actors;
    const pm = a.pm!.loyalty, cv = a.cv!.loyalty, cp = a.cp!.loyalty;
    const pmOk = pm >= -4 && !(f.avros_outcome === 1 && f.accountant_review === 'referral');
    const cvShown = cv >= 3 && (f.term_districts === 'national' || !!f.labor_compact), cvOk = cv >= 4;
    const cpShown = (cp >= 4 && (f.term_districts === 'private' || f.pec_veto === 'line_item')) || !!f.cp_nomination_platform, cpOk = cp >= 5 || !!f.cp_nomination_platform;
    console.log(`| ${sn.name} | ${r1(pm)} | ${r1(cv)} | ${r1(cp)} | ${f.term_districts ?? '-'} | ${!!f.labor_compact} | ${f.pec_veto ?? '-'} | ${!!f.cp_nomination_platform} | ${f.avros_outcome ?? '-'} / ${f.accountant_review ?? '-'} | ${pmOk} | ${cvShown}/${cvShown && cvOk} | ${cpShown}/${cpShown && cpOk} | ${sn.finalFlags.candidate} |`);
  }
});

it('7. party label: same record, other candidacy', () => {
  console.log('| Government | as PM | as CV | as CP |');
  for (const sn of snaps()) {
    const res = (['pm', 'cv', 'cp'] as const).map(c => { const t = structuredClone(sn.at83!); t.flags.candidate = c; const o = count(t, engineScorer()); return `${o.winner} ${pct(headToHead(t, engineScorer()))}`; });
    console.log(`| ${sn.name} | ${res.join(' | ')} |`);
  }
});

export { ELECTION_TUNING };
```

### tune.test.ts

```ts
// Rule and weight variants measured against the whole set of election-day states (offline; the engine is untouched).
import { it } from 'vitest';
import { readFileSync } from 'node:fs';
import { R, parts, laraOf, r1, submission, ELECTION_TUNING, type Parts } from './lib';
import { domesticRegions } from '../../../src/core/query';
import type { GameState, Region } from '../../../src/core/types';

const OUT = 'C:/Users/lsousa/AppData/Local/Temp/claude/9991f7392c47cf2d/8e5feea5-25cd-4cd0-b8bf-5fe24adaf7e5/scratchpad/election-snaps.json';
type Snap = { name: string; kind: string; at83?: GameState };
type C = 'lara' | 'lucas' | 'solano';

function load(): Snap[] {
  const s = (JSON.parse(readFileSync(OUT, 'utf8')) as Snap[]).filter(x => x.at83 && x.at83.flags.candidate && !x.at83.flags.withdrawn);
  // forced exposure: the unexposed corrupt government with its case at a public hearing
  const g9 = s.find(x => x.name.startsWith('G9'))!;
  const ex = structuredClone(g9); ex.name = 'G9x same, case at hearing (forced)'; ex.kind = 'careless'; ex.at83!.flags.crisis_avros = true; ex.at83!.flags.hearing_requested = true;
  const g10 = s.find(x => x.name.startsWith('G10'))!; g10.name = 'G10 Avros charged (Lara corruption 2, no hearing)';
  return [...s, ex];
}

interface V { name: string; t?: Partial<typeof ELECTION_TUNING>; exp?: number; runoffRival?: number; extra?: (s: GameState, r: Region, p: Parts) => number; eq?: boolean }
const site: Record<number, string> = { 1: 'ibira', 2: 'tekoku', 3: 'mognagna', 4: 'tapira', 5: 'ibira', 6: 'ibicui' };

function scores(s: GameState, r: Region, v: V) {
  const t = { ...ELECTION_TUNING, ...v.t, candidacy: { ...ELECTION_TUNING.candidacy, ...(v.t?.candidacy ?? {}) } };
  const p = parts(s, r, t);
  return { lara: laraOf(p) + (v.extra?.(s, r, p) ?? 0), lucas: p.lucasBase + p.lucasFit + p.lucasPop + p.lucasTilt, solano: p.solanoBase + p.solanoFit + p.solanoPop + p.solanoTilt };
}
function tally(s: GameState, v: V, cands: C[], runoff: boolean, eq: boolean) {
  const tot: Record<C, number> = { lara: 0, lucas: 0, solano: 0 };
  for (const r of domesticRegions(s)) {
    const sc = scores(s, r, v);
    if (runoff && v.runoffRival && cands.includes('lara')) for (const c of cands) if (c !== 'lara') sc[c] += v.runoffRival;
    if (eq) { tot[[...cands].sort((a, b) => sc[b] - sc[a])[0]!] += 1; continue; }
    const e = v.exp ?? 3;
    for (const c of cands) tot[c] += Math.max(1, sc[c]) ** e / cands.reduce((a, id) => a + Math.max(1, sc[id]) ** e, 0) * r.population;
  }
  return tot;
}
export function decide(s: GameState, v: V) {
  const eq = v.eq ?? !!s.flags.pec_electoral_effective;
  const field: C[] = s.flags.candidate === 'cp' ? ['lara', 'solano'] : ['lara', 'lucas', 'solano'];
  const first = tally(s, v, field, false, eq);
  const order = [...field].sort((a, b) => first[b] - first[a]);
  const total = field.reduce((a, c) => a + first[c], 0);
  if (field.length === 3 && first[order[0]!] <= total / 2) {
    const q = [order[0]!, order[1]!]; const sec = tally(s, v, q, true, eq);
    const w = sec[q[0]!] >= sec[q[1]!] ? q[0]! : q[1]!;
    return { winner: w, runoff: true, share: q.includes('lara') ? sec.lara / (sec[q[0]!] + sec[q[1]!]) : 0, firstShare: first.lara / total, out: !q.includes('lara') };
  }
  return { winner: order[0]!, runoff: false, share: first.lara / total, firstShare: first.lara / total, out: false };
}
function h2h(s: GameState, v: V) {
  let worst = 1;
  for (const rival of (s.flags.candidate === 'cp' ? ['solano'] : ['lucas', 'solano']) as C[]) { const t = tally(s, v, ['lara', rival], false, false); worst = Math.min(worst, t.lara / (t.lara + t[rival])); }
  return worst;
}

const variants: V[] = [
  { name: 'V0 current' },
  { name: 'V1 home base 0.12×(start approval−45), laraOffset −9', extra: (s, r) => 0.12 * (Number(s.flags['baseline.approval.' + r.id]) - 45) },
  { name: 'V2 runoff: surviving rival +4 (anti-incumbent consolidation)', runoffRival: 4 },
  { name: 'V2b runoff rival +6', runoffRival: 6 },
  { name: 'V3 share exponent 2', exp: 2 },
  { name: 'V4 submission in Lara\'s score −0.6/degree (cap −4)', extra: s => -Math.min(4, 0.6 * submission(s)) },
  { name: 'V5 +2 in an operating project\'s state', extra: (s, r) => ['project1_operating', 'project2_operating'].some(k => site[Number(s.flags[k])] === r.id) ? 2 : 0 },
  { name: 'V6 campaign 0.35→0.7', t: { campaign: 0.7 } },
  { name: 'V7 charged ally counts as half exposure', extra: s => (s.flags.avros_charged && !s.flags.hearing_requested && !s.flags.hearing_answered && Number(s.flags.corruption ?? 0) > 0) ? -(Number(s.flags.corruption) * 3 * 0.5) : 0 },
  { name: 'VA runoff rival +2', runoffRival: 2 },
  { name: 'VB V1+V4+V5+V7 + runoff rival +2', runoffRival: 2, extra: (s, r) => 0.12 * (Number(s.flags['baseline.approval.' + r.id]) - 45) - Math.min(4, 0.6 * submission(s)) + (['project1_operating', 'project2_operating'].some(k => site[Number(s.flags[k])] === r.id) ? 2 : 0) + ((s.flags.avros_charged && !s.flags.hearing_requested && !s.flags.hearing_answered && Number(s.flags.corruption ?? 0) > 0) ? -(Number(s.flags.corruption) * 3 * 0.5) : 0) },
  { name: 'VD exponent 2.5 + runoff rival +3', exp: 2.5, runoffRival: 3 },
  { name: 'VE V1+V4+V5+V7 + exponent 2.5 + runoff rival +3', exp: 2.5, runoffRival: 3, extra: (s, r) => 0.12 * (Number(s.flags['baseline.approval.' + r.id]) - 45) - Math.min(4, 0.6 * submission(s)) + (['project1_operating', 'project2_operating'].some(k => site[Number(s.flags[k])] === r.id) ? 2 : 0) + ((s.flags.avros_charged && !s.flags.hearing_requested && !s.flags.hearing_answered && Number(s.flags.corruption ?? 0) > 0) ? -(Number(s.flags.corruption) * 3 * 0.5) : 0) },
  { name: 'VF V1+V5+V7 + runoff rival +2', runoffRival: 2, extra: (s, r) => 0.12 * (Number(s.flags['baseline.approval.' + r.id]) - 45) + (['project1_operating', 'project2_operating'].some(k => site[Number(s.flags[k])] === r.id) ? 2 : 0) + ((s.flags.avros_charged && !s.flags.hearing_requested && !s.flags.hearing_answered && Number(s.flags.corruption ?? 0) > 0) ? -(Number(s.flags.corruption) * 3 * 0.5) : 0) },
  { name: 'VG VF + submission −0.4/degree (cap −3)', runoffRival: 2, extra: (s, r) => 0.12 * (Number(s.flags['baseline.approval.' + r.id]) - 45) - Math.min(3, 0.4 * submission(s)) + (['project1_operating', 'project2_operating'].some(k => site[Number(s.flags[k])] === r.id) ? 2 : 0) + ((s.flags.avros_charged && !s.flags.hearing_requested && !s.flags.hearing_answered && Number(s.flags.corruption ?? 0) > 0) ? -(Number(s.flags.corruption) * 3 * 0.5) : 0) },
  { name: 'VC combined: V1+V2(+4)+V4+V5+V7, laraOffset −8', t: { laraOffset: -8 }, runoffRival: 4, extra: (s, r) => 0.12 * (Number(s.flags['baseline.approval.' + r.id]) - 45) - Math.min(4, 0.6 * submission(s))
      + (['project1_operating', 'project2_operating'].some(k => site[Number(s.flags[k])] === r.id) ? 2 : 0)
      + ((s.flags.avros_charged && !s.flags.hearing_requested && !s.flags.hearing_answered && Number(s.flags.corruption ?? 0) > 0) ? -(Number(s.flags.corruption) * 3 * 0.5) : 0) },
];

it('variants against the set', () => {
  const set = load();
  for (const v of variants) {
    let coh = 0, cohW = 0, car = 0, carL = 0, runoffs = 0, condorcetOut = 0, lucas = 0, solano = 0; const shares: number[] = []; const rows: string[] = [];
    for (const sn of set) {
      const s = sn.at83!; const d = decide(s, v); const h = h2h(s, v);
      if (sn.kind === 'coherent') { coh++; if (d.winner === 'lara') cohW++; } else { car++; if (d.winner !== 'lara') carL++; }
      if (d.runoff) runoffs++; if (d.out && h > 0.5) condorcetOut++;
      if (d.winner === 'lucas') lucas++; if (d.winner === 'solano') solano++;
      if (d.winner === 'lara' && d.runoff) shares.push(d.share);
      rows.push(`${sn.name.split(' ')[0]}:${({lara:'L',lucas:'C',solano:'N'})[d.winner]}${d.runoff ? (d.out ? '·out' : '·r' + (100 * d.share).toFixed(0)) : '·1st' + (100 * d.share).toFixed(0)}`);
    }
    const eqChanged = set.filter(sn => decide(sn.at83!, { ...v, eq: false }).winner !== decide(sn.at83!, { ...v, eq: true }).winner).length;
    console.log(`| ${v.name} | ${cohW}/${coh} | ${carL}/${car} | ${runoffs} | ${shares.length ? (100 * Math.min(...shares)).toFixed(0) + '–' + (100 * Math.max(...shares)).toFixed(0) + '%' : '—'} | ${condorcetOut} | ${lucas}/${solano} | ${eqChanged} |`);
    console.log('   ' + rows.join(' '));
  }
});

it('scandal and exposure ladder on the corrupt-unexposed government', () => {
  const g9 = load().find(x => x.name.startsWith('G9 '))!;
  for (const [label, set] of [['hidden', {}], ['accountant audit (0.25)', { accountant_review: 'audit' }], ['notice public (0.5)', { avros_notice_public: true }], ['hearing (1)', { crisis_avros: true, hearing_requested: true }]] as const) {
    const s = structuredClone(g9.at83!); Object.assign(s.flags, set);
    const d = decide(s, { name: 'v0' });
    console.log(`| ${label} | corruption ${s.flags.corruption} | ${d.winner}${d.runoff ? (d.out ? ' (out in round 1)' : ' runoff ' + (100 * d.share).toFixed(0) + '%') : ''} | first-round share ${(100 * d.firstShare).toFixed(1)}% | H2H ${(100 * h2h(s, { name: 'v0' })).toFixed(1)}% |`);
  }
});

it('first-round margin: how far Lara is from the cut (second place) per government', () => {
  for (const sn of load()) {
    const s = sn.at83!; if (s.flags.candidate === 'cp') continue;
    // smallest uniform per-state shift in Lara's score that changes whether she reaches the runoff / wins
    const base = decide(s, { name: 'v0' });
    let shift = 0; for (let k = 0.25; k <= 15; k += 0.25) { const up = decide(s, { name: 'x', extra: () => (base.winner === 'lara' ? -k : k) }); if ((up.winner === 'lara') !== (base.winner === 'lara')) { shift = k; break; } }
    console.log(`${sn.name}: ${base.winner}; uniform points per state needed to flip: ${shift ? r1(shift) : '>15'}`);
  }
  void R;
});

it('state wins per region, start of term under VF, campaign under VF', async () => {
  const { Game } = await import('../../../src/game/game');
  const { content } = await import('../../routes/harness');
  const { initializeTerm } = await import('../../../src/game/term');
  const VF = variants.find(v => v.name.startsWith('VF'))!;
  const set = load().filter(s => !s.name.startsWith('G9x'));
  const wins: Record<string, Record<C, number>> = {};
  for (const sn of set) for (const r of domesticRegions(sn.at83!)) {
    const sc = scores(sn.at83!, r, { name: 'v0' }); const field: C[] = sn.at83!.flags.candidate === 'cp' ? ['lara', 'solano'] : ['lara', 'lucas', 'solano'];
    const top = field.sort((a, b) => sc[b] - sc[a])[0]!; (wins[r.id] ??= { lara: 0, lucas: 0, solano: 0 })[top]++;
  }
  console.log('state leaders across', set.length, JSON.stringify(wins));
  const g = Game.newGame(content); initializeTerm(g.state); g.state.flags.candidate = 'pm';
  for (const v of [{ name: 'v0' }, VF]) { const d = decide(g.state, v); console.log('start of term', v.name, d.winner, d.runoff, (100 * d.firstShare).toFixed(1)); }
  for (const sn of set) {
    const s = sn.at83!; const none = structuredClone(s); for (const id of R) none.flags['campaign.' + id] = 0;
    const max = structuredClone(s); for (const id of R) max.flags['campaign.' + id] = 0; for (const id of ['ibicui', 'mognagna', 'tekoku']) max.flags['campaign.' + id] = 5;
    const a = decide(none, VF), b = decide(s, VF), c = decide(max, VF);
    if (a.winner !== b.winner || b.winner !== c.winner) console.log('campaign matters under VF:', sn.name, a.winner, b.winner, c.winner, (100 * a.share).toFixed(1), (100 * b.share).toFixed(1), (100 * c.share).toFixed(1));
  }
});
```

## How it feels now (4 December)

The election fills the last chapter. At the delegates' answer Lara asks her party to stand her again, takes another party's invitation, or retires; Livia then names the states that are hers, close, or lost. She picks three campaign stops, answers a rival's charge at the forum, and hears the count explained state by state. Underneath, nothing is a bonus any more. Each state weighs how her course suits it and what her term changed there. A rival is as strong as his party: what she handed Lucas or Solano during the term made that party larger, and it stays larger. The other benches bring their voters if they think well of her, so a promise kept counts and a broken list costs. A stop lifts a state for a few weeks, so the last ones matter most. Solano's charge of submission is how close the country now stands to the powers. A hearing on her graft sinks her, and fades slowly. Still weak: a careful president who expands transfers under the higher tax loses narrowly to Lucas.
