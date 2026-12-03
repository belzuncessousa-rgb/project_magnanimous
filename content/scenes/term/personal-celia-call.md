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
   ↳ You hear your mother call through the kitchen window. Your father comes to the phone out of breath.
   ↳ > **Father:** "I've put the shelf up. The one above the stove. Your mother can reach everything she wants if she stands exactly where I'm standing."
   ↳ > **Celia Vento:** "Tell her what happens when I want to use the stove."
   ↳ He starts to explain where he could move it. You hear the receiver change hands.
   ↳ > **Celia Vento:** "He'll take it down again after supper. Thank you for ringing, love."
2. **"I wanted to hear your voice. I won't keep you."** `[cost: 1 PT]` `[flag: celia_call_status = 2]` `[celia loyalty +1]` `→ END`
   ↳ She puts the receiver down on the table. You can hear plates being stacked, then the tap running. After a minute she picks it up again.
   ↳ > **Celia Vento:** "Still there? Good. I had my hands in the flour when you rang. Now I can sit down."
   ↳ She asks who ate with you today. By the time she lets you go, your father has set supper out.
3. **"Just to say hello."** `[flag: celia_call_status = 2]` `→ END`
   ↳ > **Celia Vento:** "Hello, then. Eat something. I can hear that you haven't."
