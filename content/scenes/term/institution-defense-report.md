---
id: institution-defense-report
title: The Equipment Register
kind: briefing
location: capital
required: false
when: "flag.first_budget_signed && done.p1-defense-jaguars"
background: president-office
portraits: [voss, cazal]
defense_office: true
chapter: 4
turn: 1
---

⚙️ Voss's report, in three parts: the equipment the first budget bought, the officers' first warning, and the detail at the Residence. Voss wants a president who hears the barracks from him and not from a newspaper; he opposes any intervention and says so. Earlier decisions answered for, by him: the Guard at 1.2 (`jaguars_defunded` / `jaguars_kept`), the first budget (`budget.defense`, `initiative.border_staff`, `initiative.ballistics_institute`), the families' petition at 3.3 (`files_petition == 1`: she received Rosa herself). Chapter question: which rules will you change, and for whom? Here the people asking "for whom" wear uniforms.
⚙️ The warning is a seed only (draft 2 B). `command_assured` is a -1 term of the one barracks meter that chapter 6 builds; this scene writes the flag, not the meter, and it does not satisfy the coup's warning gate (`barracks_warned`, written at 6.2). `command_warning` = heard / assured / met / refused records the answer for the barracks warning scene and the epilogue. Note for the meter's builder: an assurance of money (`command_warning == 'assured'`) that the 5.1 allocation does not honour (`budget.defense` still `cut`) should lose its -1. Compass: promising the chiefs their line +1 FORCE; telling them the budget stands -1 FORCE; listening, or only hearing Voss, moves nothing. `protection_reinforced` is read by the survival counter (armed-forces dossier, C3).

## opening

Voss brings the equipment register he mentioned in the courtyard. A pencilled note beside one of the boats gives the workshop that has it.

> `[if: flag.initiative.border_staff]` **Aldric Voss:** "The posts have been asked which crews can use the new equipment. I'll ask the quartermaster to confirm what's arrived before we issue another patrol schedule."

> `[if: !flag.initiative.border_staff]` **Aldric Voss:** "The posts are using what they have. Each workshop has sent a list of the repairs it can finish this month."

> `[if: flag.initiative.ballistics_institute]` **Aldric Voss:** "The Institute has a separate list. Its first students need a host and instructors before it can send an opening date."

⚙️ Competent and unaffiliated (author, 2 December 2026): the person Lara might want for Defense whatever the parties ask. Slot `independent_defense` (content/characters.json, PLACEHOLDER — identity to be written by the author and ChatGPT). The moment writes `met.independent_defense`; the list for the run at 8.1 (`term-nomination`, beat `list`) offers the slot only when it is set. The lines carry the function only: this person had already dealt with the problem in front of her, and nobody praises them. A president who skipped this scene never met the person.
⚙️ IDEAS for `independent_defense` (suggestions for the author and ChatGPT, not decisions). (a) The quartermaster Voss already mentions in this scene, who answers for the Defense total and the Guard (`budget.defense`, `jaguars_defunded`, `initiative.border_staff`). (b) A civilian defence economist from the Ballistics Institute (`initiative.ballistics_institute`). (c) A naval officer from the Strait verification (`term-strait-verification`). Hesitation: a serving officer as minister is what the files arc is about (`files_petition`, `cazal`); a civilian will be tested by the barracks in the first month.

`[flag: met.independent_defense = true]` A quartermaster has come with the register and stands a pace behind Voss.

> `[if: flag.jaguars_defunded || flag.budget.defense == 'cut']` **A quartermaster:** "The reduced total is already in the register, Madam President. Each item that went unrepaired is marked, with the post that is doing without it."

> `[if: !(flag.jaguars_defunded || flag.budget.defense == 'cut')]` **A quartermaster:** "Every entry is matched to a depot receipt, Madam President. The three that are not are marked, with the reason."

Voss does not correct a line of it.

1. **"Give me the confirmed deliveries and the repairs still outstanding."** `[flag: defense_report_action = equipment]`
   ↳ Voss marks the depot receipts the quartermaster can reconcile against the register.
2. **"Ask the Institute to confirm a host and instructors."** `[show if: flag.initiative.ballistics_institute]` `[flag: defense_report_action = institute]`
   ↳ Voss sends that page back to the Institute's office for a written answer.
3. **"Keep the current orders and report any confirmed change."** `[flag: defense_report_action = current]`
   ↳ Voss closes the register at the workshop list.

## officers | Off the Register

