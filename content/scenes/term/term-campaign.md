---
id: term-campaign
title: "Before the Hall Opens"
kind: briefing
location: capital
chief_of_staff: true
required: true
scheduled: true
when: "flag.candidate"
order: 1
background: president-office
portraits: []
chapter: 8
turn: 2
---

## opening

> **Campaign aide:** "The stations will take a statement when you are ready. The commission keeps the ballot as filed unless it accepts a withdrawal."

1. **"Continue with the public appearances."** `[flag: campaign_active = true]`
2. **"End the appearances. Keep my name on the ballot."** `[flag: campaign_stopped = true]`
3. **"File the withdrawal while the commission can accept it."** `[flag: withdrawn = true]`
   ↳ > **Campaign aide:** "The clerk has accepted it. I’ll tell the organizers you’re coming off the ballot."
