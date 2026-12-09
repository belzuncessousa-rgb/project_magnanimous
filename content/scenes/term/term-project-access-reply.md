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

> `[if: flag.project1_operating == 6]` **Tobias Marne:** "The utility’s marked the streets the crews won’t reach this time. People can apply at the district office, but we’ll need a second order before we can connect their houses."

> `[if: flag.project1_operating == 4]` **Tobias Marne:** "The yard has the addresses it can serve. The villages beyond those routes can file loading requests with the operator. Planning still owes them an estimate for the next connection."

> `[if: flag.project1_operating == 1 && flag.taua_award_scope == 'road']` **Tobias Marne:** "The notice covers the survey road and the landing. The councils have copies of the map. A loading yard would still need a separate order."

> `[if: flag.project1_operating == 1 && flag.taua_award_scope != 'road']` **Tobias Marne:** "The yard operator has filed the boundary that it can work inside. Requests beyond it go through the title office. Work there needs its own clearance."

1. **"Show people which areas are covered and where to apply."** `[flag: project1_access_reply = public]`
   ↳ The district offices post the boundary with the address for requests. The existing order continues under the same terms.
2. **"Put the uncovered requests on the next planning docket."** `[flag: project1_access_reply = docket]`
   ↳ Marne pencils the places still out of reach onto the agenda for the next meeting. He leaves room beside each for the estimate. "Last time somebody copied the names down and told a whole street we were coming."
