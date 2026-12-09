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
follows: personal-amanda-crossroads   # an optional stop at the residence on the bereavement route
supportingPortraits: [household_1]
openingCast: []
---

⚙️ The household voice, third moment (`household_1`, a placeholder; see `household-first-morning`). The end of the third year, the night of Amanda's notebooks. This is the main place where the player SEES living conditions: every line reads the real state of the country and no flag of its own. Free to watch: no cost, no effect, no flag.
⚙️ The port, as corrected on 3 December (labour specialist). An unresolved strike is a port at half capacity, as the crisis scene says, never a stopped port; after "the port is open and it stays open" (`port_settlement == 'held_out'`) nothing is stopped and nothing was signed. A strike that has fired and that Lara has not yet met (`crisis_strikes` without `seen_crisis_strikes`: it can be the same turn) is a walk-out under way. "On the register" needs the compact registered with the port in its text (`labor_compact` and `port_settlement == 'compact'`): the compact registered at the pay register alone covers Ibicuí's public contractors, not the port. The days without pay are said only after the strike scene was played, and a strike broken by force has its own line.
⚙️ On the bereavement route the candle is in December, after the September funeral. Irene gives Lara space to answer or pause. The other topics are closed.
⚙️ What each variant must bring out. Home (her mother and the girl) reads the services as funded and as paid for (`budget.health`, `budget.education`, `control.*`): a state that expanded them and kept them free hears clearly better news than a middle-road one, and it is specific (a doctor every day, the medicine in the cupboard, a place at the technical school); a charge is "better, and it costs"; users paying is a good clinic her mother cannot use; cuts are heard as cuts. Her brother reads the port and Ibicuí's economy (`output@ibicui`, 850 and above is a boom at this date; the measured market line stands at 870, the middle at 790, the state line at 720): a market boom is its own kind of good news, work every day and a stall of their own, with its own costs (the rent; the gate run by a contractor while the port authority is in private hands, `control.port_authority == 'private'`); the registered compact is a steady wage in a port that is not booming, a signed settlement (`port_settlement`) a day's pay he knows in advance; an unresolved strike is a port at half capacity and a house on short pay; a walk-out Lara has not yet met is said as that. Her cousin reads Mognagna (`col@mognagna`: 52 and above is a different life from the 40 Lara inherited, 45 to 52 some better, under 41 worse) and the Mognagna water system if it runs (`project.3`). The way home reads order: an attempt at the palace (`done.term-palace-incident`), the war on the river (`cartel_war`), the cartels' order (`cartel_dominance`), or low order in Mognagna, the state at the capital's edge (`stability@mognagna` under 60): security collapse is heard as fear, in small things (she no longer walks from the stop).

⚙️ For the prose: change the words between the quotation marks and leave each `[if: …]` gate as it is. Inside a topic the gates are complementary, so exactly one line speaks for the clinic, one for the school, one for the port, one for the south, one for the way home and one face on the last night; lines that share a gate are spoken together. The tests (`tests/routes/household.test.ts`) quote a few words of each variant and will name the line when it is reworded.

## opening

The kitchen light is on when you come in. Irene is ironing a tablecloth, with the radio low. `[room: household_1]`

> `[if: flag.celia_died]` **Irene Mourão:** "I lit a candle for your mother, Madam President. Mine asked me to when I mentioned your father's house. I can put it by the window if you'd like to go straight up."

> `[if: !flag.celia_died]` **Irene Mourão:** "You're late again, Madam President. I kept the soup warm."

1. **Sit down while she finishes.** `[show if: !flag.celia_died]` `→ talk`
2. **"Goodnight. Don't stay for me."** `[show if: !flag.celia_died]`
   ↳ She says she is nearly done, and turns the radio down further.
3. **"I don't mind it. Thank your mother for me."** `[show if: flag.celia_died]`
   ↳ Irene sets the saucer on the windowsill and goes back to the tablecloth.
4. **Stand by the candle for a minute before you go up.** `[show if: flag.celia_died]`
   ↳ Irene turns the radio down and leaves you room at the table. When you go, she is still folding the cloth.

→ END

## talk | Three Years

She folds the cloth in four and puts the iron on its stand.

1. **"How are things at home?"** `[once]` `→ home`
2. **"Is there work for your family these days?"** `[once]` `→ brother`
3. **"What do you hear from the south?"** `[once]` `→ cousin`
4. **"Do you still take the late bus?"** `[once]` `→ road`
5. **"Goodnight."** `→ leave`

## home

> `[if: flag.budget.health == 'high' && flag.control.health != 'mixed' && flag.control.health != 'private']` **Irene Mourão:** "My mother doesn't get up in the dark any more. The clinic has a doctor every day. She can take her time over breakfast and still come back with the medicine before I leave for work."

