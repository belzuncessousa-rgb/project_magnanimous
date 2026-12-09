---
id: party-veldra-record
title: "The City's Decision"
kind: briefing
location: ibicui
required: false
when: "(chapter > 5 || (chapter == 5 && turn >= 2)) && (flag.veldra_name_effective || flag.veldra_name_failed || flag.veldra_name_held)"
background: president-office
portraits: []
---

## opening

The clerk hands you the registry's reply. She's brought along one of the council's envelopes to show you the return address.

`[if: flag.veldra_name_effective]` The state registry now gives the city's name as Estuário. It is printed on the envelope. The postal instructions still accept St. Veldra. The clerk has underlined the line about documents issued under the old name.

`[if: flag.veldra_name_failed]` The clerk opens the minutes at the rejected motion. She marks the proposed stationery for return and sets out an envelope with St. Veldra in the corner.

> `[if: flag.veldra_name_held && !flag.veldra_name_failed && !flag.veldra_name_effective]` **Clerk:** "The council has asked whether people would have to change documents if it adopted the new name. Until we get the answer, people can keep writing St. Veldra. That's what we're putting on the envelopes."

1. **"Send both valid address forms to the federal offices."** `[show if: flag.veldra_name_effective]` `[flag: veldra_address_notice = true]`
   ↳ The clerk sends federal mailrooms both address forms with the registry date. She underlines the instruction about replying to anyone whose papers still say St. Veldra.
2. **"Keep the council record with the standing address instructions."** `[show if: !flag.veldra_name_effective]` `[flag: veldra_address_notice = true]`
   ↳ The clerk writes St. Veldra on the file tab. "The postman knows both names. It's the machine in the sorting office I have trouble explaining things to." She sends the standing address to the federal offices.
