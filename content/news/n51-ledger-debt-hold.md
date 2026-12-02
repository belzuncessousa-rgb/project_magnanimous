---
id: n51-ledger-debt-hold
paper: ledger
chapter: 5
turn: 1
when: "!(flag.debt_second == 'repudiate') && !(flag.debt_second == 'suspend') && !(flag.debt_second == 'bonds') && !(flag.debt_second == 'zharan' || flag.debt_second == 'federation') && !(flag.debt_second == 'paydown')"
priority: 1
# ⚙️ 5.1 term-debt-second, the schedule kept or the Fund's loan rolled over (debt_second = hold / rollover).
---

# The Debt Stays on Its Schedule

The Treasury sitting of the mid-term changed nothing in the way Kunasai owes. The Fund's loan continues on its terms. Minister Fontes said that a schedule kept is also a decision.
