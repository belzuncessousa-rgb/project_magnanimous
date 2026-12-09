---
id: p1-planning-briefing
title: Three Projects
kind: briefing
location: capital
token: project
portraits: [marne]
background: planning-model-room
chapter: 1
turn: 3
scheduled: true
required: true
---

⚙️ Planning & Development meeting. Tobias Marne presents the three chapter-1 great projects in detail: 1 rare-earth mining (Ibira), 4 national railway, 6 housing and sanitation in the peripheries (finishing Luz's works, Corvel contract). No choice here; the choice is the turn's closing scene. "Finish" appears once all three have been seen. Marne wants to build and likes railways; he does not recommend. Each pitch ends with one plain statement of what kind of project it is and what it changes for people: the mine and the railway are about output (the mine in one state, the railway spread along the line); the sanitation works are not about output and carry social value; the knowledge project (the Tekoku hub) belongs to the second round and is named at the close. Earlier decision answered for: the Corvel binder (`corvel_to_salgado`). Who answers for the choice made after this briefing: Marne and Fontes at 3.1 (`p2-contractor`), the people on the site at 3.1 (Tuyú in `p2-site-taua`, the producers in `p2-site-rail`, the residents in `p2-site-tamarin`), and the signature page at 3.3 (`term-award-1-1`, `-1-4`, `-1-6`).

## opening

The Ministry of Planning has a long hall full of scale models of the country: rivers in blue resin, mountains in plaster, cities in small wooden blocks. Engineers use it to explain projects to ministers.

Tobias Marne is waiting by the models with three folders.

Marne catches you looking for Katanaí among the little wooden blocks. He reaches across one of his engineers and turns a model round so the coast faces you.

> **Tobias Marne:** "There. I always let people find their house first."

1. **Look for the hill above Vila Tamarin.**
   ↳ Your thumbnail would cover half the neighbourhood. From here the road you walked to school looks perfectly straight. You remember a bend where you could stop on the way home and be quite sure your mother couldn't see you.
2. **"Where's your house, Tobias?"**
   ↳ "They made a railway siding out of it." He points. "They needed somewhere to put the label. Apparently nobody lives in my street who matters to the railways."
3. **Make room for the engineer to turn the model back.**
   ↳ She thanks you. She's been lettering the rivers all morning and the slow-drying blue has come off on the side of her hand.

## appraisal

> **Tobias Marne:** "Fontes says there's money for one job this year. Which would you like to see first?"

→ models

## models

⚙️ Hub: each project once; "finish" appears after all three.

1. **The rare earths of Ibira** `[once]` `[flag: planning_seen += 1]` `→ rare-earths`
2. **The national railway** `[once]` `[flag: planning_seen += 1]` `→ railway`
3. **The sanitation works** `[once]` `[flag: planning_seen += 1]` `→ sanitation`
4. **"Thank you, Tobias. I've seen all three."** `[show if: flag.planning_seen >= 3]` `→ close`

## rare-earths | Rare Earths

Marne leads you to the southern end of the hall, where the forest of Ibira is modelled in green. A red pin marks a range of hills.

> **Tobias Marne:** "The Tauá Hills, in Ibira. The Geological Service has confirmed a large deposit of rare earths there. These are the minerals used in batteries, electronics and guidance systems. It's one of the largest deposits on the continent."

> **Tobias Marne:** "To mine it we would need a road, a river port, electricity and specialised engineers. We don't have enough engineers, so we'd need foreign partners. The Arennian Federation and Zharan would both be interested, and both would want a share of the output."

An engineer lays a clear sheet over the model. The coloured edges of two Indigenous territories come right up to the deposit. The proposed landing is farther downriver.

> **Tobias Marne:** "We can put a value on the ore we could sell. For Ibira there's the road and a payroll in a place where people work all their lives without drawing a regular wage. But that's somebody's river landing already. The people using it have to deal with the cartels. Nobody's asked them yet what they make of us."

→ rare-earths-q

## rare-earths-q

1. **"Who would own the mine?"** `[once]` `→ rare-earths-q`
   ↳ > **Tobias Marne:** "That depends on the deal. It could be a state company with foreign partners, or a concession to foreign companies. That would be decided later."
2. **"Can it be done without damaging the rivers?"** `[once]` `→ rare-earths-q`
   ↳ The engineer turns the clear sheet back. Two streams run from the hills into the same bend of the river.
   ↳ > **Tobias Marne:** "I couldn't promise that on the strength of this survey. We need somebody qualified to check the water, and the people who fish here can tell us where to take samples. Helena Kaval and I have been counting how many chemists we could actually hire."
3. **"What would Ibira get out of it?"** `[once]` `→ rare-earths-q`
   ↳ > **Tobias Marne:** "A road, jobs, and probably a clinic and schools if we write them into the contract. We should."
4. **"Back to the other projects."** `→ models`

## railway | The Railway

The railway is shown as a brass line across the models: from the farming region of Tapira, through the capital, to the port of Katanaí, with a branch north to Atiaiaba and another into Mognagna.

> **Tobias Marne:** "The National Railway Integration. Today most goods travel by road. Grain from Tapira goes to the port in thousands of lorries. The railway would make transport cheaper and connect Mognagna and Tekoku to the rest of the network."

Marne lifts out the short piece of brass at the Tapira junction. There is a little goods shed under his thumb.

> **Tobias Marne:** "Open this stretch first and a grower can have a lorry back on the farm by lunchtime. The grain goes the rest of the way by rail. Out here in Mognagna, it'll be years before anybody can do that. What I can offer them sooner is work laying the line."

→ railway-q

## railway-q

1. **"Who benefits most?"** `[once]` `→ railway-q`
   ↳ > **Tobias Marne:** "The farmers and exporters of Tapira, then industry in Ibicuí. Mognagna would be connected for the first time. The landowners will want stations near their land."
2. **"What about jobs?"** `[once]` `→ railway-q`
   ↳ > **Tobias Marne:** "Tens of thousands during construction, for several years. The unions would welcome that."
3. **"Who could build it?"** `[once]` `→ railway-q`
   ↳ > **Tobias Marne:** "There are four companies in Kunasai that can build a railway. I know all of them. We could also invite foreign companies."
4. **"Back to the other projects."** `→ models`

## sanitation | The Sanitation Works

The last model is older and dusty. A small plate reads *Great Sanitation Works — President Tercilio Luz*. The sewer lines are painted blue on the hills above Katanaí. Halfway up, the blue line stops.

> **Tobias Marne:** "This is the project President Luz started eight years ago: sewers, a treatment plant and housing for the peripheries of Katanaí and St. Veldra. About half of it was built before it stopped. The treatment plant has no roof. Some of the housing blocks have no doors."

> **Tobias Marne:** "Finishing it would give about a million and a half people proper sewage and water. It's the cheapest of the three, because much of the work is already done."

> **Tobias Marne:** "The problems: the builder, Corvel, still holds the contract at very high prices. And it was President Luz's project, so people will associate it with your party and with what went wrong."

> **Lara Vento:** "Where does a child who can finally drink from the tap show up in your accounts?"

> **Tobias Marne:** "It would barely change the figures for national output. But once we close those open drains, Owin should start seeing fewer children in his clinics. You'd see that well before we could get the mine or the railway running."

*You find Vila Tamarin on the model. The blue line stops three streets above your mother's house.*

→ sanitation-q

## sanitation-q

1. **"Can we cancel Corvel's contract?"** `[once]` `→ sanitation-q`
   ↳ `[if: flag.corvel_to_salgado]` > **Tobias Marne:** "Renata's people are already reading it. Corvel knows. If we cancel, they'll go to court."
   ↳ `[if: !flag.corvel_to_salgado]` > **Tobias Marne:** "If we cancel it, they'll go to court and the works stay stopped for years. We could renegotiate. Or pay their prices and accept the criticism."
2. **"How long would it take to finish?"** `[once]` `→ sanitation-q`
   ↳ > **Tobias Marne:** "Two or three years, if the contract question is settled quickly."
3. **"My mother lives just below where it stops."** `[once]` `[marne loyalty +1]` `→ sanitation-q`
   ↳ > **Tobias Marne:** "I didn't know that. Then you know the place better than I do."
4. **"Back to the other projects."** `→ models`

## close

> **Tobias Marne:** "There are three more studies behind these, for a second round in a few years: water for the dry interior of Mognagna, a river network for Ibira, and a university and technology hub in Tekoku. The idea in Tekoku is to get our researchers working with local companies. None of them is ready for a decision."

> **Tobias Marne:** "I'll send the full files to Livia. Whatever you decide, my ministry will build it."

1. **"I'll decide at the end of the month."** `[flag: seen_planning_briefing = true]`
   ↳ > **Tobias Marne:** "Of course."
2. **"Which one would you choose, Tobias?"** `[flag: seen_planning_briefing = true]`
   ↳ > **Tobias Marne:** "That's your decision, Madam President, and I'd rather not influence it. I'll say only that I'm an engineer, and engineers like railways."

→ END
