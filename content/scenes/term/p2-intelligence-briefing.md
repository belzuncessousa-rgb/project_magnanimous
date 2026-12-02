---
id: p2-intelligence-briefing
title: The service Kesht can staff
location: capital
portraits: [kesht, livia]
chapter: 2
turn: 1
scheduled: true
order: 1
required: true
background: intelligence-office
---

⚙️ Before the first budget simulation. Always available with the ministry briefings, including when Kesht has no case to discuss. This meeting records attendance only. Lara chooses the actual mandate after the Senate vote, debt decision and signature of her department totals.

## briefing

Kesht sets two files on the desk. Both fit under one hand. Livia has brought the current staffing list, with the vacancies clipped to the back.

> **Darian Kesht:** “At the present level we can give one of these teams enough people to finish its work. I wanted you to know what each one would be able to do before you see the money.”

> **Livia Harvan:** “If we add staff, you can give one team more reach or keep two smaller teams working. They'll need to know which work comes first.”

⚙️ Competent and unaffiliated (author, 2 December 2026): the person Lara might want for Intelligence whatever the parties ask. Slot `independent_intelligence` (content/characters.json, PLACEHOLDER — identity to be written by the author and ChatGPT). The moment writes `met.independent_intelligence`; the list for the run at 8.1 (`term-nomination`, beat `list`) offers the slot only when it is set. The lines carry the function only: this person had already dealt with the problem in front of her, and nobody praises them. A president who skipped this scene never met the person.
⚙️ IDEAS for `independent_intelligence` (suggestions for the author and ChatGPT, not decisions). (a) The analyst who wrote the two files, a career officer of the service with no party, who later answers for what the chosen team found (`initiative.foreign_shielding`, `initiative.domestic_monitoring`, `informants`). (b) A judge or academic who sits on the service's oversight board. (c) The officer who kept the three names of `p2-kesht` out of the wrong hands. Hesitation: a professional of the service is still of the service; Kesht (`kesht`, the National Front's only minister) would read the choice as a verdict on him.

`[flag: met.independent_intelligence = true]` A service analyst has carried the files in and waits by the door until Kesht nods.

> **A service analyst:** “Each file has one page on top, Madam President. The left column is what that team can do with the staff it has. The right column is what it cannot.”

The right column is as long as the left. Nobody in the room had asked for it.

1. **“What would the foreign team do?”** `[once]` → foreign
2. **“What would the domestic team do?”** `[once]` → domestic
3. **“What would we give up if we cut the service?”** `[once]` → reduction
4. **“Thank you. I'll consider it with the rest of the budget.”** → close

## foreign

Kesht opens the file nearest him. The page lists offices, with a time beside each one.

> **Darian Kesht:** “They can compare what different offices see before an outside operation gets very far. Sometimes we'll have enough to tell a partner where the pressure came from. Sometimes we'll only be able to warn the office it reached.”

→ briefing

## domestic

> **Darian Kesht:** “They can examine activity here, including people with a reason to know where you'll be. You can set limits on which records they can obtain and who sees what they find.”

> **Livia Harvan:** “If the question is whether someone committed an offence, Salgado will still need something her office can use.”

Kesht closes the file and leaves it on the desk.

→ briefing

## reduction

> **Darian Kesht:** “We'd protect the standing work we have to do. The regional offices would wait longer for someone who can assess a lead. I'll tell them which calls we can still take.”

→ briefing

## close

Livia keeps the staffing list. Kesht takes the two files with him.

*The working budget can now refer to the two tracks. A read-through or skipped briefing establishes no funding, lead, operation or surveillance authority. The first instruction meeting reads the signed total and actually eligible tracks.*

→ END
