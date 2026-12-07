---
id: region-taua-second-scope
title: "The Area Named in the Agreement"
kind: briefing
location: ibira
required: false
scheduled: false
when: "flag.great_project2 == 1 && flag.project1_awarded != 1 && ((chapter == 5 && turn == 3) || (chapter == 6 && turn == 1))"
background: president-office
portraits: [marne]
follows: term-project-second   # merged by meeting (revision, December 2026): Marne is still at the model table when the mine is the second project
---

## opening

Tuyú lays the council minutes over one corner of Marne's survey. Two signatures appear beside the old loading yard. On the page for the third landing she has put the request for a hearing. Its road is outside the marked boundary.

> `[if: !done.p2-site-taua]` **Iracema Tuyú:** "The title office asked us to review the reserve appraisals before the second selection. These minutes are from our meetings last month. We could settle the yard while the rest was still under consideration."

> **Iracema Tuyú:** "The signatures cover the yard on this map. The title office cleared the same parcel. The people from the third landing still want their hearing before anyone signs for work on their side."

> **Tobias Marne:** "I can draw the order up to this line and price the yard alone. The application for the landing and its road would have to go through the hearing and a separate clearance."

1. **"Use the cleared yard as the limit of the work order."** `[flag: taua_second_scope = yard]`
   ↳ Marne sends the cleared parcel and access terms for a draft order. Tuyú keeps the hearing request with the map of the landing.
2. **"Keep the work order on hold for the third landing's hearing."** `[flag: taua_second_scope = hearing]` `[flag: project2_held = true]`
   ↳ The contract office keeps the order unsigned. Tuyú sends the hearing request through the title office.
