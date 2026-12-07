---
id: party-civic-record
title: "Before the Vote"
kind: briefing
location: capital
required: false
when: "flag.civic_pilot_requested || flag.civic_rules_publication_requested || flag.civic_bill_scope"
background: president-office
portraits: [livia]
chapter: 3
turn: 2
---

## opening

Livia has asked the municipal clerk back. The council has begun reviewing the next season's bus timetable. The two delegates have brought a fresh count for that review. The woman from the market keeps the page open at the figures for the six-ten.

> `[if: flag.civic_bill_scope]` **Livia Harvan:** "The senator who's offered to sponsor the bill brought a draft and the cost of putting it into effect. I asked the delegates to come so we could go through what would happen to their figures under that draft."

> `[if: flag.civic_pilot_operating]` **Clerk:** "The council has confirmed the transport pilot. I brought the notice with the dates and the address for filing. Your passenger counts are already in the packet for the next route vote."

`[if: flag.civic_pilot_operating]` The clerk shows the market delegate her place on the speaking list, just before the route vote. The woman copies the time onto the back of the timetable.

> `[if: flag.civic_rules_publication_requested] [flag: civic_rules_published = true]` **Clerk:** "The form and the deadline are on the noticeboard now. I can stamp a copy for you when you file. You'll still need to ask the chair to give councillors the figures before they vote."

> `[if: flag.civic_pilot_stalled]` **Livia Harvan:** "The council set the transport agenda without adopting the pilot. You'll have to use the current procedure for the next route vote."

> `[if: flag.civic_pilot_stalled]` **Clerk:** "Your figures are at the office. I can call you when the chair decides whether the councillors will get them with the agenda."

1. **"Compare the bill with the sponsor."** `[show if: flag.civic_bill_scope]` `-> statutory`
2. **"Leave the record here."** `-> close`
   ↳ `[if: flag.civic_bill_scope]` > **Livia Harvan:** "I'll keep the draft here. Nothing goes to the Senate today."
   ↳ `[if: flag.civic_pilot_operating]` > **Market delegate:** "I'll ask someone to open the stall while I'm at the meeting."
   ↳ `[if: flag.civic_rules_publication_requested || flag.civic_pilot_stalled]` > **Neighbourhood delegate:** "I'll call the office on Monday and ask if the figures made it into the packet."

## statutory

The senator sets the draft beside the council agenda. The clerk draws a box around the place where the route vote is listed.

> **Sponsor:** "If the evidence is eligible and reaches the clerk by the deadline, it goes into the public record before the vote. The chair can still run out of time for speakers. Your figures would already be with the councillors."

> **Clerk:** "I could give them a receipt that says which item the figures go with. Then even if they miss the meeting, they can check they went in."

The senator lines up the two entries on the cost sheet.

> **Sponsor:** "4.0 for the registry and notices if the law covers all municipal business. 2.0 if it starts with municipal transport votes only. The market stop is covered either way. Those are the costs of bringing each version into force if it passes."

1. **"File the municipal bill."** `[show if: flag.civic_bill_scope == 'municipal']` `[vote: civic_submissions]` `-> result`
   ↳ The senator puts the wider draft in the folder for the Senate.
2. **"File the transport version."** `[flag: civic_bill_scope = transport]` `[vote: civic_submissions]` `-> result`
   ↳ The senator marks the draft that covers transport votes and closes the folder.
3. **"Defer the bill."** `[flag: civic_reform_request = deferred]` `-> close`
   ↳ The senator leaves both drafts with Livia.
   ↳ > **Clerk:** "I'll ask the chair again about the next route meeting. The current speaking list still stands."

## result

`[if: flag.vote.civic_submissions == 'passed']` `→ commencement`

> `[if: flag.vote.civic_submissions != 'passed']` **Livia Harvan:** "The bill didn't pass. The council's existing procedure still applies."

> **Market delegate:** "Then I'll keep the morning free. We can still take a copy for the chair."

→ close

## commencement

> **Sponsor:** "The Senate passed it. To begin at the next session, the clerk needs a funded registry and a notice with the start date. Until that date, the current council rules apply."

> `[if: flag.civic_bill_scope == 'municipal']` **Sponsor:** "The version they passed covers all municipal business. Commencement costs 4.0."

> `[if: flag.civic_bill_scope == 'transport']` **Sponsor:** "The version they passed covers municipal transport votes. Commencement costs 2.0."

1. **"Fund commencement in the municipal councils."** `[show if: flag.civic_bill_scope == 'municipal']` `[cost: 4 FC]` `[flag: civic_commencement_notice = true]` `→ close`
   ↳ > **Clerk:** "I'll put the start date on the notice. From the next session we'll give receipts for eligible evidence on all council business."
2. **"Fund commencement for the transport votes."** `[show if: flag.civic_bill_scope == 'transport']` `[cost: 2 FC]` `[flag: civic_commencement_notice = true]` `→ close`
   ↳ > **Clerk:** "I'll put the start date on the notice and list the transport votes it covers. Bring your route figures back when the notice takes effect."
3. **"Leave commencement pending."** `→ close`
   ↳ The clerk sets her draft notice aside.
   ↳ > **Clerk:** "I'll keep this on file. For the next route vote we'll still be working from the old procedure."

## close

-> END
