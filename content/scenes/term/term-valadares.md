---
id: term-valadares
title: "The Independent Bench"
kind: briefing
location: capital
required: true
chief_of_staff: true
chapter: 7
turn: 1
when: "flag.service_renewal == 'bound' && !flag.service_closed"
background: president-office
portraits: [mertens, kesht, keln]
---

## opening

Before he switches on the recording, Mertens asks you to listen to the very end. Senator Valadares is answering questions on the steps outside the Senate.

> **Irene Valadares:** "I'd like a chair at the budget hearings. The President has found money to decide who can represent the dockers. I'd like to ask what she puts it under."

There's a question about her chances of leading the independent bench. She laughs.

> **Irene Valadares:** "I was going to say I had six votes. I've just seen number six get in the Vice President's car."

Mertens stops the recording.

> **Caio Mertens:** "He needed a lift. He's still voting for her."

> `[if: flag.quay_voice == 'commission']` **Caio Mertens:** "She has the dock delegates behind her, including two who've never voted for the same party in their lives."

> `[if: flag.political_service == 'vanguard']` **Ziara Keln:** "My district officers want her barred from the chair. If you ask me, give her the accounts. I sat opposite her for two years on Housing. She reads them."

> `[if: flag.political_service == 'presidency']` **Darian Kesht:** "Your appointments secretary has asked if this office can prevent her taking the chair. I told him he'd have to put that question to you himself."

→ bench

## bench

1. **"Offer her the accounts and a hearing. I'll answer the questions."** `[flag: bench_answer = hearing]` `[flag: path_hold += 1]` `→ hearing`
2. **"She can have the chair. I'll take my chances on the floor."** `[flag: bench_answer = floor]` `→ floor`
3. **"I want to hear what the district officers have proposed."** `[show if: flag.quay_voice == 'commission']` `→ request`

## hearing

Mertens dials the number on the back of the folder. Valadares answers before he can put the telephone down between you.

> **Irene Valadares:** "I was wondering how long it would be before one of you rang."

> **Lara Vento:** "We're offering you the hearing you asked for."

> **Irene Valadares:** "Good. I'd like the district officers at one table and the people who've appealed their decisions at the other. Which table will you be sitting at?"

> `[if: flag.quay_voice == 'commission']` **Lara Vento:** "If this is about the Saturday agreement, the ships are sailing."

> `[if: flag.quay_voice == 'commission']` **Irene Valadares:** "My brother owns a lorry. He'd quite like them to keep sailing. He'd also like to elect his own representative."

> `[if: flag.political_service == 'presidency']` **Irene Valadares:** "I've got two governors with money for works they can't start. They're waiting for you to decide who sits on their boards."

> `[if: flag.political_service == 'vanguard']` **Irene Valadares:** "The party that put those people in office can dismiss them. Do their constituents get a say at any point?"

→ terms

## terms

1. **"I'll sit with the officers and answer in public."** `[flag: valadares_sitting = open]` `→ open`
2. **"What would you take in exchange for a settlement?"** `→ settlement`
3. **"I've changed my mind. You can have your vote on the floor."** `[flag: bench_answer = floor]` `[flag: valadares_sitting = withdrawn]` `[opp opinion -1]` `→ floor`

## open

> **Irene Valadares:** "Thursday at nine. If you come through the public entrance, give yourself another ten minutes."

→ END

## settlement

> **Irene Valadares:** "Return appointments to the districts. Publish the account. I'll move to guarantee the pay of the people who took jobs in good faith. They'll still have to stand for election."

> **Caio Mertens:** "One final payroll, two billion. We'd have to send the political staff home today. The independents would owe us a vote on the estimates."

1. **"Agreed. Wind up the office and pay the staff."** `[cost: 2 FC]` `[flag: valadares_sitting = settlement]` `[flag: service_closed = true]` `[flag: service_public = true]` `[flag: path_hold += 1]` `[opp opinion +1]` `→ settled`
2. **"I'll take the hearing."** `[flag: valadares_sitting = open]` `→ open`

## settled

> **Irene Valadares:** "I can hear you, Mr Vice President. You've got my vote on the payroll. You can ask me about the estimates when I've read them."

→ END

## floor

The Senate clerk rings after the vote. Valadares has won by two. Mertens asks for her office number and writes it on the back of his hand.

→ END

## request

The others have left when Kesht returns with a letter addressed to you personally.

> **Darian Kesht:** "They've offered to have Irene Valadares killed. They want your authorisation."

> **Lara Vento:** "Who else has read this?"

> **Darian Kesht:** "I have. I'm going to recommend you dismiss the officers and refer the letter to Justice. I'll take it over myself."

1. **"Yes. Take the letter to Justice. Dismiss them."** `[flag: valadares_order = refer]` `[flag: service_closed = true]` `[flag: bench_answer = hearing]` `[flag: path_hold += 1]` `→ referred`
2. **"Absolutely not. Valadares can stand. Leave the office in place."** `[flag: valadares_order = refused]` `[flag: bench_answer = floor]` `→ floor`
3. **"I want her dead."** `→ answer`

## answer

> **Darian Kesht:** "I'm asking you to reconsider. I won't sign that letter."

1. **"You're right. Put it in the minister's hands."** `[flag: valadares_order = refer]` `[flag: service_closed = true]` `[flag: bench_answer = hearing]` `→ referred`
2. **"I'll sign it myself. I authorise the killing of Senator Valadares."** `[flag: valadares_order = kill]` `[flag: path_harden += 3]` `[kesht loyalty -4]` `[+2 FORCE]` `→ vacancy`

## referred

> **Darian Kesht:** "I'll take the dismissal notices as well. The senator has a right to know what happened."

→ END

## vacancy

`[flag: valadares_dead = true]` The following afternoon the Senate confirms the murder of Irene Valadares. Her alternate takes the oath at four. The independent senators elect her deputy to the chair without a contest.

> **Caio Mertens:** "The new chairman's first motion was to suspend budget negotiations. The OPP seconded it. I came straight over."

→ END
