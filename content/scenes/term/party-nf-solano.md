---
id: party-nf-solano
title: The Man Who Nearly Won
kind: conditional
location: atiaiaba
token: congress
when: "true"
portraits: [solano, daur, kesht]
background: congress-office
chapter: 3
turn: 2
required: false
---

⚙️ The National Front in person, for the first time (nationalism-identity dossier N1; author addition D3). An unlisted window scene: on the map from 3.2 and still there at 3.3, beside the Strawberry factory in the same city; offered on every route. Edvar Solano leads the Front and lost the runoff to Lara last year (working result 56 to 44). Henrick Daur leads its bench in the Senate and asked for this meeting. Darian Kesht, a member of the Front who serves in her cabinet, carried the invitation and drives up with her. Solano blames the outside (the powers, the Fund, Mondrath); Daur blames the inside (the South, Ibira, the capital); they disagree in front of her and neither corrects the other. Art: the background is a placeholder for the Front's regional office.
⚙️ Earlier decisions answered for, read back by the man she beat: what she told the Federation's ambassador (`pryce_tone`), the Zharani memorandum (`zharan_financing`), the Fund (`fund_tone`), the Archduke's letter (`mondrath_reply`), what she told Lessa in January (`reform_stance`), and the Strawberry answer when the factory was visited first (`strawberry_open`, `strawberry_protected`). The chapter's question is who notices what the money does; the Front notices where it goes when it leaves Tekoku.
⚙️ Decisions and who answers for them. `nf_channel` = tekoku / open / refused (unset: never met). Daur and Mertens at 6.3 (`party-nf-terms`, offered only after tekoku or open); the square in Atiaiaba if the Front mobilizes (`term-nf-rally`, chapter 5: a refusal weighs on its meter); the Treasury sitting at 5.1 (the domestic bond sells to the North after `open`); Solano in the green room and at the forum of 8.2, where he puts the charge recorded here (`rival.solano.charge` = tekoku / sovereignty / order). `nf_course` +1 where Lara gives the Front a national subject to work on. `popularity.nf` +1 on a refusal: he gets his enemy. Compass: working with the Front on sovereignty +1 IDEN; answering the "apologises" charge in public -1 IDEN; the Tekoku-only answer and the plain refusal move nothing. If the scene is never played the Clarion prints Solano's side at 3.3 and the engine writes `nf_meeting_missed` (src/game/course.ts).

## opening

The National Front keeps its regional office on the second floor of a merchant's house in the old centre of Atiaiaba. Darian Kesht has come with you. He is a member of the Front and a minister in your government, and he carried the invitation.

> **Darian Kesht:** "Senator Daur asked for this through me because he did not want to ask through the Vice President. I'll wait outside. It is better if I am not in the room."

⚙️ D10 (review round 2): "He is taller than he looks on a platform" is a physical detail of Solano invented by a writer. It is left exactly as it is, marked for the author and ChatGPT; nothing else about him is invented here.

Edvar Solano opens the door himself. He leads the National Front. Last year he lost the runoff to you. You have not spoken since the handshake at the inauguration. He is taller than he looks on a platform.

> **Edvar Solano:** "Madam President. Henrick is late. The Senate keeps him, or he lets it. We have ten minutes."

→ alone

## alone | Ten Minutes

⚙️ D3, slot 3.2 to 3.3 (Edvar Solano). Before Daur arrives, the two candidates of the last runoff are alone for ten minutes: what losing was like, and why he did not leave politics. He is not bitter and does not pretend it was nothing. He wants to be taken seriously by the one person who knows what that campaign cost. She can ask, keep it formal, or be cold. Personal detail: author and ChatGPT (where he was on the night of the count, who was with him, what he does when he is not working; his answers below are placeholders that state nothing about his private life). Writes `solano_ten_minutes` = asked / formal / cold and `bond.solano` +1 when she asks. Who answers for it: Solano at the families' close (7.2), in the green room (8.2) and on election night. No compass and no ballot effect.

