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

Tuyú puts the council minutes next to the revised survey. Two communities signed for work within the old loading yard. The third asked for its own hearing. Its landing and access road are outside the signed boundary.

> `[if: !done.p2-site-taua]` **Iracema Tuyú:** "The title office asked us to review the reserve appraisals before the second selection. These minutes are from our meetings last month. We could settle the yard while the rest was still under consideration."

> **Iracema Tuyú:** "The signatures cover the yard on this map. The title office cleared the same parcel. The people from the third landing still want their hearing before anyone signs for work on their side."

> **Tobias Marne:** "I can bring a work order for the yard alone. Any expansion needs a new decision from the communities and the title office."

1. **"Use the cleared yard as the limit of the work order."** `[flag: taua_second_scope = yard]`
   ↳ Marne sends the marked parcel and access conditions to the contract office. Tuyú keeps the hearing request with the excluded map.
2. **"Keep the work order on hold for the third landing's hearing."** `[flag: taua_second_scope = hearing]` `[flag: project2_held = true]`
   ↳ The contract office keeps the order unsigned. Tuyú sends the hearing request through the title office.
