---
id: party-ca-terms
title: "The Alliance's Condition"
kind: briefing
location: capital
required: true
scheduled: true
when: "seats.ca > 0 && !flag.pec_ready"
background: president-office
portraits: [telves, livia, curite]
chapter: 3
turn: 3
---

⚙️ The Civic Alliance's price for its votes on the constitutional package, one season before the drafting table. Roan Telves offers the Alliance's bench on its own terms: competence before patronage. Three answers: the merit clause, education funding, or nothing. Writes `ca_terms` (merit / education / none). Readers: `term-pec-draft` (the selection rule is on the table only after `merit`), the second reading (the Alliance's objection to one vote per state is bought through the clause, in the bill's clause table), one epilogue line (`constitution.service`). Plays once; not skippable while the Alliance holds seats. Maria Curite attends and does not speak.

## opening

⚙️ Telves arrives with a short paper and one colleague. Courteous, cold, sure he is right. He does not ask for money or offices and says so.

Livia shows in Roan Telves, who leads the Civic Alliance, and Maria Curite, who sits beside him and opens a notebook.

> **Roan Telves:** "Madam President. The Alliance has eight votes in the Senate. A constitutional text needs sixty. I have come to say what ours cost before anyone else quotes you a figure."

> **Roan Telves:** "We do not ask for an office, and we do not ask for money for our districts. We ask how the Republic chooses the people who run it."

> `[if: flag.port_appointed == 'opp']` **Roan Telves:** "I have the file on the port appointment with me. A party nominated a man and the man was appointed. That is the practice we would like to end."

→ terms

## terms

⚙️ The price, stated once. The clause: senior offices filled by competitive selection, written into the constitutional text. The alternative he will accept: the education commitment funded. Livia says what each costs with the other benches.

> **Roan Telves:** "One clause. Senior public offices are filled by competitive selection, with the list published. Put it in the government's text and the Alliance votes for the text."

> **Livia Harvan:** "Odel fills offices for a living. He will count that clause against the whole package."

> **Roan Telves:** "If the clause is too much for your coalition, there is a second way to show us you are serious. Fund the education commitment in full and keep it funded to the end of the term."

1. **"The selection rule goes in the government's text."** `[flag: ca_terms = merit]` `→ donations`
   ↳ > **Roan Telves:** "Then you will find it on the drafting table, in our wording. We will read the filed text before we vote."
2. **"Not the clause. The education commitment, funded to the end of the term."** `[cost: 1 IPI]` `[flag: ca_terms = education]` `[ca opinion_rv +2]` `→ donations`
   ↳ > **Roan Telves:** "We will look at the final allocation, not at this conversation."
3. **"Keep your paper, Senator. The government makes no promise today."** `[flag: ca_terms = none]` `[ca opinion -1]` `→ donations`
   ↳ > **Roan Telves:** "Then we will vote on each clause as we read it. You have been told what we read for."

⚙️ `ca_terms = education`: the Education total must be at least increased at the final allocation. Reader: Telves's call at the record review (`term-record-review`, 7.1), which checks it against the Education total of the final allocation.

## donations

⚙️ Before leaving, Telves gives notice of a second clause the Alliance will file at a later sitting: disclosure of large donations to churches. He tells Lara now so she does not hear it from the Faith and Family Front. No choice here. The scene that follows it up is `party-fff-donations` (5.3), still to build.

> **Roan Telves:** "One more thing, so that you hear it from us. At a later sitting the Alliance will file a clause on large donations to churches: the sums and the donors, published. It is not in today's price."

> **Livia Harvan:** "The Faith and Family Front will come to this office the same afternoon."

> **Roan Telves:** "I expect so. Good day, Madam President."

Curite closes her notebook and follows him out.

1. **Return to work.**

→ END
