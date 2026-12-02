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

The housekeeper comes in by the garden door with the market bag over her arm. It is Saturday, and the kitchen staff are off until the evening.

> **The housekeeper:** "Don't get up, Madam President. I'm only putting these away."

1. **"What did you find at the market?"** `→ bag`
2. **Let her get on with it.**
   ↳ She puts the bag on the table and starts with the eggs.

→ END

## bag | Prices

She takes things out one at a time and says what she paid for each without being asked.

> `[if: ((flag.rail_export_order == 'reserved' && flag.rail_export_review != 'released') || (flag.export_agreement == 'concession' && flag.export_terms != 'revised'))]` **The housekeeper:** "Beans went up again. And flour. The man at the stall says the harvest goes to the port first now and what's left comes to us. I don't know if that's true. I know what I paid."

> `[if: !((flag.rail_export_order == 'reserved' && flag.rail_export_review != 'released') || (flag.export_agreement == 'concession' && flag.export_terms != 'revised')) && (flag.debt_default || flag.debt_downgrade)]` **The housekeeper:** "Everything from outside costs more since the trouble with the banks. Oil, soap, the tinned things. The shop on our road has stopped giving credit to anyone."

> `[if: !((flag.rail_export_order == 'reserved' && flag.rail_export_review != 'released') || (flag.export_agreement == 'concession' && flag.export_terms != 'revised')) && !(flag.debt_default || flag.debt_downgrade) && flag.initiative.transfers && output@ibicui < 950]` **The housekeeper:** "About what it was. My mother buys the month's rice on the first, when the assistance comes, so the end of the month doesn't catch her. Half the street does it. The stall orders extra for that day."

> `[if: !((flag.rail_export_order == 'reserved' && flag.rail_export_review != 'released') || (flag.export_agreement == 'concession' && flag.export_terms != 'revised')) && !(flag.debt_default || flag.debt_downgrade) && output@ibicui >= 950]` **The housekeeper:** "More, all of it. Everybody has money, so everybody pays. My brother at the port laughs at the prices. My mother's pension didn't go up with his wages."

> `[if: !((flag.rail_export_order == 'reserved' && flag.rail_export_review != 'released') || (flag.export_agreement == 'concession' && flag.export_terms != 'revised')) && !(flag.debt_default || flag.debt_downgrade) && !flag.initiative.transfers && output@ibicui < 950]` **The housekeeper:** "About what it was, and a little more. It's always a little more."

> `[if: flag.utility_sold]` **The housekeeper:** "The light bill is what frightens people now. It comes from the new company, and it comes with a date."

1. **"What do they say about me, at the market?"** `→ street`
2. **"Thank you. I'll leave you to it."** `→ END`

## street

She closes the cupboard before she answers.

> `[if: (flag.budget.health == 'cut' || flag.budget.education == 'cut')]` **The housekeeper:** "I don't say where I work any more, Madam President. Not at the market. It's easier. My mother defends you, and then she comes home and asks me why they took it away."

> `[if: flag.budget.health == 'cut' && flag.celia_died]` **The housekeeper:** "She lit a candle for your mother herself, Madam President. She says the two of them waited in the same queue, in two different towns. She doesn't say it against you."

> `[if: flag.budget.health == 'cut' && !flag.celia_died]` **The housekeeper:** "She asks after your mother. She says the two of them wait in the same queue, in two different towns, and that yours must tell you the same things she tells me."

> `[if: !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && (flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private')]` **The housekeeper:** "My mother sent you this. Guava jam, from her own tree. She said to say it's for the doctor at the clinic, and that you'd know what she meant."

> `[if: !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && (flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private')]` **The housekeeper:** "They say your name the way they say a neighbour's. The woman at the egg stall asked me if you were sleeping enough."

> `[if: !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && !(flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && flag.state_provision >= 1.5]` **The housekeeper:** "They say you did some of it. The clinic, a little. The school, a little. Then somebody says what it costs now, and they start again. But they say your name kindly."

> `[if: !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && !(flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && flag.state_provision < 1.5 && output@ibicui >= 950]` **The housekeeper:** "My brother says you're the best thing that happened to the port. He says it loudly. My mother says the port isn't the country, and then they don't speak until supper."

> `[if: !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && !(flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && flag.state_provision < 1.5 && output@ibicui < 950]` **The housekeeper:** "They say you're honest. They're still waiting, Madam President. They haven't stopped liking you."

> `[if: flag.orders.port && flag.control.port_authority == 'state']` **The housekeeper:** "My brother rang from Katanaí the night of your order. The contractor's man is gone from the gate, and the port's own clerk reads the rota. He wanted me to tell you before the newspapers did."

> `[if: (done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60)]` **The housekeeper:** "And they ask me if it's safe here, in this house. I tell them it's the safest house in the country. I'd like that to be true."

1. **"Thank your mother for me."** `[show if: !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && (flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private')]`
   ↳ She puts the jar on the shelf above the stove, where you will see it.
2. **"Thank you for telling me the truth."**
   ↳ > **The housekeeper:** "You asked, Madam President. Most of them didn't."
3. **Help her put the rest away.**
   ↳ She lets you, and moves two things after you to where they go.

→ END
