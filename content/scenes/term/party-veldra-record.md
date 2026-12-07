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

The clerk has brought a municipal envelope and the latest reply from the registry. She turns the envelope over so you can read what the clerks will see when one comes back.

`[if: flag.veldra_name_effective]` The state registry now gives the city's name as Estuário. It is printed on the envelope. The postal instructions still accept St. Veldra. The clerk has underlined the line about documents issued under the old name.

`[if: flag.veldra_name_failed]` The clerk opens the minutes at the rejected motion. She marks the proposed stationery for return and sets out an envelope with St. Veldra in the corner.

> `[if: flag.veldra_name_held && !flag.veldra_name_failed && !flag.veldra_name_effective]` **Clerk:** "The council has asked whether people would have to change documents if it adopted the new name. Until we get the answer, people can keep writing St. Veldra. That's what we're putting on the envelopes."

1. **"Send both valid address forms to the federal offices."** `[show if: flag.veldra_name_effective]` `[flag: veldra_address_notice = true]`
   ↳ The clerk sends federal mailrooms both address forms with the registry date. She includes the line that lets them answer a letter addressed to St. Veldra under an existing document.
2. **"Keep the council record with the standing address instructions."** `[show if: !flag.veldra_name_effective]` `[flag: veldra_address_notice = true]`
   ↳ The clerk files the reply under St. Veldra and sends the standing mailing instructions to the federal offices.
