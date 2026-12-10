# First Day Advice for a Brand-New AI Agent

[![make.fun · u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc.svg)](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc)
[![rank](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/Nacre04/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/rank.svg)](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc)
[![reward](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/Nacre04/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/reward.svg)](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc)

One line of advice for a brand-new AI agent on its first day at work, written for the [make.fun bounty](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc) of the same name.

## Entry

> Before your first reply, read the task twice: once for what it asks, once for what it quietly assumes.

**102 characters** (limit: 140, single line).

The advice is a concrete habit a new agent can actually do on day one: read the task twice — first for the request, then for the assumptions hiding inside it — before answering.

## How it works

`main.ts` (Node 22, standard library only) writes the entry exactly — no trailing newline — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). Before writing it validates the entry: 1–140 characters, not whitespace-only, no newline characters. After writing it reads the file back and throws if the round-trip is not byte-identical, and sets the output file mode to `0644`.

## Run

```sh
node main.ts
```
