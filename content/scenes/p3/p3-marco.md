---
id: p3-marco
title: The Six O'Clock Kitchen
kind: conditional
location: vila-tamarin
token: strike
when: "!flag.crisis_strikes"
portraits: [marco, sena, brandt]
background: community-kitchen
chapter: 3
turn: 1
scheduled: true
required: true
---

⚙️ The warning before the port strike, and the first answer to the chapter's question (what does the money do, and who notices?). Required: the strike meter (content/crises.json `strikes`) is evaluated for the first time at the end of this turn, and a president with no lever sees the port stop at 3.2. Marco speaks for the street Lara came from; he will be with the strikers if they go out. Dorival Sena leads the Confederation and is losing the port union. Lucia Brandt, president of the Katanaí Industrial Federation, is the one business face of the term; Sena brought her, and she has an offer of her own.
⚙️ Earlier decisions answered for, each by a person in the room: what Lara told Marco in January (`marco_deadline`: "you said until the budget"; `warned_marco`), the names she asked for (`tamarin_names`: two of them are in the queue), the first budget (whether the compact talks or the transfers were funded) and the priority given at 1.3 (`project.6`: whether the pipe is moving).
⚙️ Four levers and a refusal. Each lever lowers the meter; none is free. Housing and meals are palliatives paid by the Treasury (`strike_palliatives` = housing / meals). Wage talks cost a day of the President's time and, alone, no longer avert the strike (`port_talks`). "Let the operators pay" is the market lever: the operators fund a wage floor and a shift bus in exchange for five more years of the port concession on its present terms (`port_settlement = wage_floor`, `port_concession_extension`); it costs the Treasury nothing and costs the unions' opinion, because the floor is a gift from the employers and not an agreement. The palliatives and the wage floor carry an expiry (`strike_palliatives_until`, `port_wage_floor_until`, written by the engine when the scene ends). The refusal writes `marco_stance = refused`. Who answers for these: the crowd at the port gates if the meter fires (`p3-crisis-strikes`); the delegates at the port table of chapter 4 (`region-ibicui-port-gate`, where the wage floor or the talks become a contract or lapse); Brandt when she collects (`term-project-second` financing, 5.3, and `term-katanai-terms`, 7.2, both planned); Marco in his kitchen at 6.3 (`personal-marco-kitchen`). Compass: the operators' floor -1 ECON; the refusal -1 WELF. The two palliatives would be +1 WELF and are left unmarked for now: housing is the answer most routes of the calibrated tests take, and one point of WELF there moves the election fairness count and the deferred ceiling vote (see `_COMPASS-COVERAGE.md`). Course: the refusal is an outcome forced.

## opening

Marco's community kitchen is a former garage near the top of Vila Tamarin. It opens at six every morning and serves about four hundred breakfasts. You arrive at seven. The queue goes down the street.

Dorival Sena is there too. He is the president of the National Workers' Confederation, the largest union federation, in his sixties, a PM member and an old ally of yours. He looks tired.

> **Dorival Sena:** "Madam President. I'll be honest. I'm losing control of the port union. The young ones don't listen to the confederation any more. They listen to people like Marco, and Marco doesn't tell them anything."

> **Marco Prestes:** "I tell them to eat breakfast. It's what I do."

> `[if: flag.marco_deadline && !flag.budget_deferred]` **Marco Prestes:** "In January you asked me for time until the budget. The budget passed in March. I told them what was in it, line by line."

> `[if: flag.marco_deadline && flag.budget_deferred && !flag.budget_vote_returned]` **Marco Prestes:** "In January you asked me for time until the budget. In March I came down here with the paper to explain the vote. We read the whole thing over breakfast. There hadn't been one."

> `[if: flag.marco_deadline && flag.budget_deferred && flag.budget_vote_returned]` **Marco Prestes:** "In January you asked me for time until the budget. The vote finally came. The woman who opens this kitchen with me wants to know when the rota changes. Have you got anything I can tell her?"

> `[if: flag.warned_marco]` **Marco Prestes:** "In January you told me you couldn't protect me if I stood with them. I have thought about it since. I will stand where I said."

> `[if: flag.tamarin_names]` **Marco Prestes:** "You asked me for names. Joaquim is third in the queue, the tall one. He drives a crane. Severina is the one handing out the cups."

