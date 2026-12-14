---
id: gov-credit
title: "Credit for the planting season"
kind: briefing
location: tapira
required: false
chapter: 6
turn: 1
when: "turn == 1 && (flag.farm_title == 'transfer' || flag.farm_title == 'purchase' || flag.tapira_bailout == 'plain' || flag.tapira_trial_recorded || flag.planting_order || flag.tapira_bailout == 'crews_first')"
background: president-office
portraits: [fontes, vando]
openingCast: [fontes]
---

## opening

Fontes unfolds a rate sheet from the agricultural fair.

> `[if: flag.farm_title == 'transfer' && !flag.farm_registered]` **Alexander Fontes:** "The bank sent back the applications without deeds. The cooperative will guarantee them if we take the first loss."

> `[if: flag.farm_registered || flag.farm_title != 'transfer']` **Alexander Fontes:** "The documents are in order. The lenders want to know which share of the risk we intend to take."

> `[if: flag.bank_sold]` **Alexander Fontes:** "The development bank's new directors have withdrawn the public rate. The cooperative's offer still stands."

> `[if: flag.tapira_trial_recorded]` **Alexander Fontes:** "The trial register saved us a round of inspections. We have the yields for the individual plots."

1. **"Leave the terms to the local lenders."** `[flag: farm_loan = private]`
   ↳ > **Alexander Fontes:** "I'll let the branches know they can close the books."
2. **"Use the development bank's seasonal rate."** `[show if: !flag.bank_sold && (flag.farm_title != 'transfer' || flag.farm_registered)]` `[cost: 6 FC]` `[flag: farm_loan = bank]`
   ↳ > **Alexander Fontes:** "The bank will lend against this season's deliveries."
3. **"Guarantee the cooperative's pool and clear the deeds."** `[cost: 9 FC]` `[flag: farm_loan = pool]` `[landless opinion +1]`
   ↳ > **Alexander Fontes:** "One guarantee covers the members until the registry issues the last papers."

## combines | Six Weeks in June

Fontes turns the sheet over. On the back somebody has drawn a map in pencil. There are little crosses all the way up the valley.

> **Lara Vento:** "What are the crosses?"

> **Alexander Fontes:** "Farms that want the same combine on the same Tuesday. The dealer sends this to me every year. This year he sent three quotations with it."

> `[if: flag.farm_title == 'lease']` **Alexander Fontes:** "The estates will put up their own money. They want to run the machines in long strips. They can do that now you've renewed the leases."

> `[if: flag.farm_title == 'lease']` **Lara Vento:** "What does the crew foreman say?"

> `[if: flag.farm_title == 'lease']` **Alexander Fontes:** "He sent me his new payroll. He used to turn the page over."

> `[if: flag.farm_title == 'transfer' && !flag.farm_registered && flag.farm_loan != 'pool']` **Alexander Fontes:** "Our farmers have their plots, but the registry hasn't issued the deeds. Neither the bank nor the public depot will take those applications in time."

> `[if: (flag.farm_title == 'purchase' || flag.farm_title == 'transfer') && (flag.farm_loan == 'pool' || flag.farm_loan == 'bank')]` **Alexander Fontes:** "With credit settled, the members can buy together. They want us to pay for the workshop. They've agreed to take the machine round in order of ripening. The farm with the biggest share goes last this year."

> `[if: (flag.farm_title == 'purchase' || flag.farm_title == 'transfer') && flag.farm_loan == 'private']` **Alexander Fontes:** "The branches will lend for seed. Nobody will advance the cooperative the purchase price of the machines."

> **Lara Vento:** "What if we own them? A farmer could book a day the way he books a truck."

> **Alexander Fontes:** "Twenty-two billion for the fleet, depots and a season's crews. You can put the outlying farms on the same timetable. If Treasury falls behind, though, the drivers wait for their pay and the crop doesn't wait for anyone."

> `[if: flag.tapira_trial_recorded]` **Alexander Fontes:** "I've got the trial plots in the right order already. The faculty sent the dates the grain turned."

1. **"Keep this year's arrangements. Send the list back."** `→ END`
   ↳ > **Alexander Fontes:** "I'll ask him to include a blank copy. We'll be doing this again."
2. **"Let the estates finance and run the combines."** `[show if: flag.farm_title == 'lease' && (flag.planting_order || flag.tapira_bailout == 'plain' || flag.tapira_bailout == 'crews_first' || flag.tapira_trial_recorded)]` `[flag: grain_plan = estates]` `[infrastructure +2 @ tapira]` `[stability_rv -2 @ tapira]` `[household -1.5 @ tapira]` `[cp opinion +2]` `[business opinion +1]` `[landless opinion -2]` `[-1 ECON]` `→ estate`
3. **"Equip the cooperative workshop. The members own the machines."** `[show if: (flag.farm_title == 'purchase' || flag.farm_title == 'transfer') && (flag.farm_loan == 'pool' || flag.farm_loan == 'bank')]` `[cost: 7 FC]` `[flag: grain_plan = cooperative]` `[education_rv +1 @ tapira]` `[stability_rv +2 @ tapira]` `[cp opinion -1]` `[landless opinion +2]` `[+1 WELF]` `→ cooperative`
4. **"Buy the fleet. Put Planning in charge of the depots."** `[show if: flag.farm_title != 'transfer' || flag.farm_registered || flag.farm_loan == 'pool']` `[cost: 22 FC]` `[flag: grain_plan = public]` `[infrastructure +3 @ tapira]` `[unions opinion +1]` `[business opinion -1]` `[+1 ECON]` `[+1 STRUCT]` `→ depots`

## estate

Fontes gets Trembolo on the line. `[room: vando]`

> **Vando Trembolo:** "Could I have that in writing by four? The dealer has another offer."

> **Lara Vento:** "You told us last week he'd been waiting two years to sell you those machines."

> **Vando Trembolo:** "He has. And if you can keep that between us until we've agreed a price I'd be very grateful."

> **Lara Vento:** "How many of the men on the old list will you take back?"

> **Vando Trembolo:** "I'll get you the figure for the whole valley."

> **Lara Vento:** "Send it by farm."

→ END

## cooperative

> **Cooperative secretary:** "Could the cheque be payable to the association? The first one came in my name. I spent a morning at the bank with the minutes of the meeting."

> **Lara Vento:** "I thought you were the treasurer."

> **Cooperative secretary:** "I was. We had an election."

> **Alexander Fontes:** "Who won?"

> **Cooperative secretary:** "My husband. He wanted to see what I did all day."

→ END

## depots

> **Alexander Fontes:** "Who gets to change the order once it's up on the wall?"

> **Lara Vento:** "The district agronomist. Put the reason alongside the change."

> **Alexander Fontes:** "Can I have that on the first page? I had three calls this morning asking for Tuesday."

One of the crosses on the map has a senator's telephone number beside it.

→ END
