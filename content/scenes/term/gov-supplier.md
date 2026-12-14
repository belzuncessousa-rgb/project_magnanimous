---
id: gov-supplier
title: "A tender for uniforms"
kind: briefing
location: mognagna
required: false
chapter: 6
turn: 1
when: "turn == 1 && (flag.public_credit && !flag.credit_workshop)"
background: president-office
portraits: [fontes]
---

## opening

> **Alexander Fontes:** "A workshop in the old cinema has applied to supply school uniforms. The development bank is financing its machines."

> `[if: infrastructure@mognagna < 42]` **Alexander Fontes:** "The depot wants the whole order in one load. The road into town still takes vans."

> `[if: infrastructure@mognagna >= 42 && stability@mognagna < 60]` **Alexander Fontes:** "A lorry can reach the workshop. Its insurer has put the night run under review."

> `[if: infrastructure@mognagna >= 42 && stability@mognagna >= 60]` **Alexander Fontes:** "The carrier has quoted a through rate. The schools want a firm date before they place the order."

1. **"Use the normal tender."** `[flag: tender = standard]`
   ↳ > **Alexander Fontes:** "I'll ask the bank how the first instalment went."
2. **"Finish the depot approach."** `[cost: 6 FC]` `[flag: tender = road]` `[infrastructure +2 @ mognagna]`
   ↳ > **Alexander Fontes:** "The road office will include the other businesses on that block."
3. **"Coordinate the municipal delivery rounds."** `[cost: 4 FC]` `[flag: tender = rounds]` `[stability +2 @ mognagna]`
   ↳ > **Alexander Fontes:** "I'll have the town circulate the new hours to all the carriers."

→ END
