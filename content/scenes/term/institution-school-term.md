---
id: institution-school-term
title: The New Term at the School
kind: briefing
location: mognagna-sertao
required: true
background: sertao-town
portraits: [kaval, independent_education, celebrity_communications]
openingCast: [kaval]
chapter: 5
turn: 2
---

⚙️ The new school term (education dossier `institution-school-term`; review round 2 B21, B22, T9). It plays on every route and is the required matter of 5.2 (revision, December 2026: the turn's former required stop, Fontes's revised estimate, moved into the Treasury sitting of 5.1). Funded face: the approved text, with one line about the physics student of 1.3 (`grad_student`), whom the 1.3 note promised here. On every face a student who was asked to stay is still in Atiaiaba at this date (3 December: the cut face used to send her to Moreya, against Kaval's line at `diplomacy-strawberry-terms` and the epilogue); whether she leaves is decided later, with Strawberry. Cut face (the Education total was cut; revision, December 2026: no longer for a government that merely funded no programme, which made her departure likely on any quiet term; she resigns over an act, not over an inherited total): Helena Kaval brings the list of posts nobody will fill and a resignation letter she has written and not sent (`kaval_letter = held`). She wants her teachers, not a scene; she shows the letter so that it is known to exist. Lara can promise to restore a minimum at the next allocation (`education_restore_promise`) or keep the budget as it is. Who answers later: `term-late-services` (7.2), where Kaval sends the letter unless the promise was made and the Education total stands at regular or above.

⚙️ Lived, not reported (author, 2 December 2026, night; education dossier, "the schools in the poor south show their worth only as a teacher's line"). The same required stop, the same two faces, the same options and flags; the meeting is no longer two sheets on a desk in the capital. Helena Kaval has brought Lara to a municipal school in the sertão of Mognagna on the first morning of the term, and the vacancy list is the room they are standing in. Functional skeleton: plain working text for ChatGPT and the author. Art: `sertao-town` is a placeholder for the school yard.
⚙️ Three rooms by what the green cases did. Basic schooling funded (`initiative.basic_education`): a first-year teacher is at the blackboard on her first day, and the prose should bring out how ordinary that looks. Nothing funded and nothing cut: the room is full and has no teacher; a pupil's mother keeps the class with a reading book until someone is sent, and where the Tabernacle has grown (`tabernacle_reach >= 2`, the counter behind the vigil) the afternoon lesson is given in its hall across the road. The Education total cut (`budget.education == 'cut'`, the `cut` beat): the classroom is locked and the children are in the yard; Kaval shows her letter at the door. No new option: the decisions are the ones the scene already had, asked where their result can be seen.

## opening

`[if: flag.budget.education == 'cut']` `→ cut`

On the first morning of term, children cross the yard to find their rooms. Helena Kaval has asked you to come to the school, an hour from the nearest paved road, to look at the district's figures with her.

> **Helena Kaval:** "I brought the attendance and the vacancies. Come and see who's taking the class this morning."

⚙️ The speech of 1.3 answered (education specialist, 3 December): a president who told the physics class in Atiaiaba that her first duty was "to the children who never got as far as this room" (`education_floor_first`) is standing among those children here. One line from Kaval, by what the green cases did for them; the cut room has its own. Kaval disliked the sentence when it was said and does not soften it now.

> `[if: flag.education_floor_first && flag.initiative.basic_education]` **Helena Kaval:** "In your first month you told a physics class that your first duty was to the children who never got as far as that room. I wish you could have seen this room last year. They've finally sent us a teacher."

> `[if: flag.education_floor_first && !flag.initiative.basic_education]` **Helena Kaval:** "In your first month you told a physics class that your first duty was to the children who never got as far as that room. Look who's standing at the board today. I still haven't found them a teacher."

`[if: flag.initiative.basic_education]` `[flag: school_visit_teacher = true]` In the second room a young woman is writing the date on the blackboard. Thirty children are sitting down. Some of them have not sat at a desk before and are looking at how the others do it.

> `[if: flag.initiative.basic_education]` **Teacher:** "I finished my training in December, Madam President. I asked for a school near my mother's. They sent me four hundred kilometres from it, and paid the bus. I'm told the last teacher in this room left six years ago."

`[if: !flag.initiative.basic_education]` In the second room thirty children are sitting at their desks. A woman in a market apron stands at the blackboard with a reading book. She is the mother of two of them.

> `[if: !flag.initiative.basic_education]` **Woman at the blackboard:** "I read to them until eleven and then I go to my stall. I can read. I can't teach them sums past the times tables. I've told the district that every year."

> `[if: !flag.initiative.basic_education && flag.tabernacle_reach >= 2]` **Woman at the blackboard:** "In the afternoon most of them go to the hall across the road. The pastor's wife gives a lesson there, and a plate. I don't mind it. Somebody has to have them."

A girl in the front row has brought last year's exercise book. She holds it out, open at a page of sums. Someone has worked the first three with her. The rest are in the same small hand, right down to the bottom margin.

> **Girl:** "Do I start another book? There's still paper in this one."

> `[if: flag.initiative.basic_education]` **Teacher:** "Keep that one. Show me how you did the fourth."

`[if: flag.initiative.basic_education]` The girl brings her chair round to the teacher's side of the desk. Halfway through explaining, she rubs out a figure with her thumb. The teacher gives her an eraser and waits while she works it again.

> `[if: !flag.initiative.basic_education]` **Woman at the blackboard:** "Save me that page. My eldest is at the school up the road. He can have a look at it when he comes for his lunch."

`[if: !flag.initiative.basic_education]` The girl folds down the corner and puts the book on the woman's basket. There are two others there already.

Kaval takes the district return to an empty desk at the back. Beside it is the oldest class's register from last term. The Friday column on its last page is blank.

> **Lara Vento:** "Were they all away that day?"

> **Helena Kaval:** "That's what I asked the district."

`[flag: met.independent_education = true]` The district schools officer, Marta Leal, pulls up a pupil's chair. She holds the register open with the flat of her hand. `[room: independent_education]`

> **Marta Leal:** "On the last Friday of term the teacher was away. The head sent the class home. When the teacher came in to hand over the register, he found the whole class marked present."

She tips the page towards the window. You can see where the pencil ticks were rubbed out.

> **Marta Leal:** "On the vacancy sheet, a date in ink means I've spoken to the teacher and she can be here that morning. In pencil means I'm still asking. If you're sending dates home, please copy the ink."

Kaval takes the pencil from behind her ear and underlines the heading on her own copy.

> `[if: flag.grad_student == 'asked_stay' && flag.initiative.higher_ed]` **Helena Kaval:** "The physics student you asked to stay has a supervisor now. She takes the first-year section on Thursdays."

> `[if: flag.grad_student == 'asked_stay' && !flag.initiative.higher_ed]` **Helena Kaval:** "The physics student you asked to stay is still here, on a grant that ends in June. She has stopped asking me what comes after it."

> `[if: flag.grad_student == 'come_back']` **Helena Kaval:** "The physics student you told to go and come back writes to me from Moreya. She asks whether there is anything yet to come back to."

> `[if: flag.initiative.basic_education]` **Helena Kaval:** "The districts know there's funding. I still need the name of the person who will be in each room on the first day."

> `[if: flag.initiative.higher_ed]` **Helena Kaval:** "The university can plan its next intake. I'm asking the departments which supervisors can take students and when."

1. **"Ask the districts for a costed staffing schedule."** `[show if: flag.initiative.basic_education]` `[flag: school_term_followup = staffing]`
   ↳ Kaval marks two columns for the district offices to fill in, one for vacancies and one for appointments already confirmed.
   ↳ > **Marta Leal:** "May I put in a third? People here who are finishing their training. If we can get two through their finals, I can put a pair in the hill schools. Nobody lasts a winter up there alone."
2. **"Find out which research placements have a supervisor."** `[show if: flag.initiative.higher_ed]` `[flag: school_term_followup = supervisors]`
   ↳ > **Helena Kaval:** "I'll ask the university to separate places it can offer from places still on the request."
3. **"Report the confirmed dates through the schools."** `[flag: school_term_followup = dates]`
   ↳ > **Marta Leal:** "I'll ring one of the mothers before she leaves work. I told her we might have a teacher by next week. She needs to tell the woman who looks after her son whether to keep his place."
4. **"Marta, check the other registers. Give the families a way to correct them."** `[flag: school_term_followup = registers]`
   ↳ > **Marta Leal:** "Can they bring the books to me on market day? Half the district comes in on the bus that morning."
   ↳ > **Lara Vento:** "Where will they find you?"
   ↳ > **Marta Leal:** "At the scales. My husband weighs the sacks. I'll take the other end of his table."
5. **"Marta, price the vacancies anyway. Start with the hill schools."** `[show if: !flag.initiative.basic_education]` `[flag: school_term_followup = staffing]`
   ↳ > **Marta Leal:** "I'll send you the bus fare as well. We pay it every morning that those two schools stay shut. I'll find out how many of our own trainees are sitting their finals."

→ after-class

## cut | The Unsent Letter

On the first morning of term, children cross the yard to find their rooms. Helena Kaval has asked you to come to the school, an hour from the nearest paved road, to look at the district's figures with her.

Two of the rooms have classes in them. The door of the third is locked. Its children are in the yard, in clean shirts, waiting to be told where to go.

> **Caretaker:** "I have the key, Madam President. I was told not to open a room without a teacher in it. The older ones I can send home. The small ones walked an hour, and I can't send them back alone."

A boy at the door has his little sister by the hand. When the caretaker puts the key in the lock, he lets go of her.

> **Boy:** "Can I go to my class now?"

The caretaker takes the key out and asks at the nearest classroom. A teacher makes space for the girl at the end of a bench. Her brother waits until she has put her bag down, then runs to his own room across the yard. There are still children by the locked door.

Kaval helps the caretaker bring a desk out into the shade. He starts taking down the names of the children who need somebody to walk home with them. She waits until he has finished before she gets the envelope out of her bag.

`[flag: kaval_letter = held]` Kaval lays down one sheet: the posts that will stand empty this term, by district. Beside it she puts an envelope. It is addressed to you and it is not sealed.

> **Helena Kaval:** "These are the rooms with no teacher in them when the term opens. And this is a letter I wrote in March and have not sent. I am showing it to you so that you know it exists."

> `[if: flag.education_floor_first]` **Helena Kaval:** "In your first month you told a physics class that your first duty was to the children who never got as far as that room. I've been thinking about that ever since we got here. Those little ones are still waiting outside."

> `[if: flag.grad_student == 'asked_stay']` **Helena Kaval:** "The physics student you asked to stay is still in Atiaiaba. Her grant was not renewed. She marks first-year papers for the department and has not told me she is leaving."

> `[if: flag.grad_student == 'come_back']` **Helena Kaval:** "The physics student you told to go and come back is in Moreya. She has not asked me about coming back."

> **Helena Kaval:** "The districts keep ringing me, Lara. How many teachers can I promise them next time? I need to give them a figure they can count on."

1. **"Restore a minimum at the next allocation. You have my word."** `[flag: education_restore_promise = true]` `[flag: school_term_followup = none]` `[kaval loyalty +1]`
   ↳ > **Helena Kaval:** "Then the letter goes back in my bag. I will read the next allocation myself."
2. **"Keep the budget as it is."** `[flag: school_term_followup = none]` `[kaval loyalty -1]`
   ↳ She squares the sheet against the edge of the desk and puts the envelope back in her bag, unsealed.

→ after-class

## after-class

`[if: !flag.met.celebrity_communications]` `→ END`

→ night-school

## night-school | The Thursday Hour

On the way out you pass a row of adults waiting at the school gate. Nara Luzia is sitting on the wall beside them, eating a pear. `[room: celebrity_communications]`

> **Lara Vento:** "Have I kept you out of your classroom?"

> **Nara Luzia:** "Only since half past. I've had time for lunch."

> `[if: flag.nara_meeting == 'schools']` **Helena Kaval:** "Her aunt rang me eleven times. The eleventh was to tell me I had the job."

> `[if: flag.nara_meeting == 'photo']` **Nara Luzia:** "The girl who took our picture does the sound now. She earns more on a Thursday than I did on my first tour."

> `[if: flag.nara_meeting == 'listener']` **Nara Luzia:** "Did you ever tune in? We had a caller called Lara who couldn't get her kitchen radio to stop whistling."

Nara holds out a sheet of paper. One column has a verse of a song in it. The next has an application for a place at the agricultural college.

> **Nara Luzia:** "He filled in the whole thing last night. I've had that song out eleven years. First time anyone's sent me the second page."

> `[if: flag.mognagna_festival_grant == 'school']` **Nara Luzia:** "The rehearsal room you paid for is quiet enough to record in. We've had six towns ask for a copy."

> **Helena Kaval:** "The station will carry the hour up the valley. I've costed the evening shift across Mognagna. A billion for teachers, materials and the last bus home. We can start here in September."

> `[if: flag.kaval_letter]` **Helena Kaval:** "I still have to tell those same teachers which of their day jobs will be here in September."

> **Nara Luzia:** "Or I'll take a sponsor. They'll want the opening minute and my face on a packet of coffee. I can live with that."

1. **"Keep the Thursday hour local. The day classes come first."** `[flag: radio_classes = local]` `→ END`
   ↳ > **Nara Luzia:** "Fair enough. Will you sign his form as a witness? His father's next door looking for somebody with a pen."
2. **"Pay the teachers. Put the next valley on the timetable."** `[cost: 1 FC]` `[flag: radio_classes = teachers]` `[education +2 @ mognagna]` `→ END`
   ↳ > **Helena Kaval:** "Evenings until the end of the year. I'll put the vacancies up in the staff room."
   ↳ > **Nara Luzia:** "I'll tell the station. Can you tell my aunt? She'd like to be able to tell people the President asked her to come out of retirement."
3. **"Take the coffee money. Keep the lessons free."** `[flag: radio_classes = sponsor]` `[education +1 @ mognagna]` `→ END`
   ↳ > **Nara Luzia:** "I'll get the first cheque before I do the photograph. Last time they paid me in coffee."
