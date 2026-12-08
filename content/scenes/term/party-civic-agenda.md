---
id: party-civic-agenda
title: "A Place on the Agenda"
kind: briefing
location: capital
required: false
when: "done.term-budget-vote && (flag.promised_power || flag.term_districts == 'public')"
background: president-office
portraits: [livia]
chapter: 3
turn: 1
---

## opening

Livia has invited two delegates from a neighbourhood served by the first bus into Katanaí. One runs a stall at the market and has brought a marked-up timetable. The other has a page of passenger counts folded inside his copy of the council agenda. The municipal clerk sits beside them with the current speaking list.

> **Livia Harvan:** "Show us where you'd get off."

The woman points to the stop by the market's west gate. A pencil line crosses it out on the proposed timetable.

> **Market delegate:** "I catch the six-ten near my house. If it goes past the west gate, I'll have to take the next bus. That one still stops there, but I'd get in after the market opens. The council votes on this timetable on Tuesday."

> `[if: flag.term_districts == 'public']` **Neighbourhood delegate:** "When the district published its budget I looked up what they spent on our bus. I thought, well, let's see how many people actually use that stop. So I went down there to count them."

> **Neighbourhood delegate:** "We brought these figures to the last meeting. We sat there all morning before someone told us we'd been put down to speak after the vote. Then they postponed the route item to Tuesday. Will it be any different this time?"

The clerk runs her finger down the agenda. The budget and two permit appeals come before the bus vote. The page gives each appeal twenty minutes.

> **Clerk:** "Tuesday goes ahead under the current rules. We have the room until noon, so the chair can move speakers up if there's time. I can take your papers now. The chair decides whether they go into the councillors' packet before the vote."

> **Livia Harvan:** "Would it help if you could get the figures into that packet even if there was no time to speak?"

> **Market delegate:** "Yes. And tell us by Monday if we're on the speaking list. I have to ask someone to open the stall while I'm away."

1. **"Pilot a public submission procedure with willing councils."** `[flag: civic_reform_request = pilot]` `-> pilot`
2. **"Bring a statutory right to submit evidence before the vote."** `[flag: civic_reform_request = statutory]` `-> statutory`
3. **"Ask the councils to publish their existing procedures."** `[flag: civic_reform_request = publish]` `-> publish`
4. **"Leave it with the councils."** `[flag: civic_reform_request = local]` `-> local`

## pilot

> **Clerk:** "Our council can try this under its current rules. We review the timetable each season. If the council agrees, we can set a filing deadline for the next review. The same staff can put submissions in the packet and tell speakers when we expect to get to them. Each council would have to agree to its own trial."

> **Neighbourhood delegate:** "Can you tell us when they'll decide? We've already got copies to hand in."

1. **"Ask your council to try it on transport."** `[flag: civic_pilot_requested = true]`
   ↳ > **Livia Harvan:** "I'll ask your council to take it up. If it agrees, the clerk can send both of you the dates and where to file."
   ↳ The clerk writes down the delegates' telephone numbers.
2. **"Leave the procedure as it is."** `[flag: civic_reform_request = local]`
   ↳ > **Clerk:** "I'll keep your request on Tuesday's list. The chair can give me the speaking order on Monday. I'll call both of you when I have it."

-> end

## statutory

Livia asks the clerk for the speaking list. There is one line for public comments and no space beside it for attachments.

> **Livia Harvan:** "We could ask a senator to sponsor a bill giving people the right to submit evidence before a council votes. The clerk could still run out of time for speakers. The written submission would have to go into the public record before the decision. How widely would you like us to draft it?"

1. **"Ask for a costed draft for municipal councils."** `[flag: civic_bill_scope = municipal]`
   ↳ > **Livia Harvan:** "I'll ask the sponsor to price a registry and notices for municipal business. I'll bring you the draft before anything goes to the Senate."
2. **"Start with transport decisions and compare the cost."** `[flag: civic_bill_scope = transport]`
   ↳ > **Livia Harvan:** "I'll ask for a transport bill and a comparison with the cost for all municipal business. The clerk can show the sponsor how the route papers get to councillors now."
3. **"Defer the bill."** `[flag: civic_reform_request = deferred]`
   ↳ Livia puts the speaking list back in front of the clerk.
   ↳ > **Livia Harvan:** "I'll leave the drafting on hold. Can you tell them when the chair will settle Tuesday's speaking order?"
   ↳ > **Clerk:** "Monday. Give me a number where I can reach you at the market."

-> end

## publish

The clerk finds a copy of the council's rules in her folder. She shows you the paragraph on written requests to speak.

> **Clerk:** "I can post the form, the deadline and the office where people bring it. Under these rules the chair still decides who speaks and what the council receives before the vote."

1. **"Please send them the application rules."** `[flag: civic_rules_publication_requested = true]`
   ↳ The clerk gives each delegate a copy and marks the same paragraph on both.
   ↳ > **Clerk:** "I'll ask the office to put this on the noticeboard too. I'll put the deadline next to the form."

-> end

## local

Livia gives the delegates back their papers. The clerk puts her finger beside the route item on Tuesday's agenda.

> **Clerk:** "The route vote stays here. Public comments are at the end unless the chair moves you up. Call me on Monday before you arrange cover at the stall."

## end

-> END
