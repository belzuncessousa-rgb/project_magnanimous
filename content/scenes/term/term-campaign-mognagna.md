---
id: term-campaign-mognagna
title: "Mognagna — Regional Meeting"
kind: briefing
location: mognagna
required: false
scheduled: true
when: "flag.campaign_active && !flag.withdrawn && !flag.campaign_stopped && flag.campaign_count < 3"
background: president-office
portraits: []
chapter: 8
turn: 2
---

## opening

At the cooperative, the chair borrows a table from the storeroom. People bring their delivery notices up in pairs. They hold them side by side to check which villages are on both.

The chair takes your end of the table and gives it a shake. One leg is short. A man in the back offers his campaign leaflet, folded twice. By the time the table stands firm, the only bit of your picture anyone can see is an ear.

> **Resident:** "I can see the names that made the list. Where does my neighbour go to ask why hers didn't?"

> `[if: flag.mognagna_repair_result == 'operating']` **Resident:** "Both repaired taps are open. My sister's village is past the second one. She still needs the truck."

> `[if: flag.fiscal_relief_seed_planted && flag.fiscal_relief_delivered == 'seed']` **Grower:** "We bought the rice with the transfer. The seed came separately. I've brought you the planting list. The people who missed the transfer are on the back."

> `[if: flag.fiscal_relief_seed_planted && flag.fiscal_relief_delivered != 'seed']` **Grower:** "The baskets got us through to planting. The cooperative used the seed on the plots it had water for. Ask us about the harvest when it's in."

> `[if: flag.fiscal_relief_delivered == 'food_and_seed' && !flag.fiscal_relief_seed_planted]` **Grower:** "The depot has our receipt for the baskets and the seed. The cooperative still has to report where it could plant."

> `[if: flag.fiscal_relief_delivered == 'food']` **Grower:** "The depot had the baskets. The cooperative sent me back with the same receipt for the seed application."

> `[if: flag.regional_water == 'delivered' && !flag.mognagna_route]` **Resident:** "We signed for the temporary trucks. We need to know who owns the regular route once the next dry season starts."

> `[if: flag.regional_water == 'review_failed']` **Resident:** "Our stop was in the order that went to the Senate. The ordinary truck still turns back at the fork. We can hear it from our house."

> `[if: flag.mognagna_route == 'municipal']` **Resident:** "The clerk at the town hall can show us the driver's list now. I found our stop under my father's name. He's been dead eleven years."

> `[if: flag.mognagna_route == 'review']` **Resident:** "The estate missed us again. This time I took the list to the council. I've got a hearing on Friday."

> `[if: flag.mognagna_route == 'current']` **Resident:** "The clerk showed me the copy you asked for. I could see where our name ought to go. I still had to go up to the estate to get it put on."

> `[if: flag.mognagna_route == 'shared']` **Resident:** "The state driver knew the road. The federal depot had the old map. We sent my son on the first run to show them where to turn."

> `[if: flag.mognagna_route == 'state']` **Resident:** "The municipality took our form. The state office is on the delivery sheet now. Which number do I call if the truck misses us?"

> `[if: flag.mognagna_title_water == 'served']` **Resident:** "The dispatcher put our registered address on the list. We collected water on Thursday."

> `[if: flag.mognagna_title_water == 'waiting']` **Resident:** "The district took the papers for our plot. We still need a date on the delivery list."

> `[if: flag.mognagna_festival_grant == 'event']` **Festival treasurer:** "That grant covered the sound hire and the musicians' travel for one festival. This year we're passing the hat for the speakers before we print the programme."

> `[if: flag.mognagna_festival_grant == 'school' && flag.songbook]` **Local musician:** "We had to borrow chairs for the first class. By the third Saturday the children were bringing their own."

> `[if: flag.mognagna_festival_grant == 'school' && !flag.songbook]` **Local musician:** "I've got a copy of the grant letter for the stage and the music school. Our younger players keep asking when they can sign up for lessons. Where would we get a date?"