`[if: !(flag.jaguars_defunded || flag.budget.defense == 'cut' || opinion.armed_forces < 0 || flag.files_petition == 1)]` `→ quiet`

⚙️ The first officers' warning. Must convey: nobody has threatened anyone; officers are asking who still speaks for them; Voss tells her before anyone else does. One line per cause, each an earlier decision. Tone: formal, uneasy. The first answer only hears him.

Voss does not get up. He closes the register and keeps his hand on it.

> **Aldric Voss:** "One more thing, and it is not in the register. Officers are asking who still speaks for them. Nobody has said anything improper. I would rather you heard the question from me."

> `[if: flag.jaguars_defunded]` **Aldric Voss:** "The Guard was disbanded on your order. Its officers went to the line regiments. They took the story with them."

> `[if: flag.budget.defense == 'cut']` **Aldric Voss:** "The Defense total was cut in the first budget. The men who counted the boats count that too."

> `[if: flag.files_petition == 1]` **Aldric Voss:** "You received the families of the files yourself. Officers of that generation read it as a sign of what comes next."

> **Aldric Voss:** "I tell them the Minister speaks for them, and the President decides. Some of them wanted more than that."

1. **"Thank you, Aldric. Keep me informed."** `[flag: command_warning = heard]`
   ↳ > **Aldric Voss:** "I will. I wanted it said in this room first."
2. **"Tell the chiefs their line is restored at the next allocation."** `[flag: command_assured = true]` `[flag: command_warning = assured]` `[armed_forces opinion +2]` `[voss loyalty +1]` `[+1 FORCE]`
   ↳ > **Aldric Voss:** "I'll tell them tonight. In February they will open the green case to see if it is true."
3. **"Invite the chiefs to lunch. I'll listen to them myself."** `[cost: 1 PT]` `[flag: command_assured = true]` `[flag: command_warning = met]` `[armed_forces opinion +1]`
   ↳ > **Aldric Voss:** "They will come. They will be polite and say little. That you asked is what they will remember."
   ↳ At the lunch one of them does speak. General Ernesto Cazal, Chief of Army Staff, in service dress, without decorations.
   ↳ > **Ernesto Cazal:** "Madam President. The army asks for very little. It asks to be told things before it reads them. Thank you for the lunch."
4. **"The budget stands. Officers do not ask the Republic who speaks for them."** `[flag: command_warning = refused]` `[flag: path_hold += 1]` `[-1 FORCE]`
   ↳ > **Aldric Voss:** "I will give them that answer in my own words. Yours would be repeated."

→ guard

## quiet

⚙️ No cause of discontent on this route: one line, so the player knows the barracks were asked about.

> **Aldric Voss:** "The barracks are quiet, Madam President. I say so because I asked. General Cazal commands them, and he gave me the answer himself."

→ guard

## guard | The Detail

`[if: !flag.cartels_provoked]` `→ close`

⚙️ The first palace warning (armed-forces dossier, C4). Only for a president who provoked the cartels (`cartels_provoked`: the public arrests at 2.1 or a hard line at 3.3). The officer who commands the detail reports a pattern near the Residence. The answer is read by the survival counter if the palace chain ever fires (chapter 5 on).

`[if: !flag.jaguars_defunded && flag.jaguars_trimmed]` The Guard Captain is in plain service dress. The armour and the halberds went into store on your order in the first week; the officers are the same.

> `[if: !flag.jaguars_defunded]` **Guard Captain:** "The same car has passed the Residence gate on four evenings. Different plates each time. I would like six more people on the detail."

> `[if: flag.jaguars_trimmed && !flag.jaguars_defunded]` **Guard Captain:** "They are the same officers who stood at your inauguration, without the armour and the halberds. They prefer it. A halberd is slow."

> `[if: flag.jaguars_defunded]` **Federal Police Chief:** "The same car has passed the Residence gate on four evenings. Different plates each time. Since the Guard was disbanded the detail is mine. I would like six more people on it."

1. **"Keep the current arrangement. Tell Kesht's office what you saw."**
   ↳ The officer salutes and leaves the note with Voss.
2. **"Reinforce the detail."** `[cost: 4 FC]` `[flag: protection_reinforced = true]`
   ↳ > **Aldric Voss:** "Six people, from Monday. About 4.0 for the year."

## close

> `[if: capacity.armed_forces >= 75]` **Aldric Voss:** "General Cazal is enjoying the newspapers this year. He is in them often. I mention it because he does."

→ END
