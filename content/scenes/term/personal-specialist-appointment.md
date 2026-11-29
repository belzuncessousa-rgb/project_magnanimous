---
id: personal-specialist-appointment
title: "The Specialist Appointment"
kind: personal
location: capital
required: false
scheduled: false
when: "done.p3-celia-ill && (flag.celia_specialist_requested || flag.celia_preference_requested) && ((chapter == 4 && turn >= 3) || chapter == 5 || chapter == 6 || (chapter == 7 && turn == 1))"
background: president-office
portraits: [dara]
---

## opening

Dara brings the appointments office's written reply. The clinic has given Celia her own copy.

> `[if: flag.budget.health == 'cut']` `[flag: celia_specialist_priority_status = 3]` **Owin Dara:** "The clinic has confirmed the original date. They lost a staffed session and every earlier place still available is held for a more urgent referral."

> `[if: flag.budget.health != 'cut' && flag.initiative.public_health]` `[flag: celia_specialist_priority_status = 1]` **Owin Dara:** "The clinic put its newly staffed session on the schedule. Your mother got a place through the ordinary list. Everyone else keeps their appointment."

> `[if: flag.budget.health != 'cut' && !flag.initiative.public_health && flag.celia_specialist_requested]` `[flag: celia_specialist_priority_status = 3]` **Owin Dara:** "The ordinary list still gives her the date she already has. The clinic will contact her directly if a place opens."

> `[if: flag.budget.health != 'cut' && !flag.initiative.public_health && flag.celia_preference_requested]` `[flag: celia_specialist_priority_status = 2]` **Owin Dara:** "The office drew up a revised list after I called. Your mother would go earlier and another routine patient would wait a week. The clinical lead says both dates are safe. The original list stays in force unless you confirm the change in writing."

1. **"Keep the date the clinic offered."** `[show if: flag.celia_specialist_priority_status == 1 || flag.celia_specialist_priority_status == 3]` `→ END`
2. **"Keep Celia's earlier date."** `[show if: flag.celia_specialist_priority_status == 2]` `[flag: celia_priority_decision = 1]` `→ END`
   ↳ The appointments office issues the revised schedule and sends the other patient the later date.
3. **"Ask the clinic to put her back in the ordinary order."** `[show if: flag.celia_specialist_priority_status == 2]` `[flag: celia_priority_decision = 2]` `→ END`
   ↳ The clinic confirms Celia's original date and tells Dara it will contact the other patient itself.
4. **"Return her to the ordinary list and send the appointment record to Renata."** `[show if: flag.celia_specialist_priority_status == 2]` `[flag: celia_priority_decision = 3]` `→ END`
   ↳ The clinic keeps Celia's original date. Dara forwards the proposed changes and the instructions that prompted them. The file carries no patient names.