⚙️ Added in the skeleton pass (draft 1, 8.2: the stops read the state's record; cartels, labour, files, education and personal dossiers): one line each from someone who lives with an earlier decision, and at most one option that claim earns. Unset flags say nothing.

⚙️ The cisterns' keys at the stop (Claude, review round 2 B45, T24): whoever was given the keys of the water system at the second site (`water_keys`, 6.1 or the works of 6.3) speaks. The well-keeper for the municipalities, a resident for the state utility, the estate's agent for the estates. One line.

> `[if: flag.water_keys == 'municipal' && flag.project.3 == 'operating']` **Well-keeper:** "I hold the key to the cistern at the crossing. I was trained for it in the spring. I open it at six and I write down who came."

> `[if: flag.water_keys == 'municipal' && flag.project.3 != 'operating']` **Well-keeper:** "The town put my name down for the key at the crossing. People have started asking me when they can fill a can there. What can I tell them?"

> `[if: flag.water_keys == 'state' && flag.project.3 == 'operating']` **Resident:** "The state utility holds the cistern keys. When it is locked we telephone the number on the door. Sometimes somebody comes."

> `[if: flag.water_keys == 'state' && flag.project.3 != 'operating']` **Resident:** "The utility's meant to take the cistern keys. Can you give us somebody there who will tell us when there's water in the tank?"

> `[if: flag.water_keys == 'estates' && flag.project.3 == 'operating']` **Estate's agent:** "The estate keeps the cisterns in order, Madam President, as it kept the trucks. Anyone may draw water. They need only ask at the house."

> `[if: flag.water_keys == 'estates' && flag.project.3 != 'operating']` **Estate's agent:** "Almeida will take the keys when the cisterns are ready. Until then, the people who want a truck can still ask at the house."

⚙️ The voluntary hour at the stop (Claude, review round 2 B24): Kaval's compromise at 6.2 or 7.2 (`curriculum_answer == 'voluntary'`) is seen where it is used.

> `[if: flag.curriculum_answer == 'voluntary']` **Teacher:** "The family hour is at four, in a room we lend. Eleven children stay for it. The pastor tells the parents he was promised the classroom."

⚙️ The seat schedule comes back (mechanics-pec review, round 2, B53): one line that answers the governor's question from the sitting that passed the text (`constitution.seats_applied`, `transfer_safeguard`; equalization protects the payments as well).

> `[if: flag.constitution.seats_applied == 'output' && (flag.transfer_safeguard || flag.constitution.finance == 'equalization')]` **Grower:** "We had twenty senators and now we've got nine. Our payments still come on the same day, just like we were promised in writing. I remember who signed that paper."

> `[if: flag.constitution.seats_applied == 'output' && !flag.transfer_safeguard && flag.constitution.finance != 'equalization']` **Grower:** "We went from twenty senators to nine. A year later our payments got smaller. Do you think we'd have lost that money with all twenty still there?"

> `[if: flag.constitution.seats_applied == 'population']` **Grower:** "Mognagna has twenty-five senators now. People here have started to learn their names."

> `[if: flag.families_visit == true]` **Resident:** "Rosa Delmar told the whole parish that you came yourself."

> `[if: flag.files_next_term]` **Resident:** "Rosa Delmar has your letter about the next term pinned up in the cooperative, beside the last president's."

> `[if: flag.occupation == 'settled']` **Settler:** "Forty titles. Bento read our names out himself. My father's name was the ninth. He asked me to read the survey to him again when we got home."

> `[if: flag.occupation == 'evicted']` **Settler:** "They cleared the corner before we could pick the beans. My father left his hoe by the fence. He asked if we could go back for it."

`[if: flag.credit_workshop == 'orders']` A woman in the second row points to the school badge on her daughter's shirt. She did the embroidery. The girl has folded the collar over it.

> `[if: flag.credit_workshop == 'freight' && infrastructure@mognagna < 42]` **Machinist:** "I could make another dozen shirts in the time I spend driving them to the depot. Can we get the road on your list?"

> `[if: flag.credit_workshop == 'insurance' && stability@mognagna < 60]` **Machinist:** "The bank sent us a man to look at the accounts. He got here at four. He'd been told to be out of town by five."

> `[if: (flag.credit_workshop == 'freight' && infrastructure@mognagna >= 42) || (flag.credit_workshop == 'insurance' && stability@mognagna >= 60)]` **Machinist:** "The haulier's given us a better quote for next term. Will you tell the bank? They're still working off the first one."

`[if: flag.hill_schools == 'local']` The two teachers from the ridge have come down together. One has brought the notice of appeal against her appointment. She asks if she can have a copy of the photograph on file. She wants the panel to see the distance between the schools.

> `[if: flag.hill_schools == 'relief']` **Father:** "She had a whole term up the hill. She could come home for lunch. Do I keep her place on the bus for next term?"

> `[if: flag.hill_schools == 'bus']` **Father:** "He sounds the horn twice at the bend. My boy sleeps in his school shirt now. Saves him five minutes."

> `[if: flag.initiative.basic_education && flag.school_visit_teacher]` **Teacher:** "You came on my first day. Remember the girl who wanted to finish her old exercise book? She does the change at her mother's stall now. Her mother came in on Friday to ask what on earth I'd taught her. Apparently she'd been giving everybody too much."

> `[if: flag.initiative.basic_education && !flag.school_visit_teacher]` **Teacher:** "I took the district posting when it came up. Thirty-one children used to walk to the next town. These days I know who's away by the sound they make coming in."

> `[if: flag.treasury_kept == 'push']` **Resident:** "The winter team put a roof on the clinic at the crossing. We had asked three governments for it."

⚙️ The Communion's answer (religion review round 2, change 2; B68). The old church is losing ground to the Tabernacle and never asks for anything aloud. A president who stood with it (the Holy Father received, the parish kitchens kept working) and whom it still thinks well of (`opinion.communion`, written five times in the term and read here) gets a parish vicar in the hall, who says nothing from a pulpit, and one option that claim earns. A president who cleared the vigil or traded the Communion away hears that the parish stayed home. Earlier decisions answered for: the cathedral lunch and the visit (3.1), the kitchens (4.2), the vigil.

> `[if: opinion.communion >= 1 && (flag.holy_visit == 'state' || flag.holy_visit == 'pastoral' || flag.communion_kitchens == 'offered' || flag.communion_service_operating)]` **Parish vicar:** "Archbishop Therecio asked me to come along. He was very clear about keeping the election out of my sermon. I can tell you here, though, that the parish kitchens will be open on voting day."

⚙️ The year's count at Sugar Bay (`party-faith-count`, 7.2): what Lara signed in the room with both churches (`faith_table`) is seen from the hall. One line, for the two outcomes that changed who feeds the town.

> `[if: flag.meal_route == 'bend']` **Resident:** "The new driver stops at the bend now. You still have to go up to the gate for water."

> `[if: flag.meal_route == 'estate']` **Resident:** "At the packing shed they get lunch with the water. We still take the bus into town to collect ours."

> `[if: flag.faith_table == 'parish' && !flag.meal_route]` **Resident:** "My aunt cooks at the chapel. The hall buys beans from the same man. He's agreed to give the parish a month to pay because they can show him the contract."

> `[if: flag.faith_table == 'law' && flag.vote.church_donations == 'passed']` **Resident:** "I saw the Archbishop and Pastor Baal in the same queue at the tax office. My husband said I should have asked them both to sign my copy."

> `[if: flag.faith_table == 'common']` **Resident:** "I eat at the hall by the bus station now. Wednesdays the pastor's people cook, Thursdays the parish. It's the same pot. They say you were in the room when they signed."

> `[if: flag.faith_table == 'direct']` **Resident:** "My sister cooks up at the depot. Used to be she had to borrow the chapel stamp. Last month she went to the town hall with a bill and her own name on it. She’s still waiting on the money for March."

> `[if: flag.faith_table == 'municipal']` **Resident:** "I come off the late bus at half past one. Used to be they’d be stacking the chairs. Now there’s a whole sitting to go. My daughter still eats first thing at the chapel."

> `[if: flag.faith_table == 'tabernacle']` **Resident:** "The meal tickets are stamped at the Tabernacle's hall now. My mother still goes to the parish kitchen. Nobody stamps anything there."

> `[if: opinion.communion <= -1 && (flag.holy_visit == 'state' || flag.holy_visit == 'pastoral' || flag.communion_kitchens == 'offered' || flag.communion_service_operating)]` **Resident:** "The vicar said he would come tonight. Then he said the parish had been asked to keep out of it."

⚙️ The stop reads the state's record (election rule R8; `record.col.mognagna` = rose / flat / fell is written by the engine at 8.1 and 8.2 from the change in living conditions here over the term). Where conditions fell, a resident says so before Lara speaks. Tone: tired, not hostile.

> `[if: flag.record.col.mognagna == 'fell']` **Resident:** "I share the cart with my sister now. If she's in town for water I can't be there with the vegetables. We work it out every morning."

⚙️ Three ways to speak, one rule. "Work people can use" needs an operating project here, as before. "What is still pending" is the honest answer: it counts a little everywhere and, where conditions fell, it limits the damage (`campaign.honest.mognagna`). "Promise what is coming next" is one option on screen with two outcomes: it lands only where conditions rose; anywhere else it is an unsupported boast and costs her (`campaign.boast.mognagna`, for the epilogue). The player learns which from the room's reply. No figures.

1. **"Talk about the work people can already use."** `[show if: flag.project.3 == 'operating']` `[flag: campaign_count += 1]` `[approval +7.5 @ mognagna]`
   ↳ > **Lara:** "The water works are serving the places on this notice. Take a look at the stops before you change where you collect. If you still need a truck, the counter can look up the dispatch sheet separately."
2. **"Tell them what is still pending."** `[flag: campaign_count += 1]` `[approval +3 @ mognagna]` `[flag: campaign.honest.mognagna = true]` `[if: flag.record.col.mognagna == 'fell']` `[approval +3 @ mognagna]`
   ↳ > **Lara:** "Let's give the water counter the requests still off the list. A claim about the land goes to the registrar. Bring the filing receipt if you have it. The registrar can tell you what's happened to that claim."
3. **"Hear their questions without making a promise."** `[flag: campaign_count += 1]` `[approval +1.5 @ mognagna]`
   ↳ > **Resident:** "Leave the two notices here a minute. My neighbour kept her receipt. I'll ask her to show you what the clerk wrote on it."
4. **"Give them the state dispatch contact."** `[show if: flag.mognagna_route == 'state']` `[flag: campaign_count += 1]` `[approval +3 @ mognagna]`
   ↳ > **Lara:** "Use the municipal counter to file. Use the state number on this sheet to check a missed delivery. I can leave a copy at the cooperative."
5. **"Leave a copy of the registrar's public review procedure."** `[show if: flag.mognagna_title_report == 'published']` `[flag: campaign_count += 1]` `[approval +3 @ mognagna]`
   ↳ > **Lara:** "You can take this to the district office. It has the filing address and explains how the office answers a request for review."
6. **"Give the districts the next relief contact."** `[show if: flag.fiscal_relief_delivered]` `[flag: campaign_count += 1]` `[approval +3 @ mognagna]` `[flag: fiscal_relief_contact = true]`
   ↳ > **Lara:** "Take the depot receipt to the district office on this sheet. Its clerk can check which deliveries were recorded and where you can ask about seed for the next planting."
9. **"Thank the parish kitchens, and say who kept them open."** `[show if: opinion.communion >= 1 && (flag.holy_visit == 'state' || flag.holy_visit == 'pastoral' || flag.communion_kitchens == 'offered' || flag.communion_service_operating)]` `[flag: campaign_count += 1]` `[approval +4.5 @ mognagna]` `[flag: communion_stood = true]`
   ↳ > **Parish vicar:** "I'll leave your name out of the sermon on Sunday. I expect most of them remember who came to the kitchen that cold spell."
7. **"Promise what is coming next."** `[show if: flag.record.col.mognagna == 'rose']` `[flag: campaign_count += 1]` `[approval +3 @ mognagna]`
   ↳ > **Lara:** "If I'm returned, I'll put the villages the trucks still miss into the first water estimate. I'll ask the district to print the proposed stops at the cooperative."
   ↳ > **Resident:** "Put that one up where the driver can see it too."
8. **"Promise what is coming next."** `[show if: flag.record.col.mognagna != 'rose']` `[flag: campaign_count += 1]` `[approval -3 @ mognagna]` `[flag: campaign.boast.mognagna = true]`
   ↳ > **Lara:** "If I'm returned, I'll put the villages the trucks still miss into the first water estimate. I'll ask the district to print the proposed stops at the cooperative."
   ↳ > **Resident:** "My neighbour asked about this week's list. Is there anything here she can use before then?"
