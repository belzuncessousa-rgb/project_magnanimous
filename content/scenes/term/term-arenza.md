---
id: term-arenza
title: "Terms with Arenza"
kind: briefing
location: arenza
required: false
scheduled: true
when: "done.p2-arguedas && flag.np_seed >= 1"
background: president-office
portraits: []
chapter: 6
turn: 3
---

## opening

> **Tomás Arguedas:** "Our commission can put the first agreed procedure into use. If you want obligations beyond that, my government has to see the text."

1. **"Sign the shared operating arrangements."** `[flag: arenza_terms = signed]` `[arenza relation +3]`
   ↳ > **Tomás Arguedas:** "I’ll send the start notice to both offices."
2. **"Ask for narrower terms."** `[flag: arenza_terms = revision]`
   ↳ > **Tomás Arguedas:** "Mark the provision you can keep. I’ll carry that wording home."
3. **"Leave the draft unsigned."** `[flag: arenza_terms = held]`
