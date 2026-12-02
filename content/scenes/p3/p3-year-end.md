---
id: p3-year-end
title: A Quiet Evening
location: capital
portraits: [amanda, mertens]
background: residence-night
chapter: 4
turn: 3
scheduled: true
required: false
---

<!-- Original first-year finale is now a midterm retrospective. Play at the midpoint in Chapter 4, according to the current calendar. Only summarize decisions and verified outcomes; never infer Lara's ideology, feelings, or private motives from flags. -->

⚙️ The quiet evening that closes Year 2 (personal arc and corruption dossiers; merged plan 4.3, draft 2 D). No rule is changed tonight; the chapter's question comes back as a private one: which rules apply to her. Mertens is tired and going home; he keeps the list of what the coalition is owed (`bench_debt.any`) and says the benches will collect. Amanda writes everything down and is the one who notices what Lara is becoming.
⚙️ Order of the evening: Mertens's list, Amanda's folders, then the sealed envelope, which is inside her folder and comes BEFORE her reading so that the reading can see the answer. The offer (corruption dossier, `personal-consultancy-offer`; author decision D1 of review round 2: Lara never had a firm, so the giver is Pelan Avros through his cousin's company): "the President's share" of the margin on the public works, payable to her or toward her mother's care. It is never called a bribe. It comes from Avros while he still leads the bench (`!avros_charged && avros_outcome != 3`); if he is gone and the national consortium holds the works (`contractor == 1`), the Corvel director named in Salgado's file on Avros makes the same offer; otherwise nobody offers. `lara_offer_from` = avros / corvel records the giver for the later readers. `lara_offer` = declined / reported / accepted / care; accepting writes `lara_benefit += 2` and 10.0 to her own account (`personal_balance`), the care option `lara_benefit += 1` and `celia_private_care_paid`. `lara_benefit` is the one flag for Lara's own gain: it weighs double on her course, opens removal at the hearing (8.1) and is what Salgado's own file (6.1) and the Ledger's call (7.1) find.
⚙️ Amanda's reading: she says which course she sees (`lara_course`: hold / harden / corrupt / open; an accepted letter reads as corrupt whatever the counters say). The lines are the approved "totals" passage of the earlier draft. `amanda_reading` records what she said; `amanda_record` = full / partial / asked records what Lara did with the notebook (unset, when she does not ask, is read as full). Who answers later: Amanda at the crossroads (6.3), the epilogue. Nothing here moves the compass.

## opening

Most of the offices have emptied by the time Mertens comes to see you. He has brought a list of matters that will need attention when the next legislative session begins.

> **Mertens:** I thought I would leave this with you before I go. Livia has the longer version. Hers includes dates.

> `[if: flag.bench_debt.any]` **Caio Mertens:** "There is a second list, of what the benches were promised this year. I keep that one. They will collect before the final allocation."

1. **"Thank you. Enjoy the break."** `→ residence`
2. **"What will you be doing?"** `→ plans`
3. **"Leave the list. Let's decide what the Senate can take up when it returns."** `→ senate-return`

## plans

> **Mertens:** Visiting my family. If anyone from the party calls, I have promised my wife that I will be unavailable.

He considers this for a moment.

> **Mertens:** I imagine that promise will last until lunch.

1. **"I'll tell our office to hold the Senate papers until you're back."** `[flag: mertens_break_protected = true]` `→ residence`
2. **"Before you go, can we decide what the Senate can take up next?"** `→ senate-return`

## senate-return

> **Caio Mertens:** "Three district delegations sent the same petition. Their residents write to ministries and get sent back to the district. I can ask the Senate clerk to call an open committee session when we return, or get the delegations and ministries around one table first."

1. **"Ask for a public committee session."** `[flag: mertens_petition_route = hearing]` `→ residence`
   ↳ Mertens marks the petition for the committee clerk. The signatories will get the invitation if the chair agrees.
2. **"Bring the delegations and ministries together first."** `[flag: mertens_petition_route = working_meeting]` `→ residence`
   ↳ Mertens makes a note of which delegations can speak for the signatories. He will need the ministries to agree to the meeting.
3. **"Leave the petition with the ordinary clerk."** `→ residence`
   ↳ Mertens leaves the petition on the list of matters awaiting an agenda.

## residence

Amanda is in the sitting room of the residence, with several folders on the table. One contains the government's public announcements. Another is a collection of requests and letters that have not yet been answered.

> **Amanda:** I thought we could put some of these in order before the offices open again. Or I could leave them for tomorrow.

1. **"Let's review the commitments we have made."** `→ commitments`
2. **"Show me the outstanding correspondence."** `→ letters`
3. **"Leave the work for another evening."** `→ firm-letter`

## commitments

Amanda puts the public notices next to the letters.

> `[if: flag.project1_operating]` **Amanda Troes:** "The first section is open. The second page is still an estimate. I asked them to use a different heading for it."

> `[if: flag.project1_awarded && !flag.project1_operating]` **Amanda Troes:** "The contractor has signed. The people who wrote to us still want to know when they can use it."

> `[if: !flag.project1_awarded]` **Amanda Troes:** "Planning has left a space for the authorization. The letters we already have can go in the file with it."

> `[if: flag.pec_passed]` **Amanda Troes:** "I've marked the date on the Senate return. The offices will have to issue their own notices."

> `[if: !flag.pec_passed]` **Amanda Troes:** "I've put the papers in the order the Senate received them. The offices still use the existing rules."

1. **"Keep the announcements with the latest replies."** `[flag: midpoint_record = checked]` `→ letters`
2. **"That's enough for tonight."** `→ firm-letter`

## letters

Amanda reads through her notes until she finds the correspondence.

> `[if: flag.budget.health == 'cut']` **Amanda Troes:** "The clinic sent its new hours. Someone has been leaving the old timetable at the bus stop."

> `[if: flag.initiative.public_health]` **Amanda Troes:** "The clinic has sent a new rota. They want us to tell the people who applied first."

> `[if: flag.budget.health != 'cut' && !flag.initiative.public_health]` **Amanda Troes:** "The clinic is keeping the same hours. A woman wrote to ask if that means she should stay on the waiting list."

1. **"Ask the district office to answer the letters directly."** `[flag: midpoint_letters = forwarded]` `→ firm-letter`
2. **"Leave them here. I'll read the rest tomorrow."** `→ firm-letter`

## firm-letter | One More Envelope

`[if: !((!flag.avros_charged && flag.avros_outcome != 3) || flag.contractor == 1)]` `→ reading`

⚙️ The offer to Lara herself (D1: replaces the non-canon letter from an "old firm"; the beat id is kept). Must convey: the 1.2 envelope comes back, this time sent by Avros and addressed to her; a share of a works margin, ordinary and polite, with her mother's care named as a second door. Amanda hands it over without comment; she has read the outside and dated it. The four answers, their flags and amounts are unchanged; the first declines and nothing more. Who answers for it: Avros himself holds the receipt, so nothing reaches the Ledger (7.1) until his network breaks (he is charged or resigns, the review reaches his cousin's contract, Salgado's department opens its own file, or Amanda becomes a witness); Salgado names the payment at 6.1 and in the Avros crisis if it comes after tonight; the committee clerk at 8.2. Earlier decisions answered for: the January envelope (`avros_envelope`), the way the Avros case ended (`avros_outcome`), the contractor of 3.1 (`contractor`).

Amanda takes one more envelope from the back of the folder. It is sealed, and it was delivered by hand.

`[if: !flag.avros_charged && flag.avros_outcome != 3] [flag: lara_offer_from = avros]`

`[if: (flag.avros_charged || flag.avros_outcome == 3) && flag.contractor == 1] [flag: lara_offer_from = corvel]`

> `[if: !flag.avros_charged && flag.avros_outcome != 3]` **Amanda Troes:** "From Senator Avros's office. His driver brought it up. He said it was for you and not for the file."

> `[if: (flag.avros_charged || flag.avros_outcome == 3) && flag.contractor == 1]` **Amanda Troes:** "From a director at the Corvel Consortium. A courier brought it. He would not leave it downstairs."

`[if: !flag.avros_charged && flag.avros_outcome != 3]` Inside is one sheet with no letterhead. The company of Pelan Avros's cousin, which has work on the public sites, has set aside what the note calls the President's share of the margin: 10.0 for the first year. It can be paid to you now, or toward whatever care your mother needs.

`[if: (flag.avros_charged || flag.avros_outcome == 3) && flag.contractor == 1]` Inside is one sheet with no letterhead. The consortium that holds the works has set aside what the note calls the President's share of the margin: 10.0 for the first year. It can be paid to you now, or toward whatever care your mother needs. The director who signs it is named in the file Renata's department built on Pelan Avros.

`[if: (!flag.avros_charged && flag.avros_outcome != 3) && flag.avros_envelope]` The last sealed envelope with his name near it was the one Renata Salgado put on your desk in your first week.

> **Amanda Troes:** "I have put the date on it. I put the date on everything."

1. **"Decline it. Write him two lines."** `[flag: lara_offer = declined]`
   ↳ Amanda writes the two lines while you watch and puts the sheet back in the folder.
2. **"Decline it, and send the letter to Justice."** `[flag: lara_offer = reported]` `[salgado loyalty +1]` `[flag: path_hold += 1]` `[if: !flag.avros_charged && flag.avros_outcome != 3]` `[avros loyalty -2]`
   ↳ > **Amanda Troes:** "I'll take it over myself in the morning. They will want to know who delivered it."
3. **"Tell him I accept. It is paid where he says."** `[flag: lara_offer = accepted]` `[flag: lara_benefit += 2]` `[flag: personal_balance += 10]` `[flag: voice += 1]`
   ↳ Amanda writes it down. She does not look up while she writes.
   ↳ *Nobody has called it anything. It is a share of a margin, from a company that paves roads.*
4. **"Let it pay for my mother's care. Nothing comes to me."** `[show if: done.p3-celia-ill && !flag.celia_died]` `[flag: lara_offer = care]` `[flag: lara_benefit += 1]` `[flag: celia_private_care_paid = true]` `[flag: voice += 1]`
   ↳ > **Amanda Troes:** "I'll send the hospital's account to the address on the sheet. I'll write that down as well."

## reading | The Notebook

⚙️ Amanda's reading of the year, by the course she sees. Hold: more refusals than agreements, and it has cost friends. Harden: decisions taken fast and alone. Corrupt: arrangements, each with its reason, written as given. Open: one promise kept and one missed. Then what Lara does with the notebook.

Amanda closes the folder and keeps her hand on the notebook under it.

> **Amanda Troes:** "Almost two years. Do you want to hear what I've written down?"

1. **"Not tonight, Amanda."** `→ evening`
2. **"Read it to me."** `→ reading-text`

## reading-text

`[if: flag.lara_course == 'hold']` `[flag: amanda_reading = hold]`
`[if: flag.lara_course == 'harden']` `[flag: amanda_reading = harden]`
`[if: flag.lara_course == 'open' || !flag.lara_course]` `[flag: amanda_reading = open]`
`[if: flag.lara_course == 'corrupt' || flag.lara_offer == 'accepted' || flag.lara_offer == 'care']` `[flag: amanda_reading = corrupt]`

> `[if: flag.amanda_reading == 'hold']` **Amanda Troes:** "You've said no more often than yes. It's cost you some friends. You've kept most of your promises."

> `[if: flag.amanda_reading == 'harden']` **Amanda Troes:** "You've made decisions quickly and stood by them. You've stopped asking me what I think before you make them."

> `[if: flag.amanda_reading == 'corrupt']` **Amanda Troes:** "You've made a lot of arrangements. Each one has a good reason in my notebook. I wrote the reasons down as you gave them."

> `[if: flag.amanda_reading == 'corrupt' && (flag.lara_offer == 'accepted' || flag.lara_offer == 'care')]` **Amanda Troes:** "The last one is tonight's. I wrote your reason for that too."

> `[if: flag.amanda_reading == 'open']` **Amanda Troes:** "I can't give you a total yet. Some weeks you hold a line and some weeks you find a way round it. I have both kinds of page."

> `[if: flag.amanda_reading == 'open' && flag.promised_no_hunger]` **Amanda Troes:** "January of the first year, Sugar Bay. 'Nobody in Mognagna will go hungry while I'm in office.' That one is still open."

> `[if: flag.amanda_reading == 'open' && flag.mother_opening_visit == 'kept']` **Amanda Troes:** "You told Celia you'd visit before the budget. We went up to Tamarin that afternoon. That one is kept."

> `[if: flag.amanda_reading == 'open' && flag.mother_opening_visit == 'missed']` **Amanda Troes:** "You told Celia you'd visit before the budget. The budget went in before we made it to Tamarin. That one is missed."

1. **"Keep writing everything."** `[flag: amanda_record = full]` `[amanda loyalty +1]`
   ↳ > **Amanda Troes:** "I was going to."
2. **"Some things don't need to be in it."** `[flag: amanda_record = partial]` `[flag: voice += 1]` `[amanda loyalty -1]`
   ↳ Amanda turns back two pages, looks at them, and closes the notebook without tearing anything out.
   ↳ > **Amanda Troes:** "Tell me which, when the time comes. I won't guess."
3. **"Why do you keep it?"** `[flag: amanda_record = asked]`
   ↳ > **Amanda Troes:** "So that when someone says what you did, there is a page that says what you were told that morning. It protects you. It isn't for anyone else."

## evening

Amanda rubs the crease out of an envelope with her thumb. Outside, the guard brings the garden lights on one at a time.

> **Amanda Troes:** "Do you want me to stay a little longer?"

1. **"Yes. Tell me about your day."** `[flag: amanda_private_contact = true]`
   ↳ Amanda sets the envelope down. She tells you who stopped her on the way home, and what they talked about after they had finished talking about you.
2. **"Go home. I'll see you in the morning."**
   ↳ She gathers her things slowly enough that you could change your mind.

→ family-call

## family-call

`[if: done.p2-celia || flag.mother_opening_visit]` Your phone lights up. Celia has sent a message asking whether you can speak next time you have an afternoon free.

1. **"Tell her I'll call when the offices reopen."** `[show if: done.p2-celia || flag.mother_opening_visit]` `[flag: celia_call_status = 1]` `→ END`
   ↳ She writes back that she will keep the telephone nearby after lunch.
2. **"Leave the phone on the table."** `[show if: done.p2-celia || flag.mother_opening_visit]` `→ END`

→ END