> `[if: flag.budget.health == 'regular' && flag.control.health != 'mixed' && flag.control.health != 'private']` **Irene Mourão:** "The clinic has a second room now. The nurse knows my mother's name. She writes down everything they've run out of so Mum can take the list to the pharmacy."

> `[if: flag.budget.health != 'cut' && flag.budget.health != 'regular' && flag.budget.health != 'high' && flag.control.health != 'mixed' && flag.control.health != 'private']` **Irene Mourão:** "The clinic is as it was when you came. My mother leaves before it's light. She has stopped asking me whether it will change."

> `[if: flag.budget.health != 'cut' && flag.control.health == 'mixed']` **Irene Mourão:** "The clinic is better, and it costs. My mother was going to wait another week. I put the charge in the purse she takes for the bus."

> `[if: flag.budget.health != 'cut' && flag.control.health == 'private']` **Irene Mourão:** "The clinic is the best it has ever been, they say. New paint, a machine for the heart. My mother has been inside it once this year, when my brother had the money."

> `[if: flag.budget.health == 'cut']` **Irene Mourão:** "The clinic opens three days a week now. On the others there is a paper on the door. My mother was turned away twice in the winter."

> `[if: flag.budget.education == 'high' && flag.control.education != 'mixed' && flag.control.education != 'private']` **Irene Mourão:** "And my sister's girl has a place at the technical school for next year. They gave it to her on her marks. Nobody in our family has had one."

> `[if: flag.budget.education == 'regular' && flag.control.education != 'mixed' && flag.control.education != 'private']` **Irene Mourão:** "My sister's girl had a teacher for every subject this year. She wants to go on. Her mother and I worked out the bus fare, and the girl went back and checked our sums."

> `[if: flag.budget.education != 'cut' && flag.budget.education != 'regular' && flag.budget.education != 'high' && flag.control.education != 'mixed' && flag.control.education != 'private']` **Irene Mourão:** "And my sister's girl finishes school this year. Half her class left before she did."

> `[if: flag.budget.education != 'cut' && flag.control.education == 'mixed']` **Irene Mourão:** "And my sister's girl is in the years with the fee now. My sister pays it. She doesn't complain in front of the girl."

> `[if: flag.budget.education != 'cut' && flag.control.education == 'private']` **Irene Mourão:** "And my sister's girl is still at school because my sister works nights. Two of her friends have already had to leave school."

> `[if: flag.budget.education == 'cut']` **Irene Mourão:** "My niece's school lost its last two years. She takes two buses to the next one. Her mother leaves breakfast in a bag by the door so she can eat it on the first bus."


→ talk

## brother

> `[if: flag.crisis_strikes && !flag.seen_crisis_strikes]` **Irene Mourão:** "My brother is at the port in Katanaí. They walked out this month. He is at the gate with his section. My mother keeps the radio on all day and says she isn't listening."

> `[if: !(flag.crisis_strikes && !flag.seen_crisis_strikes) && flag.strike_unresolved && flag.port_settlement != 'held_out']` **Irene Mourão:** "The port is still working at half. My brother's section is out. He hasn't had a full week's pay since it began. He brings the bread on Sundays as usual. This week my mother slipped the money into the bag before he left."

> `[if: !(flag.crisis_strikes && !flag.seen_crisis_strikes) && !(flag.strike_unresolved && flag.port_settlement != 'held_out') && output@ibicui >= 850]` **Irene Mourão:** "My brother works every day at the port, and nights when he wants them. There are more ships than men. He has bought a motorbike, and his wife has a stall by the gate that sells lunch to the others."

> `[if: !(flag.crisis_strikes && !flag.seen_crisis_strikes) && !(flag.strike_unresolved && flag.port_settlement != 'held_out') && output@ibicui >= 850]` **Irene Mourão:** "The rent went up twice this year. His wife puts it aside before he gets home on payday. She says he buys things for the bike if he sees the whole amount."

> `[if: !(flag.crisis_strikes && !flag.seen_crisis_strikes) && !(flag.strike_unresolved && flag.port_settlement != 'held_out') && output@ibicui >= 850 && flag.control.port_authority == 'private']` **Irene Mourão:** "A contractor chooses the men at the port gate now. My brother's quick so he usually gets a shift. The ones who can't keep up with him go home empty-handed."

> `[if: !(flag.crisis_strikes && !flag.seen_crisis_strikes) && !(flag.strike_unresolved && flag.port_settlement != 'held_out') && output@ibicui < 850 && flag.labor_compact && flag.port_settlement == 'compact']` **Irene Mourão:** "My brother is on the register at the port. The same pay every week, rain or no ship. It isn't much more than before. He says the difference is that he can promise his wife a number."

