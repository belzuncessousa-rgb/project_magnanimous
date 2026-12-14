---
id: term-papers-review
title: "The Budget Appendix"
kind: briefing
location: capital
required: true
chief_of_staff: true
chapter: 7
turn: 2
when: "flag.service_review && !flag.papers_answer"
background: president-office
portraits: [mertens, salgado, kesht, keln]
---

## opening

`[if: flag.valadares_sitting == 'settlement']` `→ payroll`

`[if: flag.valadares_sitting == 'open']` `→ sitting`

`[if: flag.service_public]` `→ public`

The proof of next year's administrative estimates is on your desk. One line in the executive account reads "District appointments". The Justice Ministry has written the full name of the office above it.

> **Renata Salgado:** "The committee has asked for the working papers. The Senate can vote down that entire section of the budget."

> `[if: flag.service_closed]` **Darian Kesht:** "The last staff payment is there. The next column should be blank."

> `[if: flag.bench_answer == 'hearing']` **Caio Mertens:** "You've promised Valadares a public sitting. She's sent you the date."

1. **"Print the full entry and send it to the Senate."** `[flag: papers_answer = disclose]` `[flag: service_public = true]` `[flag: service_closed = true]` `→ disclosed`
2. **"Return the working papers in closed session. Keep the entry as it is."** `[show if: flag.bench_answer != 'hearing']` `[flag: papers_answer = closed]` `→ filed`

## payroll

`[flag: papers_answer = disclose]` The Senate clerk has sent the names of the independents who voted to fund the last payroll. Across the top Mertens has written, in pencil, "One vote at a time."

> **Renata Salgado:** "Valadares kept her word. The districts can hold their own elections again."

→ END

## sitting

`[flag: service_public = true]` At nine, Valadares puts the executive accounts on the table in front of you. The public gallery is full.

> **Irene Valadares:** "Six hundred million each turn for the power to suspend the officers of a lawful association. What are we buying that the courts couldn't give us?"

1. **"I wanted the last word on who could speak for them. I'm giving it up."** `[flag: papers_answer = disclose]` `[flag: service_closed = true]` `[flag: path_hold += 1]` `→ disclosed`
2. **"We've kept public services running. I'll defend every appointment."** `[flag: papers_answer = defend]` `[flag: path_harden += 1]` `→ defend`

## public

The Voice has printed the appendix to the executive estimates. The evening edition carries the appointment order with your signature.

`[if: flag.appeal_result == 'defied']` A clip of the hearing plays on the office television.

> `[if: flag.appeal_result == 'defied']` **Irene Valadares:** "I read your ruling three times. What would an applicant have to do to win an appeal you didn't like?"

> `[if: flag.valadares_dead]` **Renata Salgado:** "Justice has opened a case into Senator Valadares's murder. The independent bench has put its own motion for your removal on the order paper."

> `[if: !flag.valadares_dead && flag.appeal_result != 'defied' && flag.quay_voice == 'commission']` **Renata Salgado:** "Valadares read the names of the dismissed delegates into the record. Half an hour later they were on the radio."

> `[if: !flag.valadares_dead && flag.appeal_result != 'defied' && flag.quay_voice != 'commission']` **Caio Mertens:** "The question I keep getting is why a district appointment requires a report on somebody's politics."

> `[if: flag.service_closed]` **Darian Kesht:** "They have the original orders. I'll give them the date the office closed as well."

> `[if: flag.political_service == 'vanguard']` **Ziara Keln:** "Our district conference has sent me instructions about my vote. I'm going to have to tell them where they can put those instructions."

> `[if: !flag.service_closed && !flag.valadares_dead]` **Caio Mertens:** "They've offered to withdraw the removal motion if you close the office and let Justice take the appeals."

1. **"Give Justice the records. Close any remaining desks."** `[flag: service_closed = true]` `[flag: papers_answer = disclose]` `→ disclosed`
2. **"Defend the office before the Senate. It stays open."** `[show if: !flag.service_closed]` `[flag: papers_answer = defend]` `[flag: path_harden += 1]` `→ defend`

## disclosed

> `[if: !flag.valadares_dead]` **Renata Salgado:** "The orders are public now. I'll start with the appeals. The people who won their cases will want to know who pays the arrears."

> `[if: flag.valadares_dead]` **Renata Salgado:** "The Senate will still hear the motion. I'll send a copy to your counsel."

→ END

## filed

> **Caio Mertens:** "They'll hear us in committee. The full chamber still gets to vote on the money."

→ END

## defend

> **Caio Mertens:** "Then I'll go back and get a date for the removal hearing."

→ END
