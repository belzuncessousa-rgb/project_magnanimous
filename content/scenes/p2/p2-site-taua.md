---
id: p2-site-taua
title: The Tauá Hills
kind: conditional
location: taua-hills
token: project
when: "flag.great_project == 1"
portraits: [tuyu, marne]
background: forest-camp
chapter: 3
turn: 1
scheduled: true
---

## arrival

The boat slows as you come up to the landing below the Tauá Hills. A woman with a shopping bag steps aside to let your party off. Two schoolchildren are waiting beside her. Once the boatman has handed Marne's case up to the dock, she asks him when he is going back downriver.

From the engineers' shelter you can see the track rising from the landing. An old loading yard is visible through the trees where the track levels out. Marne puts his case down on the bench and makes room at the table.

> **Tobias Marne:** "We chose Tauá for the rare earths. The first order would be for getting people and equipment to the site. I'd like us to look at the ground it would cover. Iracema, could you show the president where the councils have questions?"

Iracema Tuyú is the spokeswoman for the Ibira Peoples' Council. She wears a light shirt with the sleeves rolled up. She has brought representatives from two communities to discuss the ministry's plan. As they come to the table, she greets you and takes out a folded map with notes written along the riverbank.

> **Iracema Tuyú:** "First, could we mark which landing each of us means? The plans you've sent call all three of them 'access points'. Two people from the same village can read that and come away thinking you're closing different docks."

→ discussion

## discussion

Marne turns the ministry's plan so it faces Tuyú. The representative from downriver finds the landing where you came ashore.

> **Downriver Representative:** "That's where our children get the boat to school. On Thursdays it brings the nurse. If you're going to rebuild the steps for the survey boats, ask the boatman about Thursdays."

> **Lara Vento:** "Where would the survey road go?"

The other representative runs a finger up the bank and into the trees.

> **Upriver Representative:** "Here, along the track we walk to the landing. A better road would help when the bank gets muddy. The drawing has trucks turning where we come down on foot. Show us where we'd walk then."

> **Tobias Marne:** "I can have the engineers look at a footpath. The loading yard is a larger job. We'd be levelling ground for equipment and setting aside part of it for deliveries."

> **Upriver Representative:** "Is that the whole rectangle? My brother dries his nets along the far edge. He's also asked me when you start taking on hands. I can't give him an answer to either question from this drawing."

At Marne's invitation, one of the engineers leans over the table. She points to a shallow ditch beside the yard. Before the ground is graded, her team still needs to check where rainwater from the yard would drain. Tuyú marks the places where households draw water below it.

> **Iracema Tuyú:** "Can those go on your copy, too? People will want to see where you took the samples when they read the report."

The engineer moves her plan next to Tuyú's and copies the marks.

→ questions

## questions

1. **"What would meaningful consultation involve?"** `[once]` `→ consultation`
2. **"Are there unresolved claims to the land?"** `[once]` `→ land`
3. **"What benefits would communities want from the project?"** `[once]` `→ benefits`
4. **"How does the Red Tree affect the area?"** `[once]` `→ security`
5. **"What work can safely proceed before the assessment?"** `[once]` `→ preparation`
6. **"Let's decide how to proceed."** `→ decision`

## consultation

> **Iracema Tuyú:** "I'd take the same map to each council, with the roads and the ground the ministry wants to use marked on it. Give people time to meet, then bring somebody who can answer their questions. If they ask to move a boundary, bring the changed map back before you ask for an answer."

> **Downriver Representative:** "Give us the copy before the meeting, if you can. Some people have to come by boat just to see it."

1. **"Would the communities choose their own representatives?"**
   ↳ > **Iracema Tuyú:** "Yes. I can arrange the meetings and bring you the record. Each local council decides who can agree on its community's behalf. The people at the third landing can ask for their own hearing, even if the other two reach an agreement."
2. **"We should provide the reports in an accessible form."**
   ↳ She nods.
   ↳ > **Iracema Tuyú:** "A map and a short account of the findings would help. Leave us the full report as well. People do ask how a finding was reached."
3. **"Understood."**

→ questions

## land

Tuyú slides her map closer to yours. One stretch near a landing is marked in pencil.

> **Iracema Tuyú:** "Some territories are recognised. Other families are still waiting for an answer about their boundaries. The people who use this landing filed their claim with the title office. Their route across the bank is on our copy."

