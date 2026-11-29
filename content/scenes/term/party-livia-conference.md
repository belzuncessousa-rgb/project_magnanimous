---
id: party-livia-conference
title: "Livia's Conference"
kind: briefing
location: capital
required: false
when: "seats.opp > 0 && (flag.civic_pilot_operating || flag.civic_right_in_force || flag.initiative.coalition_office || flag.opp_livia_constituency)"
background: president-office
portraits: [livia]
chapter: 7
turn: 3
---

## opening

The cabinet papers are stacked at the end of the table. Livia has put a card from the OPP conference beside them. It gives the date of the leadership ballot.

> **Livia Harvan:** "The conference has opened the contest for party leader. A group of state delegates asked me to stand. I've decided to put my name forward."

She straightens the corner of the card, then looks up.

> **Livia Harvan:** "They'll make the decision. I wanted you to hear it from me before it appears in the papers."

> **Livia Harvan:** "If they elect me, I'll leave the Chief of Staff role after the result. I won't try to hold both offices."

→ leadership-position
## leadership-position

1. **"You have my public support."** `[flag: livia_opp_endorsement = true]` `→ END`
   ↳ > **Lara Vento:** "I support Livia's candidacy for OPP leader. The delegates will make the decision."
2. **"I'll keep out of the party's ballot."** `[flag: livia_opp_endorsement = false]` `→ END`
   ↳ Livia closes the folder.
   ↳ > **Livia Harvan:** "That's your decision. I'll make my case to the delegates."
3. **"What would you change as leader?"** `[once]` `-> programme`

## programme

Livia opens the folder she brought from the conference office.

> **Livia Harvan:** "I want the party to publish its schedule and tell delegates when a proposal will be heard. I also want the leadership to check which commitments from the last election were actually kept."

→ leadership-position
