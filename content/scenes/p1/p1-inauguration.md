---
id: p1-inauguration
title: Inauguration Address
kind: fixed
location: capital
token: palace
order: 1
when: "flag.seen_tutorial"
portraits: [mertens]
openingCast: []
background: palace-doors
chapter: 1
turn: 1
scheduled: true
---

⚙️ Source: the author's "Inauguration Address" (docs/gdd/06-scenes/p1-opening-the-curtain/inauguration-address.md). Opening narration and private motives follow the calibrated manuscript. All public pledges and topics are optional.
⚙️ No RELIG topic (faith emerges later). Every topic starts as skipped (`address_skipped_<axis> = true`, set on the door nod) and is cleared when spoken. Skipped topics get a witness at the end.
⚙️ Flags: address_skipped_{econ,struct,iden,welf,force}; address_{axis} = 1 (+2 pole) / 2 (−2 pole) / 3 (centre); address_topics; greeting 1–4; promised_CoL / promised_GDP / promised_power.

## opening

You can hear the crowd from inside the palace. People have been gathering in Plateau Square since early this morning, and several of the surrounding streets have been closed to traffic.

From one of the tall windows overlooking the square, you can see the people closest to the palace. Some are wearing the colours of your party. Others have brought national flags, homemade signs and photographs of you from the election campaign.

Less than five years ago, you were still working as a public prosecutor. Much of the country first came to know your name during the corruption investigation that preceded your election to the Senate.

Today, you assume the presidency of Kunasai.

1. **I finally have the means to help the people I used to represent.** `[flag: inaugural_motive = 1]`
2. **Everything I have worked for has brought me here.** `[flag: inaugural_motive = 2]`
3. **There is so much this country could become.** `[flag: inaugural_motive = 3]`

## mertens

Caio Mertens, your vice president, comes over with a glass of water. You have known him since your days in the Senate. He helped bring the Order and Progress Party into the coalition that won you this election. `[room: mertens]`

> **Caio Mertens:** "They're ready for us. Where would you like the party leaders to stand?"

1. **"Bring both parties up together."** `[-1 STRUCT]`
   ↳ Mertens sends an usher to collect the leaders of both benches.
2. **"Today I'd like the Movement in front."** `[opp capacity -2]`
   ↳ He leaves the front row to your party. The OPP delegation waits for him at the side of the doors.
3. **"Come up beside me, Caio. We won this together."** `[mertens opinion +5]`
   ↳ He puts the water down and takes the place beside you.

## doors

Your ministers gather behind you. Two members of the Jaguar Guard, in their green armour, take their places beside the balcony doors. One of them looks over at you, waiting for your signal.

⚙️ The nod marks every address topic as skipped; speaking a topic clears its flag.

1. **Nod for them to open the doors** `[flag: address_skipped_econ = true]` `[flag: address_skipped_struct = true]` `[flag: address_skipped_iden = true]` `[flag: address_skipped_welf = true]` `[flag: address_skipped_force = true]` `→ balcony`

## balcony | The Balcony

You step out into the sun. The crowd filling Plateau Square starts cheering. It is time for your first address to the nation as president.

1. **"My fellow Kunasaians…"** `[+1 IDEN]` `[flag: greeting = 1]`
2. **"Faithful people of Kunasai…"** `[+1 RELIG]` `[flag: greeting = 2]`
3. **"Sisters and brothers…"** `[+1 ECON]` `[flag: greeting = 3]`
4. **"Dear people of Kunasai!"** `[flag: greeting = 4]`

## first-words

The microphones carry your greeting back across the square. The people at the far barrier turn towards the loudspeakers.

1. **"This office belongs to the people who spent years waiting at its door."** `[show if: flag.inaugural_motive == 1]` `[+1 WELF]` `[approval +2 @ all]`
   ↳ > "I used to go to government offices with people who needed somebody to go with them. I remember what it took to get a hearing."
2. **"To everyone who put me here, you have my thanks."** `[show if: flag.inaugural_motive == 2]` `[approval +5 @ all]`
   ↳ The volunteers along the barrier recognise the words you used on election night. You wait for the applause to settle.
3. **"People across the country are counting on an orderly handover."** `[show if: flag.inaugural_motive == 3]` `[stability +1 @ all]`
   ↳ > "The outgoing ministers have handed over their files. Our offices will open as usual in the morning."
4. **Go straight to the address.**

## long-road

> "We have come a long way in this election."

