---
id: party-fff-endorsement
title: "The Endorsement"
kind: briefing
location: capital
required: false
when: "(flag.fff_negotiating_relationship || flag.coalition_offer.fff == 'accepted') && flag.campaign_active && !flag.withdrawn && !flag.campaign_stopped && seats.fff > 0"
background: president-office
portraits: [muul]
chapter: 8
turn: 2
---

## opening

⚙️ Widened in the skeleton pass: the scene also opens when Lara asked Pastor Muul for his text at the record review (`coalition_offer.fff == 'accepted'`, 7.1), and declining it now has a cost. A Front that leaves this room without an agreement and thinks badly of her reads Solano's name from its pulpits (`fff_endorses = 'solano'`, written here on a refusal when its opinion is negative, and by the engine at 8.3 when no endorsement was ever settled and the Front thinks worse of her than when she took office: src/game/record.ts, `faithHostile`). Muul answers for the centre at 4.2 and for the call at 7.1.

Muul asks the campaign staff for a smaller room. While they look for one, he reads the statement he has brought and makes a correction in the first paragraph.

> **Kerner Muul:** "Our conference authorized this wording. There's a copy for you. They'll ask me to read it exactly as it stands."

> **Lara Vento:** "Are there conditions in the statement?"

> **Kerner Muul:** "The policy commitments are on the last page. If we agree on those, we can announce the endorsement this afternoon."

> **Kerner Muul:** "The conference approved asking you to submit a two-unit appropriation for municipal meal centres. Eligibility would be open to centres that admit anyone and file a monthly register of meals served."

1. **"Accept the endorsement on the written terms."** `-> announcement`
2. **"Ask them to endorse the published programme."** `[flag: fff_endorsement_counteroffer = true]` `-> end`
   ↳ He takes another copy of Lara's programme to submit to the party.
3. **"Continue without their endorsement."** `[flag: fff_endorsement_declined = true]` `[if: opinion.fff < 0]` `[flag: fff_endorses = solano]` `-> end`
   ↳ > **Kerner Muul:** "I'll tell our conference we didn't reach an agreement."

## announcement

> **Campaign aide:** "The statement commits you to submitting the appropriation. The Senate would still have to pass it. Muul can read the joint statement outside when you give the word."

1. **"Issue the statement."** `[flag: fff_endorsement_announced = true]` `[flag: fff_campaign_appropriation_promised = true]` `[flag: campaign.tapira += 2]`
   ↳ Muul reads the approved statement to the press.
2. **"Hold the statement."** `[flag: fff_endorsement_declined = true]`

## end

-> END
