---
id: household-last-winter
title: The Market Bag
kind: personal
location: capital
token: personal
required: false
when: "turn == 2"
background: residence-garden
chapter: 7
turn: 2
follows: personal-amanda-office   # the household voice: the same afternoon. Where Amanda's office is not open to her any more, an optional stop at the residence
---

⚙️ The household voice, fourth moment (`household_1`, a placeholder; see `household-first-morning`). May of the last year, a Saturday: she comes back from the market by the garden door. Short. It is about the price of food and about what her street says of Lara. Free to watch: no cost, no effect, no flag.
⚙️ What each variant must bring out. The bag reads what really moves the price of food and what a household has to spend: the harvest sold abroad on reserved terms (`rail_export_order == 'reserved'` not released, or `export_agreement == 'concession'` not revised: the engine takes living conditions for it every turn), payments on the debt suspended or the country marked down in a debt crisis (`debt_default`, `debt_downgrade`: the debt meter, src/core/fiscal.ts), household transfers running (`initiative.transfers`), a boom in Ibicuí (`output@ibicui` 950 and above at this date: wages up, prices up, her mother's pension where it was), or nothing. The street reads how much the state really provides (`state_provision`, the same number the strike and the vigil read): at 3.5 and above, with Health and Education both funded and free at the door, her mother sends something for the President, because thanks from people who were given something is a gift and not a speech; from 1.5 it is thanks with a "but"; under that, on a market boom it is her brother who speaks well of Lara and her mother who does not; where a service was cut (`budget.health` or `budget.education` on 'cut') she no longer says where she works. One more line when people are afraid (the same test as the way home at 6.3). Two lines added on 3 December. Under a Health cut her mother's clinic and Celia's are the same story (personal-arc specialist): one line links the two mothers, by whether Celia is alive (`celia_died`); it is said without reproach, and the prose should leave the reproach to the player. And when an emergency order took the port authority back (`orders.port`, engineered crisis 1; state-economy specialist), her brother has rung from Katanaí to say whose gate it is now.

⚙️ For the prose: change the words between the quotation marks and leave each `[if: …]` gate as it is. Inside a topic the gates are complementary, so exactly one line speaks for the clinic, one for the school, one for the port, one for the south, one for the way home and one face on the last night; lines that share a gate are spoken together. The tests (`tests/routes/household.test.ts`) quote a few words of each variant and will name the line when it is reworded.

## opening

On Saturday Irene comes in by the garden door with the market bag over her arm. She sets it down carefully and holds the egg carton level while she lifts it out.

> **Irene Mourão:** "Don't get up, Madam President. I'm only putting these away."

1. **"What did you find at the market?"** `→ bag`
2. **Let her get on with it.**
   ↳ Irene counts the eggs into a bowl and takes the empty carton back to the door for next week.

→ END

## bag | Prices

She unfolds the receipt and runs a finger down it while she empties the bag.

> `[if: ((flag.rail_export_order == 'reserved' && flag.rail_export_review != 'released') || (flag.export_agreement == 'concession' && flag.export_terms != 'revised'))]` **Irene Mourão:** "Beans went up again. And flour. The man at the stall says the harvest goes to the port first now. He had one sack of beans open, where he usually has two. I asked him to weigh out what I'd bought last week and counted the change twice."

> `[if: !((flag.rail_export_order == 'reserved' && flag.rail_export_review != 'released') || (flag.export_agreement == 'concession' && flag.export_terms != 'revised')) && (flag.debt_default || flag.debt_downgrade)]` **Irene Mourão:** "Oil and soap went up after the trouble with the debt. The shop on our road has stopped giving credit. My mother used to settle up there when her pension came in. Now she takes her purse every time."

> `[if: !((flag.rail_export_order == 'reserved' && flag.rail_export_review != 'released') || (flag.export_agreement == 'concession' && flag.export_terms != 'revised')) && !(flag.debt_default || flag.debt_downgrade) && flag.initiative.transfers && output@ibicui < 950]` **Irene Mourão:** "About the same as last week. My mother buys the month's rice on the first, when the assistance comes. We used to buy it by the cup when the tin ran low. Now the stallholder puts her bag aside on the morning he opens the sack."

> `[if: !((flag.rail_export_order == 'reserved' && flag.rail_export_review != 'released') || (flag.export_agreement == 'concession' && flag.export_terms != 'revised')) && !(flag.debt_default || flag.debt_downgrade) && output@ibicui >= 950]` **Irene Mourão:** "My brother at the port says, 'Everybody has money, so everybody pays.' He still buys the better cut of meat on Fridays. My mother's pension didn't go up with his wages. When she wants meat she has to ask him to bring some."

> `[if: !((flag.rail_export_order == 'reserved' && flag.rail_export_review != 'released') || (flag.export_agreement == 'concession' && flag.export_terms != 'revised')) && !(flag.debt_default || flag.debt_downgrade) && !flag.initiative.transfers && output@ibicui < 950]` **Irene Mourão:** "About what it was. It's always a little more at the bottom of the receipt. I buy the same things and cross out one line if I haven't enough."

> `[if: flag.utility_sold]` **Irene Mourão:** "My mother circles the date on the light bill now. She learnt to do it when the new company's bills started. She asks me to look at it even before she's opened the envelope."

1. **"What do they say about me, at the market?"** `→ street`
2. **"Thank you. I'll leave you to it."** `→ END`

## street

She closes the cupboard before she answers.

> `[if: (flag.budget.health == 'cut' || flag.budget.education == 'cut')]` **Irene Mourão:** "I don't say where I work any more, Madam President. At the egg stall they used to ask what I was making for supper here. They started asking what to tell people who'd been sent home. I never had an answer they could use."

> `[if: flag.budget.health == 'cut' && flag.celia_died]` **Irene Mourão:** "My mother lit a candle for your mother herself. She says the two of them waited in the same queue, in two different towns. She wanted you to know she was thinking of her."

> `[if: flag.budget.health == 'cut' && !flag.celia_died]` **Irene Mourão:** "She asks after your mother. She says the two of them wait in the same queue, in two different towns. She wants to know how early people have to get there on your mother's hill."

> `[if: !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && (flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private')]` **Irene Mourão:** "My mother sent you this. Guava jam, from her own tree. She said to say it's for the doctor at the clinic, and that you'd know what she meant."

> `[if: !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && (flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private')]` **Irene Mourão:** "They say your name the way they say a neighbour's. The woman at the egg stall asked me if you were sleeping enough."

> `[if: !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && !(flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && flag.state_provision >= 1.5]` **Irene Mourão:** "They say you did some of it. Yesterday at the egg stall one woman had a number to ring for her daughter. The woman next to her took it down and asked whether anyone had answered yet."

> `[if: !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && !(flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && flag.state_provision < 1.5 && output@ibicui >= 950]` **Irene Mourão:** "My brother says you're the best thing that happened to the port. He says it loudly. My mother says the port isn't the country, and then they don't speak until supper."

> `[if: !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && !(flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && flag.state_provision < 1.5 && output@ibicui < 950]` **Irene Mourão:** "They say you're honest. They're still waiting, Madam President. They haven't stopped liking you."

> `[if: flag.orders.port && flag.control.port_authority == 'state']` **Irene Mourão:** "My brother rang from Katanaí. He says the port's own clerk reads the rota at the gate now. My brother knows him from before. He asked me to tell you he can go straight to the clerk when the hours are wrong."

> `[if: (done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60)]` **Irene Mourão:** "My mother asks if it's safe in this house. I tell her it's the safest house in the country. She still waits up for me if I have the late bus."

1. **"Thank your mother for me."** `[show if: !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && (flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private')]`
   ↳ She puts the jar on the shelf above the stove, where you will see it.
2. **"Thank you for telling me the truth."**
   ↳ > **Irene Mourão:** "You asked, Madam President. Most of them didn't."
3. **Help her put the rest away.**
   ↳ She lets you, and moves two things after you to where they go.

→ END
