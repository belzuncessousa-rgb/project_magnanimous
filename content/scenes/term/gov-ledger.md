---
id: gov-ledger
title: "The figures for release"
kind: briefing
location: capital
required: false
chapter: 8
turn: 1
when: "turn == 1 && (flag.record.social == 'deteriorated' || flag.record.economy_outcome == 'contraction' || flag.record.incoherent)"
background: president-office
portraits: [fontes]
---

## opening

> **Alexander Fontes:** "The campaign asked for one national figure. Our regional tables tell a fuller story."

> `[if: flag.record.social == 'deteriorated']` **Alexander Fontes:** "The average household finished behind where it started on living conditions."

> `[if: flag.record.economy_outcome == 'contraction']` **Alexander Fontes:** "Output is down over the term. A good quarter won't change the comparison."

1. **"Issue the usual national bulletin."** `[flag: figures_release = national]`
   ↳ > **Alexander Fontes:** "I'll include the dates and the method as usual."
2. **"Put all five regional series alongside it."** `[flag: figures_release = regions]` `[media opinion +1]`
   ↳ > **Alexander Fontes:** "The regional papers will get them at the same time."

→ END
