---
id: party-tabernacle-visit
title: "The Promised Visit"
kind: briefing
location: vila-tamarin
required: false
when: "flag.promised_tabernacle_visit && !flag.tabernacle_visit_status"
background: president-office
portraits: [celia]
chapter: 4
turn: 3
---

⚙️ The Tabernacle's service, third Sunday of December (religion dossier; draft 2 D: the invitation is spoken at Celia's bedside at 4.2 and the visit plays here). Pastor Ezequiel leads the hall in Vila Tamarin; he is gentle and he is building a congregation, and a president in the third row is worth a year of sermons. Celia wants her daughter beside her for an hour and does not want it to be politics. Earlier decisions answered for: the promise (made in July in Celia's kitchen or accepted at the bedside, `promised_tabernacle_visit`), the Holy Father's visit (`holy_visit == 'state'`: the congregation has heard that the Republic receives the other church). Art: the background is a placeholder for the hall.
⚙️ `tabernacle_visit_status` = 1 another Sunday / 2 attended / 3 withdrawn. Another Sunday is offered once more at 5.1 (`party-tabernacle-rescheduled`); after that the pastor stops asking (the engine writes 3 from 5.2, src/game/chapter-four.ts). Attending writes `tabernacle_reach -= 1` (the hall feels seen: a term of the vigil meter of chapter 5) and, if she speaks from the front, `tabernacle_spoke`. Who answers later: Celia on the telephone and at the family Sunday (5.3), Muul and Pastor Baal (6.2: a president who has sat in the hall is offered the pulpit tour), the endorsement (8.1). Compass: speaking from the front of one church's hall +1 RELIG; sitting through the service moves nothing more (the promise already did); withdrawing moves nothing: it is a broken promise, not a position on the church.

## opening

On the third Sunday in December you climb the stairs to the Tabernacle hall above a furniture warehouse in Vila Tamarin. A volunteer pauses on the landing with a tray of cups and holds the door open for you. Through it you can see two people adding folding chairs at the back. Pastor Ezequiel comes over to meet you.

> **Pastor Ezequiel:** "I'm glad you could come. We haven't put anything on the programme. You can sit wherever you'd like."

> `[if: !flag.celia_died]` **Celia Vento:** "Here. I kept the chair. Ivone wanted it and I told her to find another."

> `[if: flag.holy_visit == 'state']` **Pastor Ezequiel:** "Some of them have read about the Republic's invitation to the Holy Father. They wondered if you'd ever come here. I told them I'd leave a chair out."

People continue talking while the last chairs are moved into place.

1. **"I'll stay for the service."** `-> service`
2. **"I can't stay today. I'll come another Sunday."** `[flag: tabernacle_visit_status = 1]` `-> reschedule`
3. **"I've changed my mind. Please tell my mother I won't attend."** `[flag: tabernacle_visit_status = 3]` `[flag: promised_tabernacle_visit = false]` `[celia loyalty -1]` `[fff opinion_rv -1]` `-> withdraw`

## service

The volunteer closes the door when the service begins. A man near the front puts his glasses on to read the passage for the day. The people beside him share a hymnal.

After the last hymn, Ezequiel asks whether you'd like a cup of tea. While the volunteer brings the cups out, he lowers his voice.

> **Pastor Ezequiel:** "Would you like to say a few words before we move the chairs? It's quite all right if you'd rather just have your tea."

1. **"I'll stay for tea."** `[flag: tabernacle_visit_status = 2]` `[flag: promised_tabernacle_visit = false]` `[flag: tabernacle_reach -= 1]` `[celia loyalty +1]` `-> end`
   ↳ The volunteer asks how much sugar you take. Ezequiel introduces you to two people who helped organise the service. One of them runs the meal rota. She asks the other whether he has found anyone to bring a gas cylinder upstairs before Wednesday.
2. **"Thank you for having me. I should get back to the office."** `[flag: tabernacle_visit_status = 2]` `[flag: promised_tabernacle_visit = false]` `[flag: tabernacle_reach -= 1]` `-> end`
   ↳ > **Pastor Ezequiel:** "Of course. You can come back another Sunday if you like."
3. **"I'll say a few words from the front."** `[flag: tabernacle_visit_status = 2]` `[flag: promised_tabernacle_visit = false]` `[flag: tabernacle_reach -= 1]` `[flag: tabernacle_spoke = true]` `[fff opinion +2]` `[communion opinion -1]` `[celia loyalty +1]` `[+1 RELIG]`
   ↳ You thank the congregation for making room and for the care they've shown your family. Someone lifts a phone as you step away from the lectern. Ezequiel takes your place and closes with a short prayer.
   ↳ `[if: !flag.celia_died]` > **Celia Vento:** "I saved you a chair at the back. Ivone's making another pot if you'll still have tea."

## reschedule

> **Pastor Ezequiel:** "Of course. I'll check the service calendar and send your office another date."

-> end

## withdraw

> `[if: !flag.celia_died]` **Pastor Ezequiel:** "I'll let her know. She'll want to hear from you when you have a chance."

> `[if: flag.celia_died]` **Pastor Ezequiel:** "I'll tell the volunteers they can put the extra chair away."

## end

-> END
