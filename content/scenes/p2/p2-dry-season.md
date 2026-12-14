---
id: p2-dry-season
title: The Dry Season
kind: briefing
location: mognagna-sertao
token: health
portraits: [dara, porper]
openingCast: [dara]
background: sertao-town
chapter: 3
turn: 2
scheduled: true
required: true
---

⚙️ The required meeting of 3.2 and the plainest form of the chapter's question (what does the money do, and who notices?): the rains failed in the interior of Mognagna, and forty towns are counting what reached them since April. Julio Porper, the governor, wants federal money and wants to be the one who hands it out; Owin Dara wants the children weighed before August. Tone: dry, practical, hot; nobody pleads. Required because most of the regional life of chapters 5 to 7 in Mognagna starts here (`term-regional-water`, the relocation and route scenes).
⚙️ Earlier decisions answered for: the radio promise of January (`promised_no_hunger`: Porper quotes it when she sends him back to the state's own funds) and the first budget (`initiative.transfers`: Dara says whether the transfers reach these families). Decision, `famine_relief` = 1 federal programme / 2 the army delivers / 3 the state first. Who answers for it: the families on the buses to Katanaí and Marco's kitchen (the strike meter reads 3); Porper and the water engineers at 5.1 (`term-regional-water`); the districts' second request at the accounts sitting of 4.3 (`fiscal-relief-order`). Compass: the army +1 FORCE, "the state first" -1 WELF. The federal programme should carry +1 WELF and is left unmarked for now: it is the answer the calibrated routes take by default, and one point there moves the election calibration and fairness counts (see `_COMPASS-COVERAGE.md`, choices deliberately left unmarked). Refusing is the third option, so the scene cannot be left as a hole.

## opening

Dara asked you to come to a town in the sertão, the dry interior of Mognagna, four hours by road from Sugar Bay. The rains came in March on the coast, but very little fell inland. The reservoir outside the town is a cracked mud basin. Water trucks arrive twice a week.

Governor Julio Porper meets you at the town hall. A woman has brought a jar of seed beans for the governor to look at. She tips a handful into his palm. He breaks one with his thumbnail and gives her the two halves back. She puts both in the jar. `[room: porper]`

> **Woman with the beans:** "My husband wants to keep these to plant. We've eaten all the ones I put away for the table. I told him I'd come and find out when the baskets were coming, and then we'd decide."

> **Julio Porper:** "Madam President. Forty towns are like this one. The crops have failed. People are eating their seed stock. If nothing arrives by August, some families will go hungry, and many will leave for Katanaí."

> **Owin Dara:** "The clinics are already seeing more children underweight. It isn't a famine yet. It could become one by the end of the year."

→ questions

## questions

1. **"What do the towns need most?"** `[once]` `→ questions`
   ↳ Porper sets the delivery sheet beside the woman's jar. Some of the stops have a second date written in pencil.
   ↳ > **Julio Porper:** "Water has to go first. The towns at the end of the route are already stretching one delivery to the next. We could get food baskets on the same run."
   ↳ > **Owin Dara:** "The baskets can keep people fed now. Seed is for families who can plant when the rain comes. The cooperatives can tell us what they'll need."
2. **"Are the transfers reaching these families?"** `[once]` `→ questions`
   ↳ `[if: flag.initiative.transfers]` > **Owin Dara:** "The expanded payments are reaching families on the lists. They can still buy something at the shop when the crops fail. The clinic is sending people to the town hall to check who else qualifies."
   ↳ `[if: !flag.initiative.transfers]` > **Owin Dara:** "The old payments continue for families already enrolled. We had no expansion in the budget. More people are turning up at the counter because they've lost a crop or a job, and some of them are outside the programme."
   ↳ > **Woman with the beans:** "The shop will sell me flour on credit. I can pay when my husband gets a day's work. For water we still have to wait for the truck."
3. **"Why do they leave for Katanaí?"** `[once]` `→ questions`
   ↳ > **Julio Porper:** "This time of year people used to get paid picking beans or taking produce to the coast. A ticket to Katanaí is a chance at a week's wages. The bus station is full of people who've been given an address on the slopes."
   ↳ > **Woman with the beans:** "My sister says we can stay with her if it comes to that. She asked me to bring the children before the bus fares go up."
4. **"Here is what we'll do."** `→ decide`

## decide

Dara sets out the two federal estimates on the table.

> "How far did the water truck get on its last run?"

Porper asks a clerk for the driver's sheet. There are signatures against the first six stops. At the last two, somebody has written the same registration number beside tomorrow's date.

> **Julio Porper:** "He had to go back for a refill. By the time he'd queued at the pump, it was too late to get up there and back. I'd take the first vehicles I could get. We can send the seed on afterwards."

> **Owin Dara:** "Who'll pay for that second trip, Julio? If we have a depot send everything together, at least the seed's on the order."

> **Julio Porper:** "I can ask a family to wait a few days for seed. What am I supposed to tell them about the water?"

> **Owin Dara:** "20.0 for water, food and seed through the civilian depots. With 10.0 the army can move water and food sooner. Seed would still need a separate order."

> **Julio Porper:** "If the state has to cover the first round, I'll ask the districts what they can send on their own. I can't give all forty towns a date from the state budget."

1. **"An emergency programme: water, food and seed for the forty towns."** `[cost: 20 FC]` `[approval +5 @ mognagna]` `[health +4 @ mognagna]` `[household +4 @ mognagna]` `[dara loyalty +2]` `[porper loyalty +2]` `[flag: famine_relief = 1]`
   ↳ Porper asks the woman for the name of her village. She gives him two names. "It's one place. We call it by the chapel. The truck drivers know it by the mill." He puts both on the list and gives her the number at the town hall where she can ask about delivery.
   ↳ > **Owin Dara:** "I'll send the funded order to the depots. The town hall can give you a date once it has the dispatch sheet."
2. **"The army can deliver water and food. It's cheaper and faster."** `[cost: 10 FC]` `[approval +3 @ mognagna]` `[voss loyalty +1]` `[+1 FORCE]` `[flag: famine_relief = 2]`
   ↳ > **Woman with the beans:** "Food and water. So I'd better keep these." She screws the lid down. Porper finds her a pencil so she can give him the name of the mill where the truck should turn.
   ↳ > **Owin Dara:** "I'll pass that to the army dispatch desk. The town hall will need someone at the turn to meet the trucks and sign for what comes."
3. **"The state government must use its own funds first. We'll help if it gets worse."** `[porper loyalty -2]` `[dara loyalty -1]` `[approval -3 @ mognagna]` `[-1 WELF]` `[flag: famine_relief = 3]` `[flag: famine_pressure = true]`
   ↳ > **Julio Porper:** "The state can't cover forty towns. I'll tell the districts what you decided and see which runs they can afford."
   ↳ `[if: flag.promised_no_hunger]` > **Julio Porper:** "You went on the radio in Sugar Bay and said nobody in Mognagna would go hungry. They heard you out here. I'll announce the state's decision myself. I'd like you to stay while I do it."
   ↳ The woman is still holding the jar. "Can I tell my husband there's a date?" Porper shakes his head. She thanks him for telling her.

## close

At the car Porper asks the driver to give him a minute.

> **Julio Porper:** "I forgot the wells. Four towns on the road back are drawing from the same bed as the packing sheds. By noon the taps are dry."

> **Lara Vento:** "And in the morning?"

> **Julio Porper:** "Plenty. We could give the towns the morning and the sheds the afternoon. Or send a crew to mend the old tanks. They used to fill overnight."

> `[if: flag.water_register == 'public']` **Julio Porper:** "With the readings you published I can give each shed a starting hour. They'll lose less work that way."

1. **Return to Sugar Bay** `[flag: seen_dry_season = true]` `[flag: well_order = current]`
   ↳ You leave the pumping hours with the towns.
2. **"Households get the mornings. I'll talk to the shed owners."** `[flag: well_order = rotation]` `[flag: seen_dry_season = true]` `[business opinion -1]`
   ↳ > **Julio Porper:** "Best ring before the foremen post tomorrow's shifts."
3. **"Send the crew. I want the tanks holding water before the next dry season."** `[cost: 6 FC]` `[flag: well_order = repair]` `[flag: seen_dry_season = true]`
   ↳ > **Julio Porper:** "The two on the hill first, then. They'll feed the lower streets by gravity."

→ END
