---
id: personal-amanda-afternoon
title: "An Afternoon Without the Office"
kind: personal
location: capital
required: false
scheduled: false
when: "flag.amanda_lunch == 'agreed' && turn == 3"
portraits: [amanda]
background: residence-garden
chapter: 7
turn: 3
---

## opening

Amanda has found a table by the window. She has ordered tea for herself. When the waiter asks whether she's ready to order food, she asks him to give you a moment to sit down.

> **Amanda Troes:** "I used to come here when I had an hour between classes. They had a smaller menu then. It took just as long to choose."

> `[if: flag.amanda_jacket_callback == 1 || flag.amanda_jacket_callback == 2]` **Amanda Troes:** "I ate here the day I got that job. I was waiting to be told whether I could start on Monday. I still had your jacket in my bag."

1. **"Did you ever buy one of your own?"** `[show if: flag.amanda_jacket_callback == 1 || flag.amanda_jacket_callback == 2]` `[once]` `→ opening`
   ↳ > **Amanda Troes:** "I did. My mother came with me. She told the woman in the shop I needed something I could carry in a bag without ruining it."
2. **"What do you remember about the job?"** `[show if: flag.amanda_jacket_callback == 1]` `[once]` `→ opening`
   ↳ > **Amanda Troes:** "The woman who trained me let me go home at four on my first Friday. I thought I'd done something wrong. She had a bus to catch."
3. **"How are things away from work?"** `→ bill`
   ↳ > **Amanda Troes:** "I went to see my mother last Sunday. She had a list of things to ask me about. By the time we got to the last one, I'd forgotten to tell her why I came."
4. **"What did you usually order here?"** `→ bill`
   ↳ > **Amanda Troes:** "That. I keep looking at the rest of the menu in case I change my mind."

## bill

When the meal is finished, the waiter brings the bill and leaves it between the cups.

1. **"I'd like to do this again."** `[flag: amanda_lunch = attended]` `[flag: amanda_private_contact = true]` `[flag: amanda_lunch_again = true]` `[amanda loyalty +1]` `→ END`
   ↳ > **Amanda Troes:** "So would I. Let me know when you've got another afternoon."
2. **"I'm glad we had lunch. I'll let you get back to your day."** `[flag: amanda_lunch = attended]` `→ END`
   ↳ Amanda gathers the menus and puts them back between the salt and the sugar.
