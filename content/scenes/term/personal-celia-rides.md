---
id: personal-celia-rides
title: "The Rides Home"
kind: personal
location: vila-tamarin
required: false
when: "flag.celia_private_care_intent"
background: tamarin-kitchen
portraits: [celia]
chapter: 5
turn: 1
---

## opening

Celia has the clinic dates beside the pharmacy calendar. Your sister has put a tick by the mornings she has off work.

> **Celia Vento:** "You offered to pay for help. What I'd like is a ride to the clinic for the next few weeks. I asked a driver what he'd charge for all the mornings. Two thousand. Your sister can do the ones she's ticked, and your father says he'll do the rest if I ask him."

She turns the calendar so you can see the dates.

> **Celia Vento:** "I've already spoken to the clinic. If we go with the driver, let me ring him. I've got all the times here."

1. **"Pay for the rides from my own account."** `[show if: flag.personal_balance >= 2]` `[flag: personal_balance -= 2]` `[flag: celia_ride_arrangement = booked]`
   ↳ Celia calls the driver from the kitchen. She reads out the dates one by one and waits for him to read them back.
   ↳ > **Celia Vento:** "If a time changes, ring me on this number. I'll be the one waiting at the door."
2. **"Use the days my sister can cover."** `[flag: celia_ride_arrangement = family]`
   ↳ Celia leaves her daughter's ticks where they are and calls your father in to check the other mornings. He takes his own calendar off the wall.
   ↳ > **Celia Vento:** "Write the time I need to leave. I'll have my coat on before you get the car out."
