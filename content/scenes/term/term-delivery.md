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

> **Tobias Marne:** "This notice gives the part the local office has actually opened. The remaining work has its own page."

1. **"Publish the opening notice for this phase."** `[flag: project1_public = true]`
   ↳ > **Tobias Marne:** "I’ll send the same copy to the office taking enquiries."
2. **"Check who still needs access."** `[flag: project1_access_review = true]`
   ↳ > **Livia Harvan:** "I’ll ask about the addresses the opening notice doesn’t cover."
