---
id: term-delivery-late
title: "The Copy for the Next Team"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.great_project2"
background: president-office
portraits: [marne]
chapter: 7
turn: 3
---

## opening

> `[if: flag.project2_operating]` **Tobias Marne:** "The first phase is open. The office that runs it has signed the notice."

> `[if: !flag.project2_operating]` **Tobias Marne:** "We have a work schedule. The incoming office still needs an opening decision before it can quote a date."

1. **"Attach the outstanding payments."** `[flag: project_handover = finance]`
2. **"Attach the next service decision."** `[flag: project_handover = operations]`
