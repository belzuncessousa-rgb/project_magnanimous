---
id: party-fff-endorsement
title: "The Endorsement"
kind: briefing
location: capital
required: false
when: "(flag.fff_negotiating_relationship || flag.coalition_offer.fff == 'accepted' || flag.pulpit_tour || flag.muul_bridge) && flag.campaign_active && !flag.withdrawn && !flag.campaign_stopped && seats.fff > 0 && flag.cabinet_deal.fff != 'none'"
background: president-office
portraits: [muul]
chapter: 8
turn: 2
---

## opening

⚙️ Widened in the skeleton pass: the scene also opens when Lara asked Pastor Muul for his text at the record review (`coalition_offer.fff == 'accepted'`, 7.1), and declining it now has a cost. The Faith and Family Front favours Solano unless Lara allied with it (author, 1 December): a Front that leaves this room without an agreement reads his name from its pulpits (`fff_endorses = 'solano'`, written here on a refusal, and by the engine at 8.3 when no endorsement was settled and no act of alliance stands: src/game/record.ts, `faithAllied`). Muul answers for the centre at 4.2 and for the call at 7.1.
⚙️ Review round 2 (author's decision D4; religion review, change 1; B65, B24). An alliance with Faith and Family is an act, not an opinion level: the scene also opens for the president who took Pastor Baal's pulpit tour at 6.2 (`pulpit_tour`) or kept a door open to Muul at the vigil (`muul_bridge`). On the tour path Elom Durres is in the room, as Baal's scene promised. Kaval's voluntary hour (`curriculum_answer == 'voluntary'`) is a promise half kept: Muul says so, and it is why the terms are still asked. Asking them to endorse the published programme is not an act: unless one already stands, the pastors read Solano's name at 8.3. Player-facing lines say "Faith and Family", never "the Front" alone.

⚙️ Nominee (author, 2 December 2026: "Lara should be able to ask who they are"; the author and ChatGPT decide who it is). The last page asks for an appropriation and for a register of meals; the register has a keeper. If Lara asks, the conference names a national coordinator with a desk in the Health ministry: slot `nominee_fff_centres` (PLACEHOLDER). `asked.nominee_fff_centres`; `nominee.fff_centres` = accepted (the statement is issued as written) / other_name (issued, the coordinator chosen by the ministry: one point of Faith and Family's opinion) / refused (after asking, no agreement). A post for the next term: nothing changes in this one. Reader: the epilogue.
⚙️ IDEAS for `nominee_fff_centres` (suggestions, not decisions). (a) Elom Durres (`durres`), the young preacher Pastor Baal presented in the studio at 6.2 ("in ten years he will be standing where I stand"; he told Lara he voted for her): Baal's choice, where Muul would have chosen an accountant. (b) Pastor Kerner Muul himself (`muul`), leaving the bench for the desk. (c) The woman who runs the Front's centre of 4.2 (`party-fff-centre`). Hesitation: a preacher with a ministry desk and a public budget, a year before he has a television hour of his own; the Communion's bishops will say so (`communion`).

Muul asks the campaign staff for a smaller room. While they look for one, he reads the statement he has brought and makes a correction in the first paragraph.

> **Kerner Muul:** "Our conference authorized this wording. There's a copy for you. They'll ask me to read it exactly as it stands."

`[if: flag.pulpit_tour]` Elom Durres has come with him. He stands by the door with the programme of the tour under his arm.

> `[if: flag.pulpit_tour]` **Elom Durres:** "Eleven churches, Madam President. Each of them remembers the Sunday you came. Pastor Baal asked me to say that before Pastor Muul reads his page."

> `[if: flag.muul_bridge && flag.vigil_response == 'muul']` **Kerner Muul:** "You let me in on the night of the vigil, when you could have sent a policeman. My bench has not forgotten which of us you asked for."

⚙️ The year's count at Sugar Bay (`party-faith-count`, 7.2; author, 2 December 2026, night): what Lara signed in the room where both churches sat (`faith_table`) is the first thing Muul answers for. One line, by outcome; unset says nothing.

> `[if: flag.faith_table == 'common']` **Kerner Muul:** "The hall by the bus station in Sugar Bay has two names over its door now, the Archbishop's and mine. Half my bench came to see it open. That half sent me here."

> `[if: flag.faith_table == 'tabernacle']` **Kerner Muul:** "Since the count at Sugar Bay our halls carry the municipal meals in the south. The conference counts your signature there as the first half of this page."

> `[if: flag.faith_table == 'parish']` **Kerner Muul:** "At the count in Sugar Bay you asked my halls to wait a year behind the parishes. The conference heard that as an answer. I am here in spite of it."

> `[if: flag.faith_table == 'open']` **Kerner Muul:** "One book for any kitchen that admits whoever comes. You signed that at Sugar Bay. It is what my bench asked for before Pastor Baal asked for more."

> `[if: flag.curriculum_answer == 'voluntary']` **Kerner Muul:** "The family hour became a voluntary hour after class. The conference counted that as a promise half kept. It is why the last page is still there."

> **Lara Vento:** "Are there conditions in the statement?"

> **Kerner Muul:** "The policy commitments are on the last page. If we agree on those, we can announce the endorsement this afternoon."

⚙️ One line added by the education writer (review round 2 B24; nothing else in this scene was touched): when Kaval's compromise stands (`curriculum_answer == 'voluntary'`), Muul says how the conference counts it, as half a promise. It moves nothing here; the terms themselves belong to the endorsement rules.

> `[if: flag.curriculum_answer == 'voluntary']` **Kerner Muul:** "The conference also asked me to say this. Pastor Baal was promised an hour in the classroom and was given a room after four o'clock. We count that as half a promise kept. It is why the last page is as long as it is."

> **Kerner Muul:** "The conference approved asking you to submit a two-unit appropriation for municipal meal centres. Eligibility would be open to centres that admit anyone and file a monthly register of meals served."

1. **"Accept the endorsement on the written terms."** `-> announcement`
2. **"Ask them to endorse the published programme."** `[flag: fff_endorsement_counteroffer = true]` `-> end`
   ↳ He takes another copy of Lara's programme to submit to the party.
3. **"Continue without their endorsement."** `[flag: fff_endorsement_declined = true]` `[flag: fff_endorses = solano]` `[if: flag.asked.nominee_fff_centres]` `[flag: nominee.fff_centres = refused]` `-> end`
   ↳ > **Kerner Muul:** "I'll tell our conference we didn't reach an agreement."
4. **"Who would hold the register of the centres?"** `[once]` `[flag: asked.nominee_fff_centres = true]` `-> opening`
   ↳ > **Kerner Muul:** "The conference asks for a national coordinator of the register, with a desk in the Health ministry. It has a name, and it vouches for the name."
   ↳ > **Kerner Muul:** "The coordinator would visit the centres and sign the monthly count. The name is on the last page, under the appropriation."
   ↳ > **Campaign aide:** "We have a reservation about that name. I can give it to you before you answer."

## announcement

> **Campaign aide:** "The statement commits you to submitting the appropriation. The Senate would still have to pass it. Muul can read the joint statement outside when you give the word."

1. **"Issue the statement."** `[flag: fff_endorsement_announced = true]` `[flag: fff_campaign_appropriation_promised = true]` `[flag: campaign.tapira += 2]` `[flag: nominee.fff_centres = accepted]`
   ↳ Muul reads the approved statement to the press.
2. **"Hold the statement."** `[flag: fff_endorsement_declined = true]` `[if: flag.asked.nominee_fff_centres]` `[flag: nominee.fff_centres = refused]`
3. **"Issue it. The coordinator is appointed by the ministry, by competition."** `[show if: flag.asked.nominee_fff_centres]` `[flag: fff_endorsement_announced = true]` `[flag: fff_campaign_appropriation_promised = true]` `[flag: campaign.tapira += 2]` `[flag: nominee.fff_centres = other_name]` `[fff opinion -1]`
   ↳ > **Kerner Muul:** "The conference will take that from me. I will tell it the name may apply like anyone."
   ↳ Muul strikes one line from the last page, initials it, and reads the statement to the press.

## end

-> END
