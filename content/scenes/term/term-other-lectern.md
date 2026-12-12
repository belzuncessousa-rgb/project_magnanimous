---
id: term-other-lectern
title: "The Answer from the Other Lectern"
kind: briefing
location: capital
required: false
scheduled: true
when: "done.term-final-address && flag.candidate && !flag.withdrawn && !flag.campaign_stopped && (flag.address.economy || flag.address.accountability || flag.address.abroad || flag.address.services || flag.address.safety)"
background: president-office
portraits: [belzens, solano, avros]
openingCast: []
chapter: 8
turn: 2
follows: term-final-address   # merged by meeting (revision, December 2026): the rival's reply is heard the same evening as the address
---

⚙️ The rival answers the address (endings dossier NEW 1; draft 2 D "8.2": its own short scene after the address). The campaign office, an hour later. The aide has the radio on. The rival ahead of the other (`record.main_rival`, engine) answers the weakest thing Lara said tonight: Lucas Belzens takes the economy and the accounts, Edvar Solano takes living conditions, the foreign papers and order. If what she said holds up in every sphere he attacks anyway, and then the record contradicts him (`lectern_wrong`, set by his line) and she may correct it. Brisk, adversarial, fair. NEUTRAL SKELETON for both men: what they say is their public line; nothing private is invented.
⚙️ Earlier decisions answered for: the spheres she chose to speak about in `term-final-address` (`address.<sphere>`) and what the term's record says of each (`record.*`, src/game/record.ts). `lectern_answer` = restated / correct / unanswered. A correction is heard in the closest state where that rival is the one to beat; an unanswered charge leaves his party a little better known (engine, `finishRecordEncounter`). Restating moves nothing. Later: one epilogue line when the charge stood. Skipped: the answer is not heard.

## opening

The office is nearly empty. On the radio beside the coffee machine, the announcer introduces the next speaker. The aide takes an unused sheet of campaign paper from the tray and turns up the volume.

> `[if: flag.record.main_rival != 'pm']` **Campaign aide:** "He is answering you live. They gave him four minutes."

> `[if: flag.record.main_rival == 'pm']` **Campaign aide:** "The Movement's candidate is answering you live. Four minutes."

⚙️ The Movement's candidate, when he is the main rival (`record.main_rival == 'pm'`: a Capital Party run, where Lucas Belzens is beside her and does not answer; author's decision, 1 December 2026). Pelan Avros while he leads the bench, otherwise the bench's new leader. One line: Avros takes the services she listed where conditions fell, else what the Movement got for its votes. Neither is a factual error, so no correction is offered. Engine (`finishRecordEncounter`): every rival who is not Lucas is counted alike, so an unanswered charge here still leaves the National Front a little better known; a pass for the revision if the Movement should gain instead.

> `[if: flag.record.main_rival == 'pm' && !flag.avros_charged && flag.avros_outcome != 3 && flag.address.services && flag.record.social == 'deteriorated']` **Pelan Avros:** "She spoke about clinics tonight. Our bench voted money for the services she's asking us to judge her on. Go down to a clinic and ask the patients what reached the waiting room."

> `[if: flag.record.main_rival == 'pm' && !flag.avros_charged && flag.avros_outcome != 3 && !(flag.address.services && flag.record.social == 'deteriorated')]` **Pelan Avros:** "The President spoke tonight for the Capital Party, about four years the Movement's votes carried. She did not say what the Movement got for them. I am still waiting to hear."

> `[if: flag.record.main_rival == 'pm' && (flag.avros_charged || flag.avros_outcome == 3)]` **Movement bench leader:** "The President spoke tonight for another party. The Movement's bench carried her budgets for four years. She did not say what it got for them."

⚙️ Lucas Belzens, when he is the main rival: one line, the first that applies.

> `[if: flag.record.main_rival == 'lucas' && flag.address.economy && flag.record.economy_outcome != 'growth']` **Lucas Belzens:** "You’ve heard the President’s account of how much we produce today. Now think about what we spent over those four years. Are you satisfied with what we got for it?"

> `[if: flag.record.main_rival == 'lucas' && !(flag.address.economy && flag.record.economy_outcome != 'growth') && flag.address.accountability && flag.record.corruption != 'clean']` **Lucas Belzens:** "The President spoke about how the case is being handled. I'd ask whose name was on the orders the officials are looking at, and when the public gets to hear the answer."

`[if: flag.record.main_rival == 'lucas' && !(flag.address.economy && flag.record.economy_outcome != 'growth') && !(flag.address.accountability && flag.record.corruption != 'clean')]` `[flag: lectern_wrong = true]`

> `[if: flag.record.main_rival == 'lucas' && flag.lectern_wrong && flag.record.economy_outcome == 'growth']` **Lucas Belzens:** "The country is producing about what it did on her first day in office. Look up the figures for the year she took office and this year."

> `[if: flag.record.main_rival == 'lucas' && flag.lectern_wrong && flag.record.economy_outcome != 'growth']` **Lucas Belzens:** "I kept waiting for the President to tell us what she’d done with her four years in office. Perhaps she’d like another few minutes on the air."

⚙️ Edvar Solano, when he is the main rival: one line, the first that applies.

> `[if: flag.record.main_rival != 'lucas' && flag.record.main_rival != 'pm' && flag.address.abroad && (flag.record.abroad == 'dependent' || flag.record.abroad == 'federation' || flag.record.abroad == 'zharan')]` **Edvar Solano:** "When the President calls these people our partners, I wonder how many of you have seen the terms they made her sign."

