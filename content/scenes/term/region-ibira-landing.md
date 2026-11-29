---
id: region-ibira-landing
title: "The Meeting at the Landing"
kind: briefing
location: ibira
required: false
when: "flag.project1_awarded == 1 || flag.great_project2 == 1 || flag.great_project2 == 5"
background: president-office
portraits: []
chapter: 6
turn: 1
---

## opening

The community representative asks the official beside you to move the map closer. She points to a landing omitted from the concession plan.

> **Representative:** “The company has called this an unused stretch of river. That's where our boat stops.”

> **Lara:** “Did anyone from the company come here?”

> **Representative:** “They spoke to the town hall. We found out when the surveyors arrived.”

1. **"Suspend this part until the territory and access are settled."** `[flag: ibira_landing = suspended]`
   ↳ > **Representative:** "Bring it back here before anyone marks the ground again."
2. **"Offer a revised concession with access and environmental conditions."** `[flag: ibira_landing = revision]`
   ↳ > **Representative:** "We will review the map when it comes back. This is not our agreement yet."
3. **"Proceed where the government has authority."** `[flag: ibira_landing = excluded]`
   ↳ > **Official:** "I will show which sections are clear and which remain contested."
