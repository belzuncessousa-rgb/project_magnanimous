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

Livia brings a copy of the agenda circulated to OPP delegates. She removes her old palace covering sheet before she hands it over.

> `[if: flag.livia_handoff_release == 'deputy' || flag.public_record == 'released']` **Livia Harvan:** "Our Senate spokesman can ask about the published reply dates or save his question for the first estimates hearing of the new term."

> `[if: flag.livia_handoff_release != 'deputy' && flag.public_record != 'released']` **Livia Harvan:** "The ministries' replies are still with the palace. Our Senate spokesman is keeping a question for the first estimates hearing of the new term."

1. **"Ask him to follow the published reply dates."** `[show if: flag.livia_handoff_release == 'deputy' || flag.public_record == 'released']` `[flag: livia_opp_agenda = replies]`
   ↳ Livia sends the spokesman the publicly released dates. The Senate clerk gives the question a place on the agenda.
2. **"Save the question for the estimates hearing."** `[flag: livia_opp_agenda = estimates]`
   ↳ Livia marks the item for the estimates hearing. The spokesman will ask the next Treasury which pending commitments it intends to carry.
3. **"Leave my office out of the party's agenda."**
   ↳ Livia takes her copy. The delegates will set the question without a request from Lara.
