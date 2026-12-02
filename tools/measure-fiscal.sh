#!/bin/sh
# Prints the measured tables of the economy lines and the fiscal lines (tests/routes/economy-shape.test.ts,
# tests/routes/fiscal-rules.test.ts). Usage: sh tools/measure-fiscal.sh [1|2]   (2 adds every line turn by turn)
TRACE=${1:-1} npx vitest run tests/routes/fiscal-rules.test.ts 2>&1 | grep -E '^\| |^[a-z].*(\{|not signed|unaffordable)|^[A-Za-z:, +-]+$|✓|❯|×|Tests|expected|AssertionError'
