---
id: party-livia-first-agenda
title: "The Party's First Agenda"
kind: briefing
location: capital
required: false
scheduled: false
when: "flag.opp_party_leader == 'livia' && flag.acting_chief_of_staff && done.party-livia-handoff"
background: president-office
portraits: [livia]
chapter: 8
turn: 2
---

## opening

Livia waits for the acting Chief of Staff to finish with your diary. She has come with the agenda circulated to the OPP delegates. Her name is on its cover as the party's leader. Inside she has marked the meeting where the delegates will settle their first question to the Senate.

> `[if: flag.livia_handoff_release == 'deputy' || flag.public_record == 'released']` **Livia Harvan:** "Our spokesman has the reply dates the palace made public. Two districts still want to know who will answer their request. He can ask on those dates or keep the question for the first estimates hearing of the new term."

> `[if: flag.livia_handoff_release != 'deputy' && flag.public_record != 'released']` **Livia Harvan:** "When I sat over there, those replies came through me. Now my delegates ask me where they are, and I have to tell them I'm still waiting too. Our spokesman will put the question at the estimates hearing."

1. **"Ask him to follow the published reply dates."** `[show if: flag.livia_handoff_release == 'deputy' || flag.public_record == 'released']` `[flag: livia_opp_agenda = replies]`
   ↳ Livia sends the spokesman the dates from the published replies. He files the question under the OPP's name and the Senate clerk gives it a place on the agenda.
2. **"Save the question for the estimates hearing."** `[flag: livia_opp_agenda = estimates]`
   ↳ Livia asks the spokesman to put the question in the party's submission for the estimates hearing. He'll ask the next Treasury which pending commitments it intends to fund.
3. **"Leave my office out of the party's agenda."**
   ↳ Livia puts the agenda back in her folder. She says she'll take the question to the delegates as they have it.
