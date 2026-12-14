---
id: env-outfalls
title: "The Night Shift"
kind: briefing
location: capital
required: true
background: president-office
portraits: [marne]
chapter: 4
turn: 2
---

## opening

Marne puts you on the line to the municipal water office in Ibicuí. The woman at the other end asks whether she can call you back.

> **Lara Vento:** "Is this a bad time?"

> **Water engineer:** "We're changing shifts and I'm the relief. There. Go ahead."

> **Tobias Marne:** "Tell her what happens at six."

> **Water engineer:** "The dye works empty their rinse tanks. About the same time, half the district gets home and starts running water. Both drains go into my station. I can take either one."

> `[if: flag.water_register == 'public']` **Water engineer:** "We used your hourly sheets. For a month the factory said it was the laundry across the street. The laundry shuts on Mondays. We still had blue water every Monday."

> `[if: flag.water_register != 'public']` **Water engineer:** "The mill sends me a monthly total. If I divide by thirty I have a very comfortable job."

1. **"What does the mill want?"** `[flag: water_heard_mill = true]` `→ mill`
2. **"Can we put in a separate line?"** `[flag: water_heard_line = true]` `→ line`
3. **"Let me speak to whoever signs the permit."** `→ permit`

## mill

> **Water engineer:** "Permission to empty both tanks together. They'd have the floor free for a second shift. We'd have to open the overflow gate into the Ibira."

> **Lara Vento:** "How far down before someone draws drinking water?"

> **Water engineer:** "The next bend. It's still our district."

→ questions

## line

> **Tobias Marne:** "Yes. The district wants a separate drain and settling tanks. If we ever finish the big sanitation works they'll take the treated water."

> `[if: flag.initiative.municipal_works]` **Tobias Marne:** "The municipal crews are already opening the street. They can lay the line while they're there."

> **Water engineer:** "Please include the cost of running the pumps. I have a shed full of excellent equipment I can't switch on."

→ questions

## questions

1. **"What does the mill want?"** `[show if: !flag.water_heard_mill]` `[flag: water_heard_mill = true]` `→ mill`
2. **"Can we put in a separate line?"** `[show if: !flag.water_heard_line]` `[flag: water_heard_line = true]` `→ line`
3. **"Let me speak to whoever signs the permit."** `→ permit`

## permit

> **Water engineer:** "That's me. The federal office has to countersign if I change the conditions. I'm listening."

1. **"Keep the staggered hours. The late rinse waits until the evening peak passes."** `[flag: outfall_order = roster]`
   ↳ > **Water engineer:** "I'll need Planning to keep somebody on the late checks. The gate's around the back."
2. **"Use the open trench. Give the district its own drain and settling tanks."** `[show if: flag.initiative.municipal_works]` `[cost: 5 FC]` `[flag: outfall_order = separate]`
   ↳ > **Tobias Marne:** "I'll catch the foreman before he orders the paving."
3. **"Pay for the second line and the settling tanks."** `[show if: !flag.initiative.municipal_works]` `[cost: 9 FC]` `[flag: outfall_order = separate]`
   ↳ > **Water engineer:** "Good. I can take the school off the diversion route once the street is open again."
4. **"Let the second shift start. Allow the overflow until the sanitation works can take it."** `[flag: outfall_order = waiver]` `[unions opinion +1]` `[business opinion +1]`
   ↳ > **Water engineer:** "Then the intake crew needs a copy of the permit. They'll have to test at night."

→ END
