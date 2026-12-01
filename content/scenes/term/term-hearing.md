---
id: term-hearing
title: "The Hearing"
kind: briefing
location: capital
required: true
scheduled: true
when: "flag.hearing_requested"
order: 0
background: president-office
portraits: []
chapter: 8
turn: 1
---

## opening

⚙️ The hearing (corruption dossier; draft 2 B). It follows the committee's request of 7.3 by one turn, or arrives without the government's records when that request was ignored (`hearing_records == 'withheld'`, engine). Two ways out, both Lara's own: answer the exhibits (the finding comes at 8.2: `term-hearing-finding`) or resign (`term_ending = resigned`, `resignation_reason = hearing`). Nobody advises her. Amanda's notebook is on the committee's list when she kept one as a witness (`amanda_status == 'witness'`). Tone: a clerk's voice; the weight is in what is listed.

> **Committee clerk:** "The proceeding doesn’t transfer the office on its own. You can answer the exhibits or file a resignation on the stated terms."

> `[if: flag.hearing_records == 'withheld']` **Committee clerk:** "The committee's request in July went unanswered. It proceeds on the records it obtained elsewhere. The government's own are noted as withheld."

> `[if: flag.hearing_counsel]` **Committee clerk:** "Counsel's reply is entered. The committee notes that the President did not sign it."

> `[if: flag.amanda_status == 'witness']` **Committee clerk:** "The committee has asked for the personal secretary's notebooks. She has said she will bring them herself."

> `[if: flag.press_pressured]` **Committee clerk:** "Exhibit nine is a statement from the Ledger's proprietor about a telephone call in February."

1. **"Answer the evidence at the hearing."** `[flag: hearing_answered = true]`
   ↳ > **Committee clerk:** "I’ll send you the same exhibits the committee has."
2. **"Sign the notice of resignation."** `[flag: term_ending = resigned]` `[flag: resignation_reason = hearing]` `[flag: ending_free_to_travel = true]` `[flag: ending_private_contact_available = true]`
   ↳ > **Committee clerk:** "I’ll give the clerk the effective time and the name of the office entitled to receive it."
