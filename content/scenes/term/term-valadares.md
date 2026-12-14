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

> **Caio Mertens:** "I'll put her name down. She wants the first sitting broadcast. You might want to tell your press office."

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
