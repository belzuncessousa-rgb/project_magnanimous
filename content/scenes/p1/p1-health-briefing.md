---
id: p1-health-briefing
title: Sugar Bay General
kind: briefing
location: sugar-bay
token: health
portraits: [dara]
openingCast: []
background: hospital-corridor
chapter: 1
turn: 2
scheduled: true
---

⚙️ Health & Social Programmes meeting, held as a visit to Sugar Bay General Hospital with Owin Dara. Overview of the two possible programmes (public health system vs. cash transfers) for the chapter-2 budget, the dry season in Mognagna, and tobacco-related illness in Ibicuí. Follow-ups are informational; the only decisions are small (a public statement, a reply to a deputy).

## opening

Sugar Bay is the capital of Mognagna, on the coast. Sugar Bay General is its largest public hospital, built about fifty years ago. The corridors are wide and crowded. Patients wait on plastic chairs and on stretchers along the walls.

Owin Dara meets you at the entrance. He worked here as a doctor for twenty years before he went into politics, and many of the staff greet him by name as you walk through. `[room: dara]`

> **Owin Dara:** "Thank you for coming, Madam President. This is one of the better hospitals in the region. I thought you should see it before we talk about the others."

A young woman holding a sleeping boy raises two fingers to Dara. Her ticket is folded between them.

> **Woman:** "Doctor Dara. You used to see my mother on Thursdays. She'll be cross she missed you."

He asks after her mother. The woman says she's well enough to collect the older children from school today, which is lucky because the bus back leaves at three.

1. **Stop and talk to her** `[flag: sugar_bay_bus = true]`
   ↳ You take the empty chair beside her. Her son has had a fever since yesterday. While you talk he wakes and works a finger under the hinge of her purse. She moves the return fare into her blouse pocket without looking down.
   ↳ > **Woman:** "Last time they called us at ten past three. My mother says to ask them for a morning appointment. I do ask. The girl at the desk only has the one book."
2. **Ask Dara what people here usually ask about**
   ↳ > **Owin Dara:** "Whether the transfers will continue after April. Then about the waiting times."
3. **Keep walking with Dara**
   ↳ You walk to the end of the corridor. There are many more people waiting.

## office

On the way to Dara's old office you pass a sign for children's outpatients. An arrow in blue pen points back the way you came. Through the courtyard windows you can see the old department with boards over two windows. The children are being seen in another wing while the director waits for money to repair this one.

In the office Dara unrolls a map against the glass of the window. You hold one corner for him. He runs a finger inland along the bus route.

> **Owin Dara:** "There used to be a clinic here on Thursdays. The nurse still lives above it. She has no doctor to work with and nowhere to send a sample. That's how a child with a fever ends up all the way out here at Sugar Bay. That's one thing we can spend on."

> **Owin Dara:** "Then there are the cash transfers. The money lasts until April. Families in Mognagna and Ibira use it for food, for rent, for the fare out here. A new clinic takes time. People know the day a payment is missing."

> **Owin Dara:** "We'll need to decide how much of each in March. I wanted you to see this place first."

→ office-q

## office-q

1. **"How much do the transfers cost compared to the hospitals?"** `[once]` `→ office-q`
   ↳ > **Owin Dara:** "The transfers cost less each year, but you pay them every year. The hospitals cost more at the start and then less. Fontes has the exact figures."
2. **"Which regions need hospitals most?"** `[once]` `→ office-q`
   ↳ > **Owin Dara:** "Ibira, by far. Then the interior of Mognagna. And the peripheries of the big cities in Ibicuí, which are growing faster than any clinic can keep up with."
3. **"What would you do, if it were only up to you?"** `[once]` `→ office-q`
   ↳ > **Owin Dara:** "Keep the transfers and build what we can. I've seen what happens when transfers stop. I'd rather not see it again."
4. **"Thank you. What else should I know?"** `→ dry-season`

## dry-season

> **Owin Dara:** "The dry season. It started early this year. The governor, Julio Porper, has sent water trucks to twelve towns in the interior. If the rains come in March, it will be a difficult year. If they don't, there is a risk of hunger in some areas. The last time that happened was twenty years ago."

> **Owin Dara:** "There are journalists outside. They will want a sentence from you."

1. **"Nobody in Mognagna will go hungry while I'm in office."** `[approval +3 @ mognagna]` `[dara loyalty +2]` `[fontes loyalty -1]` `[flag: promised_no_hunger = true]`
   ↳ By noon, the local stations are playing your answer on the hour. That evening Amanda passes on a question from Fontes. How much should he put aside for food aid?
2. **"We're preparing for the dry season, and we'll be honest about what it costs."** `[approval +1 @ mognagna]` `[fontes loyalty +1]`
   ↳ The statement is reported accurately, after a longer interview with Governor Porper.
3. **"I came to listen today. Decisions will come with the budget."** `[dara loyalty -1]`
   ↳ > **Owin Dara:** "They'll report that you came and listened. Some of them will say that's all you did."

## tobacco

On the way out, Dara hands you a sheet of paper with a graph on it.

> **Owin Dara:** "One more thing, from Ibicuí. Hospital admissions for lung and breathing problems in the old tobacco-growing districts of Katanaí and St. Veldra. They've gone up every year for ten years."

> **Owin Dara:** "Ana Sollis has a bill to restrict tobacco advertising and raise the tax. She can't get a date in the Senate. The Trembolos own the biggest tobacco company in the country. Half the people she needs to talk to have already had lunch with them."

1. **"Tell Senator Sollis I'll read her bill."** `[cp opinion -1]` `[approval +1 @ ibicui]` `[flag: tobacco_bill_interest = true]` `[flag: seen_health_briefing = true]`
   ↳ > **Owin Dara:** "She'll be pleased. Nobody in government has said that to her before."
2. **"Not this year. I can't take on the Trembolos now."** `[flag: tobacco_deferred = true]` `[flag: seen_health_briefing = true]`
   ↳ He folds the graph and puts it back in his pocket.
3. **"Keep watching these numbers and bring them back to me."** `[flag: tobacco_reports = true]` `[flag: seen_health_briefing = true]`
   ↳ > **Owin Dara:** "I will. Every quarter."

→ END
