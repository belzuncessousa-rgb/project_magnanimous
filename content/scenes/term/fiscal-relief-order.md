---
id: fiscal-relief-order
title: "The Districts Still Waiting"
kind: briefing
location: mognagna
required: false
when: "done.p2-dry-season && (flag.famine_relief == 1 || flag.famine_relief == 2 || flag.famine_relief == 3)"
background: president-office
portraits: [dara]
chapter: 4
turn: 3
follows: fiscal-accounts   # merged by meeting (revision, December 2026): the districts still waiting are the last page of the accounts sitting
---

## opening

⚙️ The districts' second request after the dry season (revision, December 2026: it was two stops, a review at 4.2 that only asked for a recommendation and this order at 4.3; the review is gone and its three lines open this scene). Earlier decision answered for: how the drought was met at 3.2 (`famine_relief`). One decision: `fiscal_relief_order` = food / food_and_seed / seed / held.

When the accounts reach Mognagna, Dara invites a cooperative representative to the table. It's the woman who brought the jar of beans when you visited in July of the previous year. She opens a notebook to the page where her neighbours have signed for what they received.

> `[if: flag.famine_relief == 1]` **Woman from the cooperative:** "The depot wrote 'mill' on our receipt and I signed for the chapel. Your governor put both names on the list, so the driver knew where to go. The first baskets meant we could keep our beans to plant."

> `[if: flag.famine_relief == 1]` **Owin Dara:** "Some families live too far from those stops to collect a basket. Their districts have sent us an estimate for reaching them. The depots have compared the applications with the original receipts."

> `[if: flag.famine_relief == 2]` **Woman from the cooperative:** "I met the soldiers at the turn by the mill. They brought water and baskets. We had to set our own beans aside for planting. The cooperative is asking for seed on this run."

> `[if: flag.famine_relief == 2]` **Owin Dara:** "The civilian depots have trucks for these roads now. The people who met the soldiers can still sign for the supplies."

> `[if: flag.famine_relief == 3]` **Woman from the cooperative:** "The state truck stopped in the first village. We used some of our beans for supper while we waited. I've brought the names of the families in our cooperative who still need baskets."

> `[if: flag.famine_relief == 3]` **Owin Dara:** "Porper has confirmed the dates the state is paying for. This request is for federal money to reach households those deliveries leave out."

1. **Ask what the little circles beside the names mean.**
   ↳ She turns the book towards you. "People who've lent me their glasses. Mine broke. I need theirs to read the names and they need theirs to sign. You should see the two of us at it."
2. **Make space for her to lay the notebook flat.**
   ↳ A loose page falls out. She finds its place by matching a child's green crayon mark across the fold. "He's my bookkeeper on Saturdays."

## loading

Dara compares the last page of the notebook with a loading list from the depot.

> **Owin Dara:** "Another delivery of food baskets would cost six billion. Ten billion if we include the seed. We can use the same trucks and the cooperative can take the seed when the baskets arrive. The water deliveries have their own schedule."

> `[if: flag.initiative.transfers && household@mognagna > flag.baseline.household.mognagna]` **Woman from the cooperative:** "The last transfer paid for rice and oil in the village. For seed we still have to go to the depot. If you can send that by itself, I'll take the list round again."

> `[if: flag.initiative.municipal_works && infrastructure@mognagna > flag.baseline.infrastructure.mognagna]` **Owin Dara:** "The works lorry comes back empty on Thursdays. We can put the seed on it if the cooperative will collect at the district office. I'll need somebody there to sign."

1. **"Fund the additional food run."** `[cost: 6 FC]` `[flag: fiscal_relief_order = food]`
   ↳ Dara signs the food order and gives the woman the depot's contact.
   ↳ > **Owin Dara:** "They'll send the pickup date for the baskets. The seed application stays open."
   ↳ The woman writes the contact number beside the list of households.
2. **"Fund the food run and the seed order."** `[cost: 10 FC]` `[flag: fiscal_relief_order = food_and_seed]`
   ↳ Dara signs both orders and asks the depots to give the cooperative a collection date for the next run.
   ↳ > **Woman from the cooperative:** "I'll ask who has room to keep the seed dry if the rain takes its time again. The families can collect their baskets when the truck comes."
3. **"Keep the existing deliveries and return these requests to the budget list."** `[flag: fiscal_relief_order = held]`
   ↳ Dara leaves the estimate unsigned. He gives the woman the existing delivery dates and the numbers for the two pending requests.
   ↳ > **Woman from the cooperative:** "I'll put up the dates we have. I know which houses to tell in person."
4. **"Send seed alone. Keep the current list for food."** `[show if: flag.initiative.transfers && household@mognagna > flag.baseline.household.mognagna]` `[cost: 4 FC]` `[flag: fiscal_relief_order = seed]`
   ↳ > **Woman from the cooperative:** "I'll take the names for seed. The people outside the transfer scheme stay on the old food list. Let me copy that page too."
5. **"Send both. Let the cooperative collect the seed on Thursday."** `[show if: flag.initiative.municipal_works && infrastructure@mognagna > flag.baseline.infrastructure.mognagna]` `[cost: 8 FC]` `[flag: fiscal_relief_order = food_and_seed]` `[flag: seed_dispatch = district]` `[household -0.4 @ mognagna]`
   ↳ > **Woman from the cooperative:** "We can hire the pickup for a morning and share the cost. Put my name down for the receipt."

→ END