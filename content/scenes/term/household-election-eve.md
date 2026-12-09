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
supportingPortraits: [household_1]
openingCast: []
---

⚙️ The household voice, fifth moment (`household_1`, a placeholder; see `household-first-morning`). The night of the final address. She has listened to it on the kitchen radio with the staff. One face out of six, chosen by the real state of the country, in this order: fear (an attempt at the palace, the war on the river, the cartels' order, or low order in Mognagna), cuts (Health or Education on a cut total), a state that delivered (`state_provision` 3.5 and above with Health and Education both funded and free at the door), a market boom (`output@ibicui` 1100 and above at this date), a middle road (`state_provision` from 1.5), and a quiet term. The gates are complementary: exactly one face speaks. Free to watch: no cost, no effect, no flag.
⚙️ What each face must bring out. Delivered: this is the state line's reward said aloud by somebody who gains nothing from saying it: the four gauges of the first morning, each answered (the clinic, the port, the south, the school), and her family's vote as a plain fact. Boom: a different kind of good news, told through her brother (work, wages, the stall that became a shop), with its cost told through her mother and her cousin; the family is split and she does not hide it. Middle: thanks with a price on each one. Quiet: affection with nothing to point at. Cuts: she is loyal and her street is not; she does not soften it. Fear: she asks whether she may sleep at the residence. A president who is not standing (`retired`, `withdrawn`) hears the same face and a different last line. Added on 3 December, beside the face and never in place of it. Her sister's girl reads Lara's own Education choices on the three faces that did not already answer for the school (boom, middle, quiet): a raised total that stayed free, a school that families pay for, or the inherited total (education specialist: the girl's mathematics teacher was answered only on the delivered face). Her brother knows "what a day at the port is worth" only after a form signed at the port table, or the compact registered with the port in its text (labour specialist). And when an emergency order took the port authority back (`orders.port`), he says whose gate it is, or was.

⚙️ For the prose: change the words between the quotation marks and leave each `[if: …]` gate as it is. Inside a topic the gates are complementary, so exactly one line speaks for the clinic, one for the school, one for the port, one for the south, one for the way home and one face on the last night; lines that share a gate are spoken together. The tests (`tests/routes/household.test.ts`) quote a few words of each variant and will name the line when it is reworded.

## opening

The staff have pulled their chairs close to the kitchen radio. When you come in they say good evening and go, leaving their cups in a row by the sink. Irene stays to put the chairs back. `[room: household_1]`

> **Irene Mourão:** "We heard all of it, Madam President. The cook cried at the end. He'll deny it tomorrow."

1. **"And you? What did you think?"** `→ answer`
2. **"Goodnight. Thank them for staying up."**
   ↳ She says she will, and switches off the radio.

→ END

## answer | What Her Family Says

She puts the last chair under the table.

> `[if: (done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60)]` **Irene Mourão:** "I thought about my road, Madam President. My mother wants me to ring from the stop so she can turn the outside light on. If I miss the early bus, my nephew comes to meet me. He shouldn't have to come out that late either."

> `[if: (done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60)]` **Irene Mourão:** "Could I sleep here until the vote? I'd take the little room behind the pantry. I can ring home from here."

> `[if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && (flag.budget.health == 'cut' || flag.budget.education == 'cut')]` **Irene Mourão:** "I thought you sounded tired. My mother listened at home. She said the people in this house must have had a long day. My brother wanted to know how long she thought people on our street had been waiting."

> `[if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && flag.budget.health == 'cut']` **Irene Mourão:** "My mother still checks the clinic door for which days it opens. She took to writing them on the back of the shopping list."

> `[if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && flag.budget.education == 'cut']` **Irene Mourão:** "My niece gets up for two buses now. My sister has worked out how to make breakfast in the dark without waking the others."

> `[if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && (flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private')]` **Irene Mourão:** "I thought of the first morning in this kitchen. My mother sees a doctor the day she needs one. My sister's girl brought all her books home this year and had a teacher for every one. My cousin in the south used to ask what a room cost here. She asks when we're coming down to see her now."

> `[if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && (flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && !(flag.strike_unresolved && flag.port_settlement != 'held_out') && ((flag.port_settlement == 'strike_deal' || flag.port_settlement == 'indexed' || flag.port_settlement == 'sectoral') || (flag.labor_compact && flag.port_settlement == 'compact'))]` **Irene Mourão:** "And my brother knows what a day at the port is worth before he goes."

> `[if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && (flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && !flag.retired && !flag.withdrawn]` **Irene Mourão:** "They're all voting for you. Last Sunday my mother got her good dress out and asked me to check a button. She always thinks I sew them on tighter."

> `[if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && (flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && (flag.retired || flag.withdrawn)]` **Irene Mourão:** "My mother has her good dress out for the vote. She's taking my niece with her to show her where we go."

> `[if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && !(flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && output@ibicui >= 1100]` **Irene Mourão:** "I thought of my brother. He has never had a year like this one at the port. His wife's stall is a shop now, with a door and a lock and their name over it. He gives you the credit. His wife tells him she had to find the key herself."

> `[if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && !(flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && output@ibicui >= 1100]` **Irene Mourão:** "My mother won't say how she'll vote. She asked me where all that money was going because she hadn't seen any. My cousin in the south rang on Sunday and asked me much the same thing."

> `[if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && !(flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && output@ibicui < 1100 && flag.state_provision >= 1.5]` **Irene Mourão:** "I thought it was fair, what you said. At home things are a little better. My mother says on a good week she only goes to the market once. On a bad week she goes back for what she had to put down the first time."

> `[if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && !(flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && output@ibicui < 1100 && flag.state_provision < 1.5]` **Irene Mourão:** "I thought you spoke well. You always did. At home it's as it was the morning you came, Madam President. Nobody's angry with you. My mother says you kept the roof on. My brother asks what else you kept."

> `[if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && !(flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private']` **Irene Mourão:** "Except that my sister's girl has her mathematics teacher now. She said I was to tell you that, whatever else I told you."

> `[if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && !(flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && (flag.control.education == 'mixed' || flag.control.education == 'private')]` **Irene Mourão:** "My sister's girl is still at school. My sister pays for it now, and counts the months she has left to pay."

> `[if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && !(flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && flag.budget.education != 'regular' && flag.budget.education != 'high' && flag.control.education != 'mixed' && flag.control.education != 'private']` **Irene Mourão:** "My sister's girl finished without a mathematics teacher. She passed. She says she taught herself the last year from the book."

> `[if: flag.orders.port && flag.control.port_authority == 'state']` **Irene Mourão:** "And my brother says the gate at the port is the authority's again since your order. He reads his name on a rota in the morning. He asked me to say that he noticed."

> `[if: flag.orders.port && flag.orders_status == 'struck']` **Irene Mourão:** "My brother was getting his hours from the port clerk, and then the contractor came back. Now he has to wait for the foreman to phone again."

> `[if: flag.retired && !flag.withdrawn]` **Irene Mourão:** "They asked me who I'd vote for now that it isn't you. I told them I'd make up my mind in the booth. I hope I don't hold the queue up."

> `[if: flag.withdrawn]` **Irene Mourão:** "My mother saw the notice that you'd withdrawn. She wanted to know if she should send you anything. I told her you'd have supper here if you wanted it."

> `[if: !flag.retired && !flag.withdrawn]` **Irene Mourão:** "I'll have the house ready either way. I've packed up for a president before, and I'd rather not have to do it again just yet."

1. **"Take the room behind the pantry. As long as you want it."** `[show if: (done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60)]`
   ↳ Irene takes the pantry key from its hook. She says she'll ring home before she makes up the bed.
2. **"Tell your mother I'll try to deserve the dress."** `[show if: !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && (flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private')]`
   ↳ > **Irene Mourão:** "I'll tell her. She'll say you already did."
3. **"Tell your mother I heard her too."** `[show if: (!(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && !(flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && output@ibicui >= 1100) || (!(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && (flag.budget.health == 'cut' || flag.budget.education == 'cut'))]`
   ↳ She says her mother will want your exact words, and repeats them to herself.
4. **"Thank you. Goodnight."**
   ↳ She waits until you are on the stairs before she turns off the kitchen light.

→ END
