---
id: term-regional-water
title: "Whose Roads Stay Open"
kind: briefing
location: mognagna
required: false
scheduled: true
when: "done.p2-dry-season"
background: president-office
portraits: []
chapter: 5
turn: 1
---

## opening

> **District officer:** "The village can make do with deliveries if the road stays open. The next settlement still has no storage."

1. **"Fund an eligible delivery schedule."** `[cost: 10 FC]` `[flag: regional_water = funded]` `[col +2 @ mognagna]`
   ↳ > **District officer:** "I’ll bring back the receipts once they’ve taken delivery."
2. **"Leave the existing schedule in place."** `[flag: regional_water = held]`
   ↳ > **District officer:** "I’ll put the unserved settlements on the next list."
