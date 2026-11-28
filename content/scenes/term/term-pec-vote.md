---
id: term-pec-vote
title: "The Constitutional Vote"
kind: briefing
location: capital
required: true
scheduled: true
order: 13
background: president-office
portraits: [livia, lessa]
chapter: 4
turn: 1
---

## opening

> **Livia Harvan:** "The clerk has one version. The Senate votes on the complete text."

1. **"Call the vote."** `[show if: flag.pec_ready]` `[vote: term_pec]`
2. **"Let Lessa take her own text to the floor."** `[show if: flag.pec_representation == 'independent']` `[flag: pec_representation = population]` `[vote: term_pec]`
3. **"Let the current rules stand."** `[flag: pec_withdrawn = true]`
