---
id: diplomacy-arenza-delegation
title: "A Different Delegation"
kind: briefing
location: capital
required: false
background: president-office
portraits: [aroun]
chapter: 7
turn: 1
when: "flag.arenza_terms == 'signed'"
---

## opening

Aroun brings the list of representatives expected at the next trade and customs commission meeting. The Arenzan embassy has confirmed who can speak for the government. Two names are crossed out. A third has been added in the margin.

> **Celeste Aroun:** "The new delegation has confirmed the meetings we agreed. Their instructions cover the commission's operating arrangements. If we want to discuss a wider agreement, their office needs to ask for authority."

1. **"Send official greetings and circulate the existing agenda."** `[flag: arenza_delegation_reply = greet]`
   ? Aroun sends the greetings through the embassy and puts the commission agenda in a separate envelope.
2. **"Ask whether they can discuss a separate customs-data agreement."** `[flag: arenza_delegation_reply = customs_request]`
   ? > **Celeste Aroun:** "I'll ask who can discuss it. Both offices can keep working under the arrangements already signed."
3. **"Keep the agreed meetings and leave the wider agenda for later."** `[flag: arenza_delegation_reply = current]`
   ? Aroun confirms the existing agenda with the two commission offices.
