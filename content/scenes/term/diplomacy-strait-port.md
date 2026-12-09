---
id: diplomacy-strait-port
title: "The Agreement at the Port"
kind: briefing
location: katanai
required: false
background: port-office
portraits: [aroun]
chapter: 4
turn: 1
when: "done.p2-mondrath && flag.mondrath_reply == 3 && !flag.term_ending"
---

## opening

The port authority has set aside a room overlooking the passenger hall. A ferry attendant brings in a spare timetable and a copy of the current pilotage schedule. He leaves both at the end of the table. Below the window, people are forming a line at a ticket counter.

> **Celeste Aroun:** "Vassel accepted our invitation to discuss the Strait. We're still arranging a date they can make. The Chancellery sent a delegate for a preliminary meeting here. Today we can put our concerns about the rate on the record."

The Mondrathi delegate takes out a folder and asks to see the port's copy of the schedule. The attendant points to the September entry.

> **Mondrathi delegate:** "That's the rate our pilots have been charging since September. I can take a proposal on charges and review dates back to the Chancellery. My instructions cover pilotage."

> **Celeste Aroun:** "And the operators need to know how long they can price crossings at that rate. The port authority can also ask them what calls they could make through Vassel if we need more options."

1. **"Ask them to hold the existing charge pending a joint review."** `[flag: strait_port_terms = hold_charge_proposed]`
   ↳ > **Celeste Aroun:** "Hold the rate on this schedule, and set a date to review it together. That's what I'd like you to take back."
   ↳ > **Mondrathi delegate:** "I'll send the proposal. Until there's an answer, the schedule on your notice is still the one to use."
2. **"Find out how many crossings we could run through Vassel."** `[flag: strait_port_terms = capacity_requested]`
   ↳ > **Celeste Aroun:** "The agent can tell me when his ship can sail. I want the harbourmaster on the same call. A ship can arrive exactly on time and spend all night waiting for somewhere to tie up."
3. **"Leave the current arrangements in force."** `[flag: strait_port_terms = current]`
   ↳ Aroun thanks the delegate for coming. The attendant gathers the copies and goes back to the passenger hall.