Marne compares the pencilled line with the ministry's plan.

> **Tobias Marne:** "I'll ask the title office to check the yard and each way into it. We'll need its finding for the work order. Bring me the councils' own records of what they agree to as well."

→ questions

## benefits

> **Downriver Representative:** "Some of us want the work. I'd like the people hiring to put their notices up here. The last time there were jobs on the river, my daughter heard about them after the interviews had closed."

> **Tobias Marne:** "I can ask the builder to set out what jobs there might be. We'd also need to know who keeps the road passable after the first crews go home."

> **Iracema Tuyú:** "Put both in the proposal. At one meeting I went to, three people asked about wages and then all three asked that the yard stop short of their landing. We should give the councils room to discuss those questions separately."

→ questions

## security

Tuyú looks towards the landing.

> **Iracema Tuyú:** "The Red Tree offers work here. In some villages it's the only work people have been offered for months. I've had people come up after a meeting and ask me to leave their names out of the minutes. They're worried about what happens when they go home."

Marne puts his pencil down.

> **Tobias Marne:** "I'll speak to Justice about how people here can raise a concern in confidence. They should have somewhere to go even if this project takes another year."

→ questions

## preparation

> **Tobias Marne:** "The team can work through the surveys it already has permission to do. It can take water samples at the points it can already reach. Clearing ground for the yard would take a separate order."

Tuyú taps the corner of the plan where the track meets the yard.

> **Iracema Tuyú:** "Please show us where the survey stops. I'll get asked whether the flags someone saw on the track mean the trucks are coming."

→ questions

## decision

Marne sets his draft timetable beside the maps.

> **Tobias Marne:** "If we wait for the councils before fixing the scope, I'll move the start date. We may have a smaller first order to bring you, perhaps just the survey road and the landing."

> **Iracema Tuyú:** "If you want the yard ready for review in the meantime, we can discuss access to the part the title office can clear. The third landing needs its own hearing."

> **Tobias Marne:** "I can also keep the full yard on the calendar and put the objections to the title office on that timetable. We may be ready to bring you an order while councils still object. The decision to sign would be yours then."

1. **"Conduct formal consultation before irreversible development proceeds."** `[flag: taua_consulted = true]` `[-1 STRUCT]` `[flag: path_hold += 1]`
   ↳ > **Lara Vento:** "Nothing irreversible starts before the councils have been heard. Bring me their answers before we settle the scope."
   ↳ Tuyú draws the map back to her side of the table.
   ↳ > **Iracema Tuyú:** "I'll ask the councils when they can meet. Bring the survey team when you come back. I'd like people to be able to walk the route with them."
   ↳ > **Tobias Marne:** "I'll move the yard date and have the team draw up the road and landing on their own sheet. We can price that first if it's the scope you get back."
2. **"Continue authorized preparatory work while negotiating safeguards and benefits."** `[flag: taua_parallel_review = true]`
   ↳ Marne draws a short line beneath the first entry on his timetable.
   ↳ > **Tobias Marne:** "I'll keep the surveys on that list. While they're out, I'll ask the title office what part of the old yard it can clear for a first order."
   ↳ > **Iracema Tuyú:** "Then give me a copy that shows where the crews can go today. If the councils settle on access terms for the yard, I'll bring them in with the boundaries they agreed to."
3. **"Prioritize the existing schedule. Resolve objections through the required procedures."** `[flag: taua_forced = true]` `[+1 STRUCT]` `[flag: path_harden += 1]`
   ↳ > **Tobias Marne:** "I'll keep the full yard in the draft and send the objections with it for review. I'll bring you the finding before I ask you to sign."
   ↳ Tuyú keeps a hand on the map while Marne gathers his papers.
   ↳ > **Iracema Tuyú:** "Get me the address for the objections and the date they have to be in. I'll tell each council myself. If the file comes back cleared, keep their letters with the page you bring to the palace."

## close

The boatman calls up from the steps. The downriver representative takes a small council booklet out of her bag. There is a sketch of the landings inside with the names people use for them.

> **Downriver Representative:** "Here, take mine. The schoolboat times are on the back. Those are out of date, but the landings are right."

1. **Accept the booklet and thank her.** `[flag: seen_site_visit = true]`
   ↳ She goes down ahead of you and asks the boatman about Thursday's run.

→ END
