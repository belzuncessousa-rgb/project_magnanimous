---
id: term-bench-after-avros
title: The Bench Without Its Leader
kind: briefing
location: capital
token: congress
required: true
when: "flag.avros_aftermath_due && turnIndex >= flag.avros_aftermath_due && chapter >= 4 && (chapter < 7 || (chapter == 7 && turn == 1))"
background: congress-office
portraits: [livia, avros]
---

⚙️ The Popular Movement bench names its price for the Avros case (corruption dossier; draft 2 D). Floating and required: it plays the turn after the crisis scene (`p3-crisis-avros`), from 4.1 to 7.1; the engine writes `avros_aftermath_due` (src/game/chapter-four.ts). If the case breaks later than that, it is never asked and Avros's chair is read as it stood. Livia counts the bench and wants it to keep voting. The deputy leader is a new face (the Statist wing's heir on the bench; name and portrait: author and ChatGPT) who wants the chair. Pelan Avros is in the room only when he kept his seat. Chapter question: which rules will you change, and for whom? Here it is the unwritten rule of her own party: who is protected.
⚙️ One face per way the case ended (`avros_outcome`). 1, immunity lifted (`avros_charged`): the bench elects a successor and Lara may back one. 2, the government took no position: Avros survived, weaker, and asks a favour, his cousin's contract on the public works. 3, he resigned as leader quietly and Salgado resigned: the heir takes the chair and the acting Justice minister is named. Kesht's private file on Avros's calls (`kesht_avros_file`, taken at 4.1) adds one answer in the first two faces: the bench disciplined with what the service heard.
⚙️ Writes `bench_leader` = reformer / statist / avros, `shielded_avros` and one count of corruption when the favour is granted, `bench_disciplined` when the file is used. Who answers later: the delegates at the nomination (8.1: a reformer's bench asks about the record, a Statist's about the cabinet), the Senate delegation if legitimacy fails, the case (7.3: a favour granted is on its first page), the epilogue's line on Avros. Compass: a vote of the whole bench -1 STRUCT; ruling the bench with an intelligence file +1 STRUCT. Backing a wing of her own party moves no axis by itself.

## opening

Livia has the bench list on one page, with pencil marks beside nineteen of the twenty-four names.

> **Livia Harvan:** "Our bench has met twice without telling me the room. They vote with us this week. I would not promise next week until they have had an answer."

1. **Hear who is asking** `[show if: flag.avros_outcome == 1]` `→ successor`
2. **Hear who is asking** `[show if: flag.avros_outcome == 2]` `→ favour`
3. **Hear who is asking** `[show if: flag.avros_outcome == 3]` `→ heir`
4. **Hear who is asking** `[show if: !(flag.avros_outcome == 1 || flag.avros_outcome == 2 || flag.avros_outcome == 3)]` `→ heir`

## successor | A Successor

⚙️ Immunity was lifted with the government's votes. The bench remembers who gave them. Two candidates: the deputy leader, a Statist who served under Avros for fifteen years, and a younger senator from Ibira who voted to lift. The first answer leaves the choice to the bench, which chooses the Statist.

> **Livia Harvan:** "Pelan's chair is empty. The deputy leader expects it. A senator from Ibira who voted to lift his immunity has eleven signatures and wants it too."

> **Deputy Leader:** "Madam President. The bench followed you when you asked it to give up one of its own. It would like to know that it still chooses its own leader."

1. **"The bench chooses. The government has no candidate."** `[flag: bench_leader = statist]` `[pm opinion +1]`
   ↳ > **Deputy Leader:** "Thank you. I will remember that you did not make me ask twice."
2. **"I'd like the senator from Ibira to have the chair. Tell the bench I said so."** `[flag: bench_leader = reformer]` `[pm opinion -2]` `[ca opinion +1]` `[flag: path_hold += 1]`
   ↳ > **Livia Harvan:** "Then she wins by three or four votes, and the Statists sit on their hands for a season. I'll count them each morning."
