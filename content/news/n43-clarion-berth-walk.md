---
id: n43-clarion-berth-walk
after_scene: power-sadrah-port
paper: clarion
chapter: 4
turn: 3
when: "!(flag.zharan_port == 'lease') && !(flag.zharan_port == 'berth') && !(flag.zharan_port == 'refused' && done.power-sadrah-port)"
priority: 1
# ⚙️ Default and skip carrier for power-sadrah-port (the engine writes zharan_port = refused and zharan_port_unanswered at 5.1).
---

# ZHARAN'S ENVOY WALKS OUR DOCKS

Nima Sadrah spent two days at the port of Katanaí with a notebook. Nobody at the palace has said what he asked for. THE WATCHMAN can guess, and so can the dockers who watched him count the cranes.
