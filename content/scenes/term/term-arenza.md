---
id: term-arenza
title: "Terms with Arenza"
kind: briefing
location: arenza
required: false
scheduled: true
when: "done.p2-arguedas || flag.arenza_visit_missed"
background: president-office
portraits: [arguedas, aroun]
chapter: 6
turn: 3
---

## opening

`[if: !(flag.np_seed >= 1)]` `→ cold`

Arguedas has brought two copies of the draft. Aroun opens the first to a sample livestock certificate stamped by both customs offices.

> **Celeste Aroun:** "Under the customs article, an inspector on either side can use this form. A driver can hand over the same certificate at both posts."

> `[if: flag.np_seed == 2]` **Tomás Arguedas:** "At lunch you wanted to announce a bloc. My Congress would have asked how many decisions we could take without your consent. Under this draft either country can raise a complaint. It takes both to change a procedure."

> `[if: flag.arenza_scope == 'trade']` **Tomás Arguedas:** "You asked us to begin with trade. The customs article is ready to sign on its own. Anything broader would have to come back separately."

> `[if: flag.arenza_scope != 'trade']` **Tomás Arguedas:** "If we set up the commission, we'll agree on dates and either of us can bring a dispute to a meeting. In return, I want a quota for Arenzan cattle at your southern posts. A charter would still have to go before both legislatures."

> `[if: flag.arenza_scope != 'trade']` **Celeste Aroun:** "Tapira's cattle growers have written about the quota. They want to know how many head could come in during their selling season."

> `[if: flag.project.4 && flag.arenza_scope != 'trade']` **Celeste Aroun:** "They bring up the railway too. They say they asked for help reaching more buyers here when we first discussed the project."

1. **"Leave the draft unsigned."** `[flag: arenza_terms = held]`
   ↳ Arguedas takes back his copy and closes it.
   ↳ > **Tomás Arguedas:** "I'll tell Vassel we're ready to begin with them. We can still talk through the embassies."
2. **"Sign the shared operating arrangements."** `[show if: flag.arenza_scope != 'trade']` `[flag: arenza_terms = signed]` `[flag: arenza_cattle_quota = true]` `[arenza relation +3]` `[approval_rv -1 @ tapira]` `[cp opinion_rv -1]`
   ↳ The two of you sign. Arguedas asks Aroun to confirm that the opening notice lists which posts will accept shipments under the quota.
   ↳ > **Tomás Arguedas:** "I'll have our office send the same notice from our side."
3. **"Sign the customs article only. No quota, no charter."** `[flag: arenza_terms = narrow]` `[arenza relation +1]`
   ↳ Arguedas lays the customs article on top. The rest stays in the folder.
   ↳ > **Tomás Arguedas:** "I'll send this page to our border posts. They can tell the drivers when to start using the form."
4. **"Ask for narrower terms."** `[flag: arenza_terms = revision]`
   ↳ > **Tomás Arguedas:** "Show me which parts you could use. I'll take the marked copy home and see what my government can agree to."

→ END

## cold | Without Kunasai

Celeste Aroun brings a copy of the notice from the Arenzan embassy. It goes to the newspapers tomorrow.

> `[if: flag.arenza_visit_missed]` **Celeste Aroun:** "When Arguedas came to see me, he left us a proposal. I've been talking to the embassy about it ever since. Well, now he's signing an agreement with Vassel. They're setting up the commission next month."

> `[if: !flag.arenza_visit_missed]` **Celeste Aroun:** "We kept to the embassies, as you told Arguedas in St. Veldra. He's gone ahead with Vassel. They're signing the agreement to set up a commission next month."

> **Celeste Aroun:** "He called this morning. We can still put a third signature on the customs article and use the same forms. The two of them have already agreed the rest of the terms."

1. **"Leave it. Kunasai was not at the table and will not pretend it was."** `[flag: arenza_terms = held]`
   ↳ > **Celeste Aroun:** "I'll thank him for the call. Our drivers will still need the separate forms at the border."
2. **"Sign the customs article. Late is better than absent."** `[flag: arenza_terms = narrow]` `[arenza relation +1]` `[aroun loyalty +1]`
   ↳ > **Celeste Aroun:** "I'll send him the page with both signatures. Before we tell the drivers, I'd like somebody at his end to tell me which morning the new form will actually get a truck through."

→ END
