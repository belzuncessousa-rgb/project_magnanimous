---
id: institution-songbook
title: "The Second Verse"
kind: briefing
location: capital
required: false
when: "chapter == 7 && turn >= 2 && !flag.tekoku_external_jurisdiction && (flag.mognagna_festival_grant == 'school' || flag.tekoku_heritage_delivered || flag.nf_pact == 'curriculum' || flag.nf_public_rebuttal)"
background: president-office
portraits: [mertens]
---

## opening

The first time the children sing the second verse, the little boy on the end comes in early. The second time he gets it right. The producer runs the tape back to the first take.

> **Radio producer:** "Listen to the woman behind him."

The woman sings four words, very softly, to get him started. You recognise the tune, but the boy sings different words.

> **Radio producer:** "That's his grandmother. She learned it in Mognagna. The school has the version they printed in Tekoku. We've had letters about which one we're allowed to put on the national programme."

`[if: flag.tekoku_heritage_delivered == 'museum']` The librarian has sent two readers from the school collection. The earlier one has the grandmother's words in the margin, in a child's handwriting.

`[if: flag.tekoku_heritage_delivered == 'festival']` The producer has a recording of the closing choir from the festival in Tekoku. They sing the school version, with an extra verse the boy has never heard.

> `[if: flag.mognagna_festival_grant == 'school']` **Radio producer:** "The stage in Mognagna is ready. We can run the first class there on the day we record. The teachers want to know if they can use the children's own songs."

> **Caio Mertens:** "Daur wants the printed version at the start of every school broadcast. He sent the station a letter about our Veldran inheritance. The station sent it straight here."

> `[if: nation.culture >= 45]` **Radio producer:** "I can get the regional stations to trade an hour a week. We tried it last month. By Thursday we had enough material for the whole winter."

1. **"Let the producer choose. The ministry can send the schools both texts."** `[flag: songbook = editors]`
   ↳ The producer marks the first take. She asks for the grandmother's name for the credits.
2. **"Use the printed verse for the opening. The rest of the hour is theirs."** `[flag: songbook = printed]` `[nf opinion +1]` `[+1 IDEN]`
   ↳ > **Radio producer:** "I'll tell him he's opening the programme. Do you think his grandmother would sing the last verse for us?"
3. **"Put both voices on the air. Let a different state open for Kunasai every week."** `[show if: nation.culture >= 45]` `[flag: songbook = exchange]` `[nf capacity_rv -2]` `[flag: nf_course += 1]` `[+1 IDEN]` `[approval_rv +1 @ mognagna, tekoku]`
   ↳ > **Caio Mertens:** "Daur's booked himself on the wireless tomorrow to ask why nobody in the capital has any pride in this country. I'd like to be there when they play him that."
4. **"Only the official text on school broadcasts. Send the rule to every station."** `[show if: flag.nf_pact == 'curriculum' && flag.curriculum_answer != 'withdrawn' && flag.syllabus_answer != 'withdrawn']` `[flag: songbook = rule]` `[flag: nf_course -= 1]` `[nf opinion_rv +1]` `[ca opinion -1]` `[approval_rv -1 @ mognagna, ibira]` `[+1 IDEN]` `[+1 STRUCT]`
   ↳ The producer winds the tape forward to the second take. She writes the time in the margin and puts a line through the grandmother's name.

→ close

## close

`[if: flag.mognagna_festival_grant == 'school']` The producer takes the name of the teacher who has the key to the stage. The first class will meet on Saturday.

→ END
