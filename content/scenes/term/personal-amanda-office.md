---
id: personal-amanda-office
title: "Amanda's Office"
kind: personal
location: capital
required: false
scheduled: false
when: "done.p1-first-night && flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on' && (flag.amanda_private_contact || flag.amanda_jacket_callback == 1 || flag.amanda_jacket_callback == 2)"
background: president-office
portraits: [amanda]
chapter: 7
turn: 2
---

## opening

⚙️ Revision, December 2026: this scene now opens only when the afternoon of 7.3 can be asked for (a private contact, or the jacket of the first night). Its diary instruction is gone with the scene that answered it (`personal-amanda-diary`); Amanda had four scenes in three turns.

Amanda is writing the dates of your next meetings on the back of an envelope. She looks up when you come in and turns it so you can read them.

> **Amanda Troes:** "I wanted to know which of these you still wanted me to arrange."

> `[if: loyalty.amanda >= 7]` **Amanda Troes:** "I could take the meetings with the regional offices. At the moment they send everything through the Chief of Staff's office, even when it's a change to your diary."

> `[if: loyalty.amanda < 7]` **Amanda Troes:** "I can arrange those meetings. Before I call anyone, I'd like to know who is supposed to answer if the dates change again."

She taps one date.

> **Amanda Troes:** "This one has moved twice. I know because I moved it both times."

1. **"Let's settle the work first."** `→ schedule`
2. **"I'd like to see you outside the palace."** `[show if: flag.amanda_private_contact || flag.amanda_jacket_callback == 1 || flag.amanda_jacket_callback == 2]` `→ invitation`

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
