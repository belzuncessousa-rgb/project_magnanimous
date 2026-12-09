---
id: term-mandate-defense
title: "Aldric Voss — Instructions"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.first_budget_signed && flag.mandate_open.defense"
background: president-office
portraits: [voss]
chapter: 2
turn: 3
follows: term-first-allocation   # merged by meeting (revision, December 2026): the ministers whose totals were signed come in after the green case, one after another
---

## opening

Voss brings the register of boats he mentioned at the palace. He sets a second sheet beside it. It lists the instructors and rooms the Ballistics Institute would need before it could admit a class.

> **Aldric Voss:** "The border posts are asking for crews and people to maintain the boats. The Institute is asking who can teach. I'd like to be able to give each office an answer before it starts offering posts."

> **Aldric Voss:** "It’ll cost Treasury 5.0 billion to start each programme. Defense can cover the salaries from then on."

→ instructions

## instructions

1. **"Fund the Ballistics Institute"** `[show if: !flag.initiative.ballistics_institute && !flag.mandate.ballistics_institute]` `[flag: mandate.ballistics_institute = true]` `[flag: mandate_left.defense -= 1]` `→ more`
   ↳ > **Aldric Voss:** "I'll ask the Institute to confirm the host and instructors before it gives the first class a date."
2. **"Modernise the border staff"** `[show if: !flag.initiative.border_staff && !flag.mandate.border_staff]` `[flag: mandate.border_staff = true]` `[flag: mandate_left.defense -= 1]` `→ more`
   ↳ > **Aldric Voss:** "I'll ask the posts which vacancies they can fill first. I want the register to show which boats actually have crews when I bring it back."
3. **"Keep the current instructions."** `[show if: !(flag.mandate.ballistics_institute || flag.mandate.border_staff)]` `→ END`
   ↳ > **Aldric Voss:** "I'll ring the posts before anybody makes up a new roster. The Institute can hold on to the applications. Some of those people are waiting to hear before they take another job."
4. **"Leave the other instructions as they are."** `[show if: flag.mandate.ballistics_institute || flag.mandate.border_staff]` `→ END`
   ↳ Voss puts away the other estimate and clips the instruction you've given him to the front of his folder.

## more

`[if: flag.mandate_left.defense > 0]` `→ again`

→ END

## again

> **Aldric Voss:** "Defense can meet the continuing cost of both. I have the other estimate here if you want to give both offices an answer today."

→ instructions
