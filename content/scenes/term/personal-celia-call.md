---
id: personal-celia-call
title: "Call Celia"
kind: personal
location: capital
required: false
scheduled: false
when: "flag.celia_call_status == 1 && turn == 1"
background: residence-night
portraits: [celia, amanda]
chapter: 5
turn: 1
---

⚙️ Personal scenes cost nothing to watch (personal-arc review, round 2): the call is on the map at any PT, and the third answer is free. It keeps the promise (`celia_call_status = 2`) without the warmth of the two longer answers, which still cost her an evening. Answers for the call promised at 4.x (`celia_call_status = 1`).

## opening

Amanda checks the day's appointments. She leaves you the telephone and shuts the door. Celia answers from home.

> **Celia Vento:** "You made it. Your father said you might be busy until late."

1. **"Is Dad there?"** `[cost: 1 PT]` `[flag: celia_call_status = 2]` `[celia loyalty +1]` `→ END`
   ↳ Your father takes the phone long enough to tell you what he has been doing. Celia asks for it back before he begins another story.
2. **"I wanted to hear your voice. I won't keep you."** `[cost: 1 PT]` `[flag: celia_call_status = 2]` `[celia loyalty +1]` `→ END`
   ↳ Celia says she has dinner to finish and asks you to call when you have time.
3. **"Just to say hello."** `[flag: celia_call_status = 2]` `→ END`
   ↳ > **Celia Vento:** "Hello, then. Eat something. I can hear that you haven't."
