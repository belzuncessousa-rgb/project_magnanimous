---
id: party-civic-agenda
title: "A Place on the Agenda"
kind: briefing
location: capital
required: false
when: "done.term-budget-vote && (flag.promised_power || flag.term_districts == 'public' || flag.civic_partner_request)"
background: president-office
portraits: [livia]
chapter: 3
turn: 1
---

## opening

Livia has invited a municipal clerk and two delegates who have been trying to bring a transport question before their council. The clerk puts a meeting agenda on the table. One of the delegates points to the last item.

> `[if: flag.term_districts == 'public']` **Delegate:** "We got the district allocation list. We asked to submit the route figures before the council decided which stops it could afford."

> **Delegate:** "They said we could speak after the vote. We'd spent the morning here because we thought it was going to be before."

> **Clerk:** "The rules give the chair discretion. The chair told me there wasn't room."

Livia looks at the length of the agenda. "What do you want the office to do when it receives the next request?"

> **Delegate:** "Tell us whether we'll be heard and when. We can come back if we know the date."

1. **"Pilot a public submission procedure with willing councils."** `[flag: civic_reform_request = pilot]` `-> pilot`
2. **"Bring a statutory right to submit evidence before the vote."** `[flag: civic_reform_request = statutory]` `-> statutory`
3. **"Ask the councils to publish their existing procedures."** `[flag: civic_reform_request = publish]` `-> publish`
4. **"Leave it with the councils."** `[flag: civic_reform_request = local]` `-> local`

## pilot

> **Clerk:** "Our standing rules allow a pilot. We can use our existing staff for the transport items next month. Other councils would have to agree for themselves."

1. **"Ask your council to try it on transport."** `[flag: civic_pilot_requested = true]`
   ↳ > **Livia Harvan:** "I'll ask the clerk to send the dates and the submission address when the council confirms."
2. **"Leave the procedure as it is."** `[flag: civic_reform_request = local]`

-> end

## statutory

> **Livia Harvan:** "Which bodies would it cover? A sponsor will need to say what happens when the allotted time runs out."

1. **"Ask for a costed draft for municipal councils."** `[flag: civic_bill_scope = municipal]`
2. **"Start with transport decisions and compare the cost."** `[flag: civic_bill_scope = transport]`
3. **"Defer the bill."** `[flag: civic_reform_request = deferred]`

-> end

## publish

The clerk leaves the current rules on the table.

> **Clerk:** "I can show people how to apply. The chair will still decide how to arrange the hearing."

1. **"Please send them the application rules."** `[flag: civic_rules_publication_requested = true]`

-> end

## local

Livia gives the delegates back their papers. The clerk tells them when the current matter can next be discussed.

## end

-> END
