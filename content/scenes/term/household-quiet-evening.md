---
id: household-quiet-evening
title: The Pantry Key
kind: personal
location: capital
token: personal
required: false
when: "turn == 3 && done.p3-year-end"
background: residence-night
chapter: 4
turn: 3
follows: p3-year-end   # the household voice: the same evening at the residence, after Amanda has gone
supportingPortraits: [household_1]
openingCast: []
---

⚙️ The household voice, second moment (see `household-first-morning` for who she is; `household_1`, a placeholder). The end of the second year. The first decisions have reached her family: who pays at the clinic and the school and how much they were given (the first green case and the ministers' sittings of 2.3), the port (the warning of 3.1, the strike or its settlement, the port table of 4.2), the dry season of 3.2. Free to watch: no cost, no effect, no flag.
⚙️ The port, as corrected on 3 December (labour specialist). An unresolved strike is a port at half capacity, as the crisis scene says, never a stopped port; after "the port is open and it stays open" (`port_settlement == 'held_out'`) nothing is stopped and nothing was signed. A strike that has fired and that Lara has not yet met (`crisis_strikes` without `seen_crisis_strikes`: it can be the same turn) is a walk-out under way. "On the register" needs the compact registered with the port in its text (`labor_compact` and `port_settlement == 'compact'`): the compact registered at the pay register alone covers Ibicuí's public contractors, not the port. The days without pay are said only after the strike scene was played, and a strike broken by force has its own line.
⚙️ What each variant must bring out. Her mother's clinic reads `budget.health` and `control.health`: free and funded is plainly better news (a second room, home by lunch; on an expanded total a doctor every day); a charge at the door is a shorter queue because some people stopped coming; patients paying is her brother's money; a cut is the queue at four in the morning; the inherited total is the same queue. The girl's school reads `budget.education` and `control.education` the same way. Her brother reads the port: a walk-out under way, a port at half capacity (`strike_unresolved`), a port held open with nothing signed (`held_out`), the compact registered with the port in it, the port's delegates in the compact talks, a signed settlement (`port_settlement`), the operators' wage floor, or nothing; one more line once the strike has been met (`seen_crisis_strikes`), by how it ended. Her cousin reads living conditions in Mognagna as they really stand (`col@mognagna`: 46 and above is clearly better than the 40 Lara inherited, 37 and below is worse) and the answer given in the dry season (`famine_relief`). A state-led government hears three or four good things here; a middle-road one hears one or two with a price on them; a market one hears that people are paying.

⚙️ For the prose: change the words between the quotation marks and leave each `[if: …]` gate as it is. Inside a topic the gates are complementary, so exactly one line speaks for the clinic, one for the school, one for the port, one for the south, one for the way home and one face on the last night; lines that share a gate are spoken together. The tests (`tests/routes/household.test.ts`) quote a few words of each variant and will name the line when it is reworded.

## opening

After Amanda leaves, you find Irene Mourão locking the pantry for the holiday. Her coat is on, and a paper bag of oranges sits on the kitchen table. She puts the pantry key back on its hook and tells you the oranges are for her mother. `[room: household_1]`

> **Irene Mourão:** "I've left supper under the cloth, Madam President. The cook is back on the second."

> `[if: flag.household_asked]` **Irene Mourão:** "You asked me about home, the first morning. Some of it has changed."

1. **"Sit a minute before your bus."** `→ news`
2. **"Happy new year. Go home to your mother."**
   ↳ She thanks you and goes back for the paper bag before heading out to the bus.

→ END

## news | Before the Bus

She sits on the edge of the chair and keeps the oranges on her knees. One has worked its way through the paper, and she folds the corner under it.

1. **"How is your mother?"** `[once]` `→ mother`
2. **"Did the girl get her teacher?"** `[show if: flag.household_asked]` `[once]` `→ girl`
3. **"Is anyone in your family at school?"** `[show if: !flag.household_asked]` `[once]` `→ girl`
4. **"Does your family have work?"** `[once]` `→ brother`
5. **"What do you hear from outside the capital?"** `[once]` `→ cousin`
6. **"Don't miss your bus."** `→ leave`

## mother

> `[if: flag.budget.health == 'high' && flag.control.health != 'mixed' && flag.control.health != 'private']` **Irene Mourão:** "There is a doctor at the clinic every day now. They opened a second room. She was seen the same morning and came home with the medicine in her hand. It was included in the visit."

> `[if: flag.budget.health == 'regular' && flag.control.health != 'mixed' && flag.control.health != 'private']` **Irene Mourão:** "They opened a second room at the clinic. She still goes early, out of habit, but she got her number at seven and was home for lunch. She says the nurse has time to look at her now."

> `[if: flag.budget.health != 'cut' && flag.budget.health != 'regular' && flag.budget.health != 'high' && flag.control.health != 'mixed' && flag.control.health != 'private']` **Irene Mourão:** "The same. She leaves before it's light to get a number at the clinic. Some days the numbers run out."

> `[if: flag.budget.health != 'cut' && flag.control.health == 'mixed']` **Irene Mourão:** "There is a charge at the clinic door now. The queue is shorter. My mother says some of the people who used to stand with her have stopped going."

> `[if: flag.budget.health != 'cut' && flag.control.health == 'private']` **Irene Mourão:** "The clinic takes a card now, from the insurer. She has no card. My brother pays for the visit when the port has paid him."

> `[if: flag.budget.health == 'cut']` **Irene Mourão:** "They closed the clinic's afternoon shift. She goes at four in the morning now, and I go with her when I'm not here, because of the dark."

> `[if: flag.initiative.transfers]` **Irene Mourão:** "And the assistance comes on the first of the month. She puts it in the tin and tells nobody how much."

→ news

## girl

> `[if: flag.budget.education == 'high' && flag.control.education != 'mixed' && flag.control.education != 'private']` **Irene Mourão:** "My sister's girl has a mathematics teacher, and a second one for the afternoons. They gave her the books. She wants to be an engineer this month. Last month it was a judge."

> `[if: flag.budget.education == 'regular' && flag.control.education != 'mixed' && flag.control.education != 'private']` **Irene Mourão:** "My sister's girl has a mathematics teacher again. He came in March and he has stayed. She called me on Sunday to ask if I remembered how to divide fractions. I had to get the girl to show me."

> `[if: flag.budget.education != 'cut' && flag.budget.education != 'regular' && flag.budget.education != 'high' && flag.control.education != 'mixed' && flag.control.education != 'private']` **Irene Mourão:** "My niece's school still hasn't got a maths teacher of its own. They borrow one from across the road. In between visits she helps the little ones with their sums."

> `[if: flag.budget.education != 'cut' && flag.control.education == 'mixed']` **Irene Mourão:** "The school asks a fee for the later years now. My sister is putting money by for it. Her girl has two years before it comes, and she counts them."

> `[if: flag.budget.education != 'cut' && flag.control.education == 'private']` **Irene Mourão:** "My sister pays the school every month now. She took a second job cleaning offices at night. Her girl brings her books over to our house on those evenings."

> `[if: flag.budget.education == 'cut']` **Irene Mourão:** "They put two classes in one room at my niece's school. Sixty children. She sits at the front so she can hear."


→ news

## brother

> `[if: flag.crisis_strikes && !flag.seen_crisis_strikes]` **Irene Mourão:** "My brother is at the port in Katanaí. They walked out this week. He is at the gate with his section. My mother keeps the radio on and says she isn't listening."

> `[if: !(flag.crisis_strikes && !flag.seen_crisis_strikes) && flag.strike_unresolved && flag.port_settlement != 'held_out']` **Irene Mourão:** "My brother is at the port in Katanaí, and the port is working at half. His section is still out, so he has had no full week's pay since it began. My mother sends him what she can. He says nobody has come to talk to them."

> `[if: !(flag.crisis_strikes && !flag.seen_crisis_strikes) && !(flag.strike_unresolved && flag.port_settlement != 'held_out') && flag.port_settlement == 'held_out']` **Irene Mourão:** "Nothing was signed at the port, where my brother works. He is at the gate each morning for the same pay as before. He says the port is open, the way the radio says it."

> `[if: !(flag.crisis_strikes && !flag.seen_crisis_strikes) && !(flag.strike_unresolved && flag.port_settlement != 'held_out') && flag.labor_compact && flag.port_settlement == 'compact']` **Irene Mourão:** "My brother is on the register at the port now. He has a number and a rota, and he is paid for the day when the ship is late. He showed my mother the paper. She kept it."

> `[if: !(flag.crisis_strikes && !flag.seen_crisis_strikes) && !(flag.strike_unresolved && flag.port_settlement != 'held_out') && !flag.labor_compact && flag.port_settlement == 'compact']` **Irene Mourão:** "The men from my brother's port sit in the talks with the Confederation now. He is still picked at the gate each morning. He says at least somebody is writing it down."

> `[if: !(flag.crisis_strikes && !flag.seen_crisis_strikes) && !(flag.strike_unresolved && flag.port_settlement != 'held_out') && (flag.port_settlement == 'strike_deal' || flag.port_settlement == 'indexed' || flag.port_settlement == 'sectoral')]` **Irene Mourão:** "They signed at the port, where my brother works. His day's pay is written in the agreement now. He is still picked at the gate each morning, but he knows what he'll get if he is."

> `[if: !(flag.crisis_strikes && !flag.seen_crisis_strikes) && !(flag.strike_unresolved && flag.port_settlement != 'held_out') && flag.port_settlement == 'wage_floor']` **Irene Mourão:** "There's a minimum wage at the port now. My brother gets a bit more, though he says the foreman grumbles every payday. He wonders how long it'll last."

> `[if: !(flag.crisis_strikes && !flag.seen_crisis_strikes) && !(flag.strike_unresolved && flag.port_settlement != 'held_out') && flag.port_settlement != 'held_out' && flag.port_settlement != 'compact' && !(flag.port_settlement == 'strike_deal' || flag.port_settlement == 'indexed' || flag.port_settlement == 'sectoral') && flag.port_settlement != 'wage_floor']` **Irene Mourão:** "My brother goes to the port gate every morning and is picked or isn't. The same as before."

> `[if: flag.seen_crisis_strikes && !(flag.crisis_strikes && !flag.seen_crisis_strikes) && !(flag.strike_unresolved && flag.port_settlement != 'held_out') && flag.strike_outcome != 3 && flag.port_settlement != 'held_out']` **Irene Mourão:** "He was out for the strike, without a day's pay while it lasted. He says he doesn't regret it. His wife does the accounts, and she regrets it a little."

> `[if: flag.seen_crisis_strikes && flag.strike_outcome == 3]` **Irene Mourão:** "He was at the gate the morning the police reopened it. He was not one of the men they took. He went back that week, and he doesn't speak of it at my mother's table."

→ news

## cousin

> `[if: flag.famine_relief == 1]` **Irene Mourão:** "My cousin is in the dry country, in the south. In the dry months the trucks came, with water and food and seed. She said the men had lists and her name was on them."

> `[if: flag.famine_relief == 2]` **Irene Mourão:** "My cousin is in the dry country, in the south. In the dry months the army came with water and food. She said the soldiers were polite and left when the tank was empty."

> `[if: flag.famine_relief == 3]` **Irene Mourão:** "My cousin is in the dry country, in the south. In the dry months they were told to ask the state government. She asked. She sold the goats in the end."

> `[if: col@mognagna >= 46]` **Irene Mourão:** "It's better in the south than it was. There's a health post in my cousin's town on market days, and the children eat at the school. She has stopped talking about coming to the city."

> `[if: col@mognagna > 37 && col@mognagna < 46]` **Irene Mourão:** "It's much the same in the south. My cousin buys her water from the truck. She asks me what things cost in the capital, and then she doesn't come."

> `[if: col@mognagna <= 37]` **Irene Mourão:** "It's harder in the south than it was. The fare to the health post went up, and the water truck costs more. My cousin has sent her two older ones to her sister in Katanaí."


→ news

## leave

She stands and takes up the oranges.

> **Irene Mourão:** "My mother asks about you every night. I tell her you eat, and she doesn't believe me."

1. **"Tell her I said happy new year."**
   ↳ > **Irene Mourão:** "She'll tell the whole street."
2. **Walk her to the kitchen door.**

→ END
