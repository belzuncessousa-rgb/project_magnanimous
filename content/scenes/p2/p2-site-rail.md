---
id: p2-site-rail
title: The First Section
kind: conditional
location: tapira-mines
token: project
when: "flag.great_project == 4"
portraits: [arturo, marne]
background: rail-yard
chapter: 3
turn: 1
scheduled: true
---

## arrival

Governor Arturo Trembolo holds the survey office door for a woman carrying a small cardboard box. She sets it under her chair and takes a seat by the window. Outside, a driver pulls his truck onto the scales.

> **Arturo Trembolo:** "Madam President, this is the secretary of the growers' cooperative. I asked her to come because her members hire that truck together."

> **Cooperative secretary:** "He's going to the rail yard when they're finished weighing him. I told him I'd wait here until he called."

Tobias Marne, your planning minister, clears a space on the surveyor's desk. He spreads out a map and puts a ruler across one corner to hold it flat.

> **Tobias Marne:** "The engineers take the new line straight into the existing yard. We can use the loading facilities there. The blue line is the state's proposal."

Trembolo follows the blue line with his finger. It curves away from the old yard and comes back to the road beside the warehouses.

> **Arturo Trembolo:** "We'd load the wagons here. The truck outside will spend most of the afternoon taking that grain to the old yard. Most of the farms round here come past this window on the way there."

→ comparison

## comparison

> **Tobias Marne:** "Could you show the President which warehouses belong to your family?"

Trembolo points to two buildings on the map, both close to the proposed loading yard.

> **Arturo Trembolo:** "These two. My father bought the first one when I was a boy. We pay to get our grain to the old yard too. We'd save a good deal on that trip."

The secretary leans forward to look at the map.

> **Cooperative secretary:** "We hire the truck by the day. If he can unload here, he can go back for a second load. Would our truck go in through the same gate as theirs?"

Trembolo looks from the map to the warehouses across the road.

> **Arturo Trembolo:** "I can ask the operator to take your loads. You'd want him to put the terms in writing."

> **Cooperative secretary:** "I'd like to see what he'd charge us, yes."

Marne makes a note next to the proposed yard.

> **Tobias Marne:** "Today I need to know which work to give the surveyors. When we have a price and terms for the yard, I can bring you an order to sign."

→ questions

## questions

1. **"What would the additional route cost?"** `[once]` `→ costs`
2. **"How many other producers would benefit?"** `[once]` `→ demand`
3. **"What have the smaller municipalities requested?"** `[once]` `→ towns`
4. **"Could an independent assessment compare the routes?"** `[once]` `→ review`
5. **"Let's establish the direction."** `→ decision`

## costs

Marne moves the ruler along the road and stops at the scales.

> **Tobias Marne:** "The railway already owns the land into the old yard. For the blue line we'd lay more track and buy the strip behind the scales. The surveyors can give me the distance. I'll need a valuation for the strip."

> **Arturo Trembolo:** "I'll send you the parcel numbers. When you price the line into the old yard, could you include what people here pay to get their grain there?"

> **Tobias Marne:** "Yes. Could your office get me a month's worth of haulage invoices? I'd like to compare them with the estimate I've been using."

→ questions

## demand

The secretary takes six weigh slips out of the box and lays them along the edge of the map. They all carry the registration of the truck outside. Each has a different grower's name.

> **Cooperative secretary:** "The old yard puts this down as one delivery. I use these to settle with six farms on Friday. Which number did you want?"

> **Tobias Marne:** "Both, if you have them for the month. We need the weight as well as the number of farms."

1. **"Would all producers have access on the same terms?"**
   ↳ > **Arturo Trembolo:** "I'll get the operator and the cooperative around a table. The warehouses want that yard close by. They can come and discuss what they pay for it."
   ↳ > **Tobias Marne:** "I'll ask the operator for the schedule of charges he'd put up at the gates. Then you can add the charge to what you'd pay for the shorter trip."
2. **"I'd like to see the demand figures."**
   ↳ The secretary separates the carbon copies from the originals and passes the copies to Marne.
   ↳ > **Cooperative secretary:** "I'll bring the rest down to your surveyors tomorrow. I have to finish this week's accounts first."
3. **"Understood."**
   ↳ The secretary stacks the slips in order and puts them back in her box.

→ questions

## towns

Trembolo pulls a letter out from beneath Marne's map.

> **Arturo Trembolo:** "The towns by the warehouses signed this. The mayor at the old yard wrote separately. The carriers there earn a living hauling from the farms to the yard. He's worried about how many of those runs will go."

Marne opens his folder and shows you the other letter.

> **Tobias Marne:** "He asked to bring some drivers if we hold a hearing. We can give the people who hire them time as well."

The secretary looks through the window. The driver has got down from his cab and is waiting at the scale window for his slip.

> **Cooperative secretary:** "I'll ask him. He does that run for other farms when we don't have the truck."

→ questions

## review

> **Tobias Marne:** "Yes. I'd ask a team outside the project to check the survey and compare what each line would cost to build and use. They should have the land records and the proposed loading charges."

1. **"Include the ownership of the land that would benefit."**
   ↳ Trembolo looks up from the map.
   ↳ > **Arturo Trembolo:** "I'll send the records for my family's properties. I'd like the same question asked of the owners around the old yard."
2. **"Make sure the comparison is available to the state government."**
   ↳ > **Tobias Marne:** "I'll send the state a copy when I get it. The mayors can work from the same figures when they write to us."

→ questions

## decision

1. **"Use the engineers' alignment for the next assessment."** `[flag: rail_route = 1]`
   ↳ Marne writes 'existing yard' on the survey papers.
   ↳ > **Arturo Trembolo:** "I'll tell the mayors which route you're taking forward. Can we still ask what it would cost to connect some of the warehouses later?"
   ↳ > **Tobias Marne:** "Send me the locations you'd like us to look at."
2. **"Prioritize the state government's alternative, subject to the required assessment."** `[flag: rail_route = 2]`
   ↳ Trembolo takes out his phone to find the parcel numbers.
   ↳ > **Tobias Marne:** "I'll put the survey team on the bend and get a price for that strip. I'll also need the proposed loading terms before I bring you an order."
3. **"Hold consultations and compare the routes before fixing the alignment."** `[flag: rail_route = 3]` `[-1 STRUCT]`
   ↳ Marne puts the two letters together.
   ↳ > **Tobias Marne:** "I'll arrange the hearings with the towns and have both routes ready for them to compare."
   ↳ Trembolo takes a moment to fold his copy of the map.
   ↳ > **Arturo Trembolo:** "I can get the mayors there. I'll ask the one at the old yard how much room he'll need."

## close

The governor offers to take you across the road to one of the warehouses. Through the open door you can see the manager at the counter.

1. **Visit the facility.** `[flag: seen_site_visit = true]`
   ↳ The manager shows you a board above the scale window. He has chalked up the last time a truck can leave here and still make the afternoon freight train at the old yard. The cooperative driver checks the board as he collects his slip.
   ↳ > **Cooperative secretary:** "He'll ring me once he's unloaded. Then I can tell the next farm whether to keep somebody by the gate."
2. **Return to the capital.** `[flag: seen_site_visit = true]`
   ↳ Marne stays at the desk to speak to the surveyors. The governor walks you back to the car.

→ END
