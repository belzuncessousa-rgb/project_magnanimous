---
id: party-fff-baal
title: Pastor Baal's Offer
kind: conditional
location: tapira
token: congress
required: false
when: "(flag.fff_negotiating_relationship || flag.tabernacle_visit_status == 2 || compass.RELIG >= 2 || flag.holy_visit == 'state' || flag.constitution.religion == 'tabernacle' || flag.constitution.religion == 'communion') && !flag.fff_baal_hostile"
portraits: [baal, muul, durres]
openingCast: [baal, muul]
background: president-office
chapter: 6
turn: 2
---

⚙️ The pulpit comes with a price (religion dossier N4; merged plan 6.2). Tapira, the broadcast studio of the Tabernacle. Suren Baal leads the Faith and Family Front and its largest church; he is warm, glossy and transactional, and he is offering the one thing a president a year from an election cannot buy: his pulpits in Tapira and Mognagna, with Lara standing in them. Beside him is Elom Durres, a young preacher he is grooming for the screen (new face; he returns at the endorsement). Pastor Muul, the Front's bench leader, stands at the edge of the set and would have preferred this conversation in an office. What Baal wants in exchange: an hour of "family formation" in the basic curriculum, or failing that a national day of prayer. Art: placeholder background for the studio.
⚙️ Earlier decisions answered for: whichever opened this door (the service agreement with the Front's centres at 4.2, `fff_negotiating_relationship`; the visit to the Tabernacle, `tabernacle_visit_status`; the Holy Father received by the Republic at 3.1, `holy_visit == 'state'`, which Baal mentions first because it is why he thinks he is owed).
⚙️ Decision: `pulpit_tour` and `faith_concession` = curriculum / holiday, or `muul_bridge_possible`, or `fff_baal_hostile`. Who answers for it: Helena Kaval, whose red line is a church writing the curriculum, in whichever of her scenes comes first after this one (`term-mandate-education-late` at 6.2 or 6.3, else `term-late-services` at 7.2), where she asks Lara to withdraw the hour or accept her resignation; Daur's list at 6.3 (`party-nf-terms` reads her answer); the party's endorsement at 8.2 (`party-fff-endorsement`, where Elom Durres is in the room after a tour) and the pulpits at the ballot (`campaign.tapira`, `campaign.mognagna`). Compass: the tour with the family hour +2 RELIG, with the holiday +1 RELIG, a flat refusal -1 RELIG. The first option commits to nothing: Baal sends a note, and the endorsement stays possible through Muul.

## opening

The studio is colder than the street. Three cameras stand under covers. Pastor Suren Baal comes across the set with both hands out.

> **Suren Baal:** "Madam President. Two million people watch this room on a Wednesday night. I wanted you to see it empty first. It is less frightening empty."

> `[if: flag.holy_visit == 'state']` **Suren Baal:** "You received the old church's Holy Father with the flag behind you. Several people in my congregation rang me that evening to ask when they'd see you here. That's why I called."

> `[if: flag.fff_negotiating_relationship]` **Suren Baal:** "Pastor Muul has done the talking between our centres and your ministries. I asked him to come today because this offer is mine."

> **Suren Baal:** "This is Elom Durres. In ten years he will be standing where I stand. I would like him to have stood beside a president first." `[room: durres]`

> **Elom Durres:** "It would be an honour, Madam President. I voted for you. I haven't told the Pastor."

→ offer

## offer | The Offer

> **Suren Baal:** "A tour. Eleven churches in Tapira and Mognagna, between now and the campaign, with you in the pulpit for ten minutes and Elom beside you. You can leave the sermon to me. What matters is that people see the two of you together."

> `[if: flag.constitution.religion == 'communion']` **Kerner Muul:** "The Archbishop gets an hour with Education next week. I asked if we could have the hour after lunch. His secretary offered me a seat in the gallery."

> `[if: flag.constitution.religion == 'tabernacle']` **Suren Baal:** "I've been to the hearing at Education. They gave me a very good lunch and a copy of the minutes. I came away without a single lesson on the timetable."

> `[if: flag.constitution.religion == 'secular']` **Suren Baal:** "I know what the Senate passed. We can teach family formation ourselves. One hour a week, after the bell. I'd like the use of the classrooms. Or give us a national day of prayer."

> `[if: flag.constitution.religion != 'secular']` **Suren Baal:** "In exchange, one hour a week of family formation in the basic schools. Our text, your teachers. Or give us a national day of prayer. Every town would see it on the public calendar."

> `[if: flag.constitution.religion == 'secular']` **Kerner Muul:** "Our night school already borrows two rooms. We sign for the keys, pay the caretaker and hand them back by eight."

> `[if: flag.constitution.religion != 'secular']` **Kerner Muul:** "I'd have brought the calendar proposal to your office. I can speak to our bench about a date. I would leave the lesson plans with Minister Kaval."

1. **"Leave the offer with me, Pastor. I'll answer in writing."** `→ END`
   ↳ > **Suren Baal:** "Of course. How long should I leave it before I start bothering your secretary?"
2. **"The tour, and the family hour."** `[show if: flag.constitution.religion != 'secular']` `[flag: pulpit_tour = true]` `[flag: faith_concession = curriculum]` `[+2 RELIG]` `[approval_rv +2 @ tapira]` `[approval_rv +1 @ mognagna]` `[fff opinion_rv +3]` `[kaval loyalty -3]` `[approval_rv -1 @ ibicui]` `→ END`
   ↳ > **Suren Baal:** "We'll start with Tapira. Elom, put the first Sunday down for the tour and bring me a copy of the text for the schools office."
   ↳ > **Kerner Muul:** "Kaval still has to find the teachers and make room in the timetable. Tell her before we send her a book to teach from."
3. **"The tour, but not the schools. A day of prayer instead."** `[flag: pulpit_tour = true]` `[flag: faith_concession = holiday]` `[+1 RELIG]` `[approval_rv +1 @ tapira]` `[fff opinion_rv +2]` `[communion opinion_rv -1]` `→ END`
   ↳ > **Suren Baal:** "Give me the date once it's entered. I'll announce the tour and tell the churches what the day is for."
4. **"Not the pulpit. My door stays open to Pastor Muul."** `[flag: muul_bridge_possible = true]` `[fff opinion -1]` `[muul loyalty +1]` `→ END`
   ↳ > **Kerner Muul:** "I'll come on a Tuesday. I always do."
   ↳ Baal's hands come back to his sides. He is still smiling.
5. **"No. The schools and the calendar belong to the Republic."** `[flag: fff_baal_hostile = true]` `[-1 RELIG]` `[fff opinion -2]` `[kaval loyalty +1]` `→ END`
   ↳ > **Suren Baal:** "Then on Wednesday night I will tell two million people that I asked. I will tell them kindly."
6. **"You can book rooms after class, like the night school. I'll come on the tour."** `[show if: flag.constitution.religion == 'secular']` `[flag: pulpit_tour = true]` `[flag: faith_concession = after_school]` `[fff opinion_rv +1]` `[approval_rv +1 @ tapira]` `→ END`
   ↳ > **Kerner Muul:** "I'll arrange it with the heads. Parents can put their names down at the hall."
