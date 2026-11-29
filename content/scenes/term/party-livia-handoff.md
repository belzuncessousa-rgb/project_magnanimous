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

> **Deputy:** "The signed replies to the open requests are coming in. You can let me release the cleared replies when the last one arrives, or keep the release on your own desk."

1. **"Release the signed replies once the ministries have sent them."** `[flag: livia_handoff_confirmed = true]` `[flag: livia_handoff_release = deputy]`
   ↳ The deputy takes the list of replies. Anything still disputed stays with Lara for decision.
2. **"Keep the diary moving. Bring the release to me for approval."** `[flag: livia_handoff_confirmed = true]` `[flag: livia_handoff_release = president]`
   ↳ The deputy puts the cleared replies in a folder for Lara to review.

-> END
