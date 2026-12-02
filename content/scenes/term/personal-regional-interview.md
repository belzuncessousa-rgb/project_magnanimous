---
id: personal-regional-interview
title: Three District Offices
kind: personal
location: capital
required: false
when: "flag.regional_visits >= 3 && chapter >= 3 && chapter <= 7"
background: president-office
---

## opening

The producer has brought a small recorder. She tests it with her own name before asking for yours.

> **Producer:** "You've been out to several offices now. When someone there asks a question that belongs to the palace, what happens to it?"

1. **"Ask the ministries to publish where those questions go."** `[flag: regional_interview = referrals]`
2. **"Tell her which questions are still waiting for a reply."** `[flag: regional_interview = waiting]`
3. **"Keep the conversation off the record."** `[flag: regional_interview = private]`

→ END
