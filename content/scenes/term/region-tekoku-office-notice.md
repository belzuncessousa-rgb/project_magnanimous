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

The governor arrives with the municipal clerk who keeps the passenger desk's instructions up to date. She asks for the chair nearest the door. The port office may ring while you're meeting.

The governor puts a list between you. At the top are pension payments, passenger traffic and citizenship.

> **Governor:** "These are the questions from the offices that have to open on Monday."

> **Lara:** "What are they telling people now?"

> **Clerk:** "Well, we took a pension application yesterday. Then the woman's son rang us from the port. He'd already bought his ticket home and wanted to know if the papers he had would get him through the gate."

The governor slides the proposed papers across the table. The clerk keeps one hand on the phone.

> `[if: flag.tekoku_assembly_return == 'federal']` **Governor:** "The assembly approved this settlement within Kunasai. Once it takes effect, the Tekoku registry would use its existing allocation to take the new applications. Federal pension payments and current passenger papers stay in force. We need Senate assent and registration before we send out those instructions."

> `[if: flag.tekoku_assembly_return == 'independent']` **Governor:** "The assembly approved the agreement for an independent Tekoku. From the transfer date our registry would issue new passenger documents. Kunasai keeps paying pensions it already awarded, and tickets bought before the change stay valid. The Senate still has to assent."

> `[if: flag.tekoku_assembly_return == 'union']` **Governor:** "The assembly approved the union agreement. Mondrath has lodged its consent and assigned staff for the passenger desks. The agreement still needs the Senate's assent before it can be signed. From the transfer date the Mondrath desk would take new applications and honour tickets already bought. Kunasai would keep paying pensions it already awarded."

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

> **Governor:** "The Senate assented to the assembly's text. You can register it for the next service period. The existing instructions stay on the counters until then."

1. **"Register the federal settlement."** `[flag: tekoku_status_notice = federal_signed]` `→ END`
   ↳ > **Clerk:** "I'll give the pension office the registry number and the start date. That woman can finish her application where she started it."
   ↳ She writes the number on her copy before the governor can take it away.
2. **"Leave the current instructions in place."** `[flag: tekoku_status_notice = held]` `→ interim`

## separation-return

`[if: flag.vote.tekoku_separation == 'passed']` `→ separation-signature`

→ refused

## separation-signature

> **Governor:** "The Senate assented to the agreement. The port wants to know whether you'll sign the dated notice. The desk can tell people the transfer date as soon as it's issued."

> **Clerk:** "The transfer clause keeps the sitting senators' credentials through the end of this session. The electoral commission closes the federal presidential roll here when the transfer takes effect."

1. **"Sign and issue the dated transfer notice."** `[flag: tekoku_status_notice = separation_signed]` `→ END`
   ↳ You sign both copies and ask the clerk to leave the current instructions up until the new service period. The dated transfer notice goes beside them.
   ↳ The clerk rings the passenger desk and asks the woman there to read the date back. You hear her repeat it. There is a pause while somebody at the other end asks a question.
   ↳ > **Clerk:** "Yes, he can come home on that ticket. Give him my number in case anybody at the gate wants to check."
   ↳ The governor waits for her to finish. Then he asks for a copy for the electoral commission. His own name is on the federal roll in Atiaiaba.
2. **"Keep the instrument here."** `[flag: tekoku_status_notice = held]` `→ interim`

## refused

> **Governor:** "The Senate turned it down. I'll take the result back to the assembly. Can we send the offices a copy of the rules that still apply?"

1. **"Send the vote and the interim instructions."** `[flag: tekoku_status_notice = refused]` `→ interim`

## interim

> `[if: flag.tekoku_assembly_return == 'contested']` **Clerk:** "I'll post the hours and the two desks' current instructions. People need to know what the clerks will accept when they get there."

> `[if: flag.tekoku_assembly_return != 'contested']` **Clerk:** "I'll send the current forms and hours to both offices."

1. **"Give the port a copy."** `→ END`