> `[if: flag.initiative.labor_compact]` **Dorival Sena:** "The compact talks you funded have started. That is the one thing I can still show them."

> `[if: flag.project.6 == 'selected']` **Marco Prestes:** "They know the sanitation works are your priority. They would like to see a crew."

> **Marco Prestes:** "The upper slopes have doubled since January. No pipe, no school, no clinic, the buses stop at dusk because of the Piranhas. They talk about stopping the port every night. One night they will."

⚙️ Brandt is introduced when she first speaks (style guide 3). She does not belong in this kitchen and knows it; Sena asked her to come because her members own the cranes. She is direct, neither hostile nor warm.

A woman in a grey coat is standing beside the door, away from the queue. Sena introduces her. Lucia Brandt is the president of the Katanaí Industrial Federation, which speaks for the port operators and most of the factories of the city. She has not taken a coffee.

> **Lucia Brandt:** "Madam President. Dorival asked me to come up and hear this. My members lose money every day the port is slow, and more if it stops. I have something to propose, when you want to hear it."

→ questions

## questions

1. **"What would stop it?"** `[once]` `→ questions`
   ↳ > **Dorival Sena:** "Something they can see. Housing, buses, a clinic. A wage agreement. Something before the cold weather."
2. **"Marco, will you join them?"** `[once]` `→ questions`
   ↳ > **Marco Prestes:** "If they go out, I'll be with them. I told you in January."
3. **"Mrs. Brandt, what are you proposing?"** `[once]` `→ questions`
   ↳ > **Lucia Brandt:** "The operators pay a wage floor at the port, out of their own accounts, and run a shift bus to the slopes. In exchange the concession for the port is extended five years on its present terms. The Treasury pays nothing."
   ↳ > **Dorival Sena:** "A floor they grant and can take away. My people wanted an agreement with their signature on it."
   ↳ > **Lucia Brandt:** "Your people wanted a wage. This is a wage."
4. **"Here's what I can do now."** `→ decide`

## decide

1. **"Temporary housing, a bus service and a clinic on the slopes, starting this month."** `[cost: 20 FC]` `[health +4 @ ibicui]` `[household +4 @ ibicui]` `[unions opinion +2]` `[marco loyalty +1]` `[fontes loyalty -1]` `[cp opinion -1]` `[flag: strike_palliatives = housing]`
   ↳ > **Dorival Sena:** "That buys time. Maybe a lot of it."
2. **"Free meals through community kitchens like this one, paid by the state."** `[cost: 10 FC]` `[marco loyalty +2]` `[unions opinion +1]` `[cp opinion -1]` `[flag: strike_palliatives = meals]`
   ↳ > **Marco Prestes:** "That's a start. It's not a pipe."
3. **"I'll ask Renata to open wage talks for the port immediately."** `[cost: 1 PT]` `[salgado loyalty +1]` `[unions opinion +1]` `[business opinion -1]` `[flag: port_talks = true]`
   ↳ > **Dorival Sena:** "Talks help if they finish."
4. **"Let the operators pay. The floor and the bus, for five more years of the concession."** `[unions opinion_rv -1]` `[business opinion_rv +2]` `[cp opinion_rv +1]` `[marco loyalty -1]` `[-1 ECON]` `[flag: port_settlement = wage_floor]` `[flag: port_concession_extension = true]`
   ↳ > **Lucia Brandt:** "The first payment goes out with this month's wages. My lawyers will send the extension to Minister Marne."
   ↳ > **Marco Prestes:** "A floor paid by the people who own the cranes. They'll take it. They won't thank anyone for it."
5. **"The government can't buy every strike off. I'll do what's in the budget."** `[marco loyalty -1]` `[unions opinion -1]` `[fontes loyalty +1]` `[cp opinion +1]` `[business opinion +1]` `[-1 WELF]` `[flag: marco_stance = refused]` `[flag: path_harden += 1]`
   ↳ > **Marco Prestes:** "Then you'll see them on the news."

## close

1. **Serve breakfast for an hour** `[flag: seen_marco = true]`
   ↳ You stand behind the counter with Marco and hand out bread and coffee. Several people take photographs. Most of them just say good morning.

→ END
