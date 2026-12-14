---
id: gov-lab
title: "Places for graduates"
kind: briefing
location: tekoku
required: false
chapter: 5
turn: 3
when: "turn == 3 && (flag.strawberry_research || flag.veldmoor_exchange == 'accepted' || flag.initiative.higher_ed)"
background: president-office
portraits: [kaval]
---

## opening

> **Helena Kaval:** "The universities have asked for a second intake of engineers. They have enough lecturers for one course."

> `[if: flag.strawberry_research]` **Helena Kaval:** "Strawberry will take a class on placement. The company wants first refusal on the graduates."

> `[if: flag.tapira_trial_recorded]` **Helena Kaval:** "The Tapira cooperative has sent its measurements. The agriculture faculty could use those plots for fieldwork."

1. **"Keep the current intake."** `[flag: lab_class = hold]`
   ↳ > **Helena Kaval:** "I'll send the universities the existing schedule."
2. **"Fund placements at Atiaiaba."** `[cost: 5 FC]` `[flag: lab_class = placement]` `[education_rv +1 @ tekoku]`
   ↳ > **Helena Kaval:** "I'll ask the firms to publish the vacancies together."
3. **"Fund the agriculture course."** `[show if: flag.tapira_trial_recorded]` `[cost: 5 FC]` `[flag: lab_class = plots]` `[education_rv +1.5 @ tapira]`
   ↳ > **Helena Kaval:** "The students can start with the farms that took part in the trial."

→ END
