---
id: term-epilogue
title: "The Last Page"
kind: briefing
location: capital
required: true
scheduled: false
when: "flag.term_ending"
order: 3
background: president-office
portraits: [livia, mertens, salgado, amanda]
chapter: 8
turn: 3
---

## opening

> `[if: flag.term_ending == 'reelected']` **Livia Harvan:** "The certification came through. I’ve opened the new diary. The first meeting is already in it."

> `[if: flag.term_ending == 'defeated']` **Caio Mertens:** "The commission has named the winner. Their office is waiting by the telephone."

> `[if: flag.term_ending == 'handover']` **Livia Harvan:** "The signed handover notice is on the first page. The transfer date is printed underneath."

> `[if: flag.term_ending == 'resigned']` **Renata Salgado:** "The clerk recorded when your signature ceased to bind the office. I've separated the committee's exhibits from the files the acting president needs today."

`[if: flag.election_winner == 'lucas']` The certified return names Lucas Belzens.

`[if: flag.election_winner == 'solano']` The certified return names Edvar Solano.

`[if: flag.project1_operating || flag.project2_operating]` Planning has filed the notices for the parts of the works people are already using.

`[if: !flag.project1_operating && !flag.project2_operating]` Planning has filed its work in progress with the dates the offices last confirmed.

> `[if: flag.midpoint_letters == 'forwarded']` **Amanda Troes:** "The district put its return address on the replies this time. People can write back without going through the palace."

> `[if: flag.pec_passed]` **Livia Harvan:** "I put a copy of the published constitutional text in the front. The orders under it have their own index."

Amanda sets a last folder on the corner of your desk.

> **Amanda Troes:** "This one can stay here until you’re ready. I’ve put the letters people answered in the back."

1. **"Leave the signed papers for the first meeting."** `[show if: flag.term_ending == 'reelected']` `→ diary`
2. **"Put the outstanding requests at the front of the handover."** `[show if: flag.term_ending != 'reelected']` `→ requests`
3. **"Read the certified election return."** `[show if: flag.election_winner]` `[once]` `[open: election-result]` `→ opening`

## diary

Livia leaves the diary open. A staff member brings in the same jug of water as yesterday and asks whether you want the blinds drawn before the meeting.

→ END

## requests

You move the requests to the front, with the reply envelopes tucked behind them. The desk clerk initials the transfer sheet and turns it so that you can read the time.

1. **"I'll go home for dinner."** `[show if: flag.late_family_visit == true]` `[flag: epilogue_personal = family]` `→ family`
2. **"Ask Amanda if she wants to walk out with me."** `[show if: done.p3-year-end]` `[flag: epilogue_personal = amanda]` `→ walk`
3. **"Leave the folder with the clerk."** `→ END`

## family

Your mother has set one plate more than the number of chairs. When you lift it to move it, she says she knows and asks you to leave it where it is.

→ END

## walk

Amanda meets you at the door with her bag over her shoulder. Outside she asks, as she did before the inauguration, whether you want to take the long way home.

→ END
