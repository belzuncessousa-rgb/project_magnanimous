---
id: party-communion-therecio
title: Lunch at the Cathedral
kind: conditional
location: sugar-bay
token: congress
when: "flag.first_budget_signed"
portraits: [therecio, mertens]
background: residence-garden
chapter: 3
turn: 1
scheduled: true
required: false
---

⚙️ The old church asks for two things (religion dossier N1; merged plan 3.1). Archbishop Therecio leads the Communion in Kunasai from the cathedral of Sugar Bay. He is patient and worldly, and he is afraid of losing the poor to the Tabernacle; he does not say the second part first. Mertens came because he collects for the coalition and has known the Archbishop for thirty years; he is tired and says what each answer costs with the Faith and Family Front. Art: the background is a placeholder for the cathedral refectory.
⚙️ Earlier decisions answered for: the first budget, in the Archbishop's own count of plates (`initiative.transfers`: kitchens in districts where payments have resumed see fewer people in the first week; other kitchens still serve the difference), and the greeting of the inaugural address (`greeting == 2`, "Faithful people of Kunasai").
⚙️ The Holy Father's invitation (`holy_visit` = pastoral / state / declined) is read by Celia and Pastor Ezequiel, Pastor Muul at the centre and the vigil meter. The kitchens (`communion_kitchens` = offered / state / unset) lead to a separate municipal review. The referral itself authorizes neither registration nor payment. See `party-fff-centre`.

## opening

The refectory is behind the cathedral of Sugar Bay, across a small garden. A woman is setting out tins for the afternoon bread delivery. She shows you and Caio Mertens to the far end of the table.

Archbishop Therecio leads the Communion in Kunasai. He is thin, in his seventies, and carries a walking stick. He and Mertens greet each other by first name. When the soup comes out, Therecio props the stick against his chair and serves it himself.

> **Archbishop Therecio:** "Thank you for coming this far, Madam President. Caio tells me you have had a budget to pass. I have followed it in my own way."

> `[if: flag.initiative.transfers]` **Archbishop Therecio:** "Since April the transfers reach the families again in the parishes where the district office has started paying. Those kitchens served fewer plates in the first week of May. The other kitchens are still serving as many as before."

> `[if: !flag.initiative.transfers]` **Archbishop Therecio:** "Since April the transfers have not been renewed in the interior. My parish kitchens serve more meals in the first week of the month now. I brought the count for Caio."

> `[if: flag.greeting == 2]` **Archbishop Therecio:** "You began your first speech with the faithful. My people heard it. The Tabernacle's people heard it too, and each of us decided you meant us."

Therecio sets the ladle down and passes Mertens a folded sheet.

> **Archbishop Therecio:** "I have two things to ask, if we have time over lunch."

→ asks

## asks

> **Archbishop Therecio:** "The Holy Father would like to visit Kunasai next year. It's been forty years since a Holy Father came here. We could invite him as a pastor to his church. If the Republic wants to receive him, the invitation would come from you."

> **Caio Mertens:** "If we issue a state invitation, the Faith and Family Front will say the government has chosen a church. They have nine seats and long memories."

> **Archbishop Therecio:** "My other question is about lunch. Forty of my parishes run kitchens like this one, at our own expense. Could we apply to the municipality the way that bakery across town does? We'd be happy to have an inspector in if it meant we could get paid for the meals."

→ questions

## questions

1. **"Why does he want to come now?"** `[once]` `→ questions`
   ↳ > **Archbishop Therecio:** "Because my churches are emptier than they were, Madam President, and the halls of the Tabernacle are full on Wednesdays. A visit will not change that. It would remind people that we are still here."
2. **"What would a state visit cost?"** `[once]` `→ questions`
   ↳ > **Caio Mertens:** "About 6.0 from the Treasury for the ceremony and security. I wouldn't count on another invitation to Pastor Muul's for a while, either."
3. **"Who eats in the parish kitchens?"** `[once]` `→ questions`
   ↳ > **Archbishop Therecio:** "Whoever comes. We do not ask what they believe. Some of them eat at the Tabernacle's hall on Wednesday and with us on Thursday. I think that is sensible of them."
4. **"I'll give you my answers."** `→ visit`

## visit | The Visit

1. **"He's welcome as a pastor. The state stays out of it."** `[flag: holy_visit = pastoral]` `[communion opinion +1]`
   ↳ > **Archbishop Therecio:** "Then I'll send the invitation from the Communion. If he's able to come, there will be a seat in the front row for you if you want it."
2. **"Kunasai will receive him as a guest of the Republic."** `[cost: 6 FC]` `[flag: holy_visit = state]` `[communion opinion +3]` `[fff opinion -2]` `[+2 RELIG]`
   ↳ > **Archbishop Therecio:** "Thank you. I'll write to him tonight and ask what dates he can manage."
   ↳ > **Caio Mertens:** "I'll call Muul before he reads it in a newspaper. It won't help much."
3. **"Not during this term."** `[flag: holy_visit = declined]` `[communion opinion -1]` `[-1 RELIG]`
   ↳ > **Archbishop Therecio:** "He is eighty-one. I will tell him the Republic won't extend an invitation this term."

## kitchens | The Kitchens

> **Archbishop Therecio:** "And the kitchens?"

1. **"Leave the request with Caio. I'll read it."**
   ↳ > **Caio Mertens:** "I'll put it with the others."
   ↳ The Archbishop nods and passes the bread.
2. **"Send the parishes to the municipal offices. I'll see that they are heard."** `[flag: communion_kitchens = offered]` `[flag: communion_kitchens_offered = true]` `[communion opinion +1]` `[fff opinion -1]` `[+1 RELIG]`
   ↳ > **Archbishop Therecio:** "My vicar will bring the papers himself. The municipal offices can tell us what they need for an inspection and whether they can fund the meals."
   ↳ > **Caio Mertens:** "The Tabernacle's halls will ask for the same within the month."
3. **"Feeding people is the state's work. The parishes may help; they won't be paid for it."** `[flag: communion_kitchens = state]` `[communion opinion -1]` `[+1 ECON]` `[-1 RELIG]`
   ↳ > **Archbishop Therecio:** "Then build the kitchens, Madam President, and I will close mine with a light heart. Until you have, we will go on."

## close

The Archbishop walks you through the garden to the gate. He stops once, to speak to a woman waiting on a bench with two children, and tells her the kitchen opens at noon.

1. **Leave for the airport**

→ END
