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
openingCast: []
chapter: 5
turn: 1
---

⚙️ Personal scenes cost nothing to watch (personal-arc review, round 2): the call is on the map at any PT, and the third answer is free. It keeps the promise (`celia_call_status = 2`) without the warmth of the two longer answers, which still cost her an evening. Answers for the call promised at 4.x (`celia_call_status = 1`).

## opening

Amanda gathers up the appointment sheets and pulls the door shut behind her. You ring home. Your mother answers on the third ring.

> **Celia Vento:** "You made it. Your father said you might be busy until late."

> `[if: flag.mother_invited_residence]` **Celia Vento:** "Your father still wants to see the house you invited us to. He has a question about the heating. I've made him promise to save it for whoever actually fixes it."

1. **"Is Dad there?"** `[cost: 1 PT]` `[flag: celia_call_status = 2]` `[celia loyalty +1]` `→ END`
   ↳ You hear your mother call through the kitchen window. Your father comes to the phone out of breath.
   ↳ > **Father:** "I've put the shelf up. The one above the stove. Your mother can reach everything she wants if she stands exactly where I'm standing."
   ↳ > **Celia Vento:** "Tell her what happens when I want to use the stove."
   ↳ He starts to explain where he could move it. His voice gets farther away, and then your mother is back on the line.
   ↳ > **Celia Vento:** "He'll take it down again after supper. Thank you for ringing, love."
2. **"I wanted to hear your voice. I won't keep you."** `[cost: 1 PT]` `[flag: celia_call_status = 2]` `[celia loyalty +1]` `→ END`
   ↳ She asks you to wait. You hear the receiver knock against the table, plates going one on top of another, then the tap.
   ↳ > **Celia Vento:** "Still there? Good. I had my hands in the flour when you rang. Now I can sit down."
   ↳ She asks who ate with you today. Your father calls from the kitchen that supper's ready. She tells him to put a plate over hers.
3. **"Just to say hello."** `[flag: celia_call_status = 2]` `→ END`
   ↳ > **Celia Vento:** "Hello, then. Eat something. I can hear that you haven't."
   ↳ She waits for you to say goodbye.
