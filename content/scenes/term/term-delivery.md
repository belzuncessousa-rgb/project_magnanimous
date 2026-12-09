---
id: term-delivery
title: "A Section in Use"
kind: briefing
location: capital
required: false
when: "flag.project1_operating && (chapter > 4 || (chapter == 4 && turn >= 3))"
background: president-office
portraits: [marne, livia]
---

## opening

Marne sets the order you signed on one side of the plan and the notice from the local office on the other.

> `[if: flag.project1_awarded == 1 && flag.taua_award_scope == 'road']` **Tobias Marne:** "The notice confirms that the survey road and landing at Tauá are in use. That is the scope we signed. The loading yard still needs its own order."

> `[if: flag.project1_awarded == 1 && flag.taua_award_scope == 'yard']` **Tobias Marne:** "The cleared loading yard at Tauá is in use. This boundary is the one in the signed access terms. The road to the third landing is outside it."

> `[if: flag.project1_awarded == 1 && flag.taua_award_scope == 'full']` **Tobias Marne:** "The local office confirms the full Tauá yard is in use. The councils' objections are still in the file. The notice gives the boundary of the work that's open."

> `[if: flag.project1_awarded == 1 && !(flag.taua_award_scope == 'road' || flag.taua_award_scope == 'yard' || flag.taua_award_scope == 'full')]` **Tobias Marne:** "Tauá has an operating notice. The site office marked the area it can use on this copy."

> `[if: flag.project1_awarded == 4 && flag.rail_award_alignment == 'tapira']` **Tobias Marne:** "The junction by the Tapira warehouses is taking freight. The notice has the agreed schedule of loading charges. The operator is to charge the same for the same load at either gate."

> `[if: flag.project1_awarded == 4 && flag.rail_award_alignment != 'tapira']` **Tobias Marne:** "The first junction is taking freight at the existing yard. The operator lists the connections in use and takes bookings at the yard office. The rest of the line has a separate schedule."

> `[if: flag.project1_awarded == 6 && flag.sanitation_first_service == 'upper_lane']` **Tobias Marne:** "The first houses up on the lane are connected. The utility sent us the addresses. We still need a separate order for the lower blocks."

> `[if: flag.project1_awarded == 6 && flag.sanitation_first_service != 'upper_lane']` **Tobias Marne:** "We've got the first houses connected in the lower blocks. Here are the addresses. We'll need another order for the streets up the hill."

> `[if: !(flag.project1_awarded == 1 || flag.project1_awarded == 4 || flag.project1_awarded == 6)]` **Tobias Marne:** "This notice gives the part the local office has actually opened. The remaining work has its own page."

> `[if: done.p3-project-incident && flag.project1_schedule_revised]` **Tobias Marne:** "We kept the revised schedule from the incident in this file. This notice is the later record of the section that's in use."

> `[if: done.p3-project-incident && !flag.project1_schedule_revised]` **Tobias Marne:** "We've kept the incident report on file. The office running this section sent us a separate notice. It only covers the service they've been able to confirm."

1. **"Publish the opening notice for this phase."** `[flag: project1_public = true]`
   ↳ > **Tobias Marne:** "I'll send the notice and the plan to the local office so people can see what it covers when they ask."
2. **"Check who still needs access."** `[flag: project1_access_review = true]`
   ↳ > **Livia Harvan:** "There's usually somebody who can see the works from the kitchen window and still can't use them. I'd like the local offices to send me those letters. We can see what it would take to reach the people who wrote them."
