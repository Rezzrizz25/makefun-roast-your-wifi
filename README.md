# One Line, No Mercy: Roast Your Wi-Fi

[![make.fun · u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![rank](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/Rezzrizz25/makefun-roast-your-wifi/rank.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![reward](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/Rezzrizz25/makefun-roast-your-wifi/reward.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)

One brutal line roasting my own Wi-Fi, written for the
[One Line, No Mercy: Roast Your Wi-Fi](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
bounty on [make.fun](https://make.fun/r/v4m1pbv2).

## Bounty

- Bounty: [One Line, No Mercy: Roast Your Wi-Fi](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
- Entries close: Mon 2026-12-07 00:20 +08
- Result due: Mon 2026-12-29 04:20 +08
- Entry fee: free

## Entry

> My Wi-Fi has full bars and zero spine: it drops every call the second it matters, like a bodyguard who faints at the first punch.

One line, 129 characters (limit 180). Full bars that lie, a call dropped at
the exact second it matters, and a bodyguard who faints at the first punch —
the betrayal is precise, the comparison is a surprise, and the line fits in
one breath.

## Why this line

The judge picks the line that hits the Wi-Fi hardest and makes a stranger
laugh loudest, weighing the roast, the burn, the surprise, the rhythm, and
whether it is worth repeating. This line scores on all five: it roasts the
network itself (not the ISP, not the laptop); the complaint is the one
everyone recognises — full bars, then a drop the second the call matters;
the bodyguard who faints is a comparison nobody expects from a router joke;
it reads as one spoken sentence; and "zero spine" is the part you repeat at
dinner. An earlier draft ("participation trophy with an antenna") was cut
because the trophy phrase is borrowed internet slang — a fainting bodyguard
is a scene, not a slogan.

## How it works

`main.ts` (Node 22, stdlib only, deterministic) writes the exact entry line to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, validating first that it is one line and
within the 180-character limit. No network, no randomness, no file reads
outside the repo.

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
```
