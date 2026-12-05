---
id: personal-celia-farewell
title: Katanaí, in the Rain
kind: personal
location: vila-tamarin
token: personal
required: true
scheduled: true
when: "flag.celia_died"
portraits: [amanda, marco, ivone, solano]
background: tamarin-kitchen
chapter: 6
turn: 3
---

⚙️ Celia's funeral and the afternoon after (personal-arc dossier; merged plan 6.3; draft 2 D and D3). It plays only when Celia has died (`celia_died`: the prepared roll at the start of 6.2, src/game/celia.ts, never for a daughter who went to the hospital or a Health total left standing), and then it takes the place of the kitchen scene of this turn and of Amanda's crossroads, which is folded into its end. The church above Vila Tamarin, then the house. Her father, her sister and brother, Ivone from next door, Marco, Amanda. Grief is shown by people, never by narration of Lara's feelings. Tone: plain, unhurried. Marco is here only as a mourner; his bus question and his platform ask wait for the kitchen at 7.1. Art: placeholder background.
⚙️ Earlier decisions answered for: what the term did to Celia's care, said once by her father without accusation (`budget.health == 'cut'`, the specialist place, the rides, the visits promised at 2.2: `mother_visits_promised`, `celia_visits`); the Friday bread (`celia_neighbours`); the pastor Celia liked (`pastor_photo`, `promised_tabernacle_visit`).
⚙️ The two rivals (section D3; neutral functional beats). Lucas Belzens sends a letter; it mentions his family's physician if she accepted him at 4.2 (`lucas_favour`). Edvar Solano comes in person, stands at the back, and speaks to Lara's father, not to her. Each has one warm or cold answer that moves `bond.lucas` / `bond.solano` (0 to 3; no ballot effect; read by the election-night call and the handover). Personal detail: author and ChatGPT (what Lucas writes beyond the formal sentence; what Solano says to her father, and why he came).
⚙️ Decisions: `funeral` = private / public and who pays (`funeral_shared`, or 3.0 from Lara's own money, `personal_balance`); then Amanda's question, `amanda_status`, with the same values and the same later readers as `personal-amanda-crossroads` (her_call / witness / shield / resigned / estranged, or stayed / moved_on). An open funeral brings sympathy in every state for a while. Who answers later: her father at the Saturday lunch (7.2, `term-late-family`), the Ibicuí stop of the campaign, the epilogue.

## opening

It rains from the morning. The church above Vila Tamarin holds two hundred people and there are more than that on the steps.

Your father stands at the door and shakes every hand. Your sister has your mother's clinic card in her coat pocket and keeps touching it.

> **Ivone:** "She had the window open on Thursday, as she always did. I took the bread up. I'm glad it was me who found her and not a stranger."

> `[if: flag.budget.health == 'cut']` **Father:** "The clinic at the bottom of the hill closed in March. She went to the General by bus after that. I'm not saying it would have changed anything. I'm telling you how she went."

> `[if: flag.budget.health != 'cut' && flag.mother_visits_promised && !(flag.celia_visits >= 2)]` **Father:** "She kept your chair at the table on Sundays. She didn't say anything when it stayed empty. You know how she was."

> `[if: flag.pastor_photo || flag.promised_tabernacle_visit]` Pastor Ezequiel reads the psalm she had marked in her own Bible. He reads it slowly, the way she liked.

> **Marco Prestes:** "The kitchen is shut today. Everybody who eats there is here. I'll come by next week. Not today."

→ funeral

## funeral | The Service

⚙️ Two small decisions her family asks her, not her staff. The press is at the bottom of the hill. The first option of each is the quiet one.

> **Father:** "The newspapers have asked to come up. And your brother has been to the funeral office about the bill. Tell me what you want and I'll say it was my idea."

1. **"Family and neighbours. The press stays at the bottom of the hill."** `[flag: funeral = private]` `→ bill`
   ↳ Your brother walks down in the rain to tell them. They photograph him instead.
2. **"Let them in. She belonged to this hill, and the hill is here."** `[flag: funeral = public]` `[approval +2 @ all]` `→ bill`
   ↳ The photographers stand at the back and keep their hats in their hands.

## bill

`[if: flag.celia_savings == 1]` Your father has brought the envelope from the biscuit tin. The funeral office has counted it towards the bill. Your brother has written the amount still owing underneath.

`[if: flag.celia_savings == 2]` Your brother has an envelope from Marco with the name of the grocer your mother paid. Inside is a card from his family. Everybody in the shop signed it, down to the boy who brings the bread.

> `[if: flag.celia_savings == 3]` **Father:** "Ivone wanted to collect the rest of what the street owes her. I told her the neighbours can pay us when they can, just as your mother said."

1. **"We share it, the three of us, as she would have wanted."** `[flag: funeral_shared = true]` `→ rivals`
   ↳ > **Father:** "She'd have checked the invoice twice. I'll do it for her."
2. **"I'll pay it. From my own account."** `[show if: flag.personal_balance >= 3]` `[flag: personal_balance -= 3]` `→ rivals`
   ↳ > **Father:** "From your own. Good. She would have asked."

## rivals | The Letter and the Back Row

Amanda brings you one envelope out of the many. The hand is neat and the paper is plain.

> `[if: flag.lucas_favour == 'accepted']` **Amanda Troes:** "From Lucas Belzens, by hand. He writes that the physician he sent spoke well of her, and that he is sorry it was not enough."

> `[if: flag.lucas_favour != 'accepted']` **Amanda Troes:** "From Lucas Belzens. Four lines, by hand. He says his own party has been told to say nothing about you this week, and that he means it."

1. **"Ask Amanda to send the usual card."** `→ back-row`
   ↳ Amanda puts the envelope with the others.
2. **Write back to him yourself, tonight.** `[flag: bond.lucas += 1]` `→ back-row`
   ↳ You write on the kitchen table, on your mother's notepaper. It takes three tries.

## back-row

When the church empties you see Edvar Solano in the last pew. He came without his people. He does not come forward. On the steps he takes your father's hand in both of his and says something that makes the old man nod.

1. **Let him go. It was your father he came to see.** `→ evening`
   ↳ Solano puts his hat on in the rain and walks down the hill alone.
2. **Go over and thank him for coming.** `[flag: bond.solano += 1]` `→ evening`
   ↳ > **Edvar Solano:** "Madam President. I came for her, not for the cameras. I'm sorry for your loss."

## evening | The House

The house is full until dark. People you met at the kitchen wash the cups. Amanda stays until the last guest has gone, and then sits down at your mother's table for the first time all day.

> `[if: flag.lara_course == 'hold']` **Amanda Troes:** "She asked me once whether you were keeping your promises. I told her you had kept more than I expected. It was true."

> `[if: flag.lara_course == 'harden']` **Amanda Troes:** "She asked me once whether you were still yourself. I said you got things done now. She said that wasn't what she had asked."

> `[if: flag.lara_course == 'corrupt']` **Amanda Troes:** "She asked me once whether you were still honest. I said you always gave your reasons. I didn't say more, and she didn't ask."

> `[if: flag.lara_course != 'hold' && flag.lara_course != 'harden' && flag.lara_course != 'corrupt']` **Amanda Troes:** "She asked me once what kind of president you were. I said I'd tell her at the end. I'm sorry I can't."

`[if: flag.lara_course == 'corrupt' || flag.lara_course == 'harden' || flag.amanda_record == 'partial' || flag.celia_priority_decision == 1 || flag.lara_benefit > 0 || flag.press_story == 'held' || flag.own_file]` `→ record`

→ offer

## record | What Was Asked For

> **Amanda Troes:** "There's a letter in my bag. I've had it since yesterday. They want your diary and my notebooks back to the first budget. They're collecting the papers in the morning. I can give them an answer myself, if you'd like."

1. **"Do whatever you think is right, Amanda."** `[flag: amanda_status = her_call]` `→ END`
   ↳ > **Amanda Troes:** "Then I keep everything, and give them what is theirs."
2. **"Hand over everything."** `[flag: amanda_status = witness]` `[flag: path_hold += 1]` `[amanda loyalty +2]` `→ END`
   ↳ > **Amanda Troes:** "All of it. She would have said the same."
3. **"The diary. The notebooks are yours."** `[flag: amanda_status = shield]` `[flag: voice += 1]` `→ END`
   ↳ > **Amanda Troes:** "They are mine. I'll say so."
4. **"Lose the pages from that week."** `[show if: flag.amanda_private_contact || flag.amanda_lunch == 'attended']` `[flag: amanda_status = resigned]` `[flag: path_corrupt += 1]` `[amanda loyalty -5]` `[if: flag.lara_benefit > 0]` `[flag: lara_course_locked = corrupt]` `→ END`
   ↳ > **Amanda Troes:** "Not at this table. Not anywhere. I'll clear my desk when you're back at yours."
5. **"Lose the pages from that week."** `[show if: !(flag.amanda_private_contact || flag.amanda_lunch == 'attended')]` `[flag: amanda_status = estranged]` `[flag: path_corrupt += 1]` `[amanda loyalty -5]` `[if: flag.lara_benefit > 0]` `[flag: lara_course_locked = corrupt]` `→ END`
   ↳ > **Amanda Troes:** "No, Madam President. I'll finish the week."

## offer | Her Own Offer

> **Amanda Troes:** "The party rang yesterday. They want me to run the district offices. I asked them to let me have today with your family. I said I'd call them in the morning."

1. **"Stay until the end of the term. Then go with my name on the letter."** `[flag: amanda_status = stayed]` `[amanda loyalty +1]` `→ END`
   ↳ > **Amanda Troes:** "Until the handover. I'd have stayed this month whatever you said."
2. **"Take it now. You've earned it."** `[flag: amanda_status = moved_on]` `[amanda loyalty +2]` `[pm opinion +1]` `→ END`
   ↳ > **Amanda Troes:** "After the new year, then. Not before."