3. **"Before the bench votes, the deputy leader should know what Kesht's service heard on Pelan's telephone."** `[show if: flag.kesht_avros_file]` `[flag: bench_leader = statist]` `[flag: bench_disciplined = true]` `[pm opinion +1]` `[flag: path_harden += 1]` `[+1 STRUCT]`
   ↳ The deputy leader reads the page standing up. He folds it once and gives it back.
   ↳ > **Deputy Leader:** "I understand the terms. The bench will be very disciplined."

→ close

## favour | A Favour

⚙️ The government took no position and the vote to lift immunity failed without it. Avros kept his chair and lost half his weight. He asks for one thing, the way a man asks who used to grant them: his cousin's firm holds a contract on the public works and the review should leave it alone. Granting it is a rule bent for an ally (`shielded_avros`, which also quiets the case in the Avros meter's own terms). Refusing costs the bench, and writes `avros_cousin_refused`: the review reaches the cousin's books, which is one of the ways the offer of 4.3 (`lara_benefit`) reaches the Ledger at 7.1.

> **Pelan Avros:** "Madam President. I am still here, which I owe partly to your silence. I will not pretend otherwise."

> **Pelan Avros:** "One thing. My cousin's firm has the paving contract on the works. Renata's people are looking at every contract with my name near it. His is clean. I would like it left alone."

> **Livia Harvan:** "He still has sixteen of our twenty-four. He can deliver them or not."

1. **"The review looks at what it looks at, Pelan. I won't touch it."** `[flag: bench_leader = avros]` `[flag: avros_cousin_refused = true]` `[avros loyalty -2]` `[pm opinion -1]` `[flag: path_hold += 1]`
   ↳ > **Pelan Avros:** "Then I will tell my cousin to find a lawyer, and the bench to read the order paper carefully."
2. **"I'll see that the review has other priorities."** `[flag: bench_leader = avros]` `[flag: shielded_avros = true]` `[flag: corruption += 1]` `[avros loyalty +2]` `[pm opinion +1]` `[salgado loyalty -1]` `[flag: path_corrupt += 1]` `[flag: voice += 1]`
   ↳ > **Pelan Avros:** "Thank you. You will have the bench for the allocation. All of it."
3. **"You are here because of my silence. Kesht has a file that could end it."** `[show if: flag.kesht_avros_file]` `[flag: bench_leader = avros]` `[flag: bench_disciplined = true]` `[avros loyalty -3]` `[pm opinion +1]` `[flag: path_harden += 1]` `[+1 STRUCT]`
   ↳ > **Pelan Avros:** "I see. I did not know we had become that kind of government. You will have the bench."

→ close

## heir | The Heir

⚙️ Avros stepped down as leader quietly, the vote failed, and Salgado left. The deputy leader already sits in the chair. Livia introduces the acting Justice minister, who was Salgado's deputy and will say little all term. Confirming the heir is the cheap answer. Asking the bench to vote splits it and gives the reformers their chance.

> **Livia Harvan:** "Pelan gave up the chair as agreed. The deputy leader took it the same afternoon. Nobody voted."

> **Livia Harvan:** "And Renata's office has an acting minister. She was Renata's deputy. She asked me to say she has read every file on her desk and will not discuss any of them."

> **Deputy Leader:** "The bench is calm, Madam President. It would be calmer if the palace said the word 'confirmed'."

1. **"Confirmed."** `[flag: bench_leader = statist]` `[pm opinion +1]`
   ↳ > **Deputy Leader:** "Thank you."
2. **"The bench should vote on its leader. All twenty-four."** `[flag: bench_leader = reformer]` `[pm opinion -2]` `[ca opinion +1]` `[flag: path_hold += 1]` `[-1 STRUCT]`
   ↳ > **Livia Harvan:** "A vote. He will lose it by two, to the senator from Ibira, and he will not forget who called it."

→ close

## close

> `[if: flag.bench_leader == 'reformer']` **Livia Harvan:** "The delegates at next year's convention come mostly from the Statists. I'll start on them now."

> `[if: flag.bench_leader != 'reformer']` **Livia Harvan:** "They'll vote. I'll keep the list."

1. **Go back to the palace**

→ END
