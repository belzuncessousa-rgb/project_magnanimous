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

`[if: flag.crisis_nf_mobilization]` The Tekoku assembly's clerk brings a petition on state revenue and authority over its own offices. The date beneath the heading is the week after the rally in the cathedral square. Two assembly groups have signed.

`[if: !flag.crisis_nf_mobilization]` The Tekoku assembly's clerk brings a petition on representation and joint appointments. Two assembly groups have signed. The clerk has marked the part on the board's appointments with a slip of paper.

> **Clerk:** "One group asks for a hearing. The other has filed a motion to stop sending members to the joint appointments board if it gets no answer. The motion is still with the assembly."

The clerk opens the list of vacancies. Two are at the registry and one at the passenger office.

> **Clerk:** "The woman at the passenger office is covering both windows on Fridays. The board is meant to appoint her relief. The current staff can keep the counters open, but if the assembly withdraws its members, those appointments have to wait."

> **Clerk:** "A hearing date would give me something to take back to the assembly. You'd only be agreeing to hear them out. The rules on seats and appointments would stay as they are."

1. **"Give the assembly a date to put its case to the government."** `[flag: tekoku_representation_answer = hearing]`
   ↳ The secretariat enters the hearing on the calendar. The clerk wires the assembly the date and asks it to bring the petition and the vacancy list.
2. **"Keep the petition on file without setting a date."** `[flag: tekoku_representation_answer = deferred]`
   ↳ The clerk waits for the ink to dry on the assembly's receipt. "They'll ask me what day to come back," she says. She folds it with the empty space for the hearing date on the inside.
