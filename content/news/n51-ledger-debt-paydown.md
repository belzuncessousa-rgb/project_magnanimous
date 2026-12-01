---
id: n51-ledger-debt-paydown
paper: ledger
chapter: 5
turn: 1
when: "flag.debt_second == 'paydown' && !(flag.debt_second == 'repudiate') && !(flag.debt_second == 'suspend') && !(flag.debt_second == 'bonds') && !(flag.debt_second == 'zharan' || flag.debt_second == 'federation')"
priority: 1
# ⚙️ 5.1 term-debt-second, debt_second = paydown: restraint; it debits the room for the mid-term allocation.
---

# Treasury Pays Down Principal

The Treasury has used part of its balance to pay principal on the public debt. Minister Fontes said interest will weigh a little less on every budget from now on. Ministers who had plans for the balance were told on Monday.
