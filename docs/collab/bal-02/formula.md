# BAL-02 formula probes (no play: a fresh game, one input moved at a time)

## Output target: efficiency = (infrastructure + order) / 200, potential = (1 + education/100)(1 + ln(pop)/10) x workforce

| State | infra | order | educ | multiplier | +5 infra | +5 order | +5 educ | +5 infra +5 educ | educ gain with the infra (complementarity) |
|---|---|---|---|---|---|---|---|---|---|
| ibira | 15 | 30 | 20 | 0.3618 | 0.0402 | 0.0402 | 0.0151 | 0.0570 | 0.00168 |
| mognagna | 40 | 65 | 38 | 1.0323 | 0.0492 | 0.0492 | 0.0374 | 0.0883 | 0.00178 |
| ibicui | 74 | 80 | 72 | 1.9343 | 0.0628 | 0.0628 | 0.0562 | 0.1209 | 0.00183 |
| tekoku | 60 | 100 | 75 | 1.9477 | 0.0609 | 0.0609 | 0.0556 | 0.1183 | 0.00174 |
| tapira | 60 | 80 | 52 | 1.4259 | 0.0509 | 0.0509 | 0.0469 | 0.0995 | 0.00168 |

Brief example (efficiency only): 15/30 -> 0.225, 20/30 -> 0.25 (+0.025); 15/10 -> 0.125, 20/10 -> 0.15 (+0.025). Ibira today: infrastructure 15.0, order 30.0.

Ibira output 50.3, rest value 50.3; output closes 0.25 of the gap a turn (core/turn.ts).

## Great Projects: what each costs and returns (core/control.ts, term.ts, growth.ts)

| Project | Round-2 price state / mixed / concession | Extra order (round 2) | Income a turn state / mixed | Upkeep a turn state / mixed | Concession payment (round 2) | Growth local / spillover, % a turn (x form 0.7 / 1 / 1.5) |
|---|---|---|---|---|---|---|
| 1 | 65 / 39 / 0 | 130 | 8 / 4 | 2 / 1 | 12 | 0.9 / 0.3 |
| 2 | 50 / 30 / 0 | 100 | 3 / 1.5 | 1 / 0.5 | 4.5 | 0.4 / 0.15 |
| 3 | 43 / 25.8 / 0 | 86 | 2 / 1 | 1 / 0.5 | 3 | 0.2 / 0.1 |
| 4 | 68 / 40.8 / 0 | 136 | 6 / 3 | 2 / 1 | 9 | 0.4 / 0.2 |
| 5 | 40 / 24 / 0 | 80 | 4 / 2 | 1 / 0.5 | 6 | 0.6 / 0.2 |
| 6 | 36 / 21.6 / 0 | 72 | 2 / 1 | 1 / 0.5 | 3 | 0.1 / 0.05 |
