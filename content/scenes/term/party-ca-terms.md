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

## opening

Livia shows in Roan Telves and Maria Curite. Telves leads the Civic Alliance and its Senate bench. He has brought one folded page and waits for Livia to show him where to sit before he takes it out. Curite, the Alliance senator who won the Laurel Award for her research, sets a notebook in front of her.

> **Livia Harvan:** "Senator Telves asked for a word before the government puts its constitutional draft together. He has a clause he'd like you to see."

> **Roan Telves:** "We have eight senators. I expect you'll be speaking to all eight before the vote. I thought you should see what we've been asking for."

He unfolds the page and slides it across the desk. The first paragraph covers senior government appointments.

> `[if: flag.port_appointed == 'opp']` **Roan Telves:** "At the port, the OPP sent you its nominee and he was appointed. If someone else wanted the job, where would they have applied? Under our clause there would have been a public notice before any name went forward."

→ terms

## terms

> **Roan Telves:** "We want senior public offices filled by open competition, with the results published. I am asking you to put the rule in the government's draft. The Alliance can consider it alongside the rest of the text when you file it."

Livia reads to the end of the paragraph.

> **Livia Harvan:** "We'd need to speak to Odel. The current appointment rules are part of how he secures his bench's support."

> **Roan Telves:** "Minister Kaval showed us the teaching vacancies in Mognagna and Ibira. I spoke to a head teacher who's covering two classes herself. She asked whether she can advertise the second post before the next term."

> **Roan Telves:** "If you leave our clause out, I would ask for a commitment on Education instead. At the final allocation we'll need to see at least an increase in Education. If you can afford the full expansion, so much the better. I'll leave it to you and Kaval to decide where it goes. My bench will still have to decide how to vote on the text."

1. **"The selection rule goes in the government's text."** `[flag: ca_terms = merit]` `→ donations`
   ↳ > **Roan Telves:** "I'll send the wording to Livia for the drafting table. We'll read the filed text before we vote."
2. **"Not the clause. The education commitment, funded to the end of the term."** `[cost: 1 IPI]` `[flag: ca_terms = education]` `[ca opinion_rv +2]` `→ donations`
   ↳ Curite writes down the words 'final allocation'.
   ↳ > **Roan Telves:** "I'll ask to see the Education page when the final case closes."
3. **"Keep your paper, Senator. The government makes no promise today."** `[flag: ca_terms = none]` `[ca opinion -1]` `→ donations`
   ↳ Telves folds the page along its crease.
   ↳ > **Roan Telves:** "Very well. We'll read what you file and take it to the bench."

## donations

Telves waits while Curite finishes her note.

> **Roan Telves:** "One more thing before I go. We're bringing a proposal to the Senate on large donations to churches. We'll propose a public register and ask the Treasury to treat gifts above a set amount as income. It'll have a sitting of its own. I thought you'd appreciate a little warning."

> **Livia Harvan:** "The Faith and Family Front will come to this office the same afternoon."

> **Roan Telves:** "I'll send their bench a copy as well. Good day, Madam President."

Curite closes her notebook and follows him out.

1. **Return to work.**

→ END