> `[if: !(flag.crisis_strikes && !flag.seen_crisis_strikes) && !(flag.strike_unresolved && flag.port_settlement != 'held_out') && output@ibicui < 850 && (flag.port_settlement == 'strike_deal' || flag.port_settlement == 'indexed' || flag.port_settlement == 'sectoral')]` **Irene Mourão:** "My brother's pay is written in the port's agreement now. He is still picked at the gate each morning, but he knows what the day is worth before he goes."

> `[if: !(flag.crisis_strikes && !flag.seen_crisis_strikes) && !(flag.strike_unresolved && flag.port_settlement != 'held_out') && output@ibicui < 850 && !(flag.labor_compact && flag.port_settlement == 'compact') && !(flag.port_settlement == 'strike_deal' || flag.port_settlement == 'indexed' || flag.port_settlement == 'sectoral') && output@ibicui >= 760]` **Irene Mourão:** "My brother gets more days at the port than last year. There are more ships. He is still picked at the gate, but most mornings he is picked."

> `[if: !(flag.crisis_strikes && !flag.seen_crisis_strikes) && !(flag.strike_unresolved && flag.port_settlement != 'held_out') && output@ibicui < 850 && !(flag.labor_compact && flag.port_settlement == 'compact') && !(flag.port_settlement == 'strike_deal' || flag.port_settlement == 'indexed' || flag.port_settlement == 'sectoral') && output@ibicui < 760]` **Irene Mourão:** "Some days. My brother goes to the port gate, as he did when you came."

> `[if: flag.project.4 == 'operating' && flag.control.project1 == 'state' && flag.project1_awarded == 4 && !(flag.crisis_strikes && !flag.seen_crisis_strikes) && !(flag.strike_unresolved && flag.port_settlement != 'held_out')]` **Irene Mourão:** "His eldest went to the railway. The state company took him on, with a uniform and a contract. My brother pretends it's nothing."

→ talk

## cousin

> `[if: flag.project.3 == 'operating']` **Irene Mourão:** "There is water in the pipe in my cousin's town. She sent me a photograph of the tap running."

> `[if: col@mognagna >= 52]` **Irene Mourão:** "My cousin says the south is another place. Her eldest came back from Katanaí when he heard there was work mending the road. They used to take turns visiting him in town. Now he gets home in time to help put supper out."

> `[if: col@mognagna >= 45 && col@mognagna < 52]` **Irene Mourão:** "A little better, in the south. My cousin takes both baskets to market now. She can fill them and still come back with enough change to pay her fare."

> `[if: col@mognagna >= 41 && col@mognagna < 45]` **Irene Mourão:** "Much the same where she is. She still buys rice a cup at a time. The grocer keeps a cup for her behind the counter."

> `[if: col@mognagna < 41]` **Irene Mourão:** "Worse, in the south. My cousin took her winter coat to market to sell it. Her two older ones are in Katanaí. They send what they can, but they have a room to pay for here."


→ talk

## road

> `[if: done.term-palace-incident]` **Irene Mourão:** "They changed the gate lists after what happened at the palace. The guards check my bag now. My mother makes me ring when I get through, before she's had time to turn the news on."

> `[if: !done.term-palace-incident && flag.cartel_war == true]` **Irene Mourão:** "The bus was stopped twice last week, by soldiers. It got in after the shops shut. The woman from the bakery waited for her daughter under the light at the stop. I waited with her."

> `[if: !done.term-palace-incident && flag.cartel_war != true && flag.cartel_dominance]` **Irene Mourão:** "Here, yes. But my cousin's husband takes the boat upriver for his work, and he says the men at the landings aren't police. They are polite and they write his name down. He pays what they ask."

> `[if: !done.term-palace-incident && flag.cartel_war != true && !flag.cartel_dominance && stability@mognagna < 60]` **Irene Mourão:** "I don't walk from the stop any more. My brother's boy meets me with the motorbike. He brings an extra helmet now because the woman from the shops comes home on the next bus."

> `[if: !done.term-palace-incident && flag.cartel_war != true && !flag.cartel_dominance && stability@mognagna >= 60]` **Irene Mourão:** "The same bus. The driver waits until I'm through my gate. He has done it for years."


→ talk

## leave

She unplugs the iron and winds the cord.

> **Irene Mourão:** "Three years, Madam President. I counted this morning. When you came, you used to bring the cup down yourself. The last one used to leave his on top of the wardrobe. I never found out why."

1. **"Thank you."**
2. **"Goodnight. Take the soup home to your mother."**
   ↳ She says her mother will ask whose pot it is, and that she'll enjoy answering.

→ END
