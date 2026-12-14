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

The people in the gallery stand when you come in. A woman halfway down the row stays sitting and somebody behind her asks her to take off her hat. In the room where they're going to decide whether you keep your job, two people are having an ordinary whispered argument about seeing over a hat.

The committee clerk puts the exhibit list in front of you. The copy on the committee's table is open to the same page.

> **Committee clerk:** "We're here to hear your response to the evidence on this list. The Senate will decide whether you remain in office. Before we begin, you have the right to submit your resignation."

> `[if: flag.inquiry_at_immunity && (flag.constitution.immunity == 'president' || flag.constitution.immunity == 'both')]` **Committee clerk:** "We've checked the dates. The inquiry was open before the presidential clause came into force. The exhibits stay on the list."

> `[if: !flag.inquiry_at_immunity && (flag.constitution.immunity == 'president' || flag.constitution.immunity == 'both')]` **Committee clerk:** "The presidential clause governs the Justice Ministry. The Senate retains its power to hear evidence on removal."

> `[if: flag.service_charge]` **Committee clerk:** "The Senate has added an article on the political office. The appointment orders and the President's answer to the budget committee are attached."

> `[if: flag.service_charge && flag.valadares_dead]` **Committee clerk:** "The independent bench has also submitted the order bearing your signature in the Valadares case."

> `[if: flag.case_source == 'port']` **Committee clerk:** "The exhibits include the quay log and the return your office sent to the first committee. Two skippers signed for the same tide. The return lists one. You may address the difference."

> `[if: flag.hearing_records == 'withheld']` **Committee clerk:** "The committee's request in July went unanswered. It proceeds on the records it obtained elsewhere. The government's own are noted as withheld."

> `[if: flag.hearing_counsel]` **Committee clerk:** "We have your lawyer's signed reply on the record. You can also address the committee yourself today."

> `[if: flag.amanda_status == 'witness']` **Committee clerk:** "The committee has requested Amanda Troes's notebooks. She has said she will bring them herself. The request is on the list."

> `[if: flag.press_pressured]` **Committee clerk:** "The Ledger's proprietor supplied a statement about being asked to hold a story. That statement is entered as an exhibit."

1. **"Answer the evidence at the hearing."** `[flag: hearing_answered = true]`
   ↳ > **Committee clerk:** "I'll enter your answer with the exhibits it refers to. The record goes to the Senate with the committee's report."
2. **"Sign the notice of resignation."** `[flag: term_ending = resigned]` `[flag: resignation_reason = hearing]` `[flag: ending_free_to_travel = true]` `[flag: ending_private_contact_available = true]`
   ↳ The clerk enters the effective time on both copies and marks the office due to receive the signed notice.
