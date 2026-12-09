---
id: fiscal-accounts
title: "What We Can Give a Date For"
kind: briefing
location: capital
required: true
background: president-office
portraits: [livia, marne]
chapter: 4
turn: 3
---

## opening

Livia has placed cabinet papers at each seat. Yours includes a letter from a regional office. Someone has drawn a line under the words *awaiting further instructions*.

> **Livia Harvan:** "That's the answer they gave last month. This week they're being asked for a date."

> `[if: flag.project1_awarded && !flag.project1_operating]` **Tobias Marne:** "The office has the signed order for the first site. It can tell people which work is covered. I've asked for the inspection dates the contractor will put in writing."

> `[if: flag.project1_operating]` **Tobias Marne:** "The first site has a notice up for the part that's open. The letter is about the work beyond it. They want to know whether they can put a date on that too."

> `[if: flag.project3_awarded]` **Tobias Marne:** "There's a separate schedule for the extra order you signed in February. The district has been getting calls about both."

> `[if: flag.works_incident_response == 'inquiry']` **Tobias Marne:** "The families of the two men who died at the bridge asked for the inquiry report. I've given them the name of the clerk who'll release it. I can't give them a date until the chair signs."

> `[if: flag.works_incident_response == 'compensation']` **Livia Harvan:** "One of the widows sent back our letter about the compensation. She'd also asked when the crane was last inspected. Nobody answered that part."

> `[if: flag.works_incident_response == 'replacement']` **Tobias Marne:** "The new contractor's name is on the bridge notice. The union still wants the inspection records from the firm you took off the job."

> `[if: flag.works_incident_response == 'audit']` **Tobias Marne:** "The city has given each of the three households a copy of the repair order. It wants to publish the trench inspection dates street by street."

> `[if: flag.works_incident_response == 'advance']` **Tobias Marne:** "The city has our payment for the three houses. The contractor disputes the bill. I've told the families that argument can go on without them."

> `[if: flag.works_incident_response == 'hushed']` **Livia Harvan:** "The three houses are in the repair accounts. The public works notice doesn't say what happened to them. One of the owners wants a copy of the original report."

> `[if: flag.project1_awarded == 1 && flag.project_delayed]` **Tobias Marne:** "When you put the road on hold, the river councils asked for a date to see the revised plan. They want it before the next meeting, while there's still time to read it."

> `[if: flag.project1_awarded == 1 && flag.cartel_toll]` **Tobias Marne:** "The contractor's account for the road still has a charge against every delivery. The district wants to know whose receipt it should ask for."

> `[if: !flag.project1_awarded && flag.great_project]` **Tobias Marne:** "They can show people the plans we're looking at. I don't want them promising a start date until we've signed an order and found the money."

> `[if: !flag.project1_awarded && !flag.great_project]` **Tobias Marne:** "We have no federal project to announce. I can give them the date of the next investment review. That's as far as I can go."

1. **"Prepare a public reply. Include the dates we can confirm."** `[flag: fiscal_accounts_instruction = public_reply]`
   ↳ > **Livia Harvan:** "I'll clear the draft against the departments' records before the office issues it."
2. **"Give me a timetable for the orders already authorized."** `[flag: fiscal_accounts_instruction = timetable]`
   ↳ > **Livia Harvan:** "Let me ring the districts before I put a date beside anything. Last month somebody pinned my working copy up in a waiting room. The other proposals can come back at the budget review."
3. **"Keep the present agenda."** `[flag: fiscal_accounts_instruction = current]`
