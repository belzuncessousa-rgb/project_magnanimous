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

`[if: flag.palace_incident_outcome == 'fatal']` `[flag: term_ending = fatal]` The afternoon schedule is still pinned to the board in the press room. A member of staff comes in through the side door and hands the spokesperson a sheet of paper.

`[if: flag.palace_incident_outcome != 'fatal']` The official brings a new report. The first one is still in your desk.

> `[if: flag.palace_incident_outcome == 'guard']` **Official:** "The review puts the Guard's intervention on the record. The rest of the inquiry is still open."

> `[if: flag.palace_incident_outcome == 'guard' && flag.jaguars_restored]` **Official:** "The captain asks me to say that the men at the door were among those you called back in the autumn."

> `[if: flag.palace_incident_outcome == 'safeguard']` **Official:** "The offices have confirmed the warning they acted on. The review can publish that much."

> `[if: flag.palace_incident_outcome == 'safeguard' && flag.protection_reinforced]` **Official:** "The officers added to the detail after the first report were the ones who acted on it."

> `[if: flag.palace_incident_outcome != 'fatal' && (flag.initiative.foreign_shielding || flag.initiative.domestic_monitoring)]` **Darian Kesht:** "One line for you alone. The money behind the man at the door passed through a fuel depot on the upper Ibira. I can't prove whose depot it is. I know whose river it is."

1. **"Release the report's confirmed findings."** `[show if: !flag.term_ending]` `[flag: palace_account = public]`
2. **"Keep the report with the first one."** `[show if: !flag.term_ending]` `[flag: palace_account = private]`

→ END
