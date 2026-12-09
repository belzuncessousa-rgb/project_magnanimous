---
id: term-mandate-defense-late
title: "Defense — Final instructions"
kind: briefing
location: capital
required: false
when: "chapter >= 5 && flag.mandate_open.defense && (flag.midterm_budget_signed || done.term-final-allocation)"
background: president-office
portraits: [voss, cazal]
defense_office: true
follows: [term-midterm-allocation, term-final-allocation]   # merged by meeting (revision, December 2026): the ministers whose totals were raised come in after the green case, one after another
---

⚙️ The barracks warning, hosted (armed-forces dossier, review repair 2; merged plan 6.2). When the one barracks meter stands at its warning step while this sitting is held in chapter 6 or 7, the minister gives the warning here, in his own office, and General Cazal is waiting in it. Otherwise the sitting is the ordinary one and `term-barracks-warning` comes on its own from 6.3. Either host writes `barracks_warned`; the coup cannot come before the turn after. The designer notes of `term-barracks-warning` apply to this section word for word (what Voss and Cazal want, which earlier decisions they count, which later scene reads the answer); keep the two texts in step. One difference of form: the 6.0 of the concession is written here as a hidden-when-unaffordable option with a negative gain, not as a `[cost: ]`, because in the ministers' sittings the only charge an option may carry is the programme start cost the engine adds (tests/routes/budget-rules.test.ts).

## opening

`[if: (chapter == 6 || (chapter == 7 && turn <= 2)) && crisis.civilian_authority >= 4.5 && !flag.barracks_warned && !flag.authority_survived]` `→ barracks`

> **Aldric Voss:** "Look at the name on these two letters. The Institute wants him for the first teaching term. His border post wants to know whether to keep his room."

> **Lara Vento:** "Which does he want?"

> **Aldric Voss:** "He wants to be asked. He's quite right. We've managed to discuss him twice without anyone ringing him."

He separates the teaching estimate from the staffing return and leaves room beside each for a start date.

> **Lara Vento:** "What do you still need from Treasury before either of them can start?"

⚙️ Start cost (Claude, skeleton; budget dossier R4). Must convey: each programme started costs a one-time 5.0 from the Treasury now (the engine adds it to every programme option, from TUNING.budget.programmeStartCost; keep this figure equal to it), and its running cost is already inside the department total. Tone: the minister stating the price before the choice.

> **Aldric Voss:** "I can cover salaries. I’ll need 5.0 billion from Treasury to get each programme started."

→ instructions

## instructions

⚙️ One sitting with the minister. Each programme chosen uses one place the signed department total pays for (`mandate_left.defense`, set by the engine: a reduced or inherited total pays for none, except one at Intelligence; an increased total for one; an expanded total for all). The scene comes back here while a place is left. Tone: a minister taking instructions, practical.

1. **"Fund the Ballistics Institute"** `[show if: !flag.initiative.ballistics_institute && !flag.mandate.ballistics_institute]` `[flag: mandate.ballistics_institute = true]` `[flag: mandate_left.defense -= 1]` `→ more`
   ↳ > **Aldric Voss:** "I'll ask the proposed host for a signed reply before it offers any teaching posts."
2. **"Modernise the border staff"** `[show if: !flag.initiative.border_staff && !flag.mandate.border_staff]` `[flag: mandate.border_staff = true]` `[flag: mandate_left.defense -= 1]` `→ more`
   ↳ > **Aldric Voss:** "I'll have the posts return the lists of staffed positions and confirm which deliveries they can receive."
3. **"Keep the current instructions."** `[show if: !(flag.mandate.ballistics_institute || flag.mandate.border_staff)]` `→ END`
   ↳ > **Aldric Voss:** "I'll leave the existing orders with the depots and send back these estimates."
4. **"Leave the other instructions as they are."** `[show if: flag.mandate.ballistics_institute || flag.mandate.border_staff]` `→ END`
   ↳ > **Aldric Voss:** "I’ll start with what you have given me."

## more

`[if: flag.mandate_left.defense > 0]` `→ again`

→ END

## again

⚙️ Shown only when the signed total pays for another programme in the same sitting. Must convey: there is room for one more instruction now, no need to come back. Tone: brief, matter-of-fact.

> **Aldric Voss:** "The total you signed covers both. I can take the second instruction now."

→ instructions

## barracks | Before the Instructions

The minister does not sit down. General Ernesto Cazal is standing by the window, in service dress, without decorations.

> **Aldric Voss:** "There’s something you should hear before we get to the budget. Some of the colonels have been talking openly about putting a council in charge of the ministries until we hold an election."

> `[if: flag.jaguars_defunded && !flag.jaguars_restored]` **Aldric Voss:** "They’re still angry about your decision to disband the Guard."

> `[if: flag.archive_military_registers_open || flag.files_outcome == 'opened']` **Aldric Voss:** "Some of the senior officers have been asking whose names are likely to come out when the registry opens its files."

> `[if: flag.command_assured]` **Aldric Voss:** "What you told the service chiefs last year still holds some of them. It will not hold all of them."

> **Ernesto Cazal:** "Madam President, you’ll want to know whether I can keep them in line. I believe I can, if you restore the Defense budget and give me a written guarantee that no officer will be named or tried over the old files."

> **Lara Vento:** "And when you retire, General?"

Cazal glances at Voss before he answers.

> **Ernesto Cazal:** "That’s the third thing I came to ask you for. I’d like you to extend my term until after the election."

1. **"I've heard you, General. Leave it with me."** `[flag: barracks_warned = true]` `→ after-cazal`
   ↳ > **Ernesto Cazal:** "How long shall I tell them to wait?"
2. **"You will have all three."** `[show if: FC >= 6]` `[gain: -6 FC]` `[flag: barracks_warned = true]` `[flag: barracks_answer = conceded]` `[flag: files_guarantee = true]` `[+1 FORCE]` `[armed_forces opinion_rv +2]` `[cv opinion_rv -1]` `[media opinion_rv -1]` `[flag: voice += 1]` `→ after-cazal`
   ↳ > **Ernesto Cazal:** "Thank you. The transfer to the ministry this month will be understood. The rest in writing, please."
3. **"General, you retire at the end of the month. I'll name your successor."** `[show if: opinion.opp >= 0 || opinion.pm >= 2 || approval >= 45]` `[flag: barracks_warned = true]` `[flag: cazal_retired = true]` `[-1 FORCE]` `[+1 STRUCT]` `[voss loyalty -2]` `[cazal loyalty -5]` `→ after-cazal`
   ↳ > **Ernesto Cazal:** "You can sign the order, Madam President. You’ll have to see who turns up to relieve me."
4. **"Minister, this is yours to settle. I expect it settled."** `[show if: !flag.voss_resigned]` `[flag: barracks_warned = true]` `[flag: barracks_answer = delegated]` `→ after-cazal`
   ↳ > **Aldric Voss:** "I will do what my name is still good for."
5. **"No. None of the three."** `[flag: barracks_warned = true]` `[flag: barracks_answer = refused]` `[flag: path_hold += 1]` `→ after-cazal`
   ↳ > **Ernesto Cazal:** "Then I have nothing to take back to them."

## after-cazal

The General leaves by the outer door. The minister waits until it has closed, and opens the folder he had under his arm.

⚙️ Kept in step with `term-barracks-warning` › `end`: hearing Cazal without answering him is said aloud as what it is.

> `[if: !flag.barracks_answer && !flag.cazal_retired]` **Aldric Voss:** "He’ll be back with the colonels in an hour. What do you suppose he’ll tell them you’ve agreed to?"

→ opening