1. **"But regardless of political affiliation, I will make sure Kunasai is better for everyone."** `[stability +3 @ national]` `[approval -5 @ ibicui, mognagna, ibira]`
2. **"And the support I was given by the people, I will give back to the people."** `[stability -3 @ national]` `[approval +5 @ ibicui, mognagna, ibira]`
3. **"But a long road still lies ahead of us on this journey."**

## faith

The first page of your notes has room for a promise you want people to remember in four years. You can speak from it or turn the page.

1. **"We will improve the lives of every Kunasaian, everywhere."** `[flag: promised_CoL = true]`
   ↳ > "We will keep working until every woman, man and child has the same opportunities and the same rights, whatever their colour or background."
2. **"We will turn our nation into a powerhouse."** `[flag: promised_GDP = true]`
   ↳ > "And that growth will bring opportunity to every worker."
3. **"We will bring real change for the true powerhouse of this country: the people!"** `[flag: promised_power = true]`
   ↳ > "This is our country, and everyone who works in it should share in what it produces."
4. **"Public appointments will be made on merit."** `[flag: promised_integrity = true]`
   ↳ > "When we name someone to serve the public, we will show the qualifications on which we made the decision."

5. **Continue without making a pledge.** `→ address`

## address | The Address

The microphone picks up the sound of the page turning. People near the speakers look up.

→ hub

## hub

⚙️ Each topic can be addressed once. Lara may close the address immediately.

1. **"Let me speak first of work"** `[once]` `→ topic-econ`
2. **"Let me speak of power"** `[once]` `→ topic-struct`
3. **"We must also discuss Kunasai's place in the world"** `[once]` `→ topic-iden`
4. **"And let us not forget the people"** `[once]` `→ topic-welf`
5. **"In such times of global upheaval, we must discuss how we stand as a country"** `[once]` `→ topic-force`
6. **"Thank you for entrusting me with this noble mission"** `→ finish`

7. **Make a public commitment.** `[show if: !flag.promised_CoL || !flag.promised_GDP || !flag.promised_power || !flag.promised_integrity]` `→ promises`

## topic-econ | Work

> "Let me speak first of work. Many of you have spoken to me about the economy over the past year. About how difficult it has become to find work, to start a business, or simply to afford the things your families need. We will have difficult decisions to make in the coming months, and I want you to know what will guide them."

1. **"The wealth of this land has flowed upward for too long — and we are going to turn that current around."** `[+2 ECON]` `[flag: address_econ = 1]` `[flag: address_skipped_econ = false]` `[flag: address_topics += 1]`
   ↳ > "When the price of a harvest goes up, how much of that increase reaches the people who brought it in? For generations they have had to wait for their share. My government will work to see that those who work the land have a stake in it, and that wages keep pace with what it costs to raise a family."
2. **"Prosperity cannot be summoned by decree — so we will unbind the hands that build."** `[-2 ECON]` `[flag: address_econ = 2]` `[flag: address_skipped_econ = false]` `[flag: address_topics += 1]`
   ↳ > "No country has ever taxed its way to prosperity, and I will not pretend otherwise to win applause. Farmers, traders and the people who open small shops at dawn keep this economy running. For too long they have been held back by permits, fines and a state that does not trust its own people. We will reduce that burden. We will make it easier to start and run a business. When a country grows, the people at the bottom should rise with it, and I intend to make sure they do."
3. **"I will not promise you a new economy. I will promise you an honest one."** `[0 ECON]` `[flag: address_econ = 3]` `[flag: address_skipped_econ = false]` `[flag: address_topics += 1]`
   ↳ > "You have heard a good many promises from this balcony about how much better things will be next year. We owe you a full account of the money we collect in taxes and where we spend it. I intend to see that those taxes are fair and that the people we employ are paid fairly for their work."

→ hub

## topic-struct | Power

> "Let me speak of power, and of where it belongs in a free country. Many of you remember the years when this palace was closed to the people. Decisions were made about you, without you. We have come a long way since then. But the old habits of power did not disappear when the dictatorship ended. They adapted, and they are still here. I did not come to this office to continue them."

1. **"Where the state has been a stranger to you, it will become a protector."** `[+2 STRUCT]` `[flag: address_struct = 1]` `[flag: address_skipped_struct = false]` `[flag: address_topics += 1]`
   ↳ > "In too many places the state has been absent, and the poorest have paid for it. In some neighbourhoods the only authority is fear. In some towns the law never arrives. That will change. Where the state has been missing, it will return, with roads, with clinics, and with police who protect people. A state strong enough to protect its citizens is not their enemy. It is one of the first things a free people needs."
