---
id: household-third-year
title: The Kitchen Light
kind: personal
location: capital
token: personal
required: false
when: "turn == 3"
background: residence-night
chapter: 6
turn: 3
follows: personal-amanda-crossroads   # the household voice: home from Amanda's office the same night. When that meeting is not held (Celia's funeral), an optional stop at the residence
---

⚙️ The household voice, third moment (`household_1`, a placeholder; see `household-first-morning`). The end of the third year, the night of Amanda's notebooks. This is the main place where the player SEES living conditions: every line reads the real state of the country and no flag of its own. Free to watch: no cost, no effect, no flag.
⚙️ The port, as corrected on 3 December (labour specialist). An unresolved strike is a port at half capacity, as the crisis scene says, never a stopped port; after "the port is open and it stays open" (`port_settlement == 'held_out'`) nothing is stopped and nothing was signed. A strike that has fired and that Lara has not yet met (`crisis_strikes` without `seen_crisis_strikes`: it can be the same turn) is a walk-out under way. "On the register" needs the compact registered with the port in its text (`labor_compact` and `port_settlement == 'compact'`): the compact registered at the pay register alone covers Ibicuí's public contractors, not the port. The days without pay are said only after the strike scene was played, and a strike broken by force has its own line.
⚙️ The night of Celia's funeral (personal-arc specialist, 3 December). When Celia has died (`celia_died`: the farewell is this same turn and Amanda's meeting is not held) the scene is the candle and nothing else: she says why she lit it, Lara answers in one of two ways, and it ends. The chat about the port, the rent and the south is not offered on that night.
⚙️ What each variant must bring out. Home (her mother and the girl) reads the services as funded and as paid for (`budget.health`, `budget.education`, `control.*`): a state that expanded them and kept them free hears clearly better news than a middle-road one, and it is specific (a doctor every day, the medicine in the cupboard, a place at the technical school); a charge is "better, and it costs"; users paying is a good clinic her mother cannot use; cuts are heard as cuts. Her brother reads the port and Ibicuí's economy (`output@ibicui`, 850 and above is a boom at this date; the measured market line stands at 870, the middle at 790, the state line at 720): a market boom is its own kind of good news, work every day and a stall of their own, with its own costs (the rent; the gate run by a contractor while the port authority is in private hands, `control.port_authority == 'private'`); the registered compact is a steady wage in a port that is not booming, a signed settlement (`port_settlement`) a day's pay he knows in advance; an unresolved strike is a port at half capacity and a house on short pay; a walk-out Lara has not yet met is said as that. Her cousin reads Mognagna (`col@mognagna`: 52 and above is a different life from the 40 Lara inherited, 45 to 52 some better, under 41 worse) and the Mognagna water system if it runs (`project.3`). The way home reads order: an attempt at the palace (`done.term-palace-incident`), the war on the river (`cartel_war`), the cartels' order (`cartel_dominance`), or low order in Mognagna, the state at the capital's edge (`stability@mognagna` under 60): security collapse is heard as fear, in small things (she no longer walks from the stop).

⚙️ For the prose: change the words between the quotation marks and leave each `[if: …]` gate as it is. Inside a topic the gates are complementary, so exactly one line speaks for the clinic, one for the school, one for the port, one for the south, one for the way home and one face on the last night; lines that share a gate are spoken together. The tests (`tests/routes/household.test.ts`) quote a few words of each variant and will name the line when it is reworded.

## opening

The kitchen light is on when you come in. The housekeeper is ironing a tablecloth for the last dinner of the year, with the radio low.

> `[if: flag.celia_died]` **The housekeeper:** "I lit a candle for your mother, Madam President. Mine asked me to. I hope you don't mind it."

> `[if: !flag.celia_died]` **The housekeeper:** "You're late again, Madam President. I kept the soup warm."

1. **Sit down while she finishes.** `[show if: !flag.celia_died]` `→ talk`
2. **"Goodnight. Don't stay for me."** `[show if: !flag.celia_died]`
   ↳ She says she is nearly done, and turns the radio down further.
3. **"I don't mind it. Thank your mother for me."** `[show if: flag.celia_died]`
   ↳ She nods, and moves the candle to the windowsill where it will not be in your way.
4. **Stand by the candle for a minute before you go up.** `[show if: flag.celia_died]`
   ↳ She turns the radio off and goes on ironing without a word until you leave.

→ END

## talk | Three Years

She folds the cloth in four and puts the iron on its stand.

1. **"How are things at home?"** `[once]` `→ home`
2. **"Is there work, for your family?"** `[once]` `→ brother`
3. **"What do you hear from the south?"** `[once]` `→ cousin`
4. **"Do you still take the late bus?"** `[once]` `→ road`
5. **"Goodnight."** `→ leave`

