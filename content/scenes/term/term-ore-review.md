---
id: term-ore-review
title: "The Return Freight"
kind: briefing
location: capital
required: false
when: "flag.ore_offtake == 'concession' && flag.export_order == 'signed' && flag.export_operating && flag.ore_concession_shipped && !flag.export_terms"
background: president-office
portraits: [aroun, marne]
---

## opening

Marne brings a wooden crate into your office. He has to turn sideways to get it through the door. The address on the lid is a grocer's in the capital.

> **Tobias Marne:** "It was full of beans when it left here. The grocer paid to have them sent to the port, but the ore buyer had first call on the space. The lorry brought the whole lot back."

> **Lara Vento:** "What happened to the beans?"

> **Tobias Marne:** "Sold at the gate. The grocer had to buy a second lot in town. He sent you the box because he says you can have it for what he got for the first lot."

Aroun has brought an amendment signed by the buyer. The space for your name is empty.

> **Celeste Aroun:** "They'll give up priority if we let them take less at the ordinary rate. The yard will earn less on every departure. We can put other loads back on the books this week."

> `[if: flag.rail_export_order == 'reserved' && flag.rail_export_review != 'released']` **Celeste Aroun:** "It covers the ore contract alone. The morning trains in Tapira are under a separate agreement."

1. **"Keep the order at full volume."** `[flag: export_terms = retained]`
   ↳ > **Tobias Marne:** "Then I'll give the grocers the dates the yard can guarantee, even if it's a very short list."
2. **"Sign the amendment. Put the grocers back on the schedule."** `[flag: export_terms = revised]` `[federation relation -1]`
   ↳ > **Celeste Aroun:** "I'll take their copy round to the embassy. They were counting on the larger deliveries for the rest of the year."
   ↳ Marne gets as far as the door before he remembers the crate.

→ END
