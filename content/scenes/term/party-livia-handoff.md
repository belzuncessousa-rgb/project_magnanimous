---
id: party-livia-handoff
title: "Until the Appointment"
kind: briefing
location: capital
required: true
order: 1
when: "flag.acting_chief_of_staff && flag.livia_departure_signed"
background: president-office
portraits: []
chapter: 8
turn: 1
---

## opening

Her deputy brings the current diary and the list of decisions that need Lara's attention. The deputy has marked which staff member is acting on each item.

> **Deputy:** "I can keep the appointments moving. These decisions still need your authority, so I've left them at the top."

> **Lara Vento:** "Is anything due today?"

The acting deputy turns the diary towards you and points to the first scheduled meeting.

1. **"Keep the deputy as acting Chief of Staff under the current rules. Bring me anything that requires my decision."** `[flag: livia_handoff_confirmed = true]`
   ? > **Deputy:** "I'll keep the appointments moving and leave those decisions on your desk."

-> END
