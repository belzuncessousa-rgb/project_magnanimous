---
id: party-fff-endorsement
title: "The Endorsement"
kind: briefing
location: capital
required: false
when: "(flag.fff_negotiating_relationship || flag.coalition_offer.fff == 'accepted' || flag.pulpit_tour || flag.muul_bridge || flag.faith_table == 'direct' || flag.faith_table == 'municipal') && flag.campaign_active && !flag.withdrawn && !flag.campaign_stopped && seats.fff > 0 && flag.cabinet_deal.fff != 'none'"
background: president-office
portraits: [muul, durres]
openingCast: [muul]
chapter: 8
turn: 2
---

## opening

⚙️ Widened in the skeleton pass: the scene also opens when Lara asked Pastor Muul for his text at the record review (`coalition_offer.fff == 'accepted'`, 7.1), and declining it now has a cost. The Faith and Family Front favours Solano unless Lara allied with it (author, 1 December): a Front that leaves this room without an agreement reads his name from its pulpits (`fff_endorses = 'solano'`, written here on a refusal, and by the engine at 8.3 when no endorsement was settled and no act of alliance stands: src/game/record.ts, `faithAllied`). Muul answers for the centre at 4.2 and for the call at 7.1.
⚙️ Review round 2 (author's decision D4; religion review, change 1; B65, B24). An alliance with Faith and Family is an act, not an opinion level: the scene also opens for the president who took Pastor Baal's pulpit tour at 6.2 (`pulpit_tour`) or kept a door open to Muul at the vigil (`muul_bridge`). On the tour path Elom Durres is in the room, as Baal's scene promised. Kaval's voluntary hour (`curriculum_answer == 'voluntary'`) is a promise half kept: Muul says so, and it is why the terms are still asked. Asking them to endorse the published programme is not an act: unless one already stands, the pastors read Solano's name at 8.3. Player-facing lines say "Faith and Family", never "the Front" alone.

⚙️ Nominee (author, 2 December 2026: "Lara should be able to ask who they are"; the author and ChatGPT decide who it is). The last page asks for an appropriation and for a register of meals; the register has a keeper. If Lara asks, the conference names a national coordinator with a desk in the Health ministry: slot `nominee_fff_centres` (PLACEHOLDER). `asked.nominee_fff_centres`; `nominee.fff_centres` = accepted (the statement is issued as written) / other_name (issued, the coordinator chosen by the ministry: one point of Faith and Family's opinion) / refused (after asking, no agreement). A post for the next term: nothing changes in this one. Reader: the epilogue.

Muul asks where the campaign staff will speak to the press. Then he asks for a smaller room to go over the statement. He keeps the press copy inside his folder.

> **Kerner Muul:** "I've got the wording our conference authorised. Read the last page before I give anyone outside a copy."

`[if: flag.pulpit_tour]` Elom Durres has come with him. He stands by the door with the programme of the tour under his arm. `[room: durres]`

> `[if: flag.pulpit_tour]` **Elom Durres:** "Eleven churches, Madam President. I brought the programme with the dates on it. The people who put chairs out at each stop wanted the conference to have a copy."

> `[if: flag.muul_bridge && flag.vigil_response == 'muul']` **Kerner Muul:** "You let me in on the night of the vigil, when you could have sent a policeman. My bench has not forgotten which of us you asked for."

⚙️ The year's count at Sugar Bay (`party-faith-count`, 7.2; author, 2 December 2026, night): what Lara signed in the room where both churches sat (`faith_table`) is the first thing Muul answers for. One line, by outcome; unset says nothing.

> `[if: flag.faith_table == 'common']` **Kerner Muul:** "The hall by the bus station in Sugar Bay has two names over its door now, the Archbishop's and mine. Half my bench came to see it open. That half sent me here."

> `[if: flag.faith_table == 'tabernacle']` **Kerner Muul:** "Since the count at Sugar Bay our halls carry the municipal meals in the south. Several delegates told me they'd seen you sign the book. That made the first part of this agreement quite easy."

> `[if: flag.faith_table == 'parish']` **Kerner Muul:** "At the count in Sugar Bay you asked my halls to wait a year behind the parishes. Some of the delegates wanted to make you wait a year for an answer, too. I persuaded them to hear me out."

> `[if: flag.faith_table == 'open']` **Kerner Muul:** "One book for any kitchen that admits whoever comes. You signed that at Sugar Bay. It is what my bench asked for before Pastor Baal asked for more."


> **Lara Vento:** "Are there conditions in the statement?"

> **Kerner Muul:** "The conference can endorse you this afternoon if we agree to what's on the last page. The Senate still has its own vote on the money."

⚙️ One line added by the education writer (review round 2 B24; nothing else in this scene was touched): when Kaval's compromise stands (`curriculum_answer == 'voluntary'`), Muul says how the conference counts it, as half a promise. It moves nothing here; the terms themselves belong to the endorsement rules.

> `[if: flag.curriculum_answer == 'voluntary']` **Kerner Muul:** "The conference counts the family hour as half a promise kept. The school lends a room after class and families decide whether to come. Our proposal for the meal centres is on its own page."

> **Kerner Muul:** "We want you to put a two-unit appropriation for municipal meal centres before the Senate. Any centre that admits whoever comes and files a monthly count could apply. Today's statement promises to submit the bill."

Muul points to the last line before the signatures. It proposes Joana Reis to keep the national register if the Senate votes the money.

`[if: done.party-fff-centre]` You recognise the name. She was the woman who checked the calendar before she let Muul borrow the room. At three she had promised it to the children.

→ offer

## offer

> `[if: flag.faith_table == 'direct']` **Kerner Muul:** "The cooks already take their claims to the clerk. I tried to tell the conference what the chapel got and had to ring the cook myself. You can ask her on the record if you like."

> `[if: flag.faith_table == 'municipal']` **Kerner Muul:** "You paid for the second sitting at the town hall. My people still take supper out of the chapel. I can speak for my bench here. You'll have to ask the cooks what they make of your government."

1. **"Accept the endorsement on the written terms."** `-> announcement`
2. **"Ask them to endorse the published programme."** `[flag: fff_endorsement_counteroffer = true]` `-> end`
   ↳ Muul puts your published programme on top of the draft and takes both back to the conference. The copy for the press stays in his folder.
3. **"Continue without their endorsement."** `[flag: fff_endorsement_declined = true]` `[flag: fff_endorses = solano]` `[if: flag.asked.nominee_fff_centres]` `[flag: nominee.fff_centres = refused]` `-> end`
   ↳ > **Kerner Muul:** "I'll tell our conference we didn't reach an agreement."
4. **"Why does the conference want Joana for the post?"** `[once]` `[flag: asked.nominee_fff_centres = true]` `-> offer`
   ↳ > `[if: !flag.meal_receipt || flag.meal_receipt == 'council']` **Kerner Muul:** "Joana Reis runs the lunch register at our community centre. She asked the council how to count a plate someone takes home. Three kitchens gave her three answers."
   ↳ > `[if: flag.meal_receipt == 'return']` **Kerner Muul:** "Joana Reis keeps our lunch register. She tried the return slip you agreed at Sugar Bay. On the third day a man sent his back with a shopping list. Half the people on his floor wanted a dinner."
   ↳ > `[if: flag.meal_receipt == 'runner']` **Kerner Muul:** "Joana Reis keeps our lunch register. Since the carriers started signing, she knows whose hands the plates go into. Last week she got a driver to take a meal upstairs to a woman none of us had seen since Christmas."
   ↳ He has brought the sample page she drew up. In the margin she has written, *Count it when it leaves the kitchen. Put a mark beside it so you can see who still needs the meal brought round.*
   ↳ > **Kerner Muul:** "She'd visit the centres and sign the count for the ministry. She asked for the travelling expenses in writing. Her husband needs the van on Tuesdays, so she gave us the bus fare for those visits."
   ↳ > **Campaign aide:** "Her own kitchen would send her a return every month. Who signs off on that one?"
   ↳ > **Kerner Muul:** "I take her kitchen's count to the town clerk now. He can check it while the other returns go to her. I'll put that in the statement if you want it there."
   ↳ He waits with the cap off his pen.

5. **Invite the cooks to give their accounts and decline a party endorsement.** `[show if: flag.faith_table == 'direct' || flag.faith_table == 'municipal']` `[flag: fff_meals_separate = true]` `[flag: fff_endorsement_declined = true]` `[flag: fff_endorses = solano]` `[if: flag.asked.nominee_fff_centres]` `[flag: nominee.fff_centres = refused]` `→ end`
   ↳ > **Kerner Muul:** "All right. I'll go back to the conference on my own. Ask Alzira yourself. If the invitation comes on our paper she'll think we've told her what to say."
   ↳ Downstairs you invite the kitchens to put their own accounts on the public record. A reporter asks which party the chapel cook supports. “You can ask him,” you say.

## announcement

> **Campaign aide:** "Muul can read the endorsement downstairs when you give the word. The centres can apply once the Senate passes the appropriation and the ministry opens the list."

1. **"Issue the statement."** `[flag: fff_endorsement_announced = true]` `[flag: fff_campaign_appropriation_promised = true]` `[approval +3 @ tapira]` `[flag: nominee.fff_centres = accepted]`
   ↳ Muul reads the statement to the press. When a reporter asks when the money will arrive, he folds his copy. "We have a sponsor for the bill. Ask me again after the vote."
2. **"Hold the statement."** `[flag: fff_endorsement_declined = true]` `[if: flag.asked.nominee_fff_centres]` `[flag: nominee.fff_centres = refused]`
   ↳ Muul gives the campaign aide his press copy. The aide takes it off the lectern.
3. **"Issue it. The coordinator is appointed by the ministry, by competition."** `[show if: flag.asked.nominee_fff_centres]` `[flag: fff_endorsement_announced = true]` `[flag: fff_campaign_appropriation_promised = true]` `[approval +3 @ tapira]` `[flag: nominee.fff_centres = other_name]` `[fff opinion -1]`
   ↳ > **Kerner Muul:** "I'll tell the conference the funding request still stands. Joana can apply when the ministry advertises the job."
   ↳ Muul strikes one line from the last page, initials it, and reads the statement to the press.

## end

-> END
