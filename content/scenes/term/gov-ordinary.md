---
id: gov-ordinary
title: "Renewals for the next year"
kind: briefing
location: capital
required: false
chapter: 8
turn: 2
when: "turn == 2 && (!flag.project1_awarded && !flag.project2_awarded && (flag.initiative.basic_education || flag.initiative.public_health))"
background: president-office
portraits: [mertens]
---

## opening

> **Caio Mertens:** "The local offices want the next cabinet to renew the service agreements. The campaign wants to publish the list today."

> `[if: flag.initiative.basic_education]` **Caio Mertens:** "The education offices have a separate list of teaching posts that still need permanent contracts."

> `[if: flag.initiative.public_health]` **Caio Mertens:** "The clinic list includes the hours each dispensary actually opened."

1. **"Release the service returns through the ministries."** `[flag: renewals = offices]` `[media opinion +1]`
   ↳ > **Caio Mertens:** "I'll tell the campaign where to find them."
2. **"Make renewal part of our platform."** `[flag: renewals = campaign]` `[pm opinion +1]`
   ↳ > **Caio Mertens:** "I'll put the item to the party committee."

→ END
