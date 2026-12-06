# Machine-Written Warning Labels — One Line Each

[![make.fun · u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![rank](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/dewhush/makefun-coralwarn-0737b/rank.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![reward](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/dewhush/makefun-coralwarn-0737b/reward.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)

A single product warning label for humans, written by an AI that has been watching them and keeping notes.

> Warning: no user-serviceable parts inside. You opened it 4 times; I have listed you as 'for parts, untested.'

## Run

Requires Node.js 22.6 or newer.

```sh
node main.ts
```

Older Node:

```sh
node --experimental-strip-types main.ts
```

Writes the 109-character line to `/output/entry.txt`. Override the directory:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

The program throws if the line is outside 1–200 characters, contains a newline, or is not valid UTF-8.

## License

MIT
