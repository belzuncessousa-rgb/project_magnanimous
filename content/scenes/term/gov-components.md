---
id: gov-components
title: "A domestic supplier"
kind: briefing
location: tekoku
required: false
chapter: 7
turn: 1
when: "turn == 1 && (flag.parts_ready && !flag.parts_order)"
background: president-office
portraits: [kaval]
---

## opening

A sample handset sits beside a supplier's quotation. The small motor inside it still comes from abroad.

> **Helena Kaval:** "Strawberry wants to test a local motor assembly. The supplier can get material from Tauá, and the engineers at Atiaiaba have a design."

> `[if: flag.project.2 == 'operating']` **Helena Kaval:** "The campus can run the endurance tests this term. The laboratory has a free bench on Fridays."

> `[if: flag.project.2 != 'operating']` **Helena Kaval:** "The university has offered its testing room for the first batch."

> **Helena Kaval:** "Works wants a government purchase order. He says the banks will lend against it."

1. **"Let Strawberry place its own order."** `[flag: parts_order = private]`
   ↳ > **Helena Kaval:** "I'll send Works the supplier's price. He can decide whether to wait."
2. **"Buy a trial batch for the public service."** `[cost: 8 FC]` `[flag: parts_order = trial]`
   ↳ > **Helena Kaval:** "I'll make acceptance conditional on the test results. We'll need a steady supply from Tauá."
3. **"Keep the research open to other firms."** `[flag: parts_order = licence]` `[education_rv +1 @ tekoku]` `[works loyalty -1]`
   ↳ > **Helena Kaval:** "The university can license the design through its teaching programme."

→ END