> `[if: flag.record.main_rival != 'lucas' && flag.record.main_rival != 'pm' && !(flag.address.abroad && (flag.record.abroad == 'dependent' || flag.record.abroad == 'federation' || flag.record.abroad == 'zharan')) && flag.address.services && flag.record.social == 'deteriorated']` **Edvar Solano:** "You heard what she said about the clinics. If you were in one of those queues this morning, how long did you wait? That's the answer I'd like the President to hear."

> `[if: flag.record.main_rival != 'lucas' && flag.record.main_rival != 'pm' && !(flag.address.abroad && (flag.record.abroad == 'dependent' || flag.record.abroad == 'federation' || flag.record.abroad == 'zharan')) && !(flag.address.services && flag.record.social == 'deteriorated') && flag.address.safety && (flag.record.security == 'persistent' || flag.record.security == 'severe')]` **Edvar Solano:** "She spoke about public safety. Ask in Ibira which fees carry an official receipt and which ones people pay just to get home."

`[if: flag.record.main_rival != 'lucas' && flag.record.main_rival != 'pm' && !(flag.address.abroad && (flag.record.abroad == 'dependent' || flag.record.abroad == 'federation' || flag.record.abroad == 'zharan')) && !(flag.address.services && flag.record.social == 'deteriorated') && !(flag.address.safety && (flag.record.security == 'persistent' || flag.record.security == 'severe'))]` `[flag: lectern_wrong = true]`

> `[if: flag.record.main_rival != 'lucas' && flag.record.main_rival != 'pm' && flag.lectern_wrong && flag.address.services]` **Edvar Solano:** "She talked about the clinics without telling a single patient which office could answer for their hours."

> `[if: flag.record.main_rival != 'lucas' && flag.record.main_rival != 'pm' && flag.lectern_wrong && !flag.address.services && flag.address.abroad]` **Edvar Solano:** "She left our country's position abroad out of tonight's address. The men in the embassies will have noticed."

> `[if: flag.record.main_rival != 'lucas' && flag.record.main_rival != 'pm' && flag.lectern_wrong && !flag.address.services && !flag.address.abroad && flag.address.safety]` **Edvar Solano:** "She left public safety out of her address tonight. People who lock their doors at dusk will want to know why."

> `[if: flag.record.main_rival != 'lucas' && flag.record.main_rival != 'pm' && flag.lectern_wrong && !flag.address.services && !flag.address.abroad && !flag.address.safety && flag.address.economy]` **Edvar Solano:** "I’d like her to come north and tell us how much this country produces today. She left that out of her speech."

> `[if: flag.record.main_rival != 'lucas' && flag.record.main_rival != 'pm' && flag.lectern_wrong && !flag.address.services && !flag.address.abroad && !flag.address.safety && !flag.address.economy]` **Edvar Solano:** "She left accountability out of the address. Four years of questions about decisions this government made, and we still haven't heard her answer them."

> **Campaign aide:** "We have until midnight. They said one paragraph. The night editor can read it in the next bulletin."

1. **"Send them the paragraph I already gave. Nothing new."** `[flag: lectern_answer = restated]`
   ↳ The aide opens the broadcast transcript and marks the paragraph to send. The announcer is already introducing the news.
2. **"He has the fact wrong. Send the page that shows it."** `[show if: flag.lectern_wrong]` `[flag: lectern_answer = correct]`
   ↳ `[if: flag.record.main_rival == 'lucas' && flag.record.economy_outcome == 'growth']` > **Lara Vento:** "Give the station the two periods in the national accounts. Total output rose between the start of the term and now. The difference is on that page."
   ↳ `[if: flag.record.main_rival == 'lucas' && flag.record.economy_outcome != 'growth']` > **Lara Vento:** "Send the station our transcript. Mark the paragraphs about what happened during the term, before I discussed what comes next."
   ↳ `[if: flag.record.main_rival != 'lucas' && flag.address.services]` > **Lara Vento:** "Send the paragraph about clinic hours. The district office was named there so people would know where to ask."
   ↳ `[if: flag.record.main_rival != 'lucas' && !flag.address.services && flag.address.abroad]` > **Lara Vento:** "Send the part I read on Kunasai's dealings abroad. Give them the minute on their own recording so they can play it."
   ↳ `[if: flag.record.main_rival != 'lucas' && !flag.address.services && !flag.address.abroad && flag.address.safety]` > **Lara Vento:** "Give them the minute on the recording when I spoke about safety. Ask the station to play that passage in full."
   ↳ `[if: flag.record.main_rival != 'lucas' && !flag.address.services && !flag.address.abroad && !flag.address.safety && flag.address.economy]` > **Lara Vento:** "Send them the paragraph on output as I read it. Give the editor the national accounts for the years it covers."
   ↳ `[if: flag.record.main_rival != 'lucas' && !flag.address.services && !flag.address.abroad && !flag.address.safety && !flag.address.economy]` > **Lara Vento:** "Send them the passage where I spoke about the government's conduct. Put the minute from the station's tape beside it."
3. **"Let it stand. People heard us both."** `[flag: lectern_answer = unanswered]`
   ↳ The aide turns the radio down. The presenter has already moved on to the weather in the Strait.

→ END
