---
id: household-election-eve
title: The House Before the Vote
kind: personal
location: capital
token: personal
required: false
when: "turn == 2 && done.term-final-address"
background: residence-night
chapter: 8
turn: 2
follows: [term-last-interview, term-final-address]   # the household voice: home from the hall the same night
---

⚙️ The household voice, fifth moment (`household_1`, a placeholder; see `household-first-morning`). The night of the final address. She has listened to it on the kitchen radio with the staff. One face out of six, chosen by the real state of the country, in this order: fear (an attempt at the palace, the war on the river, the cartels' order, or low order in Mognagna), cuts (Health or Education on a cut total), a state that delivered (`state_provision` 3.5 and above with Health and Education both funded and free at the door), a market boom (`output@ibicui` 1100 and above at this date), a middle road (`state_provision` from 1.5), and a quiet term. The gates are complementary: exactly one face speaks. Free to watch: no cost, no effect, no flag.
⚙️ What each face must bring out. Delivered: this is the state line's reward said aloud by somebody who gains nothing from saying it: the four gauges of the first morning, each answered (the clinic, the port, the south, the school), and her family's vote as a plain fact. Boom: a different kind of good news, told through her brother (work, wages, the stall that became a shop), with its cost told through her mother and her cousin; the family is split and she does not hide it. Middle: thanks with a price on each one. Quiet: affection with nothing to point at. Cuts: she is loyal and her street is not; she does not soften it. Fear: she asks whether she may sleep at the residence. A president who is not standing (`retired`, `withdrawn`) hears the same face and a different last line. Added on 3 December, beside the face and never in place of it. Her sister's girl reads Lara's own Education choices on the three faces that did not already answer for the school (boom, middle, quiet): a raised total that stayed free, a school that families pay for, or the inherited total (education specialist: the girl's mathematics teacher was answered only on the delivered face). Her brother knows "what a day at the port is worth" only after a form signed at the port table, or the compact registered with the port in its text (labour specialist). And when an emergency order took the port authority back (`orders.port`), he says whose gate it is, or was.

⚙️ For the prose: change the words between the quotation marks and leave each `[if: …]` gate as it is. Inside a topic the gates are complementary, so exactly one line speaks for the clinic, one for the school, one for the port, one for the south, one for the way home and one face on the last night; lines that share a gate are spoken together. The tests (`tests/routes/household.test.ts`) quote a few words of each variant and will name the line when it is reworded.

## opening

The house staff have listened to the address on the kitchen radio. When you come in they stand, say good evening and go. The housekeeper stays to put the chairs back.

> **The housekeeper:** "We heard all of it, Madam President. The cook cried at the end. He'll deny it tomorrow."

1. **"And you? What did you think?"** `→ answer`
2. **"Goodnight. Thank them for staying up."**
   ↳ She says she will, and switches off the radio.

→ END

## answer | What Her Family Says

She puts the last chair under the table.

> `[if: (done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60)]` **The housekeeper:** "I thought about my road, Madam President. My mother doesn't open the door after dark now. My brother's boy sleeps at our house because of the walk. I listened for what you'd say about that. I heard it, and I don't know yet if I believe it."

> `[if: (done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60)]` **The housekeeper:** "Would it be a trouble if I slept here, until the vote? The little room behind the pantry. I wouldn't be in anybody's way."

> `[if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && (flag.budget.health == 'cut' || flag.budget.education == 'cut')]` **The housekeeper:** "I thought you sounded tired. My mother listened at home. She'll vote for you because I work here. I won't tell you what my brother said. The clinic and the school were what they had, Madam President."

> `[if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && (flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private')]` **The housekeeper:** "I thought of the first morning in this kitchen. My mother sees a doctor the day she needs one. My sister's girl has her teachers and her books. My cousin in the south has stopped talking about leaving."

> `[if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && (flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && !(flag.strike_unresolved && flag.port_settlement != 'held_out') && ((flag.port_settlement == 'strike_deal' || flag.port_settlement == 'indexed' || flag.port_settlement == 'sectoral') || (flag.labor_compact && flag.port_settlement == 'compact'))]` **The housekeeper:** "And my brother knows what a day at the port is worth before he goes."

> `[if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && (flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private')]` **The housekeeper:** "They're all voting for you. They'd be offended if I asked. My mother has her good dress out already, and the vote is weeks away."

> `[if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && !(flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && output@ibicui >= 1100]` **The housekeeper:** "I thought of my brother. He has never had a year like this one at the port. His wife's stall is a shop now, with a door and a lock and their name over it. He'll vote for you, and he'll bring the men from his gang to do it."

> `[if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && !(flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && output@ibicui >= 1100]` **The housekeeper:** "My mother won't say how she'll vote. She says the country got rich on the side of the road she doesn't live on. My cousin in the south says the same from further away. I told them both I'd heard them."

> `[if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && !(flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && output@ibicui < 1100 && flag.state_provision >= 1.5]` **The housekeeper:** "I thought it was fair, what you said. It's better at home than when you came. Not as much as people hoped, and they pay for some of it now. But my mother says you didn't lie to her, and she'll vote for that."

> `[if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && !(flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && output@ibicui < 1100 && flag.state_provision < 1.5]` **The housekeeper:** "I thought you spoke well. You always did. At home it's as it was the morning you came, Madam President. Nobody's angry with you. My mother says you kept the roof on. My brother asks what else you kept."

> `[if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && !(flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private']` **The housekeeper:** "Except that my sister's girl has her mathematics teacher now. She said I was to tell you that, whatever else I told you."

> `[if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && !(flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && (flag.control.education == 'mixed' || flag.control.education == 'private')]` **The housekeeper:** "My sister's girl is still at school. My sister pays for it now, and counts the months she has left to pay."

> `[if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && !(flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && flag.budget.education != 'regular' && flag.budget.education != 'high' && flag.control.education != 'mixed' && flag.control.education != 'private']` **The housekeeper:** "My sister's girl finished without a mathematics teacher. She passed. She says she taught herself the last year from the book."

> `[if: flag.orders.port && flag.control.port_authority == 'state']` **The housekeeper:** "And my brother says the gate at the port is the authority's again since your order. He reads his name on a rota in the morning. He asked me to say that he noticed."

> `[if: flag.orders.port && flag.orders_status == 'struck']` **The housekeeper:** "My brother had the authority's rota at the gate for three months, and then the contractor came back. He says he would rather not have learned the difference."

> `[if: flag.retired || flag.withdrawn]` **The housekeeper:** "They asked me who they should vote for, now that it isn't you. I said I only keep the house."

> `[if: !flag.retired && !flag.withdrawn]` **The housekeeper:** "Whatever they count, I'll have the house ready. I've done it for the ones who lost and the ones who won. I know which I'd like."

1. **"Take the room behind the pantry. As long as you want it."** `[show if: (done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60)]`
   ↳ She thanks you twice, and goes to find sheets before you can change your mind.
2. **"Tell your mother I'll try to deserve the dress."** `[show if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && (flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private')]`
   ↳ > **The housekeeper:** "I'll tell her. She'll say you already did."
3. **"Tell your mother I heard her too."** `[show if: (!(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && !(flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && output@ibicui >= 1100) || (!(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && (flag.budget.health == 'cut' || flag.budget.education == 'cut'))]`
   ↳ She says her mother will want your exact words, and repeats them to herself.
4. **"Thank you. Goodnight."**
   ↳ She waits until you are on the stairs before she turns off the kitchen light.

→ END