## home

> `[if: flag.budget.health == 'high' && flag.control.health != 'mixed' && flag.control.health != 'private']` **The housekeeper:** "My mother doesn't get up in the dark any more. There is a doctor at the clinic every day, and the medicine is in the cupboard when he writes it. She told the nurse who I work for. The nurse said everybody on the street says that now."

> `[if: flag.budget.health == 'regular' && flag.control.health != 'mixed' && flag.control.health != 'private']` **The housekeeper:** "The clinic is better than it was. There are two rooms and a nurse who knows my mother's name. The medicine she still buys, most months."

> `[if: flag.budget.health != 'cut' && flag.budget.health != 'regular' && flag.budget.health != 'high' && flag.control.health != 'mixed' && flag.control.health != 'private']` **The housekeeper:** "The clinic is as it was when you came. My mother leaves before it's light. She has stopped asking me whether it will change."

> `[if: flag.budget.health != 'cut' && flag.control.health == 'mixed']` **The housekeeper:** "The clinic is better, and it costs. My mother goes when it hurts and not before. I pay the charge and tell her it's free for people her age."

> `[if: flag.budget.health != 'cut' && flag.control.health == 'private']` **The housekeeper:** "The clinic is the best it has ever been, they say. New paint, a machine for the heart. My mother has been inside it once this year, when my brother had the money."

> `[if: flag.budget.health == 'cut']` **The housekeeper:** "The clinic opens three days a week now. On the others there is a paper on the door. My mother was turned away twice in the winter."

> `[if: flag.budget.education == 'high' && flag.control.education != 'mixed' && flag.control.education != 'private']` **The housekeeper:** "And my sister's girl has a place at the technical school for next year. They gave it to her on her marks. Nobody in our family has had one."

> `[if: flag.budget.education == 'regular' && flag.control.education != 'mixed' && flag.control.education != 'private']` **The housekeeper:** "And my sister's girl finishes this year with all her teachers. She wants to go on. We're looking at what that costs."

> `[if: flag.budget.education != 'cut' && flag.budget.education != 'regular' && flag.budget.education != 'high' && flag.control.education != 'mixed' && flag.control.education != 'private']` **The housekeeper:** "And my sister's girl finishes school this year. Half her class left before she did."

> `[if: flag.budget.education != 'cut' && flag.control.education == 'mixed']` **The housekeeper:** "And my sister's girl is in the years with the fee now. My sister pays it. She doesn't complain in front of the girl."

> `[if: flag.budget.education != 'cut' && flag.control.education == 'private']` **The housekeeper:** "And my sister's girl is still at school because my sister works nights. Two of her friends are not."

> `[if: flag.budget.education == 'cut']` **The housekeeper:** "And my sister's girl's school lost its last two years. She takes two buses to another one."


→ talk

## brother

> `[if: flag.crisis_strikes && !flag.seen_crisis_strikes]` **The housekeeper:** "My brother is at the port in Katanaí. They walked out this month. He is at the gate with his section. My mother keeps the radio on all day and says she isn't listening."

> `[if: !(flag.crisis_strikes && !flag.seen_crisis_strikes) && flag.strike_unresolved && flag.port_settlement != 'held_out']` **The housekeeper:** "My brother is at the port in Katanaí, and the port is still working at half. His section is out. He has had no full week's pay since it began. He has started to say things about the government at my mother's table, and then he remembers where I work."

> `[if: !(flag.crisis_strikes && !flag.seen_crisis_strikes) && !(flag.strike_unresolved && flag.port_settlement != 'held_out') && output@ibicui >= 850]` **The housekeeper:** "My brother works every day at the port, and nights when he wants them. There are more ships than men. He has bought a motorbike, and his wife has a stall by the gate that sells lunch to the others."

> `[if: !(flag.crisis_strikes && !flag.seen_crisis_strikes) && !(flag.strike_unresolved && flag.port_settlement != 'held_out') && output@ibicui >= 850]` **The housekeeper:** "The rent went up twice this year. He says he earns more than he ever did and it goes out by the same door."

> `[if: !(flag.crisis_strikes && !flag.seen_crisis_strikes) && !(flag.strike_unresolved && flag.port_settlement != 'held_out') && output@ibicui >= 850 && flag.control.port_authority == 'private']` **The housekeeper:** "The gate isn't the port's any more. A contractor picks the men. My brother is picked because he is quick. He says the slow ones are not."

> `[if: !(flag.crisis_strikes && !flag.seen_crisis_strikes) && !(flag.strike_unresolved && flag.port_settlement != 'held_out') && output@ibicui < 850 && flag.labor_compact && flag.port_settlement == 'compact']` **The housekeeper:** "My brother is on the register at the port. The same pay every week, rain or no ship. It isn't much more than before. He says the difference is that he can promise his wife a number."

