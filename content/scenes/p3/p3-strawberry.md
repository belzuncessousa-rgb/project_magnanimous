---
id: p3-strawberry
title: Strawberry
kind: conditional
location: atiaiaba
token: education
portraits: [works, kaval]
background: factory-floor
chapter: 3
turn: 3
scheduled: true
---

⚙️ Strawberry, the national electronics company, asks for protection against foreign phones (education-technology dossier; first appearance of the competition thread). Martin Works, its chief executive and a Capital Party donor, wants a tariff and engineers; Helena Kaval, who was rector of the university across the city, wants the engineers to have a reason to stay. Tone: a factory visit, direct, no pleading. The National Front's office is in the same city (`party-nf-solano`), and Senator Daur quotes this answer if Lara goes there afterwards.
⚙️ Earlier decisions answered for: what Lara told the graduate class in January (`grad_student`: Kaval says where that class is now), Veldmoor's twenty places (`veldmoor_exchange`), the Zharani memorandum (`zharan_financing`: Works names whose phones the bank's country sells) and the first budget (`initiative.higher_ed`, `initiative.ballistics_institute`: without one of them there are no engineers to offer, and the partnership is not on the table).
⚙️ Decision, four answers. Investigate the dumping claim first (`strawberry_trade_review`): a deferral, the cautious answer; it is settled later in the market-access scene or when the company threatens to move. The tariff (`strawberry_protected`): protects the factory and costs both powers' goodwill. It still raises the national trade tax by one point (`tax trade +1%`), which the education-technology dossier asks to remove: it is the answer the calibrated routes take by default, and without that revenue the state-led line of `tests/routes/economy-shape.test.ts` cannot sign its mid-term allocation, so the removal waits for the joint tuning pass. The research partnership (`strawberry_research`): slower, opens the technology hub at 5.3. The open market (`strawberry_open`). Who answers for it: Works when the company weighs moving its design office abroad (`diplomacy-strawberry-terms`, the brain-drain crisis, chapter 6); Kaval and Marne at the second project selection (`term-project-second`, 5.3: the hub and its partner); the Federation's envoy on market access; the Front's rally in Atiaiaba, whose meter reads the open market. Compass: the tariff +1 IDEN and +1 ECON; the open market -1 ECON; the review and the partnership move nothing.

## opening

Martin Works, chief executive of Strawberry, invites you to the company's main factory in Atiaiaba. Kunasai's largest electronics company employs eleven thousand people here. Works is in his fifties, a former engineer, and a Capital Party donor. Helena Kaval comes with you.

> **Martin Works:** "Thank you for coming, Madam President. I'll be direct. Arennian and Zharani phones are sold here below their cost, to take the market. If that continues, in three years we'll be assembling their phones instead of making ours."

> **Martin Works:** "I'm asking for two things. A higher import tax on foreign phones for five years. And more engineering graduates, which Minister Kaval can explain better than I can."

> `[if: flag.grad_student == 'asked_stay']` **Helena Kaval:** "In January you asked a class of mine to stay if they could. Six of them are on this floor. They would like to know for how long."

> `[if: flag.grad_student == 'come_back']` **Helena Kaval:** "In January you told a class of mine to learn everything abroad and come back. This is one of the few places they could come back to."

> `[if: flag.veldmoor_exchange == 'accepted']` **Helena Kaval:** "Veldmoor's Academy has chosen its twenty from our researchers. Mr Works had offered work to four of them."

> `[if: flag.zharan_financing]` **Martin Works:** "I read about the memorandum with the Zharani bank. Their state sells the phones I am talking about. I would like to know which paper counts for more."

→ questions

## questions

1. **"How many jobs depend on Strawberry?"** `[once]` `→ questions`
   ↳ > **Martin Works:** "Eleven thousand here, and about thirty thousand at suppliers across Tekoku and Ibicuí."
2. **"Helena, what do you think?"** `[once]` `→ questions`
   ↳ > **Helena Kaval:** "A tariff protects the factory. Graduates and research make it competitive. Without the second, the first only buys time."
3. **"What would the Federation and Zharan say?"** `[once]` `→ questions`
   ↳ > **Martin Works:** "They'd complain. They protect their own companies; they just call it something else."
4. **"Here's my answer."** `→ decide`

## decide

1. **"A five-year import tax on foreign phones."** `[tax trade +1%]` `[approval_rv +3 @ tekoku]` `[federation relation -1]` `[zharan relation -1]` `[works loyalty +3]` `[+1 IDEN]` `[+1 ECON]` `[flag: strawberry_protected = true]`
   ↳ > **Martin Works:** "Thank you. We'll use the time well."
   ↳ > **Helena Kaval:** "Then use it to hire, Mr Works. Five years of tariff should buy the country some engineers in return."
2. **"No tariff. A research partnership with the universities instead."** `[show if: flag.initiative.higher_ed || flag.initiative.ballistics_institute]` `[works loyalty +1]` `[kaval loyalty +2]` `[approval_rv +1 @ tekoku]` `[flag: strawberry_research = true]`
   ↳ > **Martin Works:** "It's slower. It may also be better. I'll send my people to Minister Kaval."
3. **"The market stays open. Strawberry will have to compete."** `[-1 ECON]` `[federation relation +1]` `[zharan relation +1]` `[works loyalty -3]` `[approval -2 @ tekoku]` `[flag: strawberry_open = true]`
   ↳ > **Martin Works:** "Then the Arennian and Zharani brands will have this market in three years, and I'll start planning for a smaller company."
4. **"First I want the dumping claim investigated. Then I'll answer."** `[flag: strawberry_trade_review = true]`
   ↳ > **Martin Works:** "An investigation takes a year. I'll give your people every invoice we have. I can't promise the market waits."

## close

1. **Leave the factory**

→ END
