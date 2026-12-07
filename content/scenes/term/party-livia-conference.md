---
id: party-livia-conference
title: "Livia's Conference"
kind: briefing
location: capital
required: false
when: "seats.opp > 0 && (flag.civic_pilot_operating || flag.civic_right_in_force || flag.initiative.coalition_office)"
background: president-office
portraits: [livia]
chapter: 7
turn: 3
---

## opening

Livia sets the cabinet papers in front of you. She has marked the two decisions due before the weekend. From her own folder she takes a card from the OPP conference, with the proposed date of the leadership ballot.

> **Livia Harvan:** "The state delegates who asked me to stand sent me their signatures this morning. I checked them against the conference roll and filed my name. I want to lead the party."

She turns the card over. The deadlines for nominations and objections are on the back.

> **Livia Harvan:** "The conference clerk still has to confirm the ballot. If it goes ahead, the delegates will vote. I wanted you to hear that I'm standing from me."

> **Livia Harvan:** "If they elect me, I'll hand in my notice as Chief of Staff when the clerk certifies the result. I've put the cabinet's next appointments in order for whoever takes the diary."

→ leadership-position
## leadership-position

1. **"You have my public support."** `[flag: livia_opp_endorsement = true]` `→ END`
   ↳ > **Lara Vento:** "You can quote me. I support Livia Harvan for OPP leader. The delegates have the vote."
   ↳ Livia writes the sentence down on a sheet from her conference folder.
2. **"I'll keep out of the party's ballot."** `[flag: livia_opp_endorsement = false]` `→ END`
   ↳ > **Livia Harvan:** "Then if they ask, I'll tell them I came here to tell you I was standing. I've got two state delegations to see this evening."
   ↳ She returns the card to her own folder and leaves the cabinet papers open in front of you.
3. **"What would you change as leader?"** `[once]` `-> programme`

## programme

Livia opens her conference folder to a page from the last party programme. She has put the names of the responsible committee chairs against several promises.

> **Livia Harvan:** "I want every state delegate to know when to get a proposal in and who can put it on the agenda. Two delegations travelled for the last conference and found their motion had been moved to a morning they couldn't stay for. The leadership never had to answer for it."

She puts a finger on the programme.

> **Livia Harvan:** "And at the next conference I want these chairs to tell us what they did with what we voted for. I'll have to give my own account too. I can start with the promises I took into the cabinet."

→ leadership-position
