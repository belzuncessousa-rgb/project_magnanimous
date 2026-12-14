---
id: gov-fee
title: "The cost of the second year"
kind: briefing
location: tekoku
required: false
chapter: 7
turn: 2
when: "turn == 2 && (!flag.tekoku_external_jurisdiction && flag.initiative.higher_ed && (flag.control.education == 'mixed' || flag.control.education == 'private'))"
background: president-office
portraits: [kaval]
---

## opening

Atiaiaba has sent a list of students who passed the first year and have yet to register for the second.

> **Helena Kaval:** "The college asked them why. For about half, the first fee falls due before their holiday jobs pay out."

> `[if: flag.lab_class == 'placement']` **Helena Kaval:** "We can arrange an advance for the class on placement. The firms know what they'll owe each student."

> **Helena Kaval:** "The bursar would take instalments from everyone if the Treasury covered the shortfall until December."

1. **"Keep the published fees and dates."** `[flag: tuition = dates]`
   ↳ > **Helena Kaval:** "I'll tell the college to release the unclaimed places on Monday."
2. **"Have the employers advance the first payment."** `[show if: flag.lab_class == 'placement']` `[flag: tuition = advance]` `[education +0.5 @ tekoku]`
   ↳ > **Helena Kaval:** "I'll ask the college to reserve those places until the firms confirm."
3. **"Underwrite instalments for the whole class."** `[cost: 7 FC]` `[flag: tuition = class]` `[education +1 @ tekoku]` `[household +0.5 @ tekoku]`
   ↳ > **Helena Kaval:** "The bursar can send out the new dates today."

→ END
