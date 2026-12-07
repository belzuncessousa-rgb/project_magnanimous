---
id: n51-ledger-debt-paydown
paper: ledger
chapter: 5
turn: 1
when: "flag.debt_second == 'paydown' && !(flag.debt_second == 'repudiate') && !(flag.debt_second == 'suspend') && !(flag.debt_second == 'bonds') && !(flag.debt_second == 'zharan' || flag.debt_second == 'federation')"
priority: 1
# ⚙️ 5.1 term-debt-second, debt_second = paydown: restraint; it debits the room for the mid-term allocation.
---

# Treasury Reviews Principal Payments

The Treasury has reviewed the amount it can put towards principal each quarter. Payments fall due at the close of the quarter. Departments will have to allow for them before committing the balance.
