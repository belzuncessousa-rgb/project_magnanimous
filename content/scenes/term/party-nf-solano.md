---
id: party-nf-solano
title: The Man Who Nearly Won
kind: conditional
location: atiaiaba
token: congress
when: "true"
portraits: [solano, daur, kesht]
openingCast: [kesht]
background: congress-office
chapter: 3
turn: 2
required: false
---

## opening

The National Front keeps its regional office on the second floor of a merchant's house in the old centre of Atiaiaba. Darian Kesht, your Intelligence minister and a member of the Front, walks up the stairs with you. He stops at the landing.

> **Darian Kesht:** "Senator Daur sent the invitation through me. He preferred it that way to going through the Vice President's office. I'll wait downstairs."

Edvar Solano opens the door himself. The leader of the Front is taller than he looks on a platform. You last spoke when you shook hands at the inauguration, after you defeated him in the runoff. He has taken off his jacket and goes back to hang it over the chair when you come in. `[room: reset solano]`

> **Edvar Solano:** "Madam President. Henrick just rang from the Senate. He says he'll be here in ten minutes. Can I get you some water?"

→ alone

## alone | Ten Minutes

He pours two glasses of water and sits across from you. There is no desk between the chairs.

1. **"Then we'll wait for the Senator."** `[flag: solano_ten_minutes = formal]`
   ↳ > **Edvar Solano:** "As you like."
   ↳ You ask him how long the roadworks have been going on. He says they started before the election. His driver has been trying a different route each morning.
2. **"What was it like? The night of the count."** `[flag: solano_ten_minutes = asked]` `[flag: bond.solano += 1]`
   ↳ > **Edvar Solano:** "I was in a room behind the hall. Somebody from home sent a message asking whether to wait up. I said to go to bed. Then I sat there another hour because there were still people out front."
   ↳ He takes a sip of water.
   ↳ > **Edvar Solano:** "One of my aides put the final count on a piece of paper. Forty-four in a hundred. I kept it in my pocket when I went downstairs. By Monday the constituency office was taking calls again. I went in to see who'd left their number."
   ↳ > **Edvar Solano:** "Were your people still there when you came off the stage?"
   ↳ > **Lara Vento:** "They were. I could hear them from the stairs. Someone had to ask them to clear the way so we could get down."
3. **"I expected you to leave politics. Most people would have."** `[flag: solano_ten_minutes = cold]`
   ↳ > **Edvar Solano:** "Most people did not get forty-four in a hundred."
   ↳ He takes a folded sheet out of his pocket and flattens it on his knee.
   ↳ > **Edvar Solano:** "My sister asked me on Monday. She'd spent half of Sunday getting our mother to the poll and the other half ringing round for results. I let her finish the question."
   ↳ He puts the sheet away when he hears Daur on the stairs.

## record | The Record

Henrick Daur comes in without knocking. He leads the Front's bench in the Senate, a broad man in his sixties who was in politics before the Front had a name. He shakes your hand and sits beside Solano, a little behind him. `[room: daur]`

> **Edvar Solano:** "I'll say what my party sees, Madam President, and you'll tell me where I am wrong."

> `[if: flag.pryce_tone == 1]` **Edvar Solano:** "Pryce has been telling people in this city that his companies would be considered seriously. They are asking which contracts he has in mind."

> `[if: flag.pryce_tone == 2]` **Edvar Solano:** "The line that reached us was that Kunasai chooses its own partners. I quoted it at a meeting here. Some of our people applauded before I told them whose words they were."

> `[if: flag.pryce_tone == 3]` **Edvar Solano:** "Pryce's people say we've invited them to make an offer. When there's an offer in writing, I'd like to see what they expect for it."

> `[if: flag.zharan_financing]` **Edvar Solano:** "Sadrah's people have talked about a memorandum for one of the works. I'd like to know what the bank will ask for if that turns into a loan."

> `[if: flag.fund_tone == 1 || flag.fund_conditions]` **Edvar Solano:** "The Fund's mission said the Treasury had been helpful. I'm waiting to see which limits they put in writing before the next budget."

> `[if: flag.fund_tone == 2]` **Edvar Solano:** "The Treasury's account was that you'd inform the Fund once you'd decided. I can agree with that."

> `[if: flag.mondrath_reply == 2]` **Edvar Solano:** "Your office protested the new pilotage fee. I'd keep any further talks to what the carriers actually pay."

> `[if: flag.mondrath_reply == 1 || flag.mondrath_unanswered]` **Edvar Solano:** "The Archduke raised the pilotage fee. I haven't seen a protest from our government. I'd ask for notice before he changes the next rate."

> `[if: !flag.pryce_tone && !flag.fund_tone && !flag.zharan_financing]` **Edvar Solano:** "I've been waiting to hear what you intend to do about the great powers. People here keep asking me, and I haven't much to tell them."

> `[if: compass.IDEN <= -3]` **Edvar Solano:** "The Clarion says you apologise for Kunasai when you travel. People bring me the clipping. I've let the paper speak for itself."

