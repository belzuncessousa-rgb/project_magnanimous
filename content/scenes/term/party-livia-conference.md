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

1. **"You have my public support."** `[flag: livia_opp_endorsement = true]` `-> result`
   ↳ > **Lara Vento:** "I support Livia's candidacy for OPP leader. The delegates will make the decision."
2. **"I'll keep out of the party's ballot."** `[flag: livia_opp_endorsement = false]` `-> result`
   ↳ Livia closes the folder.
   ↳ > **Livia Harvan:** "That's your decision. I'll make my case to the delegates."
3. **"What would you change as leader?"** `[once]` `-> programme`

## programme

Livia opens the folder she brought from the conference office.

> **Livia Harvan:** "I want the party to publish its schedule and tell delegates when a proposal will be heard. I also want the leadership to check which commitments from the last election were actually kept."

→ leadership-position

## result

A week later, an envelope arrives from the conference office.

> `[if: flag.opp_ballot_result == 'deferred'] [flag: livia_ballot_status = deferred]` **Livia Harvan:** "The conference has postponed the vote. I'll bring you the new date when the delegates confirm it."

> `[if: flag.opp_ballot_result == 'withdrawn'] [flag: livia_ballot_status = withdrawn]` **Livia Harvan:** "The conference has withdrawn the ballot. I'll stay on as Chief of Staff."

`[if: flag.opp_ballot_result == 'livia' || !flag.opp_ballot_result && (flag.civic_pilot_operating || flag.civic_right_in_force) && flag.initiative.coalition_office] [flag: livia_departure_signed = true] [flag: livia_ballot_status = elected] [flag: opp_party_leader = livia]` Livia brings the certified conference result and a signed notice to the president's office.

> `[if: flag.livia_departure_signed]` **Livia Harvan:** "The delegates chose me. I'll leave the Chief of Staff role on Friday. I've put the decisions that need your signature on top."

> `[if: !flag.livia_departure_signed && flag.opp_ballot_result != 'deferred' && flag.opp_ballot_result != 'withdrawn'] [flag: livia_ballot_status = other_candidate]` **Livia Harvan:** "The delegates chose someone else. I'll finish this term as Chief of Staff. After that, I want a role the party chooses for me."

-> END
