---
id: gov-district-return
title: "A district without a contractor"
kind: briefing
location: mognagna
required: false
chapter: 7
turn: 1
when: "turn == 1 && (flag.record.social != 'broad' && flag.budget.health != 'high' && !flag.initiative.public_health)"
background: president-office
portraits: [dara]
---

## opening

The tender for a weekly district clinic has closed. The clerk has written a zero in the box for bids.

> **Owin Dara:** "The mileage allowance covers the journey from town. The nearest doctor with a free day lives two districts away."

> `[if: flag.mognagna_route == 'shared' || flag.mognagna_route == 'state']` **Owin Dara:** "The water office can give the doctor a place on its run. That would leave us just the fee to cover."

> **Owin Dara:** "I can bring someone out from the hospital for the rest of the term. It's a short appointment. The district will still have to advertise again."

1. **"Open the tender again."** `[flag: district_cover = tender]`
   ↳ > **Owin Dara:** "I'll give them another fortnight to find a local practice."
2. **"Use the water office's transport."** `[show if: flag.mognagna_route == 'shared' || flag.mognagna_route == 'state']` `[cost: 3 FC]` `[flag: district_cover = shared]` `[health +1.3 @ mognagna]`
   ↳ > **Owin Dara:** "The clinic day will follow the water schedule."
3. **"Pay the travel costs for a hospital doctor."** `[cost: 6 FC]` `[flag: district_cover = doctor]` `[health +1.3 @ mognagna]`
   ↳ > **Owin Dara:** "The hospital can send the first doctor on Thursday."

→ END
