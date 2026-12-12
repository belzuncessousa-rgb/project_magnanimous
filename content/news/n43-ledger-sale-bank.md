---
id: n43-ledger-sale-bank
after_scene: institution-tax-notice
paper: ledger
chapter: 4
turn: 3
when: "flag.bank_sold && !(flag.port_authority_sold) && !(flag.utility_sold)"
priority: 1
# ⚙️ 4.3 institution-tax-notice, the development bank sold (control.development_bank = private).
---

# State Development Bank Sold

The Treasury has sold the state development bank. Its loans to farms and small factories pass to private hands. Minister Fontes said the state will no longer lend where it cannot count. Borrowers in Tapira and Mognagna are reading their contracts.
