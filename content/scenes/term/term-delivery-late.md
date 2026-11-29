---
id: term-delivery-late
title: "The Copy for the Next Team"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.great_project2"
background: president-office
portraits: [marne]
chapter: 7
turn: 3
---

## opening

> `[if: flag.project2_operating]` **Tobias Marne:** "The first phase is open. The office that runs it has signed the notice."

> `[if: flag.project2_awarded && !flag.project2_operating]` **Tobias Marne:** "We have a signed order and a work schedule. The next office can give an opening date when the operator clears the first phase."

> `[if: !flag.project2_awarded]` **Tobias Marne:** "The appraisal is here. It still needs an award decision before the site can order any work."

> `[if: flag.taua_second_scope == 'hearing']` **Tobias Marne:** "The order stayed unsigned. The title office has the third landing's request for a hearing."

> `[if: flag.taua_second_scope == 'unreviewed']` **Tobias Marne:** "The yard's clearance is in the file. We passed the award window before the palace chose a scope. The site received no order to begin."

> `[if: flag.rail_equipment_loan_drawn]` **Tobias Marne:** "The bank has paid for the loading equipment. Treasury's debt schedule carries the loan."

1. **"Attach the outstanding payments."** `[show if: flag.project2_awarded]` `[flag: project_handover = finance]`
2. **"Attach the next service decision."** `[show if: flag.project2_awarded]` `[flag: project_handover = operations]`
3. **"Send the appraisal for the next investment review."** `[show if: !flag.project2_awarded]` `[flag: project_handover = appraisal]`