2. **"I would sooner govern small and honest than vast and feared."** `[-2 STRUCT]` `[flag: address_struct = 2]` `[flag: address_skipped_struct = false]` `[flag: address_topics += 1]`
   ↳ > "I have seen what unchecked power does in this country, and I do not want to add to that history. The reasons for more power always sound good at the start. This government will step in where people need protection and step back when the job is done. I will not create any power that I would be afraid to hand to whoever comes after me. The state should be strong enough to serve you, and never strong enough to own you."
3. **"Power is a tool, never a throne."** `[0 STRUCT]` `[flag: address_struct = 3]` `[flag: address_skipped_struct = false]` `[flag: address_topics += 1]`
   ↳ > "I intend to use power where it is needed and give it up where it is not. When my term ends, I would like to be judged by how little of it I needed to keep. When we ask for new powers, you have every right to ask us how long we intend to keep them. I will answer that question in public, where you can hold me to it."

→ hub

## topic-iden | Place in the World

> "We must also speak of who we are. This country changed completely after the Veldrans arrived. The peoples who were already here, and the many who came later, became something new together. We speak different languages at home. We pray in different ways. We do not look alike. What we share is this land and a future in common."

1. **"We are not an island, and I will not govern as though we were."** `[-2 IDEN]` `[flag: address_iden = 2]` `[flag: address_skipped_iden = false]` `[flag: address_topics += 1]`
   ↳ > "A country as varied as ours cannot live behind walls. The world is changing whether we agree or not. Countries that close their doors do not protect themselves. They fall behind. Kunasai will be stronger if it is open to trade, to partners and to new ideas, and to the people and investment that come with them. I would rather we help shape that world than complain about it from outside."
2. **"Our soil is our own, and our future is ours alone to write."** `[+2 IDEN]` `[flag: address_iden = 1]` `[flag: address_skipped_iden = false]` `[flag: address_topics += 1]`
   ↳ > "Being open must never mean being for sale. Our land is our own. The price of what we produce, the future of our ports and the laws our children will live under are decided here, by Kunasaians. Not by the Arennian Federation, not by Zharan, not by any other power. We will deal fairly with all of them. But we will protect our sovereignty, and no foreign government will sign where a Kunasaian should."
3. **"We need be neither a fortress nor a marketplace."** `[0 IDEN]` `[flag: address_iden = 3]` `[flag: address_skipped_iden = false]` `[flag: address_topics += 1]`
   ↳ > "We are often told there are only two choices: open the gates to everyone, or close them to everyone. I do not accept that. We can trade with every country without depending on any of them. We can take what is useful from abroad and keep what is good at home. A country that knows its own worth does not need walls, and it does not need to sell itself either."

→ hub

## topic-welf | The People

> "And let us not forget the people, who are the reason any of this matters. I spent most of my life in places the government had forgotten. Poor neighbourhoods on the edge of the big cities. Dry towns where one bad season means hunger. Villages where the nearest doctor is a day away. I did not discover these places as a politician. I grew up in one of them, and I have not forgotten it."

1. **"No child in this country will learn hunger before they learn to read."** `[+2 WELF]` `[flag: address_welf = 1]` `[flag: address_skipped_welf = false]` `[flag: address_topics += 1]`
   ↳ > "Every family in Kunasai should be able to put food on the table and send their children to school. When a child falls ill there should be a doctor within reach, however far you live from the capital. These are the first things I will look for when my ministers bring me the budget. We will find the money."
2. **"A compassion that outruns the treasury becomes a cruelty by the next season."** `[-2 WELF]` `[flag: address_welf = 2]` `[flag: address_skipped_welf = false]` `[flag: address_topics += 1]`
   ↳ > "I will help those who have fallen behind. That is a promise. But I will do it honestly, within our means, and in ways that last beyond my term. I have seen governments make generous promises they could not pay for. When the money ran out, the poorest suffered first. Before we ask a family to depend on a payment, we had better be sure it will be there next year too."
3. **"Ask, every year: are the least among us better off than we found them?"** `[0 WELF]` `[flag: address_welf = 3]` `[flag: address_skipped_welf = false]` `[flag: address_topics += 1]`
   ↳ > "I grew up in a neighbourhood where you could go a long time without seeing any sign of the growth the ministers were announcing on the radio. When we report to you on the state of the country, I want the families who live there today to recognise the place we are describing."

→ hub

## topic-force | How We Stand

> "We also need to speak plainly about how we stand in the world. The world outside our borders is becoming more dangerous, and a country that cannot defend itself does not choose its own future. To our south is the Arennian Federation. To the east, across the sea, is Zharan. Their rivalry now reaches every part of Arvane, and they rarely ask smaller countries for permission. I will not try to frighten you, and I will not lie to you. The question is whether we face this on our own terms."

