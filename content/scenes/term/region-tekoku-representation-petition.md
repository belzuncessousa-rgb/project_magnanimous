---
id: region-tekoku-representation-petition
title: "The Assembly's Petition"
kind: briefing
location: capital
required: false
when: "flag.crisis_impasse && approval@tekoku <= 20"
background: president-office
portraits: []
chapter: 5
turn: 1
---

## opening

The Tekoku assembly's clerk hands Amanda a petition on representation and joint appointments. Two assembly groups have signed it. One asks for another federal hearing. The other has filed a motion to suspend its participation in the joint appointments board if there is no answer.

> **Clerk:** "The board normally fills vacancies at the registry and the passenger office. The current staff will keep the counters open. The next appointments will have to wait if the assembly stops sending its members."

1. **"Give the assembly a date to put its case to the government."** `[flag: tekoku_representation_answer = hearing]`
   ↳ Amanda enters the meeting on the shared calendar. The clerk wires the assembly the date before leaving.
2. **"Keep the petition on file without setting a date."** `[flag: tekoku_representation_answer = deferred]`
   ↳ The clerk asks Amanda to stamp a copy with the receipt date and takes it back to the assembly.
