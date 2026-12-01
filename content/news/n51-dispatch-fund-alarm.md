---
id: n51-dispatch-fund-alarm
paper: dispatch
chapter: 5
turn: 1
when: "(flag.debt_second == 'repudiate' || flag.debt_second == 'suspend') && !(flag.debt_second == 'zharan') && !(flag.debt_second == 'federation') && flag.federation_preferences_cut_turn != turnIndex"
priority: 2
foreign: true
# ⚙️ 5.1 term-debt-second, repudiation or suspension, seen from the creditors. Royce returns.
---

# The Fund's Board Meets on Kunasai

The Fund's board met in special session on Kunasai. Anselm Royce, who led its last mission, is returning to the capital. Both great powers issued statements. Neither offered money.
