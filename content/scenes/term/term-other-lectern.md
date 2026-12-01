---
id: term-other-lectern
title: "The Answer from the Other Lectern"
kind: briefing
location: capital
required: false
scheduled: true
when: "done.term-final-address && flag.candidate && !flag.withdrawn && !flag.campaign_stopped && (flag.address.economy || flag.address.accountability || flag.address.abroad || flag.address.services || flag.address.safety)"
background: president-office
portraits: [belzens, solano]
chapter: 8
turn: 2
---

⚙️ The rival answers the address (endings dossier NEW 1; draft 2 D "8.2": its own short scene after the address). The campaign office, an hour later. The aide has the radio on. The rival ahead of the other (`record.main_rival`, engine) answers the weakest thing Lara said tonight: Lucas Belzens takes the economy and the accounts, Edvar Solano takes living conditions, the foreign papers and order. If what she said holds up in every sphere he attacks anyway, and then the record contradicts him (`lectern_wrong`, set by his line) and she may correct it. Brisk, adversarial, fair. NEUTRAL SKELETON for both men: what they say is their public line; nothing private is invented.
⚙️ Earlier decisions answered for: the spheres she chose to speak about in `term-final-address` (`address.<sphere>`) and what the term's record says of each (`record.*`, src/game/record.ts). `lectern_answer` = restated / correct / unanswered. A correction is heard in the closest state where that rival is the one to beat; an unanswered charge leaves his party a little better known (engine, `finishRecordEncounter`). Restating moves nothing. Later: one epilogue line when the charge stood. Skipped: the answer is not heard.

## opening

The campaign office has emptied. Somebody has left the radio on beside the coffee machine, and the aide turns it up without asking.

> **Campaign aide:** "He is answering you live. They gave him four minutes."

⚙️ Lucas Belzens, when he is the main rival: one line, the first that applies.

> `[if: flag.record.main_rival == 'lucas' && flag.address.economy && flag.record.economy_outcome != 'growth']` **Lucas Belzens:** "The President spoke about the economy for six minutes and did not say the word 'growth'. I will say it for her: there was none worth the name."

> `[if: flag.record.main_rival == 'lucas' && !(flag.address.economy && flag.record.economy_outcome != 'growth') && flag.address.accountability && flag.record.corruption != 'clean']` **Lucas Belzens:** "The President says the institutions are deciding. She does not say what they are deciding about, or whose signature is on it."

> `[if: flag.record.main_rival == 'lucas' && !(flag.address.economy && flag.record.economy_outcome != 'growth') && !(flag.address.accountability && flag.record.corruption != 'clean')]` `[flag: lectern_wrong = true]` **Lucas Belzens:** "The President describes a country that grew and paid its bills. I would like to live there. The accounts I have seen describe another."

⚙️ Edvar Solano, when he is the main rival: one line, the first that applies.

> `[if: flag.record.main_rival != 'lucas' && flag.address.abroad && (flag.record.abroad == 'dependent' || flag.record.abroad == 'federation' || flag.record.abroad == 'zharan')]` **Edvar Solano:** "The President calls them partners. Read the papers she signed and tell me which of them a partner would have asked for."

> `[if: flag.record.main_rival != 'lucas' && !(flag.address.abroad && (flag.record.abroad == 'dependent' || flag.record.abroad == 'federation' || flag.record.abroad == 'zharan')) && flag.address.services && flag.record.social == 'deteriorated']` **Edvar Solano:** "She listed clinics. Ask the people who stood in the queue outside them whether they live better than four years ago."

> `[if: flag.record.main_rival != 'lucas' && !(flag.address.abroad && (flag.record.abroad == 'dependent' || flag.record.abroad == 'federation' || flag.record.abroad == 'zharan')) && !(flag.address.services && flag.record.social == 'deteriorated') && flag.address.safety && (flag.record.security == 'persistent' || flag.record.security == 'severe')]` **Edvar Solano:** "She says the river is in hand. Whose hand? Ask in Ibira who collects the fees on it."

> `[if: flag.record.main_rival != 'lucas' && !(flag.address.abroad && (flag.record.abroad == 'dependent' || flag.record.abroad == 'federation' || flag.record.abroad == 'zharan')) && !(flag.address.services && flag.record.social == 'deteriorated') && !(flag.address.safety && (flag.record.security == 'persistent' || flag.record.security == 'severe'))]` `[flag: lectern_wrong = true]` **Edvar Solano:** "The President describes a country that kept its own house and fed its own people. It is a good speech. It is about somewhere else."

> **Campaign aide:** "The stations will take a reply until midnight. One paragraph."

1. **"Send them the paragraph I already gave. Nothing new."** `[flag: lectern_answer = restated]`
   ↳ > **Campaign aide:** "The same words, then. They will run them under his."
2. **"He has the fact wrong. Send the page that shows it."** `[show if: flag.lectern_wrong]` `[flag: lectern_answer = correct]`
   ↳ > **Campaign aide:** "With the date and the office that published it. They will have to read it out."
3. **"Let it stand. People heard us both."** `[flag: lectern_answer = unanswered]`
   ↳ The aide turns the radio down. The presenter has already moved on to the weather in the Strait.

→ END
