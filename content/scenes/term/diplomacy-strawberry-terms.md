---
id: diplomacy-strawberry-terms
title: "Strawberry on the Market Schedule"
kind: briefing
location: capital
required: false
background: president-office
portraits: [aroun, works, kaval]
chapter: 6
turn: 2
when: "done.p3-strawberry && flag.strawberry_research && flag.initiative.higher_ed && done.p2-pryce && flag.pryce_tone == 3"
---

## opening

The Federation has sent Aroun a trade proposal. She puts its schedule beside Strawberry's production calendar. Martin Works has marked the dates when his assembly lines change over to their next models.

> **Celeste Aroun:** "The Federation wants a twelve-month pilot exempting its finished handsets from Kunasai's handset duties. It hasn't offered the same access to Kunasaian handsets. Their embassy can take changes back to its trade ministry."

> **Martin Works:** "A year is one product cycle. If you want me to bid for suppliers while the price is changing, give me the same chance to sell there."

> **Helena Kaval:** "The university can keep the teaching programme under its existing agreement. Its budget doesn't include any extra investment from Strawberry."

1. **"Submit the twelve-month pilot for review as offered."** `[flag: market_access_instruction = offered]`
   ↳ > **Celeste Aroun:** "I'll send the original text back and ask which approvals their ministry needs."
2. **"Ask for a six-month phase-in, reciprocal access and a review at month nine."** `[flag: market_access_instruction = counter]`
   ↳ Aroun reads those three points back before she sends the reply.
3. **"Ask for a separate university and training agreement."** `[flag: market_access_instruction = sever]`
   ↳ Aroun returns the handset schedule unsigned and asks which training provisions the Federation can carry separately.
4. **"Decline the pilot."** `[flag: market_access_instruction = decline]`
   ↳ Works turns back to the dates his suppliers already use.
