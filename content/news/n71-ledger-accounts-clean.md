---
id: n71-ledger-accounts-clean
paper: ledger
chapter: 7
turn: 1
when: "(flag.clean_ledger_rate || flag.debt_second == 'paydown') && !(flag.arrears > 0)"
priority: 1
# ⚙️ A clean ledger or principal paid down: restraint, recorded (term-treasury-late).
---

# No Overdue Bills on the Opening Statement

The Treasury begins the election year with no payments overdue. The Ledger has asked for the principal schedule alongside the interest bill, so readers can see what will fall due before the handover.
