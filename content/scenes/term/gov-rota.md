---
id: gov-rota
title: "The next district round"
kind: briefing
location: ibicui
required: false
chapter: 7
turn: 3
when: "turn == 3 && (flag.school_visits && flag.clinic_hours && flag.clinic_delivery != 'limited')"
background: president-office
portraits: [dara]
---

## opening

The school calendar puts the next health visit on the day the district accepts new pupils.

> `[if: flag.school_visits == 'joint']` **Owin Dara:** "Last time the secretaries took the school forms while we saw the children. The queue was gone by four."

> `[if: flag.school_visits == 'desk']` **Owin Dara:** "The Saturday desk had to send forty families back for a clinic stamp. The two offices close at the same hour."

> `[if: flag.clinic_delivery == 'regular']` **Owin Dara:** "We could use an evening session for parents who work at the port. That takes an evening away from the ordinary list."

> **Owin Dara:** "Or I can pay a second team for the day. I need to give the district a week's notice."

1. **"Leave the district to arrange it."** `[flag: district_round = local]`
   ↳ > **Owin Dara:** "I'll give them the dates and let them book the rooms."
2. **"Use one evening at the clinic."** `[show if: flag.clinic_delivery == 'regular']` `[flag: district_round = evening]` `[education +0.7 @ ibicui]` `[health -0.3 @ ibicui]`
   ↳ > **Owin Dara:** "The clinic will move the ordinary appointments into next week."
3. **"Send the second team."** `[cost: 5 FC]` `[flag: district_round = team]` `[health +0.8 @ ibicui]` `[education +0.5 @ ibicui]`
   ↳ > **Owin Dara:** "They can do the last visits at the school and leave the clinic open."

→ END
