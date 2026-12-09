---
id: p1-education-briefing
title: The Graduating Class
kind: briefing
location: atiaiaba
token: education
portraits: [kaval]
background: university-hall
chapter: 1
turn: 3
scheduled: true
---

⚙️ Education meeting, held as a visit to the Federal University of Tekoku in Atiaiaba (Lara's weakest region). Overview of the two programmes for the chapter-2 budget (basic schooling vs. universities and research), emigration of graduates, Strawberry, and the link to Ibira's rare earths. Kaval's son is in Veldra. Kaval wants the universities kept and says so against her own preference. Earlier decision answered for: none. The student in the front row is the person this arc returns to; her role-name until the prose pass is "the student from Mognagna". What Lara says to the class is remembered as `grad_student` (asked_stay / come_back / floor_first). Who answers for it: Kaval at her instructions at 2.3 (`term-mandate-education`, which opens on "the children who never got as far as this room" after `floor_first`); the student herself at the school term (`institution-school-term`, 5.2) and if Strawberry moves (`diplomacy-strawberry-terms`, the brain-drain crisis, planned). Compass: "stay" +1 IDEN, "come back" -1 IDEN, "the children first" +1 WELF. The office beat seeds the second round of works honestly: a university and industry hub in Tekoku needs a research programme already running.

## opening

Atiaiaba is the largest city of Tekoku, on the north coast, where the two great rivers reach the sea. The Federal University occupies a former monastery in the old town. The main hall still has the monks' wooden benches.

Helena Kaval meets you at the gate. The porters greet her as "Rector", her old title, and she lets them.

> **Helena Kaval:** "Welcome, Madam President. This is the physics class that graduates this year. Sixty-one students. I asked them privately how many already have a job offer in Veldra or Moreya. Thirty-four said yes."

→ class

## class

The students stand up when you come in. The rector asks a few of them what comes next. One is going home to teach. Another starts on Monday at an engineering firm near the port. A young woman in the front row has an offer from a laboratory in Moreya.

> **Helena Kaval:** "When do you leave?"

> **Physics student:** "July, if the visa comes through. They let me book time on the equipment myself. Here I've had to send my samples away and wait for somebody to tell me what was in them."

The rector asks where she gets her samples. Her grandmother posts them from Mognagna. This gets a laugh from the students. They've all seen the parcels arrive.

> "What will your grandmother do when you go to Moreya?"

The student looks across the aisle at a friend.

> **Physics student:** "She's already asked how much the postage is. I haven't told her yet. We usually open the parcel while I've got her on the phone. She likes to know if she's picked out a good one."

> **Helena Kaval:** "You can still have them sent here, if you like. I'll see that somebody rings her."

> **Physics student:** "You'd better give them a good half hour, Professor."

> **Helena Kaval:** "Would you say a few words to them? Short is fine."

1. **"Stay if you can. I can't promise better salaries yet, but this country needs you."** `[approval +2 @ tekoku]` `[kaval loyalty +1]` `[+1 IDEN]` `[flag: grad_student = asked_stay]`
   ↳ The young woman in the front row puts up her hand. "Can I give the lab here your office number? They need somebody on nights. The rector keeps telling me they can't pay me." Kaval gives her a card and writes a direct number on the back.
2. **"If you go, learn everything you can, and then come back. We'll try to be ready for you."** `[approval +1 @ tekoku]` `[-1 IDEN]` `[kaval loyalty +1]` `[flag: grad_student = come_back]`
   ↳ The young woman in the front row waves Kaval over. "My university account closes when I graduate. If a job comes up, could somebody write to my grandmother? She always knows where I am." Kaval turns over the attendance sheet and takes down the address.
3. **"Some of you will leave. My first duty is to the children who never got as far as this room."** `[+1 WELF]` `[approval -3 @ tekoku]` `[approval +2 @ mognagna]` `[kaval loyalty -1]` `[flag: education_floor_first = true]` `[flag: grad_student = floor_first]`
   ↳ "My sister teaches those children," says the young woman in the front row. "She sent me the fare to come up here for the entrance exam. She'd like to hear what you decide." Somebody at the back starts to clap. The student sits down before anyone joins in.

## office

Afterwards, in her old office, Kaval pulls out the chair on the visitor's side for herself. A student knocks to ask for the rector. For a moment she starts to answer.

> **Helena Kaval:** "In Mognagna and Ibira we have children of ten who have already left school. Pay a teacher to take the empty post and some of those children can go back on Monday. It'll be fifteen years before you meet one in a room like this as the lecturer."

> **Lara Vento:** "What about the girl you gave your card to? Is there anything here she could come back for?"

> **Helena Kaval:** "Well, we could put the money into our universities. A grant for that lab would let us hire some of the students you've just met. We'd see results fairly quickly, mostly here in Tekoku and over in Ibicuí."

> **Helena Kaval:** "The left of your party will want the schools first. Tekoku and the businesses here will want the universities. Once the Senate votes the ceiling, I'll bring you what we can afford."

> **Lara Vento:** "Marne showed me a drawing of a new laboratory. Could she work there?"

> **Helena Kaval:** "I hope so. Tobias has a study for a university and industry hub here in Tekoku. It could go to the second round of works, if a research programme is already running by then. Without one, there would be nobody to put in the building."

→ questions

## questions

1. **"What does Strawberry want from us?"** `[once]` `→ questions`
   ↳ > **Helena Kaval:** "Strawberry is our largest electronics company. Its chief executive, Martin Works, has written to me twice. He wants more engineering graduates, and he wants higher import taxes on foreign phones."
2. **"What does this have to do with the minerals in Ibira?"** `[once]` `→ questions`
   ↳ > **Helena Kaval:** "Tobias will tell you about the rare earths. To mine them without poisoning the rivers, you need engineers and chemists we mostly don't have. Many of them are in that hall, planning to leave."
3. **"Is there a way to do both programmes?"** `[once]` `→ questions`
   ↳ > **Helena Kaval:** "We could put a little into each. If you asked me to choose today, I'd take the universities. We have until July to make that young woman an offer. I wish I could say the children will be all right for another year."
4. **"Thank you, Helena."** `→ son`

## son

She pours two small glasses of a Veldran liqueur from a bottle on the shelf.

> **Helena Kaval:** "Forgive me. It's a habit from this office."

1. **Ask about her family** `[kaval loyalty +1]`
   ↳ > **Helena Kaval:** "My son lives in Veldra. He left two years ago. He works on batteries, which is what Ibira's rare earths are used for. He writes to me on Sundays."
2. **Keep to work**
   ↳ She nods, and you talk about the budget calendar until your car arrives.
3. **Tell her about your mother**
   ↳ You tell her about Celia, who phones instead of writing and refuses to move to the capital. Kaval laughs.
   ↳ > **Helena Kaval:** "She sounds like my mother. Bring her to Tekoku one day."

## close

1. **Leave for the airport** `[flag: seen_education_briefing = true]`

→ END
