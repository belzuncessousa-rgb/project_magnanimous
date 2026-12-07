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

Amanda has a table by the window of the café. There is a cup by her hand and a place for you on the side away from the door. When the waiter comes over, she asks him to give you a moment to read the menu.

> **Amanda Troes:** "I used to come here when I had an hour between classes. They had a smaller menu then. It took just as long to choose."

> `[if: flag.amanda_jacket_callback == 1 || flag.amanda_jacket_callback == 2]` **Amanda Troes:** "I came here after that interview. The lining of your jacket was caught in the zip of my bag. I spent the whole bus ride home trying to get it out without tearing it."

1. **"Did you ever buy one of your own?"** `[show if: flag.amanda_jacket_callback == 1 || flag.amanda_jacket_callback == 2]` `[once]` `→ opening`
   ↳ > **Amanda Troes:** "I did. My mother came with me. She told the woman in the shop I needed something I could carry in a bag without ruining it."
2. **"What do you remember about the job?"** `[show if: flag.amanda_jacket_callback == 1]` `[once]` `→ opening`
   ↳ > **Amanda Troes:** "The woman who trained me let me go home at four on my first Friday. I thought I'd done something wrong. She had a bus to catch."
3. **"How are things away from work?"** `→ bill`
   ↳ > **Amanda Troes:** "My mother and I have been going through the photographs in her hall. She knows whose wedding every one is from. There's one of her on a motorbike and she won't tell me who took it."
4. **"What did you usually order here?"** `→ bill`
   ↳ > **Amanda Troes:** "The chicken pie. I read down to the end of the menu every time in case there's something better."
   ↳ She orders the pie when the waiter comes back.

## bill

The waiter leaves the bill between the cups. Amanda reads it, fishes a note out of her bag and puts it under the saucer for her share.

1. **"I'd like to do this again."** `[flag: amanda_lunch = attended]` `[flag: amanda_private_contact = true]` `[flag: amanda_lunch_again = true]` `[amanda loyalty +1]` `→ END`
   ↳ > **Amanda Troes:** "So would I. I've got my mother's photographs to finish on Sunday. Send me a day after that and I'll see what I can do."
2. **"I'm glad we had lunch. I'll let you get back to your day."** `[flag: amanda_lunch = attended]` `→ END`
   ↳ Amanda gathers the menus and puts them back between the salt and the sugar. She asks you to wait under the awning while she goes to get the umbrella she left at the door.
