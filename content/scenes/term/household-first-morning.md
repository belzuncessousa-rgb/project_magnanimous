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
---

⚙️ The household voice, first of five moments (author, 2 December 2026: "she could probably have ... a butler or something like that. That is like a common person and can give her a little bit of insight ... a person that adores her, and Lara can see how their life is going with the decisions that she made"). The housekeeper of the residence is the one ordinary person Lara sees every week. She is a placeholder (`household_1` in content/characters.json): no name, age or biography is fixed, and she has no portrait. This moment introduces her and sets the baseline: how her family lives on the day Lara takes office. The later moments (`household-quiet-evening` 4.3, `household-third-year` 6.3, `household-last-winter` 7.2, `household-election-eve` 8.2) and the epilogue's lines about her say what changed, reading the real state of the country. Free to watch: no cost and no effect; the first choice of every moment is the way out. One flag in the five moments, here: `household_asked`, written when Lara sits down and asks about her family or her street (personal-arc specialist, 3 December). A president who took her cup and left never learned who these people are, so the later moments do not say "you asked me" to her and the epilogue does not speak of the housekeeper's mother and niece as people she knows. Readers: `household-quiet-evening` (the callback and the question about the girl) and `term-epilogue` (the housekeeper's lines).
⚙️ IDEAS for `household_1` (suggestions for the author and ChatGPT, not decisions; nothing below is fixed and the working text names nobody). (a) A woman in her fifties from the edge of New Veldrania, born in the Mognagna sertão, who came to the capital as a girl and has kept the residence under four presidents; a widow who lives with her mother; her brother loads ships at Katanaí; her cousin stayed in the sertão; her sister's daughter is in the last years of school. (b) A younger housekeeper, in her thirties, from Vila Tamarin itself, hired by Amanda in the first week because Lara wanted one face from home in the house; her mother knows Celia from the school kitchen; the same brother at the port, a cousin married into a sertão town. (c) The residence's cook instead of its housekeeper: a man near retirement from Tapira's cattle country, a Tabernacle deacon, with a daughter who nurses at a public clinic, a brother at the port and a cousin who farms in the south. Whoever it is admires Lara without wanting anything from her, and reports the country as the family lives it: the clinic queue, the school, the price of food, the port, the south, the way home.
⚙️ What this moment must bring out: she is at ease in the house and a little shy of Lara; she is proud to work for her and says so once, plainly; the four relatives are introduced with one concrete fact each, because each is a gauge the player will read again: her mother (the clinic queue), her brother (the port, hired by the day), her cousin (the sertão: water, the price of food), her sister's girl (the school). Nothing here depends on any decision. One callback: the promise from the balcony (`promised_CoL`).

## opening

It is still dark when you come down. There is a light on in the kitchen and a smell of coffee.

The woman at the stove is the one who showed you to your room last night. She is the housekeeper of the residence: she runs the kitchen and the rooms and the people who clean them, and she has done it under more than one president. She wears an apron over a dark dress and is cutting bread on a board.

> **The housekeeper:** "Good morning, Madam President. I didn't know how you take it. There's milk on the table and sugar in the bowl."

She wipes her hands on the apron.

> **The housekeeper:** "My mother stayed up for the whole speech. She has never done that for anybody."

1. **Sit down at the kitchen table.** `→ table`
2. **"Thank you. I'll take the cup with me."**
   ↳ She pours the coffee into a cup with a lid and holds the door for you.

→ END

## table | The Kitchen Table

She puts the bread in front of you and stays on her feet. When you ask what to call her, she tells you her name, and says that most presidents called her by her post and that either will do.

1. **"Does your family live in the capital?"** `[once]` `→ family`
2. **"What should I know about this house?"** `[once]` `→ house`
3. **"What do people where you live want from a president?"** `[once]` `→ street`
4. **"I should go. Thank you for the coffee."** `→ leave`

## family

`[flag: household_asked = true]` She counts them on the hand that is not holding the knife.

> **The housekeeper:** "My mother lives with me, out where the bus line ends. My brother is in Katanaí. He works at the port, when the port has work. I have a cousin who stayed in the south, in the dry country, with her children. And my sister's girl is at school here. She is the clever one."

→ table

## house

> **The housekeeper:** "The boiler takes ten minutes. The third stair creaks. The guards change at six in the morning and six at night, and they'll wave at you whether you like it or not."

> **The housekeeper:** "If you want something that isn't on the menu, tell me and not the office. The office writes it down."

→ table

## street

`[flag: household_asked = true]` She thinks about it while she cuts another slice.

> **The housekeeper:** "My mother leaves before it's light to get a number at the clinic. Some days the numbers run out before her turn. My brother goes to the port gate every morning and is picked or isn't. My cousin buys her water from a truck. The girl has had no mathematics teacher since March."

> **The housekeeper:** "That's what they'd tell you. They wouldn't call it a complaint."

> `[if: flag.promised_CoL]` **The housekeeper:** "My brother rang me last night to ask if I'd heard what you said from the balcony. I told him I was standing under it."

1. **"Tell me if any of it changes."**
   ↳ > **The housekeeper:** "You'll hear it from me before you read it, Madam President."
2. **"Thank you for telling me."**
   ↳ She nods and turns back to the stove.

→ table

## leave

She has the car's time written on a slip of paper by the door. She tells you there are eight minutes.

1. **Go out to the car.**

→ END