He pours two glasses of water and sits across from you. There is no desk between the chairs.

1. **"Then we'll wait for the Senator."** `[flag: solano_ten_minutes = formal]`
   ↳ > **Edvar Solano:** "As you like."
   ↳ You talk about the road from the airport. He answers politely and does not help the conversation along.
2. **"What was it like? The night of the count."** `[flag: solano_ten_minutes = asked]` `[flag: bond.solano += 1]`
   ↳ > **Edvar Solano:** "Long. You are the first person to ask me who would know what the question means."
   ↳ > **Edvar Solano:** "People told me to leave after it. I counted the forty-four in a hundred instead. They did not vote for me to go home."
   ↳ He asks what winning was like. You find you have an answer, and you give it.
3. **"I expected you to leave politics. Most people would have."** `[flag: solano_ten_minutes = cold]`
   ↳ > **Edvar Solano:** "Most people did not get forty-four in a hundred."
   ↳ He looks at the door until it opens.

## record | The Record

⚙️ Daur arrives and the meeting becomes political. Solano reads Lara's foreign record back to her, one line for each thing she has said or signed; where she has said little, he says so. Daur interrupts with the Front's other line, about the South. Solano does not correct him in front of her. On Mondrath they pull apart: Solano wants the Archduchy kept at a distance; Daur's people say it understands the North. Tone: courteous and competitive. No figures.

Henrick Daur comes in without knocking. He leads the Front's bench in the Senate, a broad man in his sixties who was in politics before the Front had a name. He shakes your hand and sits beside Solano, a little behind him.

> **Edvar Solano:** "I'll say what my party sees, Madam President, and you'll tell me where I am wrong."

> `[if: flag.pryce_tone == 1]` **Edvar Solano:** "You told the Federation's ambassador that his companies would be considered seriously. He has repeated it at two dinners in this city."

> `[if: flag.pryce_tone == 2]` **Edvar Solano:** "You told the Federation's ambassador that Kunasai chooses its own partners. I quoted you in this city. My hall applauded, and did not enjoy it."

> `[if: flag.pryce_tone == 3]` **Edvar Solano:** "You told the Federation's ambassador to make his best offer. That is an auction. I would like to know what is being sold."

> `[if: flag.zharan_financing]` **Edvar Solano:** "There is a memorandum with a Zharani bank for one of your projects. The bank will want something for its patience."

> `[if: flag.fund_tone == 1 || flag.fund_conditions]` **Edvar Solano:** "The Fund's mission left pleased. When a creditor is pleased I read the paper twice."

> `[if: flag.fund_tone == 2]` **Edvar Solano:** "You told the Fund it would be informed, not consulted. On that we would have said the same."

> `[if: flag.mondrath_reply == 2]` **Edvar Solano:** "And you protested the Archduke's fees. Good. Keep him at that distance."

> `[if: flag.mondrath_reply == 1 || flag.mondrath_unanswered]` **Edvar Solano:** "The Archduke raised his fees on our ships and Kunasai let it pass. He will remember how easy it was."

> `[if: !flag.pryce_tone && !flag.fund_tone && !flag.zharan_financing]` **Edvar Solano:** "On the powers you have said very little so far. The North is waiting to hear it, and so am I."

> `[if: compass.IDEN <= -3]` **Edvar Solano:** "The Clarion writes that you apologise for Kunasai when you travel. I do not write its headlines. I do not correct them either."

> **Henrick Daur:** "That is abroad. I'll say the part at home. Tekoku sends more to the capital than it sees again, and what it sends goes south, to states that will never send it back."

> `[if: flag.reform_stance_public && flag.reform_stance == 1]` **Henrick Daur:** "And in January you told Senator Lessa you were open to her Senate. Ibicuí's Senate. We heard that here the same week."

> `[if: flag.strawberry_open]` **Henrick Daur:** "You have just told eleven thousand people in this city that their factory must compete with phones sold below cost. They vote here."

