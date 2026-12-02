---
id: p2-budget
chapter: 2
turn: 1
title: The Budget
kind: fixed
location: capital
token: treasury
order: 2
portraits: [livia, fontes, dara]
background: blue-room
---

Authoring status: staged prose around the working-budget UI; not integration-ready. This scene is available after the scheduled briefings whether or not Lara met the Fund. It contains a simulation: editing or saving a draft changes no finances and authorizes no programme. The district and coalition meetings set a proposed ceiling; The list at the door records the actual vote. The new p2-post-vote-allocation scene then resolves debt and signs ministry instructions under the authority that actually passed. Reconcile recurring ministry costs, resource refresh, debt service, project instalments and turn cadence against the GDD before implementation. Retain compatible budget/debt flags and judicial_target; no fabricated currency values, automatic majority, or automatic loan proceeds. Reactions to budget flags occur only after the UI records them.

## opening

Livia has arranged the budget documents into several piles on the cabinet table. Fontes is speaking to one of his assistants when you arrive. The assistant hands him a final sheet and leaves.

> **Livia Harvan:** "Good morning. We have the consolidated requests from the ministries and the Treasury's revenue estimates. The purpose of this meeting is to decide what we intend to put before Congress."

She hands you the summary.

> **Alexander Fontes:** "The first part shows the government's existing obligations. The second shows the money we could allocate to programmes and investment. As you can see, the requests are considerably larger than the available funds."

Dara, sitting a few places down the table, opens his own copy.

> **Owin Dara:** "Does the estimate include the money needed to renew the household assistance programmes?"

> **Alexander Fontes:** "That is included among the programme requests. It hasn't been allocated yet."

Dara nods, looking at the relevant page.

→ overview

## overview

> **Livia Harvan:** "For each ministry, you can determine the level of funding and which initiatives the government should prioritize. We will then examine the overall position, including the proposed Great Project and the debt."

> **Alexander Fontes:** "The estimates include the expected financial consequences of each level of funding. I would pay particular attention to spending that continues for the duration of the budget."

→ budget-q

## budget-q

1. **"How much flexibility do we have after this meeting?"** `[once]` `→ flexibility`
2. **"What happens if we substantially reduce a ministry's funding?"** `[once]` `→ cuts`
3. **"How are the senators' investment funds accounted for?"** `[once]` `→ district-funds`
4. **"How will we fund the project we selected?"** `[once]` `→ investment`
5. **"What can each ministry do with its allocation?"** `[once]` `→ ministry-options`
6. **"Let's examine the ministry allocations."** `→ screen`

## ministry-options

Livia takes the ministry summaries out of the back of the folder. Each one has a current funding line, the initiatives that fit within it, and a short estimate of when the work and its effects could begin.

> **Livia:** "There is a working sheet for each ministry. You can try the figures when you're ready. If you'd like to go over what each department can do, we can do that now."

> **Dara:** "Health capacity takes time to build. Transfers reach eligible households sooner, but they return as a cost each period. Keeping the current allocation maintains the services already in place; it doesn't create either expansion."

> **Education Minister:** "Basic education raises capacity in places that are losing pupils. Research extends institutions that already have the staff and infrastructure. The first works from the bottom up; the second can advance a host region sooner, while leaving the gap between regions visible."

> **Voss:** "The Institute, border staff and domestic deployment each serve a different purpose. The Institute will need time after the first cohort starts. Border work builds capability in Ibira. Domestic deployment brings its own cost to stability and living conditions. A budget line does not authorize the Jaguar Guard."

> **Salgado:** "Judicial capacity can focus on cartel power or oligarchic capture. An autonomous anti-corruption office can investigate, but funding it does not tell us what it will find. Labor negotiations need the parties' consent; an appropriation does not sign a compact."

> **Kesht:** "The first track protects us against foreign intelligence operations. The other increases what the state can monitor at home. At this level you can fund one. More resources can deepen that track or divide coverage between them."

> **Fontes:** "Planning's project contracts and Exterior's diplomatic terms have their own pages. They are not hidden inside a ministry total."

When the player returns to the questions, preserve the editor's existing draft. Present all option cards whether or not Lara opened this briefing. Choosing **Let's examine the ministry allocations** opens the non-binding simulation; it changes no current authority.

## flexibility

> **Alexander Fontes:** "We can propose revisions when circumstances change. Some changes require Senate approval, and we will already have entered commitments with employees, suppliers or programme beneficiaries."

> **Livia Harvan:** "It is easier to alter a planned initiative than to reverse one that is already being carried out."

→ budget-q

## cuts

> **Livia Harvan:** "The ministry's core responsibilities remain. Reducing discretionary funding can delay initiatives, restrict staffing or reduce services, depending on the ministry."

> **Owin Dara:** "In my case, some of the assistance programmes will need to be renewed. If we don't allocate the money, the recipients will notice fairly quickly."

