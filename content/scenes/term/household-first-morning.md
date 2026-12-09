---
id: household-first-morning
title: Before the Car
kind: personal
location: capital
token: personal
required: false
when: "turn == 1 && done.p1-first-night"
background: residence-night
chapter: 1
turn: 1
follows: p1-first-night   # the household voice (author, 2 December 2026): the same house, early the next morning, no stop of its own
supportingPortraits: [household_1]
openingCast: []
---

⚙️ The household voice, first of five moments (author, 2 December 2026: "she could probably have ... a butler or something like that. That is like a common person and can give her a little bit of insight ... a person that adores her, and Lara can see how their life is going with the decisions that she made"). The housekeeper of the residence is the one ordinary person Lara sees every week. Irene Mourão is the housekeeper of the residence (`household_1`). This moment introduces her and sets the baseline: how her family lives on the day Lara takes office. The later moments (`household-quiet-evening` 4.3, `household-third-year` 6.3, `household-last-winter` 7.2, `household-election-eve` 8.2) and the epilogue's lines about her say what changed, reading the real state of the country. Free to watch: no cost and no effect; the first choice of every moment is the way out. One flag in the five moments, here: `household_asked`, written when Lara sits down and asks about her family or her street (personal-arc specialist, 3 December). A president who took her cup and left never learned who these people are, so the later moments do not say "you asked me" to her and the epilogue does not speak of the housekeeper's mother and niece as people she knows. Readers: `household-quiet-evening` (the callback and the question about the girl) and `term-epilogue` (the housekeeper's lines).
⚙️ What this moment must bring out: she is at ease in the house and a little shy of Lara; she is proud to work for her and says so once, plainly; the four relatives are introduced with one concrete fact each, because each is a gauge the player will read again: her mother (the clinic queue), her brother (the port, hired by the day), her cousin (the sertão: water, the price of food), her sister's girl (the school). Nothing here depends on any decision. One callback: the promise from the balcony (`promised_CoL`).

## opening

It is still dark when you come down. There is a light on in the kitchen and a smell of coffee.

The woman at the stove is the one who showed you to your room last night. Her name is Irene Mourão. She runs the household and has done so under three presidents. Last night she told you which bedroom window sticks when it rains. She wears an apron over a dark dress and is cutting bread on a board. `[room: household_1]`

> **Irene Mourão:** "Good morning, Madam President. I didn't know how you take it. There's milk on the table and sugar in the bowl."

She wipes her hands on the apron.

> **Irene Mourão:** "My mother stayed up for the whole speech. She has never done that for anybody."

1. **Sit down at the kitchen table.** `→ table`
   ↳ Irene puts the bread between you. She asks if you mind having yesterday’s end piece. She saves the middle for her mother, whose new teeth still hurt.
2. **"Thank you. I'll take the cup with me."**
   ↳ She pours the coffee into a cup with a lid and holds the door for you.

→ END

## table | The Kitchen Table

1. **"Does your family live in the capital?"** `[once]` `→ family`
2. **"What should I know about this house?"** `[once]` `→ house`
3. **"What do people where you live want from a president?"** `[once]` `→ street`
4. **"I should go. Thank you for the coffee."** `→ leave`

## family

`[flag: household_asked = true]` Irene sets down the bread knife.

> **Irene Mourão:** "My mother lives with me, out where the bus line ends. My brother is in Katanaí. He works at the port, when the port has work. I have a cousin who stayed in the south, in the dry country, with her children. And my sister's girl is at school here. She is the clever one."

→ table

## house

> **Irene Mourão:** "The boiler takes ten minutes. The third stair creaks. The guards change at six in the morning and six at night, and they'll wave at you whether you like it or not."

> **Irene Mourão:** "If you want something that isn't on the menu, come straight to me. Last time we went through the office they made me fill in a form."

→ table

## street

`[flag: household_asked = true]` She thinks about it while she cuts another slice.

> **Irene Mourão:** "My mother leaves before it's light to get a number at the clinic. Some days the numbers run out before her turn. My brother goes to the port gate every morning and is picked or isn't. My cousin buys her water from a truck. The girl has had no mathematics teacher since March."

> **Irene Mourão:** "That's what they'd tell you. They wouldn't call it a complaint."

> `[if: flag.promised_CoL]` **Irene Mourão:** "My brother rang me last night to ask if I'd heard what you said from the balcony. I told him I was standing under it."

1. **"Tell me if any of it changes."**
   ↳ > **Irene Mourão:** "You'll hear it from me before you read it, Madam President."
2. **"Thank you for telling me."**
   ↳ She nods and turns back to the stove.

→ table

## leave

She has the car's time written on a slip of paper by the door. She tells you there are eight minutes.

1. **Go out to the car.**

→ END