> `[if: flag.strawberry_protected]` **Edvar Solano:** "The tariff for Strawberry was right. I will say so in public, which is not a thing I say often."

> **Henrick Daur:** "The Archduchy at least understands what the North is."

Solano does not answer him. He turns his glass a quarter turn and waits for you.

→ questions

## questions

1. **"What does the Front want from this government?"** `[once]` `→ questions`
   ↳ > **Edvar Solano:** "That it signs nothing abroad that it could not read aloud in Atiaiaba."
   ↳ > **Henrick Daur:** "And that Tekoku keeps what Tekoku earns. Ports, schools, police. Paid here, run here."
2. **"Senator Daur, what do you mean by 'understands'?"** `[once]` `→ questions`
   ↳ > **Henrick Daur:** "That half the families in this city have a grandmother's name from across the Strait. I mean nothing more than that today."
   ↳ > **Edvar Solano:** "Mondrath understands its own interests. I would not lend it ours."
3. **"Why ask through Kesht?"** `[once]` `→ questions`
   ↳ > **Henrick Daur:** "Because Darian tells both of us the truth and neither of us enjoys it."
4. **"You'll have my answer."** `→ answer`

## answer | Your Answer

⚙️ Where the government stands toward the Front. Four answers; the last is shown only to a president the Clarion already calls apologetic. The Tekoku-only answer is the cautious one: it commits her to a subject, not to the party. Working together on sovereignty makes the Front a possible partner and costs Livia's trust; if Lara has deferred to a power before today, Solano keeps that for the forum. A refusal gives him the opponent he campaigns best against.

1. **"Tekoku's ports and services: there we can work together. Nothing wider than that."** `[flag: nf_channel = tekoku]` `[flag: nf_course += 1]` `[flag: rival.solano.charge = tekoku]`
   ↳ > **Henrick Daur:** "Then send someone who can sign for a port."
   ↳ > **Edvar Solano:** "It is a narrow door. I will tell the North that it is open and how wide."
2. **"On sovereignty we want the same thing. Where we do, we work together."** `[flag: nf_channel = open]` `[flag: nf_course += 1]` `[nf opinion +1]` `[livia loyalty -1]` `[+1 IDEN]` `[if: flag.pryce_tone == 1 || flag.fund_tone == 1 || flag.fund_conditions || flag.zharan_financing]` `[flag: rival.solano.charge = sovereignty]`
   ↳ > **Edvar Solano:** "Then the next paper a foreign bank puts in front of you, I would like to hear of it before the Clarion does."
   ↳ > **Henrick Daur:** "Your Chief of Staff will not like this meeting."
3. **"I'll be plain. I will oppose the Front in every state, this one included."** `[flag: nf_channel = refused]` `[nf capacity_rv +4]` `[flag: rival.solano.charge = refused]` `[nf opinion -1]` `[approval +1 @ ibicui]`
   ↳ > **Edvar Solano:** "Thank you. I campaign better against someone who says it to my face."
   ↳ Daur is already standing.
4. **"I'll answer the Clarion's charge myself, in public, today. Then I'll oppose you in every state."** `[show if: compass.IDEN <= -3]` `[flag: nf_channel = refused]` `[flag: nf_public_rebuttal = true]` `[nf capacity_rv +4]` `[flag: rival.solano.charge = refused]` `[nf opinion -1]` `[approval +1 @ ibicui]` `[-1 IDEN]`
   ↳ > **Edvar Solano:** "The square is yours. It is a public square. I will listen from the back."
   ↳ You say it on the steps of the university an hour later. The Clarion prints every word and adds its own.

## close

Kesht is waiting by the car. He does not ask how it went.

> `[if: flag.nf_channel == 'refused']` **Darian Kesht:** "Henrick will be relieved. Edvar will be busy. I'll go on telling both of them the truth."

> `[if: flag.nf_channel != 'refused']` **Darian Kesht:** "Henrick asked for the meeting. Edvar decided how it would go. I thought you should know which of them you answered."

1. **Drive to the airport**

→ END
