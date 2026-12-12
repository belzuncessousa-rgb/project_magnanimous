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
openingCast: [livia]
---

⚙️ The Popular Movement bench names its price for the Avros case (corruption dossier; draft 2 D). Floating and required: it plays the turn after the crisis scene (`p3-crisis-avros`), from 4.1 to 7.1; the engine writes `avros_aftermath_due` (src/game/chapter-four.ts). If the case breaks later than that, it is never asked and Avros's chair is read as it stood. Livia counts the bench and wants it to keep voting. The deputy leader is a new face (the Statist wing's heir on the bench; name and portrait: author and ChatGPT) who wants the chair. Pelan Avros is in the room only when he kept his seat. Chapter question: which rules will you change, and for whom? Here it is the unwritten rule of her own party: who is protected.
⚙️ One face per way the case ended (`avros_outcome`). 1, immunity lifted (`avros_charged`): the bench elects a successor and Lara may back one. 2, the government took no position: Avros survived, weaker, and asks a favour, his cousin's contract on the public works. 3, he resigned as leader quietly and Salgado resigned: the heir takes the chair and the acting Justice minister is named. Kesht's private file on Avros's calls (`kesht_avros_file`, taken at 4.1) adds one answer in the first two faces: the bench disciplined with what the service heard.
⚙️ Writes `bench_leader` = reformer / statist / avros, `shielded_avros` and one count of corruption when the favour is granted, `bench_disciplined` when the file is used. Who answers later: the delegates at the nomination (8.1: a reformer's bench asks about the record, a Statist's about the cabinet), the Senate delegation if legitimacy fails, the case (7.3: a favour granted is on its first page), the epilogue's line on Avros. Compass: a vote of the whole bench -1 STRUCT; ruling the bench with an intelligence file +1 STRUCT. Backing a wing of her own party moves no axis by itself.

## opening

The chief of staff spreads the Movement's bench list on the table and sets a second copy aside for the whip.

> **Chief of Staff:** "They've met twice now without asking anyone from our office to come along. The whip gave me a count for today. I asked him about next week and he said he'd like an answer from us first."

1. **Hear who is asking** `[show if: flag.avros_outcome == 1]` `→ successor`
2. **Hear who is asking** `[show if: flag.avros_outcome == 2]` `→ favour`
3. **Hear who is asking** `[show if: flag.avros_outcome == 3]` `→ heir`
4. **Hear who is asking** `[show if: !(flag.avros_outcome == 1 || flag.avros_outcome == 2 || flag.avros_outcome == 3)]` `→ heir`

## successor | A Successor

⚙️ Immunity was lifted with the government's votes. The bench remembers who gave them. Two candidates: the deputy leader, a Statist who served under Avros for fifteen years, and a younger senator from Ibira who voted to lift. The first answer leaves the choice to the bench, which chooses the Statist.

> **Chief of Staff:** "Pelan's chair is empty. The deputy leader expects it. A senator from Ibira who voted to lift his immunity has eleven signatures and wants it too."

> **Deputy Leader:** "Madam President. The bench followed you when you asked it to give up one of its own. It would like to know that it still chooses its own leader."

1. **"The bench chooses. The government has no candidate."** `[flag: bench_leader = statist]` `[pm opinion +1]`
   ↳ > **Deputy Leader:** "Thank you. I'll pass that on when we meet."
2. **"I'd like the senator from Ibira to have the chair. Tell the bench I said so."** `[flag: bench_leader = reformer]` `[pm opinion -2]` `[ca opinion +1]` `[flag: path_hold += 1]`
   ↳ > **Chief of Staff:** "Then I'll tell her she has your support. The Statists will remember whose name you put forward when we ask them for votes."
3. **"Before the bench votes, the deputy leader should know what Kesht's service heard on Pelan's telephone."** `[show if: flag.kesht_avros_file]` `[flag: bench_leader = statist]` `[flag: bench_disciplined = true]` `[pm opinion +1]` `[flag: path_harden += 1]` `[+1 STRUCT]`
   ↳ The deputy leader reads the page standing up. He keeps his hand on it until you've asked him whether the bench will support the government.
   ↳ > **Deputy Leader:** "I understand what you are asking. You will have the bench."