Fontes nods.

> **Alexander Fontes:** "We should distinguish those consequences from reductions in the administrative budget itself."

→ budget-q

## district-funds

> **Livia Harvan:** "We have included a line for district investment proposals among the matters to settle with the Senate."

1. **"I agreed to restore the funds with published allocations."** `[show if: flag.amendments == 1]`
   ↳ > **Livia Harvan:** "I've recorded that condition. We will need the proposed amount and the publication process."
2. **"I told Pelan that senators could negotiate their allocations privately."** `[show if: flag.amendments == 2]`
   ↳ > **Alexander Fontes:** "We will still need a defined total and appropriate budget authority."
3. **"I told Pelan I intended to prioritize the national programme instead."** `[show if: flag.amendments == 3]`
   ↳ > **Livia Harvan:** "We'll need to take that into account when we discuss the budget with the bench."
4. **"We'll settle the details with the Senate."**
   ↳ > **Livia Harvan:** "Of course."

→ budget-q

## investment

> **Alexander Fontes:** "A selected project has its own funding schedule. If we still have a choice to make, I can keep the appraisals with the papers until you settle it."

1. **"I'd like to know whether we could accommodate another project."**
   ↳ > **Alexander Fontes:** "Once we have the overall allocations, I can examine the available margin. We should not count expected financing as received money."
2. **"Let's make sure the existing priority is accounted for first."** `[show if: a project priority has been selected]`
   ↳ He nods.
3. **"Understood."**

→ budget-q

## screen

1. **Review the proposed budget.**

Fontes lays the papers out in front of you. Each ministry has a page of its own. He has marked the services already running, the commitments that continue into the next period, and the initiatives that could fit at different funding levels.

> **Fontes:** "These are working figures. Change a line and the total changes here, but nothing leaves Treasury and no office receives an order. This page lets us see what we could propose. The Senate still has to decide the ceiling, and you will sign the instructions afterward."

The working copy shows each ministry's available initiatives, the relevant one-time and continuing costs, and the simulated gap or room against the current draft. The briefing above explains the service and geographic tradeoffs. Saving preserves the draft for negotiation; it does not authorize spending or select a programme.

## review-draft

Fontes looks only at the working copy you brought back.

> **Alexander Fontes:** “I can use this to show the parties how much room we'd need. If the Senate gives us less, I'll show you the room we actually have before you sign.”

*Use the applicable response below, tied to the edited draft. Do not invent a service loss or initiative unavailable at the displayed level.*

*If the draft reduces a ministry line:* The affected minister reads the changed total and the service it would affect. "That is the first thing we'd have to delay at this level. The existing obligation remains on the schedule; this reduction changes the work we have not yet started." Name the specific service only when the ministry schedule identifies it.

*If the draft increases a ministry line:* The minister points to one newly feasible option on the page. "At this level, we could prepare this work for a decision. It would still need your instruction after the Senate settles the ceiling." Identify only an option whose displayed cost fits the draft.

*If the draft leaves totals unchanged:* Fontes taps the existing-services column. "These services continue on their current terms. The new requests stay on the next page; keeping this total does not start them." The page lists only initiatives available at those totals.

Any later ministry choice follows the signed department totals, not the draft or the example discussed here.

1. **"Show me what keeping the present debt schedule would leave."** Fontes turns to the dated payment column. "These payments stay where they are. The working total shows the room after them." He marks the resulting simulated position.
2. **"Compare that with repaying some principal."** `[show if: early repayment is permitted and the draft can be costed on that basis]` Fontes writes the proposed payment beside the current schedule. "This leaves less to allocate now. The future service changes only if the creditor confirms the revised balance and dates." The working copy records the assumption; no repayment is made.
3. **"Show what a loan could change."** `[show if: a financing scenario can be costed]` Fontes adds a second column and marks the release date as conditional. "This is the position if the terms are approved and the money arrives. The orders listed here would wait for the draw." No loan or expenditure is authorized by this comparison.
4. **“Keep the draft as it is.”**

*The comparison is optional and records only the assumption used in the draft. Fontes makes the actual debt options available after the Senate outcome. No funds move during this meeting.*

## close

Livia closes her copy of the documents.

> **Livia Harvan:** "We'll prepare the copy for the parties. If they ask for changes, we'll bring the figures back to you."

> **Alexander Fontes:** "Please make sure Treasury sees any agreement that changes the expenditure figures."

1. **"Bring me the revised proposal before it goes to a vote."** `[flag: seen_budget = true]`
   ↳ > **Livia Harvan:** "Of course."
2. **"Coordinate the discussions with Caio and keep me informed."** `[flag: seen_budget = true]`
   ↳ She nods.
3. **"Thank you, everyone."** `[flag: seen_budget = true]`

→ END
