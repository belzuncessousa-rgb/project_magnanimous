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
⚙️ Earlier decisions answered for: the first budget, in the Archbishop's own count of plates (`initiative.transfers`: with the transfers renewed his kitchens serve fewer meals in the first week of the month; without them they serve the difference), and the greeting of the inaugural address (`greeting == 2`, "Faithful people of Kunasai"). The chapter's question is what the money does and who notices: here the man who notices is the one who feeds the people the budget did not reach.
⚙️ Decisions and who answers for them. The Holy Father's visit, `holy_visit` = pastoral / state / declined: Celia and Pastor Ezequiel at 3.2 (`p2-celia`, where the Tabernacle has already heard of a state visit); Pastor Muul at the centre at 4.2 (`party-fff-centre`); the vigil meter of chapter 5 (`faith_unrest`, planned: a state visit weighs on it); the photograph in the epilogue. The parish kitchens, `communion_kitchens` = offered / state / unset: the municipal clerk and the Archbishop's vicar at 4.2 (`party-fff-centre`, whose service proposal now opens on the transfers or on this offer); Celia at a parish table in the epilogue. Compass: a state visit +2 RELIG, "not this term" -1 RELIG, the parishes as paid suppliers +1 RELIG, "feeding people is the state's work" +1 ECON and -1 RELIG; the pastoral visit and "leave it with Caio" move nothing. If the scene is not played the visit is not raised again (a news item says it was postponed) and the Communion's proposal still reaches the centre through the transfers.

## opening

The cathedral of Sugar Bay is the oldest large building in Mognagna. The refectory is behind it, across a small garden: a long room with one table, where the Archbishop gives lunch on Thursdays to whoever he has invited.

Archbishop Therecio is the head of the Communion in Kunasai, the old church, which baptised most of the country for three hundred years. He is in his seventies, thin, and walks with a stick he does not lean on. He serves the soup himself.

Caio Mertens has come with you. He and the Archbishop greet each other by first name.

> **Archbishop Therecio:** "Thank you for coming this far, Madam President. Caio tells me you have had a budget to pass. I have followed it in my own way."

> `[if: flag.initiative.transfers]` **Archbishop Therecio:** "Since April the transfers reach the families again. In the first week of each month my parish kitchens serve fewer plates. That is how I know a government has done something."

> `[if: !flag.initiative.transfers]` **Archbishop Therecio:** "Since April the transfers have not been renewed in the interior. My parish kitchens serve the difference. I am not complaining. I am telling you the count."

> `[if: flag.greeting == 2]` **Archbishop Therecio:** "You began your first speech with the faithful. My people heard it. The Tabernacle's people heard it too, and each of us decided you meant us."

> **Archbishop Therecio:** "I have two things to ask. Neither is urgent, which is why I would like an answer."

→ asks

## asks

⚙️ The two asks, stated plainly. The visit: the Holy Father has not come to Kunasai in forty years and would come next year; the question is whether the Republic receives him or only his church does. The kitchens: the parishes already feed people and ask to be registered with the municipalities and paid per meal, like any supplier. Mertens gives the political price of each in one line. Then questions (information only), then two decisions.

> **Archbishop Therecio:** "The first. The Holy Father would like to visit Kunasai next year. He has not been here in forty years. He can come as a pastor to his church, and the squares will fill all the same. Or he can come as a guest of the Republic, received by its President."

> **Caio Mertens:** "If the Republic receives him, the Faith and Family Front will say the government has chosen a church. They have nine seats and long memories."

> **Archbishop Therecio:** "The second. Forty of my parishes run kitchens. They ask to be entered in the municipal registers and paid for each meal, as a bakery would be. Today they are paid nothing and inspected by no one."

→ questions

## questions

1. **"Why does he want to come now?"** `[once]` `→ questions`
   ↳ > **Archbishop Therecio:** "Because my churches are emptier than they were, Madam President, and the halls of the Tabernacle are full on Wednesdays. A visit will not change that. It would remind people that we are still here."
2. **"What would a state visit cost?"** `[once]` `→ questions`
   ↳ > **Caio Mertens:** "The ceremony and the security, about 6.0 from the Treasury. And Pastor Muul's good humour for a year, which has no line in the budget."
3. **"Who eats in the parish kitchens?"** `[once]` `→ questions`
   ↳ > **Archbishop Therecio:** "Whoever comes. We do not ask what they believe. Some of them eat at the Tabernacle's hall on Wednesday and with us on Thursday. I think that is sensible of them."
4. **"I'll give you my answers."** `→ visit`

## visit | The Visit

1. **"He's welcome as a pastor. The state stays out of it."** `[flag: holy_visit = pastoral]` `[communion opinion +1]`
   ↳ > **Archbishop Therecio:** "Then he will come to his church, and you will be a guest in the front row if you choose. That is an honest arrangement."
2. **"Kunasai will receive him as a guest of the Republic."** `[cost: 6 FC]` `[flag: holy_visit = state]` `[communion opinion +3]` `[fff opinion -2]` `[+2 RELIG]`
   ↳ > **Archbishop Therecio:** "Thank you. I will write to him tonight."
   ↳ > **Caio Mertens:** "I'll call Muul before he reads it in a newspaper. It won't help much."
3. **"Not during this term."** `[flag: holy_visit = declined]` `[communion opinion -1]` `[-1 RELIG]`
   ↳ > **Archbishop Therecio:** "He is eighty-one. I will tell him the Republic is busy. He has heard it from other republics."

## kitchens | The Kitchens

⚙️ Who feeds people: the municipality, or the parishes paid by it. Leaving it with Mertens is a complete answer and writes nothing.

> **Archbishop Therecio:** "And the kitchens?"

1. **"Leave the request with Caio. I'll read it."**
   ↳ > **Caio Mertens:** "I'll put it with the others."
   ↳ The Archbishop nods and passes the bread.
2. **"Send the parishes to the municipal offices. I'll see that they are heard."** `[flag: communion_kitchens = offered]` `[flag: communion_kitchens_offered = true]` `[communion opinion +1]` `[fff opinion -1]` `[+1 RELIG]`
   ↳ > **Archbishop Therecio:** "Registered, inspected and paid. My vicar will bring the papers himself."
   ↳ > **Caio Mertens:** "The Tabernacle's halls will ask for the same within the month."
3. **"Feeding people is the state's work. The parishes may help; they won't be paid for it."** `[flag: communion_kitchens = state]` `[communion opinion -1]` `[+1 ECON]` `[-1 RELIG]`
   ↳ > **Archbishop Therecio:** "Then build the kitchens, Madam President, and I will close mine with a light heart. Until you have, we will go on."

## close

The Archbishop walks you through the garden to the gate. He stops once, to speak to a woman waiting on a bench with two children, and tells her the kitchen opens at noon.

1. **Leave for the airport**

→ END
