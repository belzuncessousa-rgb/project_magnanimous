---
id: term-cartel-war
title: "The Morning After"
kind: crisis
location: capital
token: security
required: true
order: -18
defense_office: true
background: president-office
portraits: [voss, salgado, kesht]
---

⚙️ Crisis scene (content/crises.json `cartel_war`; cartels dossier, "antagonise early into war"). Fires from 5.1 when the cartels were provoked while still strong: public arrests at 2.1, an open operation at 3.3 (`cartel_strike`), the public watch of 1.1, the Federation's help on the river. A police post upriver was overrun last night and a bus was burned in the Katanaí periphery: for a week the Red Tree and the Blue Piranhas are on the same side. Tone: the morning after; nobody in the room raises their voice. No figures.
⚙️ Who answers for what. Kesht for the three arrests (`informants == 1`) and for what his service can still see (`informants == 2`, `budget.intelligence`). Voss for the operation Lara ordered at the security cabinet (`cartel_strike`) and for what the army can do now (`budget.defense`). Salgado for the courts (`initiative.judicial`) and for the announcement of the first month (`cartels_watch_loud`). Each of them wants something of their own: Voss the order and the budget that follows it, Salgado a war that stays inside the law, Kesht time.
⚙️ The decision writes `cartel_war` (true / 'truce') and `cartel_war_response` (police / army). Engine: src/game/security.ts (every turn of the war: stability in Ibira and Ibicuí, boats stopped every other turn, escorts for a project under construction, capacity taken from the cartels; won when their capacity is low enough). Who answers later: the mayor on the Ibira visit (his line follows `cartel_war_response`), the closed crossings (`diplomacy-tarev-border`, the war's second beat: an open war fills that meter, and Voss or Salgado reports there on the response chosen here), the case lists (7.2: a war that was won, `cartel_war == 'won'`, lets a backed investigation finish), the Ibira and Ibicuí campaign stops (8.2), the epilogue. Warning for the palace chain: Kesht says here, at least one turn before any attempt, that the next target is nearer to her.

## opening

There are two reports on the table and neither is long.

The first is from the upper Ibira. A federal police post at a river landing was overrun in the night. The district officer who wrote it was not there; he lists the names of the men who were.

The second is from Ibicuí. A bus was stopped on the ring road above Katanaí, emptied and burned. Nobody was hurt. The driver was told to say who had done it.

> **Renata Salgado:** "Upriver it was the Red Tree. In the city it was the Blue Piranhas. They don't like each other. Last night they did the same thing on the same night."

> `[if: flag.informants == 1]` **Darian Kesht:** "In the spring we arrested three of their people in public. I told you then what it would cost us. This is part of the bill."

> `[if: flag.cartel_strike]` **Aldric Voss:** "We moved on the landings and the terminal in November. We took what we could reach. What we could not reach has now answered."

> `[if: flag.cartels_watch_loud && !flag.cartel_strike && flag.informants != 1]` **Renata Salgado:** "We said in your first month that we were watching them. They have decided to find out what that means."

⚙️ The understanding withdrawn at the security cabinet (`cartel_retracted`, 3.3): Kesht carried that message himself and answers for how it was heard.

> `[if: flag.cartel_retracted]` **Darian Kesht:** "In November I let the river know there was no understanding with this government. Somebody there had already spent what he thought it was worth."

> `[if: flag.security_coop.federation == 'full']` **Darian Kesht:** "The Arennian officers at the joint post were not touched. Everyone on the river has noticed that as well."

> `[if: flag.informants == 2 && flag.budget.intelligence != 'cut']` **Darian Kesht:** "My people inside heard about the bus two hours before. Not about the post. That is the limit of what I can see."

> **Darian Kesht:** "One more thing, and I will say it once. People who burn a bus to be seen are looking for the next thing to be seen doing. I am moving two more officers to your detail today."

→ decide

## decide

⚙️ Three answers. Police and courts: lawful and slow; Salgado's answer. The army: fast, costs money now, makes the army stronger in the country (armed-forces dossier C0) and Ibira afraid of both sides; Voss's answer. A truce: the war ends this week and the river belongs to them a little more (it moves toward the cartels' order, `cartel_dominance`); nobody in the room proposes it, Kesht says what it is. Compass: army +2 FORCE; truce -1 FORCE; police and courts +1 STRUCT.

> **Aldric Voss:** "Give me the order and two battalions go upriver this week. It will be over sooner. It will not be clean."

> **Renata Salgado:** "Give me the prosecutors and the federal police and it stays inside the law. It will take the rest of your term."

> **Darian Kesht:** "There is a third way and I am obliged to name it. Somebody can be sent to ask what they want. They will want the river."

1. **"Police and courts. It stays inside the law."** `[flag: cartel_war = true]` `[flag: cartel_war_response = police]` `[salgado loyalty +1]` `[voss loyalty -1]` `[cartels opinion -1]` `[federation relation +1]` `[tarev relation -1]` `[+1 STRUCT]` `[flag: path_hold += 1]`
   ↳ > **Renata Salgado:** "Then I need every case built to stand in court. I'll tell the families of the men at the post that it will be slow."
2. **"Send the army upriver."** `[cost: 8 FC]` `[flag: cartel_war = true]` `[flag: cartel_war_response = army]` `[voss loyalty +2]` `[salgado loyalty -1]` `[armed_forces capacity_rv +3]` `[armed_forces opinion +1]` `[cartels opinion -2]` `[approval -2 @ ibira]` `[approval +2 @ tekoku, tapira]` `[federation relation +1]` `[tarev relation -1]` `[+2 FORCE]` `[flag: path_harden += 1]`
   ↳ > **Aldric Voss:** "The order goes out tonight. I will give you a report every week, and I will sign each one."
3. **"Find out what they want. Quietly."** `[flag: cartel_war = truce]` `[flag: cartel_accommodation = 2]` `[kesht loyalty -2]` `[salgado loyalty -2]` `[cartels opinion +2]` `[flag: corruption += 1]` `[-1 FORCE]` `[flag: voice += 1]` `[flag: path_corrupt += 1]`
   ↳ > **Darian Kesht:** "I will send someone who has never worked for me. The post will be rebuilt. It will be theirs to tolerate."

→ END
