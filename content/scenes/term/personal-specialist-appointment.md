---
id: personal-specialist-appointment
title: "The Specialist Appointment"
kind: personal
location: capital
required: false
scheduled: false
when: "!flag.celia_died && done.p3-celia-ill && (flag.celia_specialist_requested || flag.celia_preference_requested) && ((chapter == 4 && turn >= 3) || chapter == 5 || chapter == 6 || (chapter == 7 && turn == 1))"
background: president-office
portraits: [dara]
---

## opening

The Health Minister brings the appointments office's reply. Celia has her own appointment card. The clinic has given the office her number for any changes.

> `[if: flag.budget.health == 'cut']` `[flag: celia_specialist_priority_status = 3]` **Owin Dara:** "The clinic lost a staffed session. The specialist kept the earlier places for people whose referrals are more urgent. The date on your mother's card still stands."

> `[if: flag.budget.health != 'cut' && flag.initiative.public_health]` `[flag: celia_specialist_priority_status = 1]` **Owin Dara:** "The clinic opened a session with the extra staff. It offered the places in the usual order, and your mother has an earlier appointment on that list. Everyone who already had a place keeps it."

> `[if: flag.budget.health != 'cut' && !flag.initiative.public_health && flag.celia_specialist_requested]` `[flag: celia_specialist_priority_status = 3]` **Owin Dara:** "The clinic checked the ordinary list. The date on her card is the first one they can offer her. If someone cancels and her name comes up, the clinic will ring her."

> `[if: flag.budget.health != 'cut' && !flag.initiative.public_health && flag.celia_preference_requested]` `[flag: celia_specialist_priority_status = 2]` **Owin Dara:** "There's a draft behind that page. It moves your mother forward and puts somebody who already has an appointment a week later. The clinical lead says that patient can safely wait a week. Both patients still have the dates on their cards. The office wants an instruction in writing before it changes either one."

1. **"Keep the date the clinic offered."** `[show if: flag.celia_specialist_priority_status == 1 || flag.celia_specialist_priority_status == 3]` `→ END`
   ↳ > **Owin Dara:** "I'll leave the arrangements with the clinic and your mother."
2. **"Keep Celia's earlier date."** `[show if: flag.celia_specialist_priority_status == 2]` `[flag: celia_priority_decision = 1]` `→ END`
   ↳ You sign the instruction. The appointments office issues the revised schedule and writes to Celia and the patient whose appointment it moved.
3. **"Ask the clinic to put her back in the ordinary order."** `[show if: flag.celia_specialist_priority_status == 2]` `[flag: celia_priority_decision = 2]` `→ END`
   ↳ The Health Minister marks the draft for withdrawal. Both appointments stay as printed on the cards.
4. **"Return her to the ordinary list and send the appointment record to Justice."** `[show if: flag.celia_specialist_priority_status == 2]` `[flag: celia_priority_decision = 3]` `→ END`
   ↳ Both appointments stay as printed. The Health Minister sends Justice the proposed changes and the request that prompted them, with the patients' names removed.
