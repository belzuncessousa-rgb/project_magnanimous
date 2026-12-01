---
id: party-fff-endorsement
title: "The Endorsement"
kind: briefing
location: capital
required: false
when: "(flag.fff_negotiating_relationship || flag.coalition_offer.fff == 'accepted' || flag.pulpit_tour || flag.muul_bridge) && flag.campaign_active && !flag.withdrawn && !flag.campaign_stopped && seats.fff > 0"
background: president-office
portraits: [muul, durres]
chapter: 8
turn: 2
---

## opening

⚙️ Widened in the skeleton pass: the scene also opens when Lara asked Pastor Muul for his text at the record review (`coalition_offer.fff == 'accepted'`, 7.1), and declining it now has a cost. The Faith and Family Front favours Solano unless Lara allied with it (author, 1 December): a Front that leaves this room without an agreement reads his name from its pulpits (`fff_endorses = 'solano'`, written here on a refusal, and by the engine at 8.3 when no endorsement was settled and no act of alliance stands: src/game/record.ts, `faithAllied`). Muul answers for the centre at 4.2 and for the call at 7.1.
⚙️ Review round 2 (author's decision D4; religion review, change 1; B65, B24). An alliance with Faith and Family is an act, not an opinion level: the scene also opens for the president who took Pastor Baal's pulpit tour at 6.2 (`pulpit_tour`) or kept a door open to Muul at the vigil (`muul_bridge`). On the tour path Elom Durres is in the room, as Baal's scene promised. Kaval's voluntary hour (`curriculum_answer == 'voluntary'`) is a promise half kept: Muul says so, and it is why the terms are still asked. Asking them to endorse the published programme is not an act: unless one already stands, the pastors read Solano's name at 8.3. Player-facing lines say "Faith and Family", never "the Front" alone.

Muul asks the campaign staff for a smaller room. While they look for one, he reads the statement he has brought and makes a correction in the first paragraph.

> **Kerner Muul:** "Our conference authorized this wording. There's a copy for you. They'll ask me to read it exactly as it stands."

`[if: flag.pulpit_tour]` Elom Durres has come with him. He stands by the door with the programme of the tour under his arm.

> `[if: flag.pulpit_tour]` **Elom Durres:** "Eleven churches, Madam President. Each of them remembers the Sunday you came. Pastor Baal asked me to say that before Pastor Muul reads his page."

> `[if: flag.muul_bridge]` **Kerner Muul:** "You let me in on the night of the vigil, when you could have sent a policeman. My bench has not forgotten which of us you asked for."

> `[if: flag.curriculum_answer == 'voluntary']` **Kerner Muul:** "The family hour became a voluntary hour after class. The conference counted that as a promise half kept. It is why the last page is still there."

> **Lara Vento:** "Are there conditions in the statement?"

> **Kerner Muul:** "The policy commitments are on the last page. If we agree on those, we can announce the endorsement this afternoon."

⚙️ One line added by the education writer (review round 2 B24; nothing else in this scene was touched): when Kaval's compromise stands (`curriculum_answer == 'voluntary'`), Muul says how the conference counts it, as half a promise. It moves nothing here; the terms themselves belong to the endorsement rules.

> `[if: flag.curriculum_answer == 'voluntary']` **Kerner Muul:** "The conference also asked me to say this. Pastor Baal was promised an hour in the classroom and was given a room after four o'clock. We count that as half a promise kept. It is why the last page is as long as it is."

> **Kerner Muul:** "The conference approved asking you to submit a two-unit appropriation for municipal meal centres. Eligibility would be open to centres that admit anyone and file a monthly register of meals served."

1. **"Accept the endorsement on the written terms."** `-> announcement`
2. **"Ask them to endorse the published programme."** `[flag: fff_endorsement_counteroffer = true]` `-> end`
   ↳ He takes another copy of Lara's programme to submit to the party.
3. **"Continue without their endorsement."** `[flag: fff_endorsement_declined = true]` `[flag: fff_endorses = solano]` `-> end`
   ↳ > **Kerner Muul:** "I'll tell our conference we didn't reach an agreement."

## announcement

> **Campaign aide:** "The statement commits you to submitting the appropriation. The Senate would still have to pass it. Muul can read the joint statement outside when you give the word."

1. **"Issue the statement."** `[flag: fff_endorsement_announced = true]` `[flag: fff_campaign_appropriation_promised = true]` `[flag: campaign.tapira += 2]`
   ↳ Muul reads the approved statement to the press.
2. **"Hold the statement."** `[flag: fff_endorsement_declined = true]`

## end

-> END