> `[if: !(flag.crisis_strikes && !flag.seen_crisis_strikes) && !(flag.strike_unresolved && flag.port_settlement != 'held_out') && output@ibicui < 850 && (flag.port_settlement == 'strike_deal' || flag.port_settlement == 'indexed' || flag.port_settlement == 'sectoral')]` **The housekeeper:** "My brother's pay is written in the port's agreement now. He is still picked at the gate each morning, but he knows what the day is worth before he goes."

> `[if: !(flag.crisis_strikes && !flag.seen_crisis_strikes) && !(flag.strike_unresolved && flag.port_settlement != 'held_out') && output@ibicui < 850 && !(flag.labor_compact && flag.port_settlement == 'compact') && !(flag.port_settlement == 'strike_deal' || flag.port_settlement == 'indexed' || flag.port_settlement == 'sectoral') && output@ibicui >= 760]` **The housekeeper:** "My brother gets more days at the port than last year. There are more ships. He is still picked at the gate, but most mornings he is picked."

> `[if: !(flag.crisis_strikes && !flag.seen_crisis_strikes) && !(flag.strike_unresolved && flag.port_settlement != 'held_out') && output@ibicui < 850 && !(flag.labor_compact && flag.port_settlement == 'compact') && !(flag.port_settlement == 'strike_deal' || flag.port_settlement == 'indexed' || flag.port_settlement == 'sectoral') && output@ibicui < 760]` **The housekeeper:** "Some days. My brother goes to the port gate, as he did when you came."

> `[if: flag.project.4 == 'operating' && flag.control.project1 == 'state' && flag.project1_awarded == 4 && !(flag.crisis_strikes && !flag.seen_crisis_strikes) && !(flag.strike_unresolved && flag.port_settlement != 'held_out')]` **The housekeeper:** "His eldest went to the railway. The state company took him on, with a uniform and a contract. My brother pretends it's nothing."

→ talk

## cousin

> `[if: flag.project.3 == 'operating']` **The housekeeper:** "There is water in the pipe in my cousin's town. She sent me a photograph of the tap running."

> `[if: col@mognagna >= 52]` **The housekeeper:** "My cousin says the south is another place. The health post is open every day, the children eat at the school, and the assistance comes on the same date each month. Her eldest came back from Katanaí because there was work mending the road."

> `[if: col@mognagna >= 45 && col@mognagna < 52]` **The housekeeper:** "A little better, in the south. The health post comes more often than it did. My cousin still buys water from the truck in the dry months, but she has stopped selling the goats to do it."

> `[if: col@mognagna >= 41 && col@mognagna < 45]` **The housekeeper:** "The same, in the south. My cousin says the dry country doesn't read the newspapers."

> `[if: col@mognagna < 41]` **The housekeeper:** "Worse, in the south. My cousin pays for the health post and for the water, and the price of both went up. Her two older ones are in Katanaí for good. They send money, and that is what she lives on."


→ talk

## road

> `[if: done.term-palace-incident]` **The housekeeper:** "They changed the gate lists after what happened at the palace. The guards look in my bag every night now. I don't mind it. My mother minds it. She wants me to find a house where nobody shoots at anyone."

> `[if: !done.term-palace-incident && flag.cartel_war == true]` **The housekeeper:** "The bus was stopped twice last week, by soldiers. They looked in the bags. A neighbour's boy was called up for the river and she hasn't had a letter. People close their shutters at eight."

> `[if: !done.term-palace-incident && flag.cartel_war != true && flag.cartel_dominance]` **The housekeeper:** "Here, yes. But my cousin's husband takes the boat upriver for his work, and he says the men at the landings aren't police. They are polite and they write his name down. He pays what they ask."

> `[if: !done.term-palace-incident && flag.cartel_war != true && !flag.cartel_dominance && stability@mognagna < 60]` **The housekeeper:** "I don't walk from the stop any more. My brother's boy meets me with the motorbike. There were three robberies on our road since the winter and nobody came for any of them."

> `[if: !done.term-palace-incident && flag.cartel_war != true && !flag.cartel_dominance && stability@mognagna >= 60]` **The housekeeper:** "The same bus. The driver waits until I'm through my gate. He has done it for years."


→ talk

## leave

She unplugs the iron and winds the cord.

> **The housekeeper:** "Three years, Madam President. I counted this morning. I've kept this house for people I was glad to see leave. I won't be glad when it's you."

1. **"Thank you."**
2. **"Goodnight. Take the soup home to your mother."**
   ↳ She says her mother will ask whose pot it is, and that she'll enjoy answering.

→ END
