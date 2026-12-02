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
---

⚙️ The household voice, second moment (see `household-first-morning` for who she is; `household_1`, a placeholder). The end of the second year. The first decisions have reached her family: who pays at the clinic and the school and how much they were given (the first green case and the ministers' sittings of 2.3), the port (the warning of 3.1, the strike or its settlement, the port table of 4.2), the dry season of 3.2. Free to watch: no cost, no effect, no flag.
⚙️ What each variant must bring out. Her mother's clinic reads `budget.health` and `control.health`: free and funded is plainly better news (a second room, home by lunch; on an expanded total a doctor every day); a charge at the door is a shorter queue because some people stopped coming; patients paying is her brother's money; a cut is the queue at four in the morning; the inherited total is the same queue. The girl's school reads `budget.education` and `control.education` the same way. Her brother reads the port: `strike_unresolved`, the registered compact (`labor_compact`), a signed settlement (`port_settlement`), the operators' wage floor, or nothing; one more line if the strike happened (`crisis_strikes`). Her cousin reads living conditions in Mognagna as they really stand (`col@mognagna`: 46 and above is clearly better than the 40 Lara inherited, 37 and below is worse) and the answer given in the dry season (`famine_relief`). A state-led government hears three or four good things here; a middle-road one hears one or two with a price on them; a market one hears that people are paying.

⚙️ For the prose: change the words between the quotation marks and leave each `[if: …]` gate as it is. Inside a topic the gates are complementary, so exactly one line speaks for the clinic, one for the school, one for the port, one for the south, one for the way home and one face on the last night; lines that share a gate are spoken together. The tests (`tests/routes/household.test.ts`) quote a few words of each variant and will name the line when it is reworded.

## opening

The house is quiet after Amanda leaves. In the kitchen the housekeeper is locking the pantry for the holiday. She has her coat on, and a bag of oranges on the table that she is taking to her mother.

> **The housekeeper:** "I've left supper under the cloth, Madam President. The cook is back on the second."

> `[if: done.household-first-morning]` **The housekeeper:** "You asked me about home, the first morning. Some of it has changed."

1. **"Sit a minute before your bus."** `→ news`
2. **"Happy new year. Go home to your mother."**
   ↳ She thanks you, and checks the stove twice on her way out.

→ END

## news | Before the Bus

She sits on the edge of the chair with the bag on her knees.

1. **"How is your mother?"** `[once]` `→ mother`
2. **"Did the girl get her teacher?"** `[show if: done.household-first-morning]` `[once]` `→ girl`
3. **"Is anyone in your family at school?"** `[show if: !done.household-first-morning]` `[once]` `→ girl`
4. **"Does your family have work?"** `[once]` `→ brother`
5. **"What do you hear from outside the capital?"** `[once]` `→ cousin`
6. **"Don't miss your bus."** `→ leave`

## mother

> `[if: flag.budget.health == 'high' && flag.control.health != 'mixed' && flag.control.health != 'private']` **The housekeeper:** "There is a doctor at the clinic every day now. They opened a second room and they don't run out of numbers. She was seen the same morning and she came home with the medicine in her hand. She didn't have to buy it."

> `[if: flag.budget.health == 'regular' && flag.control.health != 'mixed' && flag.control.health != 'private']` **The housekeeper:** "They opened a second room at the clinic. She still goes early, out of habit, but she got her number at seven and was home for lunch. She says the nurse has time to look at her now."

> `[if: flag.budget.health != 'cut' && flag.budget.health != 'regular' && flag.budget.health != 'high' && flag.control.health != 'mixed' && flag.control.health != 'private']` **The housekeeper:** "The same. She leaves before it's light to get a number at the clinic. Some days the numbers run out."

> `[if: flag.budget.health != 'cut' && flag.control.health == 'mixed']` **The housekeeper:** "There is a charge at the clinic door now. The queue is shorter. My mother says it's shorter because half the street stopped going."

> `[if: flag.budget.health != 'cut' && flag.control.health == 'private']` **The housekeeper:** "The clinic takes a card now, from the insurer. She has no card. My brother pays for the visit when the port has paid him."

> `[if: flag.budget.health == 'cut']` **The housekeeper:** "They closed the clinic's afternoon shift. She goes at four in the morning now, and I go with her when I'm not here, because of the dark."

> `[if: flag.initiative.transfers]` **The housekeeper:** "And the assistance comes on the first of the month. She puts it in the tin and tells nobody how much."

→ news

## girl

> `[if: flag.budget.education == 'high' && flag.control.education != 'mixed' && flag.control.education != 'private']` **The housekeeper:** "My sister's girl has a mathematics teacher, and a second one for the afternoons. They gave her the books. She wants to be an engineer this month. Last month it was a judge."

> `[if: flag.budget.education == 'regular' && flag.control.education != 'mixed' && flag.control.education != 'private']` **The housekeeper:** "My sister's girl has a mathematics teacher again. He came in March and he has stayed. She complains about the homework, so I know it's real."

> `[if: flag.budget.education != 'cut' && flag.budget.education != 'regular' && flag.budget.education != 'high' && flag.control.education != 'mixed' && flag.control.education != 'private']` **The housekeeper:** "My sister's girl still has no mathematics teacher. They share one with the school across the road. She teaches the younger ones what she remembers."

> `[if: flag.budget.education != 'cut' && flag.control.education == 'mixed']` **The housekeeper:** "The school asks a fee for the later years now. My sister is putting money by for it. Her girl has two years before it comes, and she counts them."

> `[if: flag.budget.education != 'cut' && flag.control.education == 'private']` **The housekeeper:** "My sister pays the school every month now. She took a second job for it, cleaning offices at night. Her girl knows what it costs and studies as if somebody were watching."

> `[if: flag.budget.education == 'cut']` **The housekeeper:** "They put two classes in one room at my sister's girl's school. Sixty children. She sits at the front so she can hear."


→ news

## brother

> `[if: flag.strike_unresolved]` **The housekeeper:** "My brother is at the port in Katanaí, and the port is still stopped. He has been home since the strike began. My mother sends him what she can. He says nobody has come to talk to them."

> `[if: !flag.strike_unresolved && flag.labor_compact]` **The housekeeper:** "My brother is on the register at the port now. He has a number and a rota, and he is paid for the day when the ship is late. He showed my mother the paper. She kept it."

> `[if: !flag.strike_unresolved && !flag.labor_compact && (flag.port_settlement == 'strike_deal' || flag.port_settlement == 'indexed' || flag.port_settlement == 'sectoral' || flag.port_settlement == 'compact')]` **The housekeeper:** "They signed at the port, where my brother works. His day's pay is written in the agreement now. He is still picked at the gate each morning, but he knows what he'll get if he is."

> `[if: !flag.strike_unresolved && !flag.labor_compact && flag.port_settlement == 'wage_floor']` **The housekeeper:** "The operators at my brother's port pay a floor now. It's more than it was. He says they pay it the way people pay a fine, and he doesn't know for how long."

> `[if: !flag.strike_unresolved && !flag.labor_compact && !(flag.port_settlement == 'strike_deal' || flag.port_settlement == 'indexed' || flag.port_settlement == 'sectoral' || flag.port_settlement == 'compact') && flag.port_settlement != 'wage_floor']` **The housekeeper:** "My brother goes to the port gate every morning and is picked or isn't. The same as before."

> `[if: flag.crisis_strikes && !flag.strike_unresolved]` **The housekeeper:** "He was out for the strike. Three weeks without a day's pay. He says he doesn't regret it. His wife does the accounts, and she regrets it a little."

→ news

## cousin

> `[if: flag.famine_relief == 1]` **The housekeeper:** "My cousin is in the dry country, in the south. In the dry months the trucks came, with water and food and seed. She said the men had lists and her name was on them."

> `[if: flag.famine_relief == 2]` **The housekeeper:** "My cousin is in the dry country, in the south. In the dry months the army came with water and food. She said the soldiers were polite and left when the tank was empty."

> `[if: flag.famine_relief == 3]` **The housekeeper:** "My cousin is in the dry country, in the south. In the dry months they were told to ask the state government. She asked. She sold the goats in the end."

> `[if: col@mognagna >= 46]` **The housekeeper:** "It's better in the south than it was. There's a health post in my cousin's town on market days, and the children eat at the school. She has stopped talking about coming to the city."

> `[if: col@mognagna > 37 && col@mognagna < 46]` **The housekeeper:** "It's much the same in the south. My cousin buys her water from the truck. She asks me what things cost in the capital, and then she doesn't come."

> `[if: col@mognagna <= 37]` **The housekeeper:** "It's harder in the south than it was. The health post asks for money now and the water truck costs more. My cousin has sent her two older ones to her sister in Katanaí."


→ news

## leave

She stands and takes up the oranges.

> **The housekeeper:** "My mother asks about you every night. I tell her you eat, and she doesn't believe me."

1. **"Tell her I said happy new year."**
   ↳ > **The housekeeper:** "She'll tell the whole street."
2. **Walk her to the kitchen door.**

→ END
