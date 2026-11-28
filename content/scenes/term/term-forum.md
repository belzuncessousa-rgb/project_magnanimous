---
id: term-forum
title: The Question from the Other Lectern
kind: personal
location: capital
chapter: 8
turn: 2
required: false
when: "flag.campaign_active && !flag.withdrawn && !flag.campaign_stopped"
portraits: [lucas, solano]
background: president-office
---

## opening

The moderator has put a clock on the table between the lecterns. She asks each candidate to wait for the light before answering. From your place you can see the last row of seats filling while she explains the rules.

> `[if: flag.candidate != 'cp']` **Lucas Belzens:** "This tells an investor when a decision is expected. It doesn't tell an applicant when the office will answer. What are you prepared to publish about that?"

> **Edvar Solano:** "People in Tekoku have heard what their local officials think. They'd like to know what the President is prepared to do, and which office has the authority to do it."

1. **"Publish how long each approval takes."** `[show if: flag.candidate != 'cp']` `[flag: forum_publication_undertaking = true]`
   ↳ > **Lara Vento:** "Applicants should be able to see when a file arrived and when the office expects to decide it."
2. **"Explain which offices have authority now."** `[flag: forum_authority = stated]`
   ↳ > **Lara Vento:** "The state office can answer questions on the services it runs. A transfer of authority would need to be set out in the measure that authorizes it."
3. **"Enter the existing programme in the record."** `[flag: forum_unchanged = true]`
4. **"Read the responsible offices from the Senate register."** `[show if: flag.mertens_petition_result == 'public_register']` `[flag: forum_authority = register]`
   ↳ > **Lara Vento:** "The district petition has a public reference. I'll read the entries for transport and clinic access. Anyone who was sent elsewhere can cite the office listed here."

The moderator reads your answer back. When the red light goes out, the audience still waits for her to tell them they can stand.

→ END
