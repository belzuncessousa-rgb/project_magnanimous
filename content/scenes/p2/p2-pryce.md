---
id: p2-pryce
title: The Arennian Ambassador
kind: conditional
location: capital
token: foreign
portraits: [pryce, aroun]
background: president-office
chapter: 3
turn: 1
scheduled: true
---

## opening

Celeste Aroun joins you to receive Lionel Pryce, the Arennian Federation's ambassador. He has been posted in New Veldrania for five years and speaks fluent Kunasaian. The ambassador is silver-haired and carries a large book in both hands. He hands it to you after the introductions. Inside are photographs of the Federation's national parks.

> **Lionel Pryce:** "Madam President, thank you for your time. President Ashby sends his warm regards. He followed your election closely. We all did."

Pryce takes the chair Aroun has set out for him.

> **Lionel Pryce:** "Minister Aroun said I could have half an hour. I'd like to start with the debt review."

> `[if: flag.fund_tone == 1]` **Lionel Pryce:** "Mr. Royce reported that you intend to present a plan for repayment. Our director would welcome a chance to read it before the vote."

> `[if: flag.fund_tone == 2]` **Lionel Pryce:** "Mr. Royce told us you would settle your priorities first and inform the Fund. I hope you'll leave time for the board to discuss your plan while it can still be changed."

> `[if: flag.fund_tone == 3]` **Lionel Pryce:** "I understand you asked Mr. Royce for a longer schedule without new conditions. The schedule is something we could discuss with the director. The conditions will take more work."

> **Lionel Pryce:** "The Federation has a voice on the board. We'd like to use it in your favour."

> **Celeste Aroun:** "We'll want to hear what that means for the schedule, Ambassador. You also mentioned Ibira when you asked to see the president."

> **Lionel Pryce:** "There are buyers in the Federation who have been watching those deposits for years. We'd hate to see them go to the wrong partners."

> `[if: flag.great_project == 1 && flag.contractor == 1]` **Lionel Pryce:** "I understand you've chosen the firms from Tapira. They may still need help processing the ore. We have companies that would take their call."

> `[if: flag.great_project == 1 && flag.contractor == 2]` **Lionel Pryce:** "Choosing Halvard Minerals has gone down well at home. Their engineers will want to make sure you have buyers by the time you start loading ore."

> `[if: flag.great_project == 1 && flag.contractor == 3]` **Lionel Pryce:** "I understand the Zharani partner has offered to build the road as well as the port. Our buyers will want to know which ships can load there once it's built."

> **Lionel Pryce:** "If the Zharani envoy offers you credit, I'd read the part that names the ports and the companies entitled to use them."

→ questions

## questions

1. **"What does 'in our favour' mean, at the Fund?"** `[once]` `→ questions`
   ↳ > **Lionel Pryce:** "Our director can argue for longer schedules and fewer conditions. He still has to persuade the other directors."
2. **"Who are the 'wrong partners' in Ibira?"** `[once]` `→ questions`
   ↳ > **Lionel Pryce:** "My government is concerned about what happens when the same lender builds the port and buys the ore. Arennian firms can do the technical work and have customers ready. We'd like those firms to have the first chance at the business that's still open."
   ↳ `[if: flag.great_project == 1]` > **Lionel Pryce:** "Now that you've chosen the Tauá Hills, I'd like to know what will be open to bids."
3. **"And if Kunasai chooses its partners freely?"** `[once]` `→ questions`
   ↳ > **Lionel Pryce:** "Then of course we respect that. Our Congress is reviewing trade preferences for the whole region this year. I'm sure Kunasai will be treated fairly."
   ↳ > **Celeste Aroun:** "Your Congress reviews them every year, Ambassador."
   ↳ > **Lionel Pryce:** "Indeed it does."
   ↳ `[if: compass.IDEN >= 4]` > **Lionel Pryce:** "My government pays close attention when a president speaks about who should have a say in this part of the world."
4. **"Thank you, Ambassador. Here is our position."** `→ answer`

## answer

1. **"The Federation is an important partner. We'll keep you informed and consider your companies seriously."** `[federation relation +2]` `[zharan relation -1]` `[-1 IDEN]` `[flag: pryce_tone = 1]`
   ↳ > **Lionel Pryce:** "That's all we ask. I'll tell the President."
2. **"Kunasai will choose its partners on its own terms."** `[federation relation -2]` `[+1 IDEN]` `[nf opinion +1]` `[flag: pryce_tone = 2]`
   ↳ > **Lionel Pryce:** "Of course. I'll pass that on exactly."
   ↳ `[if: flag.address_iden == 1]` > **Lionel Pryce:** "Yes. I heard the speech in January."
3. **"We'll talk to everyone. Make us the best offer and you'll have a fair chance."** `[zharan relation +1]` `[aroun loyalty +1]` `[flag: pryce_tone = 3]`
   ↳ > **Lionel Pryce:** "Then I'll ask our people to give you a price. May I tell them who they'll be bidding against?"

## close

Pryce shakes your hand and thanks Aroun for making the appointment. Once he leaves, she picks up the book and opens it to the inscription.

> **Celeste Aroun:** "'To a great friend of the Federation.' It was written before he met you."

1. **Put the book on the shelf** `[flag: seen_pryce = true]`
   ↳ The frontispiece shows a footbridge over a wide river. The ambassador has signed his name below the inscription.

→ END
