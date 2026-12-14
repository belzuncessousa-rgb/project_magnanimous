---
id: term-certificate
title: "The Certificate"
kind: briefing
location: capital
required: true
chief_of_staff: true
chapter: 8
turn: 3
when: "flag.return_pending && !flag.term_ending"
background: president-office
portraits: [mertens, kesht, salgado, keln]
order: 3
follows: [term-election, term-runoff]
---

## opening

You have the telephone in your hand when Mertens comes in. He looks at the number on the display.

> **Caio Mertens:** "Have you spoken to them yet?"

> **Lara Vento:** "I was about to."

> `[if: flag.return_winner == 'lucas']` **Caio Mertens:** "Lucas has the same figures we do. His people are asking what time you'll call."

> `[if: flag.return_winner == 'solano']` **Caio Mertens:** "Solano is waiting for you to ring before he goes out on the platform."

> `[if: flag.return_winner == 'pm']` **Caio Mertens:** "The Movement has booked the big hall. Your old campaign secretary is handling the invitations."

> `[if: flag.pec_electoral_effective]` **Darian Kesht:** "Three states to two. The closest state has confirmed its return."

> `[if: !flag.pec_electoral_effective]` **Darian Kesht:** "All five states have confirmed. The margin is small. You've lost."

> `[if: flag.political_service == 'vanguard']` **Caio Mertens:** "The district conference is asking whether to honour the agreement. They want you declared elected."

> `[if: flag.political_service == 'presidency']` **Caio Mertens:** "The district secretaries have sent the second list back. They say they'll stand behind a certificate in your name."

> **Renata Salgado:** "You have the right to request a recount. You have no right to claim an election you know you lost."

→ decision

## decision

1. **"Put the winner through. I'll concede."** `[flag: return_request = concede]` `→ concede`
2. **"Have the commission check the count. I'll accept its answer."** `[flag: return_request = recount]` `→ check`
3. **"I want a false certificate declaring me president."** `[flag: return_request = claim]` `[flag: path_harden += 2]` `→ claim`

## check

The commission meets again at eight. Salgado calls as soon as the chairman has read out the figures. The order of the candidates is unchanged.

→ concede

## concede

> **Lara Vento:** "Congratulations. I'll have the transition staff in your office tomorrow morning."

> `[if: flag.political_service == 'vanguard']` **Caio Mertens:** "The conference has gone into closed session. They still want the appointments."

> `[if: flag.political_service == 'presidency']` **Darian Kesht:** "The incoming staff have asked for the outstanding appeals. There are two boxes in my car."

→ END

## claim

`[if: flag.return_backed]` `→ certificate`

The commission refuses your petition. By the time you come downstairs, your signed claim is on the evening news beside the five returns.

> `[if: flag.political_service == 'vanguard']` **Ziara Keln:** "The district people said they spoke for the whole conference. They didn't even have the room."

> `[if: flag.political_service == 'presidency']` **Caio Mertens:** "I've just come from the Movement's offices. They voted to recognise the count. The handover goes ahead."

> **Renata Salgado:** "The Senate has asked you to appear on Monday. By then you'll be a private citizen."

→ END

## certificate

The commission issues a revised certificate shortly before dawn. The radio announcer reads your name twice. A producer can be heard asking him to start the item again.

> **Darian Kesht:** "I've kept the original return in the ministry record. The two documents disagree."

> `[if: flag.political_service == 'vanguard']` **Ziara Keln:** "The conference wants the appointments before you announce the cabinet. They've elected a delegation to sit with you while you choose."

> `[if: flag.political_service == 'presidency']` **Caio Mertens:** "Every district secretary on that list wants a meeting with you personally. Two of them have asked me to wait outside."

> **Renata Salgado:** "The chair of the Senate has called a sitting. The first item is the validity of your certificate. The second is the budget."

1. **"Send me the order paper."** `→ END`
   ↳ The telephone rings again. This time the switchboard puts the Speaker straight through.
