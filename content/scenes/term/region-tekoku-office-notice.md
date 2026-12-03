---
id: region-tekoku-office-notice
title: "The Offices on Monday"
kind: briefing
location: tekoku
required: false
when: "done.region-tekoku-status && flag.tekoku_assembly_return"
background: president-office
portraits: []
chapter: 7
turn: 1
---

## opening

The governor arrives with a municipal clerk. The clerk asks if she can have the chair nearest the door. She has been told to answer calls from the port office during the meeting.

The governor puts a list between you. At the top are pension payments, passenger traffic and citizenship.

> **Governor:** “These are from the offices that have to open on Monday.”

> **Lara:** “What are they telling people now?”

> **Clerk:** “It depends which office they called. The pension office took a woman’s application yesterday. Her son rang us from the port and asked whether he needed another document to go home.”

The governor slides the proposed papers across the table. The clerk keeps one hand on the phone.

> `[if: flag.tekoku_assembly_return == 'federal']` **Governor:** "The assembly approved this settlement. Our civil registry would take new applications. Federal payments and current travel papers stay in force. The regional office will do the work from its existing allocation. The Senate still has to agree."

> `[if: flag.tekoku_assembly_return == 'independent']` **Governor:** "The assembly approved the independence agreement. Our registry can issue new passenger documents. Kunasai keeps paying pensions already awarded, and tickets bought before the change stay valid."

> `[if: flag.tekoku_assembly_return == 'union']` **Governor:** "The assembly approved the agreement with Mondrath. Its government lodged its consent and showed us the staffed passenger desks. Tickets already bought stay valid. Kunasai will keep paying the pensions it already awarded."

> `[if: flag.tekoku_assembly_return == 'contested']` **Clerk:** "The assembly instructed its desk to use its own forms after the rejection. The federal desk is still sending out its instructions. We can post the hours and tell people which papers each desk is accepting."

> `[if: flag.tekoku_assembly_return == 'services']` **Clerk:** "The assembly kept the resolution on file. Both desks agreed to use the current forms and put the same hours on the port notice."

1. **"Submit the settlement within Kunasai to the Senate."** `[show if: flag.tekoku_assembly_return == 'federal']` `[vote: tekoku_federal_settlement]` `→ federal-return`
2. **"Submit the independence agreement to the Senate."** `[show if: flag.tekoku_assembly_return == 'independent']` `[vote: tekoku_separation]` `→ separation-return`
3. **"Submit the union agreement to the Senate."** `[show if: flag.tekoku_assembly_return == 'union']` `[vote: tekoku_separation]` `→ separation-return`
4. **"Keep the current authority and send the offices their instructions."** `[flag: tekoku_status_notice = services]` `→ interim`
5. **"Keep contesting the claim."** `[show if: flag.tekoku_assembly_return != 'services']` `[flag: tekoku_status_notice = contested]` `→ interim`
6. **"Seek revisions while the current authority stays in place."** `[show if: flag.tekoku_assembly_return != 'services' && flag.tekoku_assembly_return != 'contested']` `[flag: tekoku_status_notice = talks]` `→ interim`
   ↳ The governor takes the text back to the assembly committee. The clerk keeps the current instructions for both desks.

## federal-return

`[if: flag.vote.tekoku_federal_settlement == 'passed']` `→ federal-signature`

→ refused

## federal-signature

> **Governor:** "The Senate assented to the assembly's text. We can register it for the next service period."

1. **"Register the federal settlement."** `[flag: tekoku_status_notice = federal_signed]` `→ END`
   ↳ > **Clerk:** "I'll give the pension office the registry number. That woman can finish her application where she started it."
   ↳ She writes the number on her copy before the governor can take it away.
2. **"Leave the current instructions in place."** `[flag: tekoku_status_notice = held]` `→ interim`

## separation-return

`[if: flag.vote.tekoku_separation == 'passed']` `→ separation-signature`

→ refused

## separation-signature

> **Governor:** "The Senate assented to the agreement. The port asks whether to put up the notice now."

> **Clerk:** "The transfer clause keeps the sitting Senate's credentials through the end of this session. The electoral commission closes the federal presidential roll here when the transfer takes effect."

1. **"Sign and issue the dated transfer notice."** `[flag: tekoku_status_notice = separation_signed]` `→ END`
   ↳ Lara tells the clerk to leave today's instructions up until the new service period. The transfer date goes on both copies.
   ↳ The clerk rings the passenger desk and asks the woman there to read the date back. You hear her repeat it. There is a pause while somebody at the other end asks a question.
   ↳ > **Clerk:** "Yes, he can come home on that ticket. Give him my number in case anybody at the gate wants to check."
   ↳ The governor waits for her to finish. Then he asks for a copy for the electoral commission. His own name is on the federal roll in Atiaiaba.
2. **"Keep the instrument here."** `[flag: tekoku_status_notice = held]` `→ interim`

## refused

> **Governor:** "The Senate did not assent to this text."

1. **"Send the vote and the interim instructions."** `[flag: tekoku_status_notice = refused]` `→ interim`

## interim

> `[if: flag.tekoku_assembly_return == 'contested']` **Clerk:** "I'll post the hours and the two desks' current instructions. People need to know what the clerks will accept when they get there."

> `[if: flag.tekoku_assembly_return != 'contested']` **Clerk:** "I'll send the current forms and hours to both offices."

1. **"Give the port a copy."** `→ END`
