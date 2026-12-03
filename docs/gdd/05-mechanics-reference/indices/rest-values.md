<!-- notion: https://app.notion.com/p/36b10ad02158801f8388f125bba5a448 | last edited: 2026-05-25T21:26:03.735Z -->
# Rest Values

Every formula-driven index has:

- <b>Rest Value (RV)</b> — the equilibrium the index drifts toward each turn. A formula of other indices and accumulated flags. The index moves toward RV by its drift rate each turn.
- <b>Shock Delta (SD)</b> — an immediate ±change applied when a decision is made. Can also modify the RV formula itself (e.g. a flag that raises the RV floor permanently).

```txt
turn update:
  if current < RV:  current += drift_rate
  if current > RV:  current -= drift_rate
  then apply any SD from this turn's decisions
```

### Drift Rates

| Index | Drift Rate | Feel |
| --- | --- | --- |
| Popular Approval | 1 / turn | Reactive, volatile |
| Stability | 0.6 / turn | Slow to build, slow to collapse |
| Aggressiveness | 0.6 / turn | Resistive but shiftable |
| Personal Loyalty | 0.6 / turn | Buildable trust, fast shifts only via SD |
| Capacity to Act | 1 / turn | Structural position |
| Diplomatic Relation | no drift | Only events and formula |
| Infrastructure | no drift | Stock variable, build/destroy only |
| Education | 0.4 / turn | Decision/event only |

### Delta Magnitude Guidelines

| Weight | Typical Δ | Examples |
| --- | --- | --- |
| Trace | ±1–2 | Relationship indices only (Loyalty, DiplRel, Suspicion). Fine-grained drift from side effects, secondary reactions, or indirect signals. Not valid for 0–100 system indices. |
| Minor | ±3–6 | Symbolic gesture, minor speech |
| Moderate | ±7–12 | Signed agreement, regional visit, minor law |
| Major | ±13–20 | War declaration, major economic reform, arrest |
| Crisis | ±21–30 | Only from critical events; triggers narrative beat |

---

## REST VALUE FORMULAS

### Regional Indices

<b>Popular Approval</b>

```txt
RV = Base + Events
   + 0.4 * Stability
   + 0.6 * Δ(Output/Population)%

Note: Δ(Output/Population) is the % change in per-capita output since last turn.
      Clamp Δ to [−20, +20] before applying weight.
```

<b>Stability</b>

```txt
RV = Base + Events
   + 0.5 * Approval
   − pop_sensitivity * Population(M)

pop_sensitivity:  default 0.5
                  range [0.2, 1.0]
                  modified by events and infrastructure investments
                  0.2 = well-governed, high-infrastructure
                  1.0 = neglected, high inequality
```

<b>Economic Output</b>

```txt
Potential = Base * (1 + Education/100) * (1 + log(Population_M)/10)

RV = Potential * (Infrastructure + Stability) / 200 + Events

- Education adds up to +100% to base potential at Education 100
- log(Population_M)/10 provides diminishing returns from population
- (Infrastructure + Stability)/200 is the efficiency multiplier [0, 1.0]
```

<b>Education</b> — event/decision only. No RV formula.

<b>Infrastructure</b> — event/decision only. No RV or drift.

<b>Population</b> — event/investment driven. Feeds into Output and Stability formulas.

Condition of Living

CoL = (Education × 0.35) + (Infrastructure × 0.30) + (Economic Output per capita × 0.25) + (Stability × 0.10)

### Foreign Country Indices

<b>Diplomatic Relation</b>

```txt
RV = Base + Events + (TradeVolume / TheirGDP) * 10

No natural drift. Only moves via events, decisions, and trade relationship.
TheirGDP = their Economic Weight as a $ proxy.
```

<b>Trade Volume</b>

```txt
TV(t) = max(
          TV_floor,
          TV(t-1) * (1.001)^(1 + DiplRel/100 + |CulturalInfluence|/10 + Education/1000)
        ) + Events

TV_floor = small non-zero constant (irreducible informal trade)
embargo flag = true → bypasses formula entirely, locks TV to 0
               lifting embargo requires a specific diplomatic event

Note: |CulturalInfluence| — cultural familiarity in either direction lubricates trade.
      Education/1000 is intentionally small — long-run compounding advantage.
```

<b>Cultural Influence</b> <i>(on foreign countries)</i>

```txt
CI_drift = (YourCulturalPower − TheirCulturalPower) / 100  per phase

Dominant cultures naturally spread without player action.
Drift rate: 1/phase toward this value.
```

<b>Aggressiveness</b>

```txt
RV = Base + Events
     (player-influenceable via covert ops, military posture, diplomacy)
Drift rate: 2/phase
```

<b>Military Prowess, Economic Weight</b> — event/decision only.

---

### Character Indices

<b>Personal Loyalty</b>

```txt
RV = f(CompassDistance, archetype sensitivity)
     — see Political Compass section below

Drift rate: 3/phase
```

<b>Suspicion</b> — event only. No RV.

<b>Capacity to Act</b>

### Fiscal terms in the rest values (economy pass, December 2026)

Implemented in `src/core/fiscal.ts`; constants in `src/core/tuning.ts`. Record of what was built: `docs/story/arcs/_REVISION.md`, section 12.

```txt
DebtBurden = (Debt x SignedRate + 2 x OverdueBills x SignedRate) / TreasuryReceiptsPerTurn
Excess     = (DebtBurden - DebtBurdenOnInaugurationDay) x 100      (points; nothing is felt inside 0.25)
ArrearsRatio = OverdueBills / TreasuryReceiptsPerTurn              (felt up to 1)

Approval RV   += -1.5 x Excess (above) or +0.4 x |Excess| (below, at most +1)   - 12 x ArrearsRatio x WelfareSensitivity
Stability RV  += -0.8 x Excess (above) or +0.3 x |Excess| (below, at most +0.75) - 10 x ArrearsRatio x WelfareSensitivity
Business opinion RV += -0.8 x Excess (above) or +0.3 x |Excess| (below, at most +1) - 2 x ArrearsRatio
Unions opinion RV   += -5 x ArrearsRatio
Conditions of Living += 200 x PublicMoneyMovedByTheFinanceClause (bn a turn per million people; 0 under the inherited rules)
```

