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

Salgado has laid two short reports side by side on the table.

The first is from the upper Ibira. A federal police post at a river landing was overrun in the night. The district officer attached the names of the people on duty and the families he has been able to reach.

The second is from Ibicuí. The passengers on a bus above Katanaí were made to get off before it was burned. They reached the depot on foot. The driver went back to check the names against the passenger list.

> **Renata Salgado:** "The first report names the Red Tree. The bus driver names the Piranhas. Justice has opened two files. The reports came in on the same night."

> `[if: flag.informants == 1]` **Darian Kesht:** "When we arrested those three in public last spring, I told you to expect trouble. I think at least some of what happened last night goes back to those arrests."

> `[if: flag.cartel_strike]` **Aldric Voss:** "The landings and the terminal were back on their schedules after November. This morning the district offices are asking whether to send passengers home."

> `[if: flag.cartels_watch_loud && !flag.cartel_strike && flag.informants != 1]` **Renata Salgado:** "We said in your first month that we were watching them. They have decided to find out what that means."

⚙️ The understanding withdrawn at the security cabinet (`cartel_retracted`, 3.3): Kesht carried that message himself and answers for how it was heard.

> `[if: flag.cartel_retracted]` **Darian Kesht:** "I told my contacts on the river in November that there was no agreement with us. By then somebody had already been spending money on the assumption there was."

> `[if: flag.security_coop.federation == 'full']` **Darian Kesht:** "The Arennian officers at the joint post were not touched. Everyone on the river has noticed that as well."

> `[if: flag.informants == 2 && flag.budget.intelligence != 'cut']` **Darian Kesht:** "We had warning of trouble on the road. The report from the river was the first I heard of the attack there."

> **Darian Kesht:** "The landing office and the bus depot are both asking what they can tell people waiting to travel this morning. I have their numbers if you want them called back."

→ decide

## decide

⚙️ Three answers. Police and courts: lawful and slow; Salgado's answer. The army: fast, costs money now, makes the army stronger in the country (armed-forces dossier C0) and Ibira afraid of both sides; Voss's answer. A truce: the war ends this week and the river belongs to them a little more (it moves toward the cartels' order, `cartel_dominance`); nobody in the room proposes it, Kesht says what it is. Compass: army +2 FORCE; truce -1 FORCE; police and courts +1 STRUCT.

> **Aldric Voss:** "The army can go upriver under your order. The district offices will need a contact to answer for closures and complaints while it is there."

> **Renata Salgado:** "Give me the prosecutors and the federal police and it stays inside the law. It will take the rest of your term."

> **Darian Kesht:** "There's an offer of a truce. Anyone at the landings would still have to deal with whoever has been setting the terms there."

1. **"Police and courts. It stays inside the law."** `[flag: cartel_war = true]` `[flag: cartel_war_response = police]` `[salgado loyalty +1]` `[voss loyalty -1]` `[cartels opinion -1]` `[federation relation +1]` `[tarev relation -1]` `[+1 STRUCT]` `[flag: path_hold += 1]`
   ↳ > **Renata Salgado:** "Then I need every case built to stand in court. I'll tell the families of the men at the post that it will be slow."
2. **"Send the army upriver."** `[cost: 8 FC]` `[flag: cartel_war = true]` `[flag: cartel_war_response = army]` `[voss loyalty +2]` `[salgado loyalty -1]` `[armed_forces capacity_rv +3]` `[armed_forces opinion +1]` `[cartels opinion -2]` `[approval -2 @ ibira]` `[approval +2 @ tekoku, tapira]` `[federation relation +1]` `[tarev relation -1]` `[+2 FORCE]` `[flag: path_harden += 1]`
   ↳ > **Aldric Voss:** "The order goes out tonight. I will give you a report every week, and I will sign each one."
3. **"Find out what they want. Quietly."** `[flag: cartel_war = truce]` `[flag: cartel_accommodation = 2]` `[kesht loyalty -2]` `[salgado loyalty -2]` `[cartels opinion +2]` `[flag: corruption += 1]` `[-1 FORCE]` `[flag: voice += 1]` `[flag: path_corrupt += 1]`
   ↳ > **Darian Kesht:** "I'll bring you the terms. The families will still have to ask who's taking complaints at the landing."

→ END
