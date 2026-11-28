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

> `[if: flag.civic_pilot_requested && !flag.civic_pilot_stalled] [flag: civic_pilot_operating = true]` **Clerk:** "The council confirmed the transport pilot. Here are the dates, the subjects we can hear and the address for written submissions."

`[if: flag.civic_pilot_operating]` At the next meeting, the clerk checks a delegate's name against the speaking list and shows them when their item will be heard.

> `[if: flag.civic_rules_publication_requested] [flag: civic_rules_published = true]` **Clerk:** "The application form and the chair's existing procedure are on the notice board."

> `[if: flag.civic_pilot_stalled]` **Livia Harvan:** "They have your submission. They haven't adopted the procedure we discussed. You'll need to use the current rules on this item."

1. **"Compare the bill with the sponsor."** `[show if: flag.civic_bill_scope]` `-> statutory`
2. **"Leave the record here."** `-> close`

## statutory

> **Sponsor:** "Written evidence filed on time would go into the public record before the council decides. If the speaker's time runs out, the clerk still enters the evidence."

> `[if: flag.civic_bill_scope == 'municipal']` **Sponsor:** "The draft covers all municipal items. The public registry and notices will cost four units."

> `[if: flag.civic_bill_scope == 'transport']` **Sponsor:** "This version covers municipal transport votes. The registry and notices will cost two units."

1. **"File the municipal bill with four units for commencement."** `[show if: flag.civic_bill_scope == 'municipal']` `[cost: 4 FC]` `[vote: civic_submissions]` `-> result`
2. **"File the transport version with two units for commencement."** `[cost: 2 FC]` `[flag: civic_bill_scope = transport]` `[vote: civic_submissions]` `-> result`
3. **"Defer the bill."** `[flag: civic_reform_request = deferred]` `-> close`

## result

> `[if: flag.vote.civic_submissions == 'passed'] [flag: civic_commencement_notice = true]` **Sponsor:** "The Senate passed it. The clerk can issue commencement notices at the start of the next municipal session."

> `[if: flag.vote.civic_submissions != 'passed']` **Livia Harvan:** "They have your submission. They haven't adopted the procedure we discussed. You'll need to use the current rules on this item."

## close

-> END
