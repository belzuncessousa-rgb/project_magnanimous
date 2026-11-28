---
id: term-mandate-intelligence-late
title: "Darian Kesht — Final instructions"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.second_budget_signed && flag.mandate_open.intelligence"
background: president-office
portraits: []
chapter: 6
turn: 2
---

## opening

> **Darian Kesht:** "I can put analysts on foreign operations or monitoring here. Each file needs its own instructions."

1. **"Staff the foreign shielding unit"** `[show if: !flag.initiative.foreign_shielding]` `[flag: mandate.foreign_shielding = true]`
   ↳ > **Darian Kesht:** "I’ll begin with what our own offices can corroborate."
2. **"Staff the domestic monitoring unit"** `[show if: !flag.initiative.domestic_monitoring]` `[flag: mandate.domestic_monitoring = true]`
   ↳ > **Darian Kesht:** "I’ll give the team the limits of what it can ask for."
3. **"Keep the current instructions."**
   ↳ > **Darian Kesht:** "I’ll leave the existing work on its schedule."
