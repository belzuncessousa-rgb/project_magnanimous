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

Amanda has the diary open beside a list of telephone numbers. Two of the regional meetings have dates against them. Beside the third she has written the name of the clerk who last called.

> **Amanda Troes:** "These are the meetings the regional offices can still make. Which ones do you want me to keep?"

> `[if: loyalty.amanda >= 7]` **Amanda Troes:** "I can speak to the regional offices myself. When they ring the Chief of Staff's office about a date, somebody there has to ring me anyway. I can give the clerks my number."

> `[if: loyalty.amanda < 7]` **Amanda Troes:** "I can arrange those meetings. If an office asks to move one again, I need to know whose answer they can rely on."

She taps one date.

> **Amanda Troes:** "I've already rung this poor man twice to change the date. If I call again he'll know what I'm going to say as soon as he hears my voice."

1. **"Let's settle the work first."** `→ schedule`
2. **"I'd like to see you outside the palace."** `[show if: flag.amanda_private_contact || flag.amanda_jacket_callback == 1 || flag.amanda_jacket_callback == 2]` `→ invitation`

## schedule

Amanda reads each date out with the name of the person who confirmed it. The third entry stays in pencil while you go through the other two.

1. **"Would you have lunch with me sometime?"** `[show if: flag.amanda_private_contact || flag.amanda_jacket_callback == 1 || flag.amanda_jacket_callback == 2]` `→ invitation`
2. **"That will do for today."** `→ END`

## invitation

> `[if: turn == 2 && (flag.amanda_private_contact || loyalty.amanda >= 7)]` **Amanda Troes:** "I have an afternoon toward the end of July. There's a café I used to go to near the college. Send me a message yourself, and I'll tell you where it is."

> `[if: turn != 2 || (!flag.amanda_private_contact && loyalty.amanda < 7)]` **Amanda Troes:** "I'd like to leave that for now. If I want to set a date, I'll ask you myself."

1. **"July works. I'll send you a message."** `[show if: turn == 2 && (flag.amanda_private_contact || loyalty.amanda >= 7)]` `[flag: amanda_lunch = agreed]` `→ END`
   ↳ You send the message yourself. Amanda replies with a day and the address. You put both in your own diary.
2. **"Let me know when you have an afternoon free."** `→ END`
   ↳ Amanda closes the diary and leaves the list of work numbers beside it.
