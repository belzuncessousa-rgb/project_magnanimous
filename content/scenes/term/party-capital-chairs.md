---
id: party-capital-chairs
title: "The Chairs Trembolo Brought"
kind: briefing
location: capital
required: false
when: "seats.cp >= 2 && (flag.cp_agriculture_dispute || flag.tobacco_draft_action == 'seek_support')"
background: president-office
portraits: [vando]
chapter: 5
turn: 3
---

## opening

Vando Trembolo arrives with two members of his bench. He has asked for a fourth chair. An aide brings one in, but nobody sits in it.

> **Vando Trembolo:** "One of our colleagues said she would come if the party leadership agreed to let her discuss the proposal. She called from the stairs. She's gone back to their office."

He gives you a copy of the statements his group has sent to the leadership. The first concerns an agricultural measure. The second concerns who will speak for the bench at the next negotiation.

> `[if: flag.tobacco_draft_action == 'seek_support']` **Vando Trembolo:** "Our leadership would discuss advertising. We asked them to address the growers before the new tax comes in. They instructed us to leave that out of the talks."

> **Lara Vento:** "Are you asking me to decide the measure, or to speak to the party?"

> **Vando Trembolo:** "The measure is yours to decide. We need to know what it says before we decide what we tell the party."

> `[if: (flag.fff_cp_offer || flag.fff_bill_position == 'submitted') && seats.fff > 0] [flag: fff_cp_offer = true]` **Vando Trembolo:** "They've offered to put our proposal before their conference. They want us to stand on their programme."

1. **"I'll discuss the measure with the full bench."** `[flag: cp_agriculture_response = full_bench]`
   ↳ Trembolo asks for the text the leadership will see.
2. **"Bring me a proposal your group can actually support."** `[flag: cp_agriculture_response = signed_proposal]`
   ↳ Trembolo agrees to return with signatures or a tally.
3. **"The government's position stands."** `[flag: cp_agriculture_response = government_position]`
   ↳ > **Vando Trembolo:** "Then I'll tell them we have an answer. They can decide who they want speaking for them next week."

-> END
