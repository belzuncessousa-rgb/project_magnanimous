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

> **Celia Vento:** "You offered to pay for help. I want rides to the clinic for the next few weeks. Your sister can take me on her mornings off. The driver can cover all the dates if you want to book him."

> **Celia Vento:** "He gave us a price of two thousand. I told him you'd answer from home. He doesn't need anything from the palace."

1. **"Pay for the rides from my own account."** `[show if: flag.personal_balance >= 2]` `[flag: personal_balance -= 2]` `[flag: celia_ride_arrangement = booked]`
   ↳ Celia confirms the dates with the driver and gives him her number for changes.
2. **"Use the days my sister can cover."** `[flag: celia_ride_arrangement = family]`
   ↳ Celia keeps the dates her daughter confirmed. Your father says he will take the remaining mornings.
