---
id: region-taua-second-scope
title: "The Area Named in the Agreement"
kind: briefing
location: ibira
required: false
scheduled: false
when: "flag.great_project2 == 1 && flag.project1_awarded != 1 && ((chapter == 5 && turn == 3) || (chapter == 6 && turn == 1))"
background: president-office
portraits: [marne, tuyu]
openingCast: [tuyu, marne]
follows: term-project-second   # merged by meeting (revision, December 2026): Marne is still at the model table when the mine is the second project
---

## opening

Tuyú lays the council minutes over one corner of Marne's survey. Two signatures appear beside the old loading yard. On the page for the third landing she has put the request for a hearing. Its road is outside the marked boundary.

> `[if: !done.p2-site-taua]` **Iracema Tuyú:** "The title office wanted us to go through the appraisals before you chose a second project. We met last month. As you can see from the minutes, the yard was the one part we could settle straight away."

> **Iracema Tuyú:** "The signatures cover the yard on this map. The title office cleared the same parcel. The people from the third landing still want their hearing before anyone signs for work on their side."

> **Tobias Marne:** "See this line? If we stop here, I can give you a price for the yard alone. We'd still need a hearing and separate clearance for the landing and the road."

1. **"Use the cleared yard as the limit of the work order."** `[flag: taua_second_scope = yard]`
   ↳ Marne sends the cleared parcel and access terms for a draft order. Tuyú keeps the hearing request with the map of the landing.
2. **"Keep the work order on hold for the third landing's hearing."** `[flag: taua_second_scope = hearing]` `[flag: project2_held = true]`
   ↳ Tuyú takes the hearing request to the title office. Before she goes, she turns back to check the signature line on the order for herself. It is still empty.
