---
id: p2-mondrath
title: A Letter from Mondrath
kind: conditional
location: strait
token: foreign
portraits: [aroun]
background: president-office
chapter: 3
turn: 2
scheduled: true
---

## opening

Celeste Aroun brings you a letter the Mondrathi embassy delivered that morning. The Archduke's seal is embossed above your name. Aroun places a copy of the public notice beside it.

> **Celeste Aroun:** "Archduke Casimir's Chancellery has published a new schedule. From September, the charge for taking a pilot in Mondrathi waters goes up fifteen percent. The notice says it will pay for maintaining the navigation aids."

> **Lara Vento:** "Who pays it?"

> **Celeste Aroun:** "The carriers. Most of the ships affected call at Katanaí. The increase is on the pilotage fee alone."

Aroun straightens the two sheets so you can see where the same rate appears on both.

> **Celeste Aroun:** "Mondrath can set its own pilotage rate. They usually send the schedule straight to the port authority. This time the Archduke has written to you personally. Vassel was notified separately."

→ questions

## questions

1. **"Is the increase legal?"** `[once]` `→ questions`
   ↳ > **Celeste Aroun:** "Yes. The last increase was twelve years ago. We can ask to see the maintenance costs or ask for advance consultation before the next change."
2. **"Why address it to me personally?"** `[once]` `→ questions`
   ↳ > **Celeste Aroun:** "I think they want to see whether you raise the conversation beyond the fee. The Chancellery watches what we say about Tekoku. I'd keep the two questions separate in whatever we send."
3. **"What does it cost us?"** `[once]` `→ questions`
   ↳ > **Celeste Aroun:** "The Treasury has no bill to pay. For a company with regular calls at Katanaí, the higher fee goes into the cost of every crossing. Some shippers will see it in their freight quotes."
4. **"Let's draft a reply."** `→ reply`

## reply

1. **"A short, polite acknowledgement. Nothing more."** `[aroun loyalty +1]` `[flag: mondrath_reply = 1]`
   ↳ > **Celeste Aroun:** "I'll acknowledge receipt. They may take that as acceptance. The note will record exactly what we said."
2. **"A formal protest. Kunasai expects to be consulted."** `[mondrath relation -1]` `[mondrath aggressiveness_rv +2]` `[+1 IDEN]` `[nf opinion +1]` `[flag: mondrath_reply = 2]`
   ↳ > **Celeste Aroun:** "I'll put the request for consultation in writing. The published charge still takes effect in September unless Mondrath issues a new notice."
3. **"Propose talks on the Strait, together with Vassel."** `[cost: 1 EPI]` `[mondrath relation +1]` `[flag: mondrath_reply = 3]`
   ↳ > **Celeste Aroun:** "I'll send both capitals an invitation. We can suggest Katanaí and ask them what dates they can make."
4. **"Don't reply at all."** `[mondrath relation -1]` `[mondrath aggressiveness_rv +1]` `[flag: mondrath_reply = 0]`
   ↳ > **Celeste Aroun:** "I'll file the letter. The port has the public schedule. The Chancellery will see that we left its own letter unanswered."

## close

1. **Return the letter to Aroun**

→ END
