---
id: gov-late
title: "The registration deadline"
kind: briefing
location: tapira
required: false
chapter: 7
turn: 2
when: "turn == 2 && (flag.farm_result == 'late')"
background: president-office
portraits: [salgado]
---

## opening

> **Renata Salgado:** "The bank closed the seasonal list on Monday. Eleven titles were still at the registry."

> **Renata Salgado:** "We can clear the remainder this month. The next loans will open after the election."

1. **"Leave the cases with the district registrar."** `[flag: farm_appeal = district]`
   ↳ > **Renata Salgado:** "I'll send the applicants the dates of their appointments."
2. **"Pay for a temporary registry office."** `[cost: 4 FC]` `[flag: farm_appeal = register]`
   ↳ > **Renata Salgado:** "I'll have the titles delivered before the new list opens."

→ END
