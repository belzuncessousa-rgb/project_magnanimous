---
id: diplomacy-arenza-customs
title: "The Customs Pilot"
kind: briefing
location: arenza
required: false
scheduled: false
when: "flag.arenza_government == 'arguedas' && flag.arenza_terms == 'signed' && flag.arenza_delegation_reply == 'customs_request'"
background: president-office
portraits: [aroun]
chapter: 7
turn: 3
---

## opening

Aroun sets down the Arenzan signature and the commission's test sheet. It lists average waiting times by crossing. It carries no names or cargo records.

> **Celeste Aroun:** "They've signed for one pilot. Each office will publish the same weekly figures from the next reporting date. We can sign this copy or keep the current procedures and leave the pilot unsigned."

1. **"Sign the waiting-time pilot."** `[flag: arenza_customs_signed = true]`
   ? Aroun registers both signatures and gives each customs office the reporting date.
2. **"Keep the current procedures."**
   ? Aroun returns the unsigned copy. The next scheduled commission meeting stays on the calendar.