> **Henrick Daur:** "Can we talk about the port while you're here? Our carriers pay into the Treasury every month. Every time the port asks for work on a berth, somebody in the capital tells us to wait behind a project down south."

> `[if: flag.reform_stance_public && flag.reform_stance == 1]` **Henrick Daur:** "And in January you told Senator Lessa you were open to her Senate. Ibicuí's Senate. We heard that here the same week."

> `[if: flag.strawberry_open]` **Henrick Daur:** "Works says eleven thousand people work at Strawberry. Now their factory must compete at the prices they're seeing in the shops. I expect some of them will want to ask you about that."

> `[if: flag.strawberry_protected]` **Edvar Solano:** "I supported the duty on imported phones. I'll say so when the papers ask. Then I'd like to see what Works does with the time it gives him."

> **Henrick Daur:** "And if we're going to talk to Mondrath, I'd send someone from Tekoku to the crossings. The Archduchy at least understands what the North is."

Solano does not answer him. He turns his glass a quarter turn and waits for you.

→ questions

## questions

1. **"What does the Front want from this government?"** `[once]` `→ questions`
   ↳ > **Edvar Solano:** "I'd start with publishing whatever terms a foreign lender asks for before you sign them. People here should be able to see what the government is offering."
   ↳ > **Henrick Daur:** "I want the state to keep enough of what it collects to pay for its ports and schools. Then I'd put the dates for the berth work in the state budget."
2. **"Senator Daur, what do you mean by 'understands'?"** `[once]` `→ questions`
   ↳ > **Henrick Daur:** "People here have cousins and grandparents on the other shore. At the crossings they know the families by name. I'd talk to those offices before I sent another letter to the Archduke."
   ↳ > **Edvar Solano:** "Can we get the carriers an answer about the fees first, Henrick? The Archduke would be quite happy to have us discuss Tekoku every time he sends us a bill."
3. **"Why ask through Kesht?"** `[once]` `→ questions`
   ↳ > **Henrick Daur:** "I knew Darian would bring the invitation to you himself. If I'd sent it to Mertens I'd have spent the week asking his office whose diary it was in."
4. **"You'll have my answer."** `→ answer`

## answer | Your Answer

1. **"Tekoku's ports and services: there we can work together. Nothing wider than that."** `[flag: nf_channel = tekoku]` `[flag: nf_course += 1]` `[flag: rival.solano.charge = tekoku]`
   ↳ > **Henrick Daur:** "I'll send Planning the names of the berths we're asking about. I'd like somebody from your office to come and look at them."
   ↳ > **Edvar Solano:** "When people ask, I'll say we're talking to you about Tekoku's ports and services."
2. **"On sovereignty we want the same thing. Where we do, we work together."** `[flag: nf_channel = open]` `[flag: nf_course += 1]` `[nf opinion +1]` `[livia loyalty -1]` `[+1 IDEN]` `[if: flag.pryce_tone == 1 || flag.fund_tone == 1 || flag.fund_conditions || flag.zharan_financing]` `[flag: rival.solano.charge = sovereignty]`
   ↳ > **Edvar Solano:** "I'll ask Henrick to send you our questions about lending terms. We can start there."
   ↳ > **Henrick Daur:** "I'll send my office number with them. It would help to have somebody to call when your staff have read the paper."
3. **"I'll be plain. I will oppose the Front in every state, this one included."** `[flag: nf_channel = refused]` `[nf capacity_rv +4]` `[flag: rival.solano.charge = refused]` `[nf opinion -1]` `[approval +1 @ ibicui]`
   ↳ > **Edvar Solano:** "You've made your position clear. I'll tell my bench the conversation is over."
   ↳ Daur is already standing.
4. **"I'll answer the Clarion's charge myself, in public, today. Then I'll oppose you in every state."** `[show if: compass.IDEN <= -3]` `[flag: nf_channel = refused]` `[flag: nf_public_rebuttal = true]` `[nf capacity_rv +4]` `[flag: rival.solano.charge = refused]` `[nf opinion -1]` `[approval +1 @ ibicui]` `[-1 IDEN]`
   ↳ > **Edvar Solano:** "Then I'll hear what you say with everybody else."
   ↳ An hour later, you speak on the university steps. A Clarion reporter holds up a recorder from the front row.
   ↳ > **Lara Vento:** "The Clarion says I apologise for Kunasai abroad. I'll discuss terms with any government willing to sit down with us. Kunasai will make its own decisions. And I will oppose the National Front here in Tekoku, as I will in every other state."

## close

Kesht is waiting by the car. He does not ask how it went.

> `[if: flag.nf_channel == 'refused']` **Darian Kesht:** "Daur has already sent word to his office. If they want to send anything back, I'll ask them to use the usual channels."

> `[if: flag.nf_channel != 'refused']` **Darian Kesht:** "If you get a paper from them, look at whose name is on it. Daur writes for the bench. Edvar will want to see what goes out in the party's name."

1. **Drive to the airport**

→ END
