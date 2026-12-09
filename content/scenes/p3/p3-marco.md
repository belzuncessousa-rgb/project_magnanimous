---
id: p3-marco
title: The Six O'Clock Kitchen
kind: conditional
location: vila-tamarin
token: strike
when: "!flag.crisis_strikes"
portraits: [marco, sena, brandt]
openingCast: [marco, sena]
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

Marco's community kitchen occupies a former garage near the top of Vila Tamarin. It opens at six. By the time you arrive at seven, the queue runs past the next house. At the counter a woman pours coffee while Marco splits a loaf into portions.

Marco brings you to a table by the side wall. Dorival Sena, the president of the National Workers' Confederation, is waiting there. He has his jacket folded over an empty chair. He moves it when Marco sits down.

> **Dorival Sena:** "Madam President, the port crews are meeting on their own after shifts. They used to send someone to the confederation first. Now I hear about their meetings from Marco, if he happens to be here when I call."

> **Marco Prestes:** "I tell them to eat breakfast. It's what I do."

He takes a fresh pot of coffee over to the counter. A man in a faded work shirt catches his sleeve and asks whether anyone from the night shift is coming up.

> "What time did they finish?"

> **Dorival Sena:** "Six. If they've missed the first bus, some of them will still be walking up."

> **Marco Prestes:** "Save them the seats by the door, Dorival. Last time you had a meeting here they had to stand through the whole thing."

Sena gets up and carries his jacket over to the window ledge.

> `[if: flag.marco_deadline && !flag.budget_deferred]` **Marco Prestes:** "In January you asked me for time until the budget. When the Senate voted in March, we went through the paper here. People wanted to know when the decisions would reach this street."

> `[if: flag.marco_deadline && flag.budget_deferred && !flag.budget_vote_returned]` **Marco Prestes:** "In January you asked me for time until the budget. In March I came down here with the paper to explain the vote. We read the whole thing over breakfast. There hadn't been one."

> `[if: flag.marco_deadline && flag.budget_deferred && flag.budget_vote_returned]` **Marco Prestes:** "In January you asked me for time until the budget. The vote finally came. The woman who opens this kitchen with me wants to know when the rota changes. Have you got anything I can tell her?"

> `[if: flag.warned_marco]` **Marco Prestes:** "In January you told me you couldn't protect me if I stood with them. I have thought about it since. I will stand where I said."

> `[if: flag.tamarin_names]` **Marco Prestes:** "You asked me for names. Joaquim is third in the queue, the tall one. He drives a crane. Severina is the one handing out the cups."

> `[if: flag.initiative.labor_compact]` **Dorival Sena:** "The labour compact has funding and the ministry has called the unions in. I can show the crews the invitation. They'll ask what it does for the next pay packet."

> `[if: flag.project.6 == 'selected']` **Marco Prestes:** "They know the sanitation works are your priority. They would like to see a crew."

> **Marco Prestes:** "More families from the interior come up every week. Last night a couple who arrived with two children asked whether they could fill a kettle here. The bus doesn't run up the hill after dark. Some of the crews have started talking in the queue about staying outside the gate when the next shift starts."

A woman in a grey coat steps away from the door to let the next person through. Sena brings her to the table. She is Lucia Brandt, president of the Katanaí Industrial Federation, which represents the port operators and many of the city's factories. `[room: brandt]`

> **Lucia Brandt:** "Dorival asked me to listen to what the crews are saying. My members would pay to keep the port working. I'd like to put an offer to you."

→ questions

## questions

1. **"What would stop it?"** `[once]` `→ questions`
   ↳ > **Dorival Sena:** "Some of them need somewhere to sleep and a bus home from nights. The crew delegates want a wage agreement. A date for talks might get them to the table. Whether it keeps them on shift depends on what they hear there."
2. **"Marco, will you join them?"** `[once]` `→ questions`
   ↳ > **Marco Prestes:** "If they go out, I'll be with them. The people I serve at six are the ones who'll be at the gate."
3. **"Mrs. Brandt, what are you proposing?"** `[once]` `→ questions`
   ↳ > **Lucia Brandt:** "The operators pay a wage floor at the port and run a shift bus to the slopes. We pay for both. In exchange we'd get five more years on the existing terms of the concession."
   ↳ > **Dorival Sena:** "If you set the rate yourselves, we have no agreement with the crews. They want their signatures on paper before they count on it."
   ↳ > **Lucia Brandt:** "I can take a rate and a bus schedule to the operators now. An agreement with the crews takes another negotiation."
4. **"Here's what I can do now."** `→ decide`

## decide

1. **"Temporary housing, a bus service and a clinic on the slopes, starting this month."** `[cost: 20 FC]` `[health +4 @ ibicui]` `[household +4 @ ibicui]` `[unions opinion +2]` `[marco loyalty +1]` `[fontes loyalty -1]` `[cp opinion -1]` `[flag: strike_palliatives = housing]`
   ↳ > **Dorival Sena:** "I'll give the shift delegates the start date when the offices have it. A room, a late bus and a clinic would help while we try to get a wage agreement."
2. **"Free meals through community kitchens like this one, paid by the state."** `[cost: 10 FC]` `[marco loyalty +2]` `[unions opinion +1]` `[cp opinion -1]` `[flag: strike_palliatives = meals]`
   ↳ > **Marco Prestes:** "Tell me how many you can cover and for how long. I can work out what to order once I have that."
3. **"I'll ask Justice to open wage talks for the port immediately."** `[cost: 1 PT]` `[salgado loyalty +1]` `[unions opinion +1]` `[business opinion -1]` `[flag: port_talks = true]`
   ↳ > **Dorival Sena:** "I'll take an invitation to the shift delegates. They'll want to know who can sign for the operators and when we can have them in the room."
4. **"Let the operators pay. The floor and the bus, for five more years of the concession."** `[unions opinion_rv -1]` `[business opinion_rv +2]` `[cp opinion_rv +1]` `[marco loyalty -1]` `[-1 ECON]` `[flag: port_settlement = wage_floor]` `[flag: port_concession_extension = true]`
   ↳ > **Lucia Brandt:** "I'll have the operators put the floor on this month's payroll and send the concession papers to Planning. The bus goes on the shift rota."
   ↳ > **Marco Prestes:** "They'll take the pay. They'll still ask how long the bus will run and whom they can hold to it."
5. **"The government can't buy every strike off. I'll do what's in the budget."** `[marco loyalty -1]` `[unions opinion -1]` `[fontes loyalty +1]` `[cp opinion +1]` `[business opinion +1]` `[-1 WELF]` `[flag: marco_stance = refused]` `[flag: path_harden += 1]`
   ↳ > **Marco Prestes:** "Then you'll see them on the news."

## close

1. **Serve breakfast for an hour** `[flag: seen_marco = true]`
   ↳ You stand behind the counter with Marco and hand out bread and coffee. Several people take photographs. Most of them just say good morning.

→ END
