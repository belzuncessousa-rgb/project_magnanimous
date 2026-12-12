---
id: term-nf-rally
title: "Count the North"
kind: crisis
location: atiaiaba
token: crisis
required: true
order: -17
background: president-office
portraits: [solano, daur, kesht, mertens]
openingCast: [kesht]
---

⚙️ Crisis scene (content/crises.json `nf_mobilization`; nationalism dossier N2 and its review, items 1 and 2). The National Front fills the cathedral square of Atiaiaba, the capital of Tekoku. The grievance is money and autonomy: "Tekoku keeps what Tekoku earns". The meter reads what the constitutional sitting left Tekoku (no revenue retention and no state authority fills it; either one drains it), how much Lara has conceded abroad (`submission_degree`), her answer to Solano and Daur at 3.2 to 3.3 (`nf_channel`), the Veldra name, Mondrath, and Tekoku's own approval. This crisis, and not the seat impasse, is what opens Tekoku's petition on its status (`region-tekoku-representation-petition`, `region-tekoku-status`).
⚙️ People. Edvar Solano at the microphone: the man she beat in the runoff, who blames the outside (the powers, the Fund, Ibicuí's Senate). Henrick Daur beside him blames the inside and wants the harder speakers heard. Darian Kesht, her Intelligence minister and a Front man, reads the square for her from the car. Caio Mertens telephones with what the Senate will say. D3 beat: with `bond.solano` at two or more Solano calls off the harder speakers himself, and says so to her afterwards in one line. Personal detail of Solano: author and ChatGPT (nothing invented here). Tone: loud outside, quiet inside the car.
⚙️ The decision writes `nf_rally_response` (passed / answered / speech / policed). Compass: answering in person with money for the state -1 STRUCT (authority moves toward the state); the many-origins speech -1 IDEN; policing it +1 FORCE and +1 STRUCT. Who answers later: the Tekoku petition and status scenes (chapters 5 and 6), `party-nf-terms` (6.3, Daur's list), the Tekoku campaign stop and the forum's green room (8.2), the epilogue line of the Front.

## opening

The car stops two streets short of the cathedral square in Atiaiaba. Even with the windows up you can hear the crowd chanting.

Kesht lowers the window a little to hear the loudspeakers. A man is reading out the names of the speakers.

> **Darian Kesht:** "About twenty thousand. The banners say 'Tekoku keeps what Tekoku earns.' The older ones say 'Count the North.' Solano speaks last."

> `[if: flag.constitution.finance != 'retention' && flag.constitution.authority != 'state' && flag.pec_passed]` **Darian Kesht:** "Daur is reading the articles aloud. He says the text gives Tekoku no larger share of its own taxes and no right to run those offices by itself."

> `[if: !flag.pec_passed]` **Darian Kesht:** "Their complaint about the constitution is simple. A year of sittings, and nothing in force that Tekoku can spend or decide."

> `[if: flag.constitution.representation == 'population' || flag.constitution.representation == 'output']` **Darian Kesht:** "They’re asking why Tekoku should have fewer than the twenty senators it had before."

> `[if: flag.submission_degree >= 3]` **Darian Kesht:** "Solano's brought a list of the agreements with the Federation and with Zharan. His people say he'll read each name and ask what it cost."

> `[if: flag.nf_channel == 'refused']` **Darian Kesht:** "He will also say that he asked to speak to you and was shown the door. That part is true, so it works."

⚙️ A government that ignored everything (author's decision D6, review round 2): the rally can fire on a president who never met Solano and never answered Daur. Then Kesht says so, whether or not the 3.3 cabinet wrote `nf_meeting_missed`: the square is the movement acting on its own because nobody spoke to it. One more line when the constitutional sitting was never even called.

> `[if: flag.nf_meeting_missed || (!flag.nf_channel && !done.party-nf-solano)]` **Darian Kesht:** "He will say that Daur's invitation was never answered. I delivered it myself."

> `[if: !flag.nf_channel && !done.party-nf-solano && !flag.pec_passed && !flag.tekoku_fund]` **Darian Kesht:** "The passages he underlined in the draft are about who runs the offices here and who pays. He'll want an answer on both."

> `[if: flag.nf_channel == 'open' || flag.nf_channel == 'tekoku']` **Darian Kesht:** "Solano's people say he'll stick to the offices and the money. You kept a door open to him. Daur has sent round his own speech."

> `[if: flag.veldra_name_effective]` **Darian Kesht:** "There are old Veldran flags in the crowd. The organisers have put the name change on the notices they handed out."

Your phone rings. It’s Caio Mertens, calling from the Senate.

> **Caio Mertens:** "I’ve got Odel here in my office. He wants to know if you’re going to answer Solano or wait for everyone to go home. What can I tell him?"

> `[if: flag.bond.solano >= 2]` **Darian Kesht:** "One thing you should know. Two of Daur's speakers were taken off the list an hour ago, the ones who talk about the South eating our taxes. Solano did that himself."

→ decide

## decide

⚙️ Four answers. Letting it pass is an answer: nothing is written beyond `nf_rally_response`, and the Front stays a party in the square. Going in person needs money for Tekoku in her hand (a regional fund, 6.0). The national speech answers Solano's "outside" with a country of many origins: Daur's wing wins the argument in the party. Policing it is the hard answer and Tekoku remembers it.

1. **"Let it pass. A rally is a rally."** `[flag: nf_rally_response = passed]` `→ after`
   ↳ > **Darian Kesht:** "Then we drive back. They will say you came as far as the corner."
2. **"I'll go up there and answer them. With a fund for Tekoku in my hand."** `[cost: 6 FC]` `[flag: nf_rally_response = answered]` `[flag: tekoku_fund = true]` `[approval_rv +4 @ tekoku]` `[stability_rv +1 @ tekoku]` `[nf opinion +1]` `[flag: nf_course += 1]` `[nf capacity_rv -4]` `[-1 STRUCT]` `→ after`
   ↳ The platform makes room. Solano gives you the microphone himself and stands one step behind you while you speak. `[room: solano]`
   ↳ > **Lara:** "The fund has an allocation. The state office can bring its requests for port access and services to it. I'll ask both offices to give you the same list of what the fund can pay for."
3. **"I'll answer from the capital: this is a country of many origins."** `[flag: nf_rally_response = speech]` `[approval +2 @ ibicui, ibira]` `[approval -2 @ tekoku]` `[nf opinion -1]` `[flag: nf_course -= 1]` `[nf capacity_rv +4]` `[-1 IDEN]` `→ after`
   ↳ > **Caio Mertens:** "I'll tell the station you're taking the address from the capital. The people in this square are still waiting to hear who will take their questions."
4. **"The square is cleared by ten. Federal police."** `[flag: nf_rally_response = policed]` `[flag: rival.solano.charge = order]` `[stability -3 @ tekoku]` `[approval -3 @ tekoku]` `[approval +1 @ ibicui]` `[nf opinion -2]` `[kesht loyalty -1]` `[nf capacity_rv +4]` `[+1 FORCE]` `[+1 STRUCT]` `[flag: path_harden += 1]` `→ after`
   ↳ > **Darian Kesht:** "I will pass the order on. I would like it noted that I did not recommend it."

## after

⚙️ One closing line by route. With the bond, Solano's own word to her (D3: an act of restraint, said without warmth). Otherwise the square, heard from the car.

> `[if: flag.bond.solano >= 2 && flag.nf_rally_response != 'policed']` **Edvar Solano:** "Daur’s furious with me for taking those two off the programme. I hope you know how hard it was to get him to agree." `[room: solano]`

> `[if: flag.bond.solano >= 2 && flag.nf_rally_response == 'policed']` **Edvar Solano:** "I spent an hour getting those two off the platform and you sent the police in anyway. Next time Daur can choose his own speakers." `[room: solano]`

`[if: !(flag.bond.solano >= 2) && flag.nf_rally_response == 'answered']` As you give the microphone back, a man at the foot of the platform asks where the fund's notice will go up.

`[if: !(flag.bond.solano >= 2) && flag.nf_rally_response == 'policed']` The radio turns to the news from the square. The announcer reads the order and the time printed on it.

`[if: !(flag.bond.solano >= 2) && flag.nf_rally_response != 'answered' && flag.nf_rally_response != 'policed']` From the car you hear Solano finish. The square says the last line with him.

→ END
