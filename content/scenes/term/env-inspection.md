---
id: env-inspection
title: "The Second Set of Samples"
kind: briefing
location: capital
required: true
background: president-office
portraits: [marne, fontes]
chapter: 6
turn: 2
follows: term-final-allocation
when: "(flag.taua_water && flag.taua_water != 'loop') || flag.frontier_order == 'leases' || (flag.outfall_turns && flag.outfall_order != 'separate') || (flag.ibira_landing == 'revision' && !flag.landing_inspected)"
---

## opening

Fontes has stayed for the laboratory report. He puts his finger against the date on the top sheet.

> **Alexander Fontes:** "Before I release anything, am I paying to repair damage or to keep it from happening?"

> `[if: flag.taua_discharge]` **Tobias Marne:** "Repair, at Tauá. The sample above the yard passed. Below it, the intake had to close twice."

> `[if: flag.taua_extra_shifts >= 3 && flag.taua_discharge]` **Alexander Fontes:** "The operator cleared the stockpile on the extra shift. The last two returns are back at the original estimate."

> `[if: flag.taua_extra_shifts >= 3 && flag.taua_discharge]` **Tobias Marne:** "Both councils have asked for a hearing on the landing. They're sending someone from the water office this time."

> `[if: flag.mine_water_turns && !flag.taua_discharge]` **Tobias Marne:** "The last sample below Tauá was better. There are still deposits along the bank."

> `[if: flag.taua_water && !flag.mine_water_turns && !flag.taua_treated]` **Tobias Marne:** "Prevention at Tauá. We have the plans. I've no failed test below the yard."

> `[if: flag.taua_treated]` **Tobias Marne:** "The return line at Tauá passed. The pumps were running on both shifts."

> `[if: flag.frontier_order == 'leases']` **Tobias Marne:** "The cattle road needs a strip of trees between the grazing land and the river. We'll have to take part of each lease back. The farmers will want compensation."

> `[if: flag.outfall_turns]` **Tobias Marne:** "The Ibicuí station opened the overflow again this week. The district can lay a new line if we pay for it."

> `[if: flag.ibira_landing == 'revision' && !flag.landing_inspected]` **Tobias Marne:** "The revised concession needs an inspection. I can't certify a public path from a drawing."

> `[if: flag.veldmoor_water_objection]` **Alexander Fontes:** "Veldmoor has our figures. The Academy sent the same question to both of us."

> **Lara Vento:** "How many crews can you put in the field?"

> **Tobias Marne:** "One before the rains. You can have the others in the next estimates."

1. **"Leave the current orders in place. Keep the monthly tests."** `[flag: bank_repair = monitor]`
   ↳ Fontes closes the case.
2. **"Send the university team to Tauá. Fit the return line."** `[show if: flag.taua_water && flag.taua_water != 'loop' && flag.water_expertise]` `[cost: 8 FC]` `[flag: bank_repair = mine]` `[flag: taua_water = loop]`
   ↳ > **Tobias Marne:** "It'll take a few good samples before they open all the intakes."
3. **"Hire the engineers for Tauá. Fit the return line."** `[show if: flag.taua_water && flag.taua_water != 'loop' && !flag.water_expertise]` `[cost: 15 FC]` `[flag: bank_repair = mine]` `[flag: taua_water = loop]`
   ↳ > **Alexander Fontes:** "I'll transfer the installation money. Keep the pumps on the payment schedule."
4. **"Buy back the river strip. Plant it and move the fence."** `[show if: flag.frontier_order == 'leases']` `[cost: 10 FC]` `[flag: bank_repair = restore]` `[cp opinion -2]` `[indigenous opinion +1]`
   ↳ > **Tobias Marne:** "I'll take the surveyor down with the fencing crew. The first high water will carry some of the loose bank with it."
5. **"Give Ibicuí the second line. Finish the work before the rains."** `[show if: flag.outfall_turns && flag.outfall_order != 'separate']` `[cost: 10 FC]` `[flag: outfall_order = separate]` `[flag: bank_repair = city]`
   ↳ > **Tobias Marne:** "I'll ask the water office for a diversion plan tonight."
6. **"Inspect the path with the councils and certify the new landing."** `[show if: flag.ibira_landing == 'revision' && !flag.landing_inspected]` `[cost: 4 FC]` `[flag: bank_repair = inspect]`
   ↳ > **Tobias Marne:** "They want to do the walk at high water. That suits me."

→ END
