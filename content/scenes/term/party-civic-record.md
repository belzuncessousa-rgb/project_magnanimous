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

> `[if: flag.civic_pilot_operating]` **Clerk:** "The council confirmed the transport pilot. Here are the dates, the subjects we can hear and the address for written submissions."

`[if: flag.civic_pilot_operating]` At the next meeting, the clerk checks a delegate's name against the speaking list and shows them when their item will be heard.

> `[if: flag.civic_rules_publication_requested] [flag: civic_rules_published = true]` **Clerk:** "The application form and the chair's existing procedure are on the notice board."

> `[if: flag.civic_pilot_stalled]` **Livia Harvan:** "They have your submission. They haven't adopted the procedure we discussed. You'll need to use the current rules on this item."

1. **"Compare the bill with the sponsor."** `[show if: flag.civic_bill_scope]` `-> statutory`
2. **"Leave the record here."** `-> close`

## statutory

> **Sponsor:** "Written evidence filed on time would go into the public record before the council decides. If the speaker's time runs out, the clerk still enters the evidence."

> `[if: flag.civic_bill_scope == 'municipal']` **Sponsor:** "The draft covers all municipal items. The public registry and notices will cost four units."

> `[if: flag.civic_bill_scope == 'transport']` **Sponsor:** "This version covers municipal transport votes. The registry and notices will cost two units."

1. **"File the municipal bill."** `[show if: flag.civic_bill_scope == 'municipal']` `[vote: civic_submissions]` `-> result`
2. **"File the transport version."** `[flag: civic_bill_scope = transport]` `[vote: civic_submissions]` `-> result`
3. **"Defer the bill."** `[flag: civic_reform_request = deferred]` `-> close`

## result

`[if: flag.vote.civic_submissions == 'passed']` `→ commencement`

> `[if: flag.vote.civic_submissions != 'passed']` **Livia Harvan:** "They have your submission. They haven't adopted the procedure we discussed. You'll need to use the current rules on this item."

→ close

## commencement

> **Sponsor:** "The Senate passed it. Fund the registry and notices if you want the new procedure to begin at the next session."

1. **"Fund commencement in the municipal councils."** `[show if: flag.civic_bill_scope == 'municipal']` `[cost: 4 FC]` `[flag: civic_commencement_notice = true]` `→ close`
2. **"Fund commencement for the transport votes."** `[show if: flag.civic_bill_scope == 'transport']` `[cost: 2 FC]` `[flag: civic_commencement_notice = true]` `→ close`
3. **"Leave commencement pending."** `→ close`

## close

-> END
