---
id: term-mandate-intelligence
title: "Darian Kesht — Instructions"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.first_budget_signed && flag.mandate_open.intelligence"
background: president-office
portraits: []
chapter: 2
turn: 3
follows: term-first-allocation   # merged by meeting (revision, December 2026): the ministers whose totals were signed come in after the green case, one after another
---

## opening

Kesht brings back the two staffing sheets Sá checked at the briefing. He lays them beside the signed allocation and points to the vacancies each team can fill.

> **Darian Kesht:** "The foreign team can check reports the ministries send us about foreign services. The domestic team would take cases here. Its staff need written instructions on what they're allowed to examine and who can read their reports."

> **Darian Kesht:** "It costs the Treasury 5.0 once to open each desk. Its continuing staff costs are in the total you've signed."

→ instructions

## instructions

1. **"Staff the foreign shielding unit"** `[show if: !flag.initiative.foreign_shielding && !flag.mandate.foreign_shielding]` `[flag: mandate.foreign_shielding = true]` `[flag: mandate_left.intelligence -= 1]` `→ more`
   ↳ > **Darian Kesht:** "I'll tell the ministries who will answer when they send something in. I can give them one name for the return call."
2. **"Staff the domestic monitoring unit"** `[show if: !flag.initiative.domestic_monitoring && !flag.mandate.domestic_monitoring]` `[flag: mandate.domestic_monitoring = true]` `[flag: mandate_left.intelligence -= 1]` `→ more`
   ↳ > **Darian Kesht:** "I'll send you the written remit. The team will have the same copy, so there is a record of what it was asked to do."
3. **"Keep the current instructions."** `[show if: !(flag.mandate.foreign_shielding || flag.mandate.domestic_monitoring)]` `→ END`
   ↳ > **Darian Kesht:** "I'll tell the regional offices to keep sending their requests where they do now. The analyst vacancies stay on the list."
4. **"Leave the other instructions as they are."** `[show if: flag.mandate.foreign_shielding || flag.mandate.domestic_monitoring]` `→ END`
   ↳ Kesht takes the staffing sheet for the desk you've named. He puts the other one back in the folder.

## more

`[if: flag.mandate_left.intelligence > 0]` `→ again`

→ END

## again

> **Darian Kesht:** "The staffing total covers a second desk. If you'd like me to open it, I can take its instructions now."

→ instructions
