---
id: term-project-access-reply
title: "Beyond the Opening Notice"
kind: briefing
location: capital
required: false
when: "flag.project1_access_review && chapter >= 5"
background: president-office
portraits: [marne]
---

## opening

> `[if: flag.project1_operating == 6]` **Tobias Marne:** "The utility has marked the streets outside the first sanitation order. It takes service requests at the district counter. A second phase still needs its own order."

> `[if: flag.project1_operating == 4]` **Tobias Marne:** "The yard has the addresses it can serve. The villages beyond those routes can file loading requests with the operator. Planning still owes them an estimate for the next connection."

> `[if: flag.project1_operating == 1 && flag.taua_award_scope == 'road']` **Tobias Marne:** "The notice covers the survey road and the landing. The councils have copies of the map. A loading yard would still need a separate order."

> `[if: flag.project1_operating == 1 && flag.taua_award_scope != 'road']` **Tobias Marne:** "The yard operator has filed the boundary that it can work inside. Requests beyond it go through the title office. Work there needs its own clearance."

1. **"Give applicants the review contact and the verified boundary."** `[flag: project1_access_reply = public]`
   ↳ The district offices post the boundary with the address for requests. The existing order continues under the same terms.
2. **"Put the uncovered requests on the next planning docket."** `[flag: project1_access_reply = docket]`
   ↳ Planning assigns the uncovered requests a docket reference. They can come back for a separate estimate.
