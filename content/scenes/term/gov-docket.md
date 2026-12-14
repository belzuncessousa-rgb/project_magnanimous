---
id: gov-docket
title: "The inspection calendar"
kind: briefing
location: capital
required: false
chapter: 5
turn: 3
when: "turn == 3 && flag.anticorruption_formed && flag.initiative.basic_education && (flag.initiative.public_health || flag.initiative.transfers) && !flag.initiative.judicial && flag.budget.justice != 'high'"
background: president-office
portraits: [salgado, kaval, dara]
---

## opening

Several departments have booked the district accountants for the same six weeks. Salgado has brought the leave calendar.

> **Renata Salgado:** "I can finish the tender inquiries by December if the accountants stay with us. The districts want them back on Monday."

> `[if: flag.paired_register]` **Renata Salgado:** "The accountant you sent us finished the port entries. We kept the dates Kesht supplied and struck out two purchases that had already been checked. His secondment ended in March."

> **Helena Kaval:** "The schools need their signatures to open the new classrooms. There's a whole floor in Mognagna waiting for an inspection."

> `[if: flag.initiative.public_health]` **Owin Dara:** "There's a second list at Health. The clinics in Ibira have to renew their supply contracts."

> `[if: !flag.initiative.public_health && flag.initiative.transfers]` **Owin Dara:** "The transfer office needs someone to certify new claims. Existing payments can go out on schedule."

> **Renata Salgado:** "We could take a temporary team on secondment for twelve. Otherwise I can keep the signed complaints moving and put the contract samples back until next year."

1. **"Send the accountants back to the districts."** `[flag: audit_calendar = defer]`
   ↳ > **Renata Salgado:** "I'll tell the committee how much of the purchasing list we left unchecked."
2. **"Finish the procurement review first."** `[flag: audit_calendar = review]` `[education -2 @ mognagna]`
   ↳ > **Helena Kaval:** "I'll give the existing schools a second shift until we get the rooms."
3. **"Bring in the extra team for six weeks."** `[cost: 12 FC]` `[show if: !flag.arrears]` `[flag: audit_calendar = team]`
   ↳ > **Renata Salgado:** "I'll send the visiting accountants to the schools. Our people can keep their cases."
4. **"Give Justice the dates already reserved for Health."** `[show if: flag.initiative.public_health]` `[flag: audit_calendar = clinics]` `[health -2 @ ibira]`
   ↳ > **Owin Dara:** "The old agreements will run to the end of the month. I'll ask which clinics can take extra patients."
5. **"Keep existing payments going. Hold the new claims."** `[show if: !flag.initiative.public_health && flag.initiative.transfers]` `[flag: audit_calendar = claims]` `[household -2 @ ibira, mognagna]`
   ↳ > **Owin Dara:** "The first payment for the new households goes into the following quarter."

→ END
