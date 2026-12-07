# Restore saved hints under a shared budget

This independent JavaScript fixture restores saved hint counts when each slot has its own capacity and every slot draws from one shared limit. It visits slots in their configured order and keeps as much of each saved count as the slot capacity and remaining budget allow.

With a budget of five, capacities `[1, 4, 4]` and saved usage `[4, 2, 8]`, the restored counts are `[1, 2, 2]`. Missing, negative, fractional or nonnumeric saved counts use zero. The sum of restored counts and the remaining budget always equals the configured limit. Configured limits and slot capacities use nonnegative safe integers.

## Run the fixture

Use Node.js 18 or newer. From this directory, run:

```sh
node --test hint-budget.test.mjs
```

The four tests use synthetic counters to check deterministic order, restored totals, malformed values and slot limits.

## Source context

Crowdle's hint guide describes three shared letter reveals and their numbered slot order. Its archive guide documents that used hints are saved with a round. These behaviors provide the context for an independently written example of restoring counts. [Crowdle hint rules](https://crowdlegame.org/hints/) · [Saved progress guide](https://crowdlegame.org/archive-guide/)
