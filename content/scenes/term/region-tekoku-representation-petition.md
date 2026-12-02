---
id: region-tekoku-representation-petition
title: "The Assembly's Petition"
kind: briefing
location: capital
required: false
when: "(flag.crisis_impasse || flag.crisis_nf_mobilization) && approval@tekoku <= 20"
background: president-office
portraits: []
chapter: 5
turn: 1
---

⚙️ Tekoku's petition (nationalism dossier C1 and its review, item 2; _MERGED-PROPOSAL.md section A). Two doors open it while Tekoku's approval is low: the seat impasse (the door that existed) and the National Front's rally (`crisis_nf_mobilization`, content/crises.json: the meter is fed by what the constitutional sitting left Tekoku in money and authority). The opening sentence follows the door: after the rally the petition is about revenue and authority; otherwise about representation and joint appointments (the approved text). The decision and its readers are unchanged: `tekoku_representation_answer` = hearing / deferred, read by the engine at 6.1 (the joint board) and by `region-tekoku-status`. Deferred to the orchestrator: closing the impasse door unless a seat schedule that lowers Tekoku is in force, which means rewriting tests/routes/tekoku.test.ts.

## opening

`[if: flag.crisis_nf_mobilization]` The Tekoku assembly's clerk hands Amanda a petition on the state's revenue and its authority over its own offices. It was drafted the week after the rally in the cathedral square. Two assembly groups have signed it. One asks for a federal hearing. The other has filed a motion to suspend its participation in the joint appointments board if there is no answer.

`[if: !flag.crisis_nf_mobilization]` The Tekoku assembly's clerk hands Amanda a petition on representation and joint appointments. Two assembly groups have signed it. One asks for another federal hearing. The other has filed a motion to suspend its participation in the joint appointments board if there is no answer.

> **Clerk:** "The board normally fills vacancies at the registry and the passenger office. The current staff will keep the counters open. The next appointments will have to wait if the assembly stops sending its members."

1. **"Give the assembly a date to put its case to the government."** `[flag: tekoku_representation_answer = hearing]`
   ↳ Amanda enters the meeting on the shared calendar. The clerk wires the assembly the date before leaving.
2. **"Keep the petition on file without setting a date."** `[flag: tekoku_representation_answer = deferred]`
   ↳ The clerk asks Amanda to stamp a copy with the receipt date and takes it back to the assembly.
