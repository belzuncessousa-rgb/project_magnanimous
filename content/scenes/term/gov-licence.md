---
id: gov-licence
title: "The repeat order"
kind: briefing
location: tekoku
required: false
chapter: 8
turn: 1
when: "turn == 1 && (flag.parts_order == 'delivered' && !flag.tekoku_external_jurisdiction)"
background: president-office
portraits: [kaval]
---

## opening

> **Helena Kaval:** "A second buyer has asked for the specifications. The university owns the testing procedure. Strawberry owns the tooling."

> **Helena Kaval:** "Works would like a year to fill his order before we license the test to a competitor."

1. **"Give Strawberry the year."** `[flag: parts_rights = exclusive]` `[works loyalty +1]` `[business opinion +1]`
   ↳ > **Helena Kaval:** "I'll set an expiry date in the agreement."
2. **"License the procedure to all qualified firms."** `[flag: parts_rights = open]` `[works loyalty -1]` `[education_rv +0.5 @ tekoku]`
   ↳ > **Helena Kaval:** "We'll publish the test at the next faculty meeting."

→ END
