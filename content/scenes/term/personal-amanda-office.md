---
id: personal-amanda-office
title: "Amanda's Office"
kind: personal
location: capital
required: false
scheduled: false
when: "done.p1-first-night && flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on'"
background: president-office
portraits: [amanda]
chapter: 7
turn: 2
---

## opening

Amanda is writing the dates of your next meetings on the back of an envelope. She looks up when you come in and turns it so you can read them.

> **Amanda Troes:** "I wanted to know which of these you still wanted me to arrange."

> `[if: loyalty.amanda >= 7]` **Amanda Troes:** "I could take the meetings with the regional offices. At the moment they send everything through the Chief of Staff's office, even when it's a change to your diary."

> `[if: loyalty.amanda < 7]` **Amanda Troes:** "I can arrange those meetings. Before I call anyone, I'd like to know who is supposed to answer if the dates change again."

She taps one date.

> **Amanda Troes:** "This one has moved twice. I know because I moved it both times."

1. **"Tell me what you need from me."** `→ responsibility`
2. **"Let's settle the work first."** `→ schedule`
3. **"I'd like to see you outside the palace."** `[show if: flag.amanda_private_contact || flag.amanda_jacket_callback == 1 || flag.amanda_jacket_callback == 2]` `→ invitation`

## responsibility

> **Amanda Troes:** "Can you tell the regional offices when they should come to me? I'd rather they heard it from you once."

1. **"I'll tell them to send diary changes to you."** `[flag: amanda_diary_instruction = direct]` `→ schedule`
   ↳ You dictate a note with the number they can use to reach her. Amanda adds the hours when someone can answer it.
2. **"Leave the names and dates in writing."** `[flag: amanda_diary_instruction = record]` `→ schedule`
   ↳ Amanda lists the meetings and sends the record to the Chief of Staff's office.
3. **"I can't make that commitment today."** `→ schedule`
   ↳ > **Amanda Troes:** "All right. I'll keep the appointments as they are until I hear from you."

## schedule

Amanda opens the diary and goes through the dates with you.

1. **"Would you have lunch with me sometime?"** `[show if: flag.amanda_private_contact || flag.amanda_jacket_callback == 1 || flag.amanda_jacket_callback == 2]` `→ invitation`
2. **"That will do for today."** `→ END`

## invitation

> `[if: turn == 2 && (flag.amanda_private_contact || loyalty.amanda >= 7)]` **Amanda Troes:** "I have an afternoon toward the end of July. Leave the palace out of it and send me a message yourself."

> `[if: turn != 2 || (!flag.amanda_private_contact && loyalty.amanda < 7)]` **Amanda Troes:** "Give me a little time. I'll tell you when I'm ready."

1. **"July works. I'll send you a message."** `[show if: turn == 2 && (flag.amanda_private_contact || loyalty.amanda >= 7)]` `[flag: amanda_lunch = agreed]` `→ END`
   ↳ You send the message yourself. Amanda replies with a day and the address. You put both in your own diary.
2. **"Let me know when you have an afternoon free."** `→ END`