1. **"We will not be caught defenseless."** `[+2 FORCE]` `[flag: address_force = 1]` `[flag: address_skipped_force = false]` `[flag: address_topics += 1]`
   ↳ > "Those who guard this country, at the borders, on our streets and at sea, will have the means and the training to do it well. I take no pleasure in saying this. But a country that is unprepared in a dangerous time ends up taking orders from others. Peace is kept by those who are clearly ready to defend it. We will be ready, so that no one is tempted to threaten us."
2. **"I have seen what becomes of a republic that falls in love with its own armies."** `[-2 FORCE]` `[flag: address_force = 2]` `[flag: address_skipped_force = false]` `[flag: address_topics += 1]`
   ↳ > "When a republic puts its army first, the barracks grow and the schools go short. Generals start giving advice nobody asked for. Then one day the guns face inward. That will not happen here while I am in this office. Real security comes from people who have roads, clinics and something worth defending. We will keep what we need to be safe, and we will not buy weapons with money our children need."
3. **"We will carry a steady hand — neither rattling the sword nor casting it aside."** `[0 FORCE]` `[flag: address_force = 3]` `[flag: address_skipped_force = false]` `[flag: address_topics += 1]`
   ↳ > "Kunasai will prepare for the world as it is, not as we would like it to be, and not as the fearmongers describe it. We will not threaten our neighbours, and we will not disarm while larger powers compete around us. We will spend on defence what is sensible, and we will explain every coin of it."

→ hub

## promises | Commitments

⚙️ Each explicit pledge is optional, individually selectable once. These are broad outcome commitments; exact end-of-term measurement needs design and dependency audit. No instant economic improvement or automatic declaration of integrity.

1. **"Living standards will improve in every region."** `[show if: !flag.promised_CoL]` `[flag: promised_CoL = true]` `→ promise-col`
2. **"We will achieve substantial economic growth."** `[show if: !flag.promised_GDP]` `[flag: promised_GDP = true]` `→ promise-gdp`
3. **"Ordinary citizens will have a greater voice in government."** `[show if: !flag.promised_power]` `[flag: promised_power = true]` `→ promise-power`
4. **"Public appointments will be made on merit."** `[show if: !flag.promised_integrity]` `[flag: promised_integrity = true]` `→ promise-integrity`
5. **Return to the address.** `→ hub`

## promise-col

> "At the end of these four years, I want every region of Kunasai to be a better place to live. That includes the communities furthest from the capital. We will measure our progress, and I will be answerable to you for the results."

Applause comes from several parts of the square.

→ promises

## promise-gdp

> "I want to leave the next government with an economy considerably stronger than the one we inherit today. We should be creating new opportunities here in Kunasai, and producing more of the goods and services on which our future depends."

→ promises

## promise-power

> "I will seek changes that give people a greater say in the decisions that affect their lives. I want citizens across the country to have a meaningful opportunity to influence the work of their government."

→ promises

## promise-integrity

> "I ask everyone entrusted with public office under this administration to remember whom they serve. Appointments will be made according to the qualifications of the people who hold them. I intend to uphold that standard throughout my government."

A group near the front starts applauding, and others join them.

→ promises

## finish | Thank You

> "In the coming months, my ministers and I will meet with the states, the Senate and the organisations that serve our communities."

> "Thank you for the trust you have placed in me, and for sharing this day with me. Long live Kunasai."

A man near the front raises his daughter onto his shoulders. She waves a small national flag above the heads of the people around her.

⚙️ Witnesses for skipped topics. Plain statements; each person returns later (Fontes, Salgado, the Arennian ambassador, Marco Prestes, Voss).

1. **Look out over the square one last time**
   ↳ `[if: flag.address_skipped_econ]` As you step back, the Treasury minister slips his pencil into the spine of his notebook. The page facing you is blank.
   ↳ `[if: flag.address_skipped_struct]` Renata Salgado, your Justice minister, folds her copy of the notes at the page marked Courts.
   ↳ `[if: flag.address_skipped_iden]` In the diplomatic stand, the Arennian ambassador puts his phone away. He leans across to say something to the woman beside him.
   ↳ `[if: flag.address_skipped_welf]` Near the barrier, an old man in a union cap stops clapping. You know him well: Marco Prestes, from your old neighbourhood. He looks at you for a moment, then turns and leaves.
   ↳ `[if: flag.address_skipped_force]` General Aldric Voss, your Defense minister, stands at the edge of the balcony in uniform. He moves aside to give the ushers room.

## curtain

One of the guards holds the door open for you. Inside the palace, a member of staff is waiting to escort you to the next reception.

→ END