→ close

## favour | A Favour

⚙️ The government took no position and the vote to lift immunity failed without it. Avros kept his chair and lost half his weight. He asks for one thing, the way a man asks who used to grant them: his cousin's firm holds a contract on the public works and the review should leave it alone. Granting it is a rule bent for an ally (`shielded_avros`, which also quiets the case in the Avros meter's own terms). Refusing costs the bench, and writes `avros_cousin_refused`: the review reaches the cousin's books, which is one of the ways the offer of 4.3 (`lara_benefit`) reaches the Ledger at 7.1.

> **Pelan Avros:** "I owe you a thank you, Madam President. If you'd spoken up, I doubt I'd still be sitting here." `[room: avros]`

> `[if: flag.warned_avros]` **Pelan Avros:** "You told me to get out of those contracts before Renata got in. I laughed. I'd give something to have that afternoon back."

> **Pelan Avros:** "One thing. My cousin's firm has the paving contract. Justice is asking for contracts associated with my name. I've told him his papers are in order. I would like his file left where it is."

> **Chief of Staff:** "He can still count on sixteen of our twenty-four senators. We'll need him to bring them along."

1. **"The review looks at what it looks at, Pelan. I won't touch it."** `[flag: bench_leader = avros]` `[flag: avros_cousin_refused = true]` `[avros loyalty -2]` `[pm opinion -1]` `[flag: path_hold += 1]`
   ↳ > **Pelan Avros:** "I'll give my cousin the name of a lawyer. You'll have the order paper for the next sitting, I take it? So will my bench."
2. **"I'll see that the review has other priorities."** `[flag: bench_leader = avros]` `[flag: shielded_avros = true]` `[flag: corruption += 1]` `[avros loyalty +2]` `[pm opinion +1]` `[salgado loyalty -1]` `[flag: path_corrupt += 1]` `[flag: voice += 1]`
   ↳ > **Pelan Avros:** "Thank you. You will have the bench for the allocation. All of it."
3. **"You are here because of my silence. Kesht has a file that could end it."** `[show if: flag.kesht_avros_file]` `[flag: bench_leader = avros]` `[flag: bench_disciplined = true]` `[avros loyalty -3]` `[pm opinion +1]` `[flag: path_harden += 1]` `[+1 STRUCT]`
   ↳ > **Pelan Avros:** "I see. I did not know we had become that kind of government. You will have the bench."

→ close

## heir | The Heir

⚙️ Avros stepped down as leader quietly, the vote failed, and Salgado left. The deputy leader already sits in the chair. Livia introduces the acting Justice minister, who was Salgado's deputy and will say little all term. Confirming the heir is the cheap answer. Asking the bench to vote splits it and gives the reformers their chance.

> **Chief of Staff:** "The deputy leader is sitting in the chair. He wants the government to treat that as settled. The bench hasn't voted."

`[if: flag.avros_outcome == 3]` The chief of staff hands you the bench clerk's note confirming the time Avros stepped down.

> `[if: flag.salgado_resigned]` **Chief of Staff:** "Renata's office has an acting minister. Justice will answer for the case through that office."

> **Deputy Leader:** "I think most of them are happy with me, Madam President. It would help if I could tell them the palace has confirmed me in the post."

1. **"Confirmed."** `[flag: bench_leader = statist]` `[pm opinion +1]`
   ↳ > **Deputy Leader:** "Thank you."
2. **"The bench should vote on its leader. All twenty-four."** `[flag: bench_leader = reformer]` `[pm opinion -2]` `[ca opinion +1]` `[flag: path_hold += 1]` `[-1 STRUCT]`
   ↳ > **Chief of Staff:** "I'll ask the clerk to give every senator a ballot. The deputy leader knows the senator from Ibira has been counting too."

→ close

## close

> `[if: flag.bench_leader == 'reformer']` **Chief of Staff:** "The Statists have a lot of the convention delegates. I'll ask which districts they've already spoken to."

> `[if: flag.bench_leader != 'reformer']` **Chief of Staff:** "I'll leave the whip's list with the order paper. We'll check it again before the allocation."

1. **Go back to the palace**

→ END
