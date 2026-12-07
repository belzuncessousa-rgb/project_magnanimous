---
id: term-palace-return
title: The Second Report
kind: crisis
location: capital
required: true
order: -20
background: president-office
portraits: [kesht]
---

⚙️ Second link of the palace chain (content/crises.json `palace_incident_return`, chapter 6 or later). The outcome was decided by the survival counter when the crisis fired (src/game/security.ts): fatal, saved by the Guard, or stopped by another safeguard. The warning was given at the first attempt, in the guard review of `term-palace-incident`; what Lara decided there (`protection_reinforced`, `jaguars_restored`) answers here, in the person who stopped it. Kesht's one line ties the attempt to the river cases, only when his service can see that far (foreign shielding or domestic monitoring funded; cartels dossier): never a confirmation. A fatal outcome ends the term on the press-room image; the memorial follows.

## opening

`[if: flag.palace_incident_outcome == 'fatal']` `[flag: term_ending = fatal]` The afternoon schedule is still on the board in the press room. The spokesperson waits while a staff member finishes a call to the family. A clerk leaves room beside the microphone for the succession notice to follow.

`[if: flag.palace_incident_outcome != 'fatal']` The official brings a new report. The first is still in your desk. On the new schedule someone has written *please call back* beside a visitor's name.

> `[if: flag.palace_incident_outcome == 'guard']` **Official:** "The review puts the Guard's intervention on the record. The rest of the inquiry is still open."

> `[if: flag.palace_incident_outcome == 'guard' && flag.jaguars_restored]` **Official:** "The Guard office has added the date its service resumed to the staffing record. That's the date the review can cite."

> `[if: flag.palace_incident_outcome == 'safeguard']` **Official:** "The review has enough to confirm that you are safe. The inquiry is still open. The diary office wants to know what it can tell the people whose meetings were cancelled."

> `[if: flag.palace_incident_outcome == 'safeguard' && flag.protection_reinforced]` **Official:** "The approval you gave after the first report is in the file. We've sent a separate confirmation to the staff."

> `[if: flag.palace_incident_outcome != 'fatal' && (flag.initiative.foreign_shielding || flag.initiative.domestic_monitoring)]` **Darian Kesht:** "The inquiry is checking a possible link to the river cases. Justice has the reference. Keep it out of the release until someone there can answer for it."

1. **"Release the report's confirmed findings."** `[show if: !flag.term_ending]` `[flag: palace_account = public]`
   ↳ The press office takes the confirmed findings. The contact list goes back to the clerks who are rescheduling the visits.
2. **"Keep the report with the first one."** `[show if: !flag.term_ending]` `[flag: palace_account = private]`
   ↳ The official files the two accounts together. The diary office releases only the new appointments and the number visitors can call.

→ END
