---
id: term-mandate-education-late
title: "Nadia Daes — Final instructions"
kind: briefing
location: capital
required: false
when: "chapter >= 5 && flag.mandate_open.education && (flag.midterm_budget_signed || done.term-final-allocation)"
background: president-office
portraits: []
---

## opening

> **Helena Kaval:** "The schools have sent their vacancies. The research offices have sent their own requests."

⚙️ Start cost (Claude, skeleton; budget dossier R4). Must convey: each programme started costs a one-time 5.0 from the Treasury now (the engine adds it to every programme option, from TUNING.budget.programmeStartCost; keep this figure equal to it), and its running cost is already inside the department total. Tone: the minister stating the price before the choice.

> **Helena Kaval:** "Either one takes a one-time 5.0 to start. After that it runs inside the total you signed."

`[if: !flag.who_pays_asked_late.education]` `→ who-pays`

→ instructions

## who-pays | Who Pays

⚙️ Who pays, second and last time (Claude, skeleton). The same choice as at the first sitting, offered once in the late mandate; the form in force is the first option. Must convey: this is the last chance to change it this term, and changing back returns what was lost at once (engine: applyServiceForms). Compass as at the first sitting, by the step taken from the form in force. Tone: brief; the minister has seen a year of the current arrangement.

> **Helena Kaval:** "Before the instructions. This is the last time this term we can change who pays."

1. **"Leave it as it is."** `[flag: who_pays_asked_late.education = true]` `→ instructions`
   ↳ > **Helena Kaval:** "Then the arrangement stays."
2. **"Keep it free. The Treasury pays."** `[show if: flag.control.education == 'mixed']` `[flag: control.education = state]` `[flag: who_pays_asked_late.education = true]` `[+1 ECON]` `→ instructions`
   ↳ > **Helena Kaval:** "I’ll withdraw the charge."
3. **"Keep it free. The Treasury pays."** `[show if: flag.control.education == 'private']` `[flag: control.education = state]` `[flag: who_pays_asked_late.education = true]` `[+2 ECON]` `[+1 WELF]` `→ instructions`
   ↳ > **Helena Kaval:** "I’ll take the service back. It will cost what it cost before."
4. **"Fees for the later years, and contracted schools."** `[show if: !flag.control.education || flag.control.education == 'state']` `[flag: control.education = mixed]` `[flag: who_pays_asked_late.education = true]` `[-1 ECON]` `→ instructions`
   ↳ > **Helena Kaval:** "I’ll write the fee and the exemptions. The contracts go out this term."
5. **"Fees for the later years, and contracted schools."** `[show if: flag.control.education == 'private']` `[flag: control.education = mixed]` `[flag: who_pays_asked_late.education = true]` `[+1 ECON]` `[+1 WELF]` `→ instructions`
   ↳ > **Helena Kaval:** "I’ll write the fee and the exemptions. The contracts go out this term."
6. **"Families pay. Private schools take the places."** `[show if: !flag.control.education || flag.control.education == 'state']` `[flag: control.education = private]` `[flag: who_pays_asked_late.education = true]` `[-2 ECON]` `[-1 WELF]` `→ instructions`
   ↳ > **Helena Kaval:** "I’ll tell the districts. They will ask what happens to the children who cannot pay."
7. **"Families pay. Private schools take the places."** `[show if: flag.control.education == 'mixed']` `[flag: control.education = private]` `[flag: who_pays_asked_late.education = true]` `[-1 ECON]` `[-1 WELF]` `→ instructions`
   ↳ > **Helena Kaval:** "I’ll tell the districts. They will ask what happens to the children who cannot pay."

## instructions

⚙️ One sitting with the minister. Each programme chosen uses one place the signed department total pays for (`mandate_left.education`, set by the engine: a reduced or inherited total pays for none, except one at Intelligence; an increased total for one; an expanded total for all). The scene comes back here while a place is left. Tone: a minister taking instructions, practical.

1. **"Expand basic education"** `[show if: !flag.initiative.basic_education && !flag.mandate.basic_education]` `[flag: mandate.basic_education = true]` `[flag: mandate_left.education -= 1]` `→ more`
   ↳ > **Helena Kaval:** "I’ll start with the schools that can fill the posts."
2. **"Fund research and higher education"** `[show if: !flag.initiative.higher_ed && !flag.mandate.higher_ed]` `[flag: mandate.higher_ed = true]` `[flag: mandate_left.education -= 1]` `→ more`
   ↳ > **Helena Kaval:** "I’ll ask the host to confirm what it can staff."
3. **"Keep the current instructions."** `[show if: !(flag.mandate.basic_education || flag.mandate.higher_ed)]` `→ END`
   ↳ > **Helena Kaval:** "I’ll leave the existing work on its schedule."
4. **"Leave the other instructions as they are."** `[show if: flag.mandate.basic_education || flag.mandate.higher_ed]` `→ END`
   ↳ > **Helena Kaval:** "I’ll start with that one."

## more

`[if: flag.mandate_left.education > 0]` `→ again`

→ END

## again

⚙️ Shown only when the signed total pays for another programme in the same sitting. Must convey: there is room for one more instruction now, no need to come back. Tone: brief, matter-of-fact.

> **Helena Kaval:** "The total you signed covers the other request as well."

→ instructions
