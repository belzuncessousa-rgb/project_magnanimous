---
id: env-permit
title: "The Water Schedule at Tauá"
kind: briefing
location: capital
required: true
background: president-office
portraits: [marne]
follows: [term-award-1-1, term-award-2-1, p3-project-incident, term-project-works-second]
when: "!flag.taua_water && ((flag.project1_awarded == 1 && flag.taua_award_scope != 'road') || flag.project2_awarded == 1 || flag.project3_awarded == 1 || flag.project4_awarded == 1)"
---

## opening

Marne leaves the drawing of the wash house on your side of the desk. Someone has put a little arrow at the end of the pipe.

> **Lara Vento:** "Where does that go?"

> **Tobias Marne:** "Back to the river, after the settling ponds. That's the price we've signed."

> `[if: flag.taua_award_scope == 'full']` **Tobias Marne:** "There's a problem with the larger yard. We added a shift and kept the same ponds. At full production the water will run through too fast."

> `[if: flag.taua_award_scope != 'full']` **Tobias Marne:** "The ponds can handle this yard. If the cattle leases open across the bank, we'll have to keep the loose soil out of the inlet as well."

> `[if: flag.ibira_consent_breach]` **Lara Vento:** "And whatever we do with this pipe, the councils still object to the boundary."

> **Tobias Marne:** "We could pump the water back through the works. Or leave the ponds off altogether. The operator will refund that part of the order if you sign the waiver."

> `[if: flag.taua_award_scope == 'full']` **Lara Vento:** "How much faster could they get the ore out if I signed that?"

> `[if: flag.taua_award_scope == 'full']` **Tobias Marne:** "They could start sooner. The ponds are the last job on the schedule. Then they could run nearly twice as fast until they get through the stockpile. After that they're waiting on the digging like everybody else."

> `[if: flag.ibira_consent_breach]` **Tobias Marne:** "The two councils that objected to the yard draw their water just below it. If the intake keeps closing, we'll have trouble keeping that landing open."

> `[if: flag.water_expertise]` **Tobias Marne:** "We've got people here who can design the return line. We'd only have to buy the pumps."

> `[if: !flag.water_expertise]` **Tobias Marne:** "I'd have to bring in the design team. If we wait, a university programme might bring the price down. We'd be running on the ponds in the meantime."

1. **"Keep the ponds in the contract. Send me the readings once it opens."** `[flag: taua_water = settling]`
   ↳ > **Tobias Marne:** "I'll have the site office take samples below the outlet."
2. **"Pay for the pumps. Use the local team."** `[show if: flag.water_expertise]` `[cost: 6 FC]` `[flag: taua_water = loop]`
   ↳ Marne draws a line from the arrow back to the wash house.
3. **"Bring in the engineers and put the water back through the works."** `[show if: !flag.water_expertise]` `[cost: 12 FC]` `[flag: taua_water = loop]`
   ↳ > **Tobias Marne:** "I'll have them train the night crew while they're here."
4. **"Sign the waiver and take the refund."** `[gain: 5 FC]` `[flag: taua_water = waiver]` `[flag: taua_water_waived = true]` `[business opinion +1]`
   ↳ > **Tobias Marne:** "I'll send the district water office the date the first shift starts."

→ END