Shocks stay shocks: a missed payment (approval and stability at once, by the unpaid share of a turn's receipts) and the debt crisis (approval -5, stability -4, business opinion -2) drift back toward rest values that the terms above hold lower.

### Consequences through the simulation (simulation pass, December 2026)

Implemented in `src/core/turn.ts`, `src/core/effects.ts`, `src/core/deterrence.ts`, `src/game/standing.ts`, `src/game/upkeep.ts`; constants in `src/core/tuning.ts`. Record of what was built: `docs/story/arcs/_REVISION.md`, section 13.

The rule. A lasting consequence is a term of a rest value, or a general rule reading a simulated quantity. A one-off event is a shock that drifts back. Nothing adds to Conditions of Living directly: a cause moves the input it really changes, and the formula does the rest. Flags say what scenes show, unlock and remember.

```txt
Conditions of Living = Base
   + 0.35 x Education + 0.30 x Infrastructure + 0.25 x Output per person (scaled) + 0.10 x Stability      (the design)
   + 0.25 x Health + 0.25 x HouseholdIncome                                                              (added)

Health           clinics, clean water and sanitation within reach. 0 to 100; 50 in every state on inauguration day.
HouseholdIncome  what a household has beyond its state's output: agreed wages, transfers, prices and charges.
                 0 to 100; 50 in every state on inauguration day.
Both are stocks, like Infrastructure: what is built or provided stays until something takes it away.

Output potential = Base x (1 + Education/100) x (1 + log(Population_M)/10)
                        x (1 + 0.001 x (Health - 50)) x (1 + 0.01 x Technology)
Technology       a figure of the whole country (universities, laboratories, the hub, a power's package); starts at 0.

Aggressiveness RV (each neighbour) = Base + Events - Deterrence
Deterrence = 0.3 x (Strength - Strength on inauguration day) x min(1, Strength / TheirMilitary), within -4 and +4
Strength         the armed forces (starts at 40). The Defense total builds it (+0.15 a turn increased, +0.4 expanded,
                 -0.5 cut to nothing); the military institute adds 0.3 a turn. A provocation is an Event.

Cultural Power   the culture fund adds 0.5 a turn and the festival's stage 2; the Cultural Influence drift reads it.
```

What a department total builds, per turn in every state, beyond keeping what there is (inherited totals wear a little, a total cut to nothing wears fast):

| Department | Wear at a total cut to nothing | Increased total | Expanded total |
|---|---|---|---|
| Planning (Infrastructure) | -0.4 | +0.45 | +0.65 |
| Education (Education) | -0.25 | +0.08 | +0.15 |
| Health (Health) | -1.0 | +0.25 | +0.6 |

No total carries a growth figure. Output follows its rest value. While bills are overdue, what is built and what programmes deliver is multiplied by the share really paid.

Standing conditions (`src/game/standing.ts`) hold a level on a rest value, or on a stock, for as long as they are true, and give back exactly what they held when they end: a seat schedule and the other clauses of the constitution, who pays at the clinic and the school, a concession's terms, the cartels' order, a strike nobody settled, each crisis the term has met, the tax reform's effect on business opinion.

A scene token with `_rv` is a commitment or a standing condition (a pact, a programme, a law, a base, a broken promise). Without it, it is the day's reaction and fades.


### The vote, the scandal and the absent government (simulation pass, the vote; December 2026)

Implemented in `src/game/election.ts`, `src/game/integrity.ts`, `src/game/upkeep.ts`; constants in `src/core/tuning.ts` (`vote`, `campaign`, `integrity`, `absent`). Record: `docs/story/arcs/_REVISION.md`, section 14.

```txt
Graft RV   = Deeds tolerated + Justice total (cut +3, inherited +0.5, increased 0, expanded -1)
             + 0.1 x (Cartel capacity - on inauguration day, within -2 and +2) + 0.4 x max(0, Cartel opinion)
             drift 0.25 a turn; a deed counts at once
Scandal RV = (Graft + 2 x Lara's own gain) x 1.5 x Exposure       (Exposure 0 to 1: the largest thing the public has seen)
             a public hearing that implicates her: +8 at once; the scandal falls back 0.5 a turn
An exposure: Approval in every state - (Graft newly seen), at most 8, as a shock

Stability RV (every state) += -2.5 x ServiceGap - 0.8 x NeglectedArcs
Business opinion RV         += -1.0 x ServiceGap - 0.6 x NeglectedArcs
ServiceGap     for Planning, Health and Education: 0 on the inherited total or above, 1 on a total cut to nothing (summed)
NeglectedArcs  crisis meters whose neglect expression holds and whose crisis has not fired (at most 8)

The vote, per state:
Rival's party   0.375 x (Capacity - on inauguration day), within -3 and +4.5
                + 0.15 x (Opinion on inauguration day - Opinion), within -1.5 and +1.5
Coalition       0.045 x sum over parties that field nobody against her of Seats x max(0, Opinion), at most 3.75
Submission      1.2 x (Relation gained with each power beyond 1 point), at most 5, less the same for Relation lost (at most 1.5)
                - 0.25 x her Identity axis (within -1.5 and +1.5)                      (Solano's score only)
Campaign        a stop is Approval in its state, a shock: it fades 1 a turn
```
