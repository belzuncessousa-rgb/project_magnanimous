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
openingCast: [ivone]
background: tamarin-kitchen
chapter: 6
turn: 3
---

⚙️ The December visit returns to Celia's September funeral, then carries Amanda's present decision. `celia_died` is set by the prepared roll at the start of 6.2 (src/game/celia.ts). This scene replaces Amanda's crossroads, and the kitchen visit moves to 7.1. Marco only comes as a mourner.
⚙️ Earlier decisions answered for: what the term did to Celia's care, said once by her father without accusation (`budget.health == 'cut'`, the specialist place, the rides, the visits promised at 2.2: `mother_visits_promised`, `celia_visits`); the Friday bread (`celia_neighbours`); the pastor Celia liked (`pastor_photo`, `promised_tabernacle_visit`).
⚙️ The two rivals (section D3; neutral functional beats). Lucas Belzens sends a letter; it mentions his family's physician if she accepted him at 4.2 (`lucas_favour`). Edvar Solano comes in person, stands at the back, and speaks to Lara's father, not to her. Each has one warm or cold answer that moves `bond.lucas` / `bond.solano` (0 to 3; no ballot effect; read by the election-night call and the handover). Personal detail: author and ChatGPT (what Lucas writes beyond the formal sentence; what Solano says to her father, and why he came).
⚙️ Decisions: `funeral` = private / public and who pays (`funeral_shared`, or 3.0 from Lara's own money, `personal_balance`); then Amanda's question, `amanda_status`, with the same values and the same later readers as `personal-amanda-crossroads` (her_call / witness / shield / resigned / estranged, or stayed / moved_on). An open funeral brings sympathy in every state for a while. Who answers later: her father at the Saturday lunch (7.2, `term-late-family`), the Ibicuí stop of the campaign, the epilogue.

## opening

At your father's house in December, your brother has left the funeral invoice on the dresser with the receipts. Your father asks if you want him to put it away.

On the morning of the funeral in September, it rained from first light. People stood on the steps of the church above Vila Tamarin. Your father held the door and shook every hand.

> **Ivone:** "I brought her bread on Thursday. She always put the end aside for me, so I could eat it on the way home. I never had the heart to tell her I liked the middle."

> `[if: flag.budget.health == 'cut']` **Father:** "She copied the clinic's shorter hours onto the calendar. When they put up a different notice, she'd make me read it out while she crossed off the old times."

> `[if: flag.budget.health != 'cut' && flag.mother_visits_promised && !(flag.celia_visits >= 2)]` **Father:** "She used to leave your chair out on Sundays. When she started going round to Ivone's, she'd ask me to ring her there if you came."

> `[if: !flag.marco_arrested || flag.marco_released]` **Marco Prestes:** "We shut the kitchen for the morning. The woman who makes the coffee asked me to tell your father there's a pot of soup for him when we open." `[room: marco]`

→ funeral

## funeral | The Service

⚙️ Two small decisions her family asks her, not her staff. The press is at the bottom of the hill. The first option of each is the quiet one.

> **Father:** "The newspapers have asked to come up. And your brother wants us to look at the bill before he goes back to the funeral office. What shall I tell them at the gate?"

1. **"Family and neighbours. The press stays at the bottom of the hill."** `[flag: funeral = private]` `→ bill`
   ↳ Your brother goes down to speak to the reporters. He comes back with rain running off his sleeves and puts his coat over the rail outside.
2. **"Let them in. Ask them to stay at the back, please."** `[flag: funeral = public]` `[approval +2 @ all]` `→ bill`
   ↳ Your brother shows two photographers to the back of the church. He asks them to leave a place for people who need to sit down.

## bill

`[if: flag.celia_savings == 1]` Your father has brought the envelope from the biscuit tin. The funeral office has counted it towards the bill. Your brother has written the amount still owing underneath.

`[if: flag.celia_savings == 2]` Your brother has an envelope from Marco with the name of the grocer your mother paid. Inside is a card from his family. Everybody in the shop signed it, down to the boy who brings the bread.

> `[if: flag.celia_savings == 3]` **Father:** "Ivone wanted to collect the rest of what the street owes her. I told her the neighbours can pay us when they can, just as your mother said."

1. **"We share it, the three of us, as she would have wanted."** `[flag: funeral_shared = true]` `→ rivals`
   ↳ > **Father:** "She'd have checked the invoice twice. I'll do it for her."
2. **"I'll pay it. From my own account."** `[show if: flag.personal_balance >= 3]` `[flag: personal_balance -= 3]` `→ rivals`
   ↳ > **Father:** "From your own. Good. She would have asked."

## rivals | The Letter and the Back Row

Before the service, Amanda brings you one envelope out of the stack your sister has been setting aside. The hand is neat and the paper is plain. `[room: amanda]`

> `[if: flag.lucas_favour == 'accepted']` **Amanda Troes:** "It's from Lucas Belzens. He mentions the physician he sent. Listen to this. 'He told me your mother made him wait while she finished her crossword. I wish I'd had the chance to meet her, Lara. I'm very sorry.'"

> `[if: flag.lucas_favour != 'accepted']` **Amanda Troes:** "It's from Lucas Belzens. 'Dear Lara, I'm so sorry to hear about your mother. Please give my condolences to your father as well.' He's put his home address at the bottom."

1. **"Ask Amanda to send the usual card."** `→ back-row`
   ↳ Amanda puts the envelope with the others.
2. **Write back to him yourself, tonight.** `[flag: bond.lucas += 1]` `→ back-row`
   ↳ You ask Amanda for a plain card and put it in your coat with the letter.

## back-row

`[if: flag.pastor_photo || flag.promised_tabernacle_visit]` Pastor Ezequiel reads the psalm she had marked in her own Bible. He reads it slowly, the way she liked.

When the church empties you see Edvar Solano in the last pew. On the steps he takes your father's hand in both of his. Your father bends closer to hear him over the rain. `[room: reset solano]`

1. **Let him finish speaking to your father and leave.** `→ evening`
   ↳ Solano puts his hat on in the rain and walks down the hill alone.
2. **Go over and thank him for coming.** `[flag: bond.solano += 1]` `→ evening`
   ↳ > **Edvar Solano:** "Madam President. I'm sorry for your loss. Your father asked me to take a card home for my sister. She knew your mother from the school kitchen."

## evening | The House

In December your father puts the invoice back in the dresser. He brings down a clean cup for Amanda, who has come to take you back to the residence. She sits at the table while he goes out to return a dish to Ivone. `[room: reset amanda]`

> `[if: flag.lara_course == 'hold']` **Amanda Troes:** "She asked me once whether you were keeping your promises. I told her you had kept more than I expected. She wanted an example, so I gave her one."

> `[if: flag.lara_course == 'harden']` **Amanda Troes:** "She asked me once whether you were still yourself. I said you got things done now. She said that wasn't what she had asked."

> `[if: flag.lara_course == 'corrupt']` **Amanda Troes:** "She used to ask what I put in the notebooks. I told her I wrote down what people asked you for. She said she hoped I wrote down what you said back."

> `[if: flag.lara_course != 'hold' && flag.lara_course != 'harden' && flag.lara_course != 'corrupt']` **Amanda Troes:** "I sat here after the funeral. Your father told me Celia always set a spoon out for me, even when I said I'd have the tea plain. He set one out again today."

`[if: flag.lara_course == 'corrupt' || flag.lara_course == 'harden' || flag.amanda_record == 'partial' || flag.celia_priority_decision == 1 || flag.lara_benefit > 0 || flag.press_story == 'held' || flag.own_file]` `→ record`

→ offer

## record | What Was Asked For

> `[if: flag.own_file]` **Amanda Troes:** "The Anti-Corruption Department has written to me. It wants the office diary and my notebooks, from the first budget to today."

> `[if: !flag.own_file]` **Amanda Troes:** "The Senate's records office has written to me. It wants the office diary and my notebooks, from the first budget to today."

> **Amanda Troes:** "The diary lists who came and when. The notebooks have what I heard and the calls I made afterwards. I wanted to ask you before I answered."

> `[if: flag.amanda_record == 'partial']` **Amanda Troes:** "At the end of last year you asked me to leave some things out. I kept the pages I'd written."

> `[if: flag.lara_offer == 'accepted' || flag.lara_offer == 'care']` **Amanda Troes:** "The week of the offer is in the dates they've asked for. I still have that page."

1. **"Do whatever you think is right, Amanda."** `[flag: amanda_status = her_call]` `→ END`
   ↳ > **Amanda Troes:** "I'll keep everything and ask them to set out what they're entitled to. Then I'll send it with an inventory."
2. **"Hand over everything."** `[flag: amanda_status = witness]` `[flag: path_hold += 1]` `[amanda loyalty +2]` `→ END`
   ↳ > **Amanda Troes:** "I'll list the diary and every notebook. I'll keep copies in the office in case they ask me about a page."
3. **"The diary. The notebooks are yours."** `[flag: amanda_status = shield]` `[flag: voice += 1]` `→ END`
   ↳ > **Amanda Troes:** "I'll send the diary. If they come back with an order for the notebooks, I'll have them ready."
4. **"Lose the pages from that week."** `[show if: flag.amanda_private_contact]` `[flag: amanda_status = resigned]` `[flag: path_corrupt += 1]` `[amanda loyalty -5]` `[if: flag.lara_benefit > 0]` `[flag: lara_course_locked = corrupt]` `→ END`
   ↳ > **Amanda Troes:** "I'll keep the pages, Lara. I wish we'd left this conversation for another day. I'll speak to the secretariat myself in the morning."
5. **"Lose the pages from that week."** `[show if: !(flag.amanda_private_contact)]` `[flag: amanda_status = estranged]` `[flag: path_corrupt += 1]` `[amanda loyalty -5]` `[if: flag.lara_benefit > 0]` `[flag: lara_course_locked = corrupt]` `→ END`
   ↳ > **Amanda Troes:** "No, Madam President. The pages stay where they are. I'll finish the week. The secretariat can find someone else to keep your diary."

## offer | Her Own Offer

> **Amanda Troes:** "The Popular Movement has asked me to run its forty district offices. The woman at the desk in Ibira has six months of letters waiting for replies from the capital. I'd like to give her someone she can ring."

> **Amanda Troes:** "They want an answer before the campaign. Before I call them back, I'd like to know how long you need me at the palace."

1. **"Stay until the end of the term. Then go with my name on the letter."** `[flag: amanda_status = stayed]` `[amanda loyalty +1]` `→ END`
   ↳ > **Amanda Troes:** "Until the handover, then. I'll ask the party to put that in the offer before I sign it."
2. **"Take it now. You've earned it."** `[flag: amanda_status = moved_on]` `[amanda loyalty +2]` `[pm opinion +1]` `→ END`
   ↳ > **Amanda Troes:** "I'll tell them yes. When the offices reopen in January, someone else can keep the diary. I'll show them where I file the changes before I go."
   ↳ > `[if: flag.amanda_private_contact]` **Amanda Troes:** "I'll send you my own number too. Use that one if you want to have lunch."
