---
id: gov-rates
title: "Questions at the exchange"
kind: briefing
location: ibicui
required: false
chapter: 8
turn: 2
when: "turn == 2 && (flag.export_concession_turns > 0 && flag.export_terms != 'revised' && !flag.term_ending)"
background: president-office
portraits: [aroun]
---

## opening

> **Celeste Aroun:** "The exporters want a statement on the preferential rate before the polls open. Their buyers have asked about renewal."

> `[if: household@ibicui < flag.baseline.household.ibicui]` **Celeste Aroun:** "Local wages are the difficult part of this interview. They haven't kept up with the trade figures."

> **Celeste Aroun:** "I can confirm the existing terms or announce a review for the next government."

1. **"Confirm the present terms."** `[flag: renewal = confirm]` `[business opinion +1]`
   ↳ > **Celeste Aroun:** "I'll give the exchange the current schedule."
2. **"Put the renewal under public review."** `[flag: renewal = review]` `[business opinion -1]` `[unions opinion +1]`
   ↳ > **Celeste Aroun:** "I'll post the review dates with the export figures."

→ END
