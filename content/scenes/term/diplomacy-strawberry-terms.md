---
id: diplomacy-strawberry-terms
title: "Strawberry on the Market Schedule"
kind: briefing
location: capital
required: false
background: president-office
portraits: [aroun, works, kaval]
when: "((chapter == 6 && turn >= 2) || chapter == 7) && (flag.crisis_brain_drain || (chapter == 6 && done.p3-strawberry && flag.initiative.higher_ed && (flag.strawberry_research || flag.tech_partner == 'federation')))"
---

⚙️ The Strawberry sitting, and the face of the brain-drain crisis (education dossier, `term-strawberry-move` hosted here; merged plan 6.3; draft 2 D: this is the `brain_drain` crisis scene and floats from 6.2 to 7.3). Two faces in one room with the same three people. (1) The move, when the meter has fired (`crisis_brain_drain`): Martin Works has an offer (from Moreya, or from the Arennian brand after an open market; never from Veldmoor) to take Strawberry's design office abroad, and he has come to say so before he signs; Kaval is there because the engineers he would take are her graduates. (2) The market schedule, the approved text: the Federation's handset pilot. It follows the move when Strawberry is still here and the research agreement exists; without a crisis it plays alone in chapter 6, as before (gate widened to the research agreement or a Federation technology partner, as the dossier asked). The scene has no chapter or turn of its own: its `when` is its window.
⚙️ What they want. Works wants a reason to stay that he can show his board; he does not want charity. Kaval wants the graduates to have somewhere to work that is not an airport. Aroun wants the Federation's offer answered in a way she can carry back.
⚙️ Earlier decisions answered for: the Education total and the higher-education programme (`budget.education`, `initiative.higher_ed`: Kaval says in one line what the laboratories were given), the answer to Works at 3.3 (`strawberry_research`, `strawberry_protected`, `strawberry_open`), a hub awarded or not (`project.2`), and the physics student of 1.3 (`grad_student`), who is on Works's list of people leaving.
⚙️ Decision of the move: `strawberry_status` = relocated / shrunk / retained. Never fired and never asked: it stays unset, which the readers treat as `stayed`. Fired and the scene not played: the firm goes (`relocated`, written at 8.1 by src/game/chapter-six.ts). Who answers later: the Tekoku stop of the campaign, the hub's first intake at 7.1 (`term-hub-intake`), the final address, the epilogue. The market decision keeps its flag, `market_access_instruction`. Compass: a retention package paid by the Treasury +1 ECON; letting the firm go moves nothing (it is what not acting looks like). The first option of the move is the one that costs nothing today.

## opening

`[if: flag.crisis_brain_drain && !flag.strawberry_status]` `→ move`

→ agenda

## move | The Offer from Abroad

Martin Works has asked for the meeting himself. He has no slides. Helena Kaval sits beside him, and Celeste Aroun a little apart.

⚙️ Who is asking (Claude, review round 2 N3, T18, B23). The offer does not come from Veldmoor, which is the standards partner and the academy of the same term: it comes from a firm in Moreya, where Tekoku's graduates already go, or, after the market was left open at 3.3 (`strawberry_open`), from the Arennian brand whose handsets undercut Strawberry at home. When Lara answered Works at 3.3 by ordering an investigation (`strawberry_trade_review`), he opens with what Customs found, so that deferral is answered by the man it was said to: the finding came, and it came after the season.

> `[if: flag.strawberry_trade_review]` **Martin Works:** "Customs finished the inquiry you ordered when I first came to you. It found the handsets were sold below cost. It found it a year after the season it was about. I have the finding in a folder and an offer on my desk."

> `[if: !flag.strawberry_open]` **Martin Works:** "I'd rather you heard it from me. A firm in Moreya has offered Strawberry a building, a tax holiday and two hundred visas if the design office moves there. The factory would stay in Atiaiaba. The people who decide what the factory makes would not."

> `[if: flag.strawberry_open]` **Martin Works:** "I'd rather you heard it from me. The Arennian brand that undersells me at home has offered to take Strawberry's design office: a building in Saint Alder, a tax holiday and two hundred visas. The factory would stay in Atiaiaba. The people who decide what the factory makes would not."

> `[if: flag.budget.education == 'cut']` **Helena Kaval:** "The university's laboratories have had no equipment budget for two years. I can't tell him his engineers will be replaced. I don't have the students to replace them with."

> `[if: flag.budget.education != 'cut' && !flag.initiative.higher_ed]` **Helena Kaval:** "We kept the schools going and put nothing into research. The graduates he hires are good. There are a quarter as many as he needs."

> `[if: flag.strawberry_open]` **Martin Works:** "Since the market was opened I sell fewer handsets at home every quarter. My board reads that as the country's answer."

> `[if: flag.grad_student == 'asked_stay']` **Helena Kaval:** "The physics student you spoke to in your first month is on his list. She stayed because you asked her to. She has asked me whether she was right."

> **Martin Works:** "I haven't signed. I'd like a reason not to that I can show my board."

1. **"I won't bid against a foreign treasury, Martin. Go with my good wishes."** `[flag: strawberry_status = relocated]` `[works loyalty -1]` `[approval -3 @ tekoku]` `[nf opinion +1]` `→ after-move`
   ↳ > **Martin Works:** "That's an honest answer. The factory will keep its workers. The country will buy back what they used to invent."
2. **"A smaller package: research posts at the university, paid for by the Treasury, if the office stays."** `[cost: 4 FC]` `[flag: strawberry_status = shrunk]` `[kaval loyalty +1]` `[approval -1 @ tekoku]` `→ after-move`
   ↳ > **Martin Works:** "Half of them will go anyway. Half will stay for that. I can take half to my board."
3. **"Match it. A building, the tax holiday, and the places at the university."** `[cost: 10 FC]` `[flag: strawberry_status = retained]` `[+1 ECON]` `[works loyalty +2]` `[kaval loyalty +1]` `[approval +2 @ tekoku]` `[fontes loyalty -1]` `→ after-move`
   ↳ > **Martin Works:** "10.0 and a lease. Then I tell them no on Friday, and I owe you a product with this country's name on it."

## after-move

`[if: flag.strawberry_status != 'relocated' && flag.strawberry_research && flag.initiative.higher_ed]` `→ agenda`

→ END

## agenda

The Federation has sent Aroun a trade proposal. She puts its schedule beside Strawberry's production calendar. Martin Works has marked the dates when his assembly lines change over to their next models.

> **Celeste Aroun:** "The Federation wants a twelve-month pilot exempting its finished handsets from Kunasai's handset duties. It hasn't offered the same access to Kunasaian handsets. Their embassy can take changes back to its trade ministry."

> **Martin Works:** "A year is one product cycle. If you want me to bid for suppliers while the price is changing, give me the same chance to sell there."

> **Helena Kaval:** "The university can keep the teaching programme under its existing agreement. Its budget doesn't include any extra investment from Strawberry."

1. **"Submit the twelve-month pilot for review as offered."** `[flag: market_access_instruction = offered]`
   ↳ > **Celeste Aroun:** "I'll send the original text back and ask which approvals their ministry needs."
2. **"Ask for a six-month phase-in, reciprocal access and a review at month nine."** `[flag: market_access_instruction = counter]`
   ↳ Aroun reads those three points back before she sends the reply.
3. **"Ask for a separate university and training agreement."** `[flag: market_access_instruction = sever]`
   ↳ Aroun returns the handset schedule unsigned and asks which training provisions the Federation can carry separately.
4. **"Decline the pilot."** `[flag: market_access_instruction = decline]`
   ↳ Works turns back to the dates his suppliers already use.

→ END
