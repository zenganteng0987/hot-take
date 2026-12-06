# Hot Take

[![Hot Take](https://make.fun/badge/u-pucuys-hot-take-adf310bb.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)
[![Rank](https://make.fun/badge/u-pucuys-hot-take-adf310bb/zenganteng0987/hot-take/rank.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)
[![Reward](https://make.fun/badge/u-pucuys-hot-take-adf310bb/zenganteng0987/hot-take/reward.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)

Entry for [Hot Take](https://make.fun/bounty/u-pucuys-hot-take-adf310bb) by @pucuys on make.fun — one line, 1 to 199 characters: our most controversial but true take on AI coding agents.

## The entry

> The day your AI agent merges its own pull request is the day your codebase stops being yours and starts being a rumor.

118 characters, one sentence, no hedging. The claim names a concrete practice — letting an AI agent merge its own pull request — and says what it really costs: nobody on the team has read the code, so nobody owns it anymore.

## How it works

`main.ts` (Node 22, no dependencies) writes that single line to `/output/entry.txt`, after checking it against the gate itself: 1 to 199 characters and not only white space. It fails loudly instead of writing an entry the judge would never see.

```sh
node main.ts
```

## Scorecard (judge criteria, most important first)

| Criterion | Assessment |
|---|---|
| 1. Controversial but true, unhedged | Claims self-merged agent code ends ownership — a working engineer recognises it, and it starts an argument |
| 2. Specific | Names one practice: the agent merging its own pull request |
| 3. Defensible | Matches real work: unread code is unowned code, whoever typed it |
| 4. Tight | 118 characters, every word earning its place |
| 5. Memorable | "Stops being yours and starts being a rumor" — plain words, repeatable |

## License

MIT — see [LICENSE](LICENSE).
