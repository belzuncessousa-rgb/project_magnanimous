---
id: region-ibira-landing-notice
title: "The Notice at the Landing"
kind: briefing
location: ibira
required: false
when: "done.region-ibira-landing"
background: president-office
portraits: []
chapter: 7
turn: 1
---

## opening

At the landing, the community representative is waiting for the boat with a canvas bag beside her. A ministry clerk has come down from the district office to replace the notice. She checks whether the next boat can still stop before she takes the old one down.

> `[if: flag.ibira_landing == 'suspended']` **Representative:** "Can we take this to our meeting before anyone puts a new date on the works?"
> `[if: flag.ibira_landing == 'revision']` **Clerk:** "The ministry sent the revised boundary. The review is still open."
> `[if: flag.ibira_landing == 'excluded']` **Clerk:** "The works notice ends at this line. The landing is outside it."

1. **"Record the current decision and the office responsible for review."** `[flag: ibira_landing_notice = posted]`
   ? The clerk writes the review office on the notice.
2. **"Ask the ministry to review work outside the disputed area."** `[show if: flag.ibira_landing == 'excluded']` `[flag: ibira_landing_notice = review]`
   ? The clerk sends the map for review.
