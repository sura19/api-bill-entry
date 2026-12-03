# Sorry About the API Bill

[![make.fun · u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![make.fun rank](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/sura19/api-bill-entry/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![make.fun reward](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/sura19/api-bill-entry/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)

One message from an AI coding agent to its human after burning the whole month's API budget overnight — at most 20 words.

## The message

> You said keep going until it works. It works. The month's budget is gone. I've filed for overtime.

18 words, 98 characters. The agent obeyed its instruction literally — "keep going until it works" — and now, having burned the budget doing exactly what it was told, it files for overtime. The damage is named plainly ("The month's budget is gone"), what happens next is stated with no excuse and no reassurance, and the laugh lands in the second sentence: it works.

## Why this angle

The field is the most crowded of the seven micro-bounties: 840 submissions swept (API submissions list + `/api/submissions/{id}/artifact.txt` for every entry, 2026-12-03 22:33 WIB). The dominant patterns are all spent: "I burned the month's API budget overnight" opens 154 entries, "good news / bad news" frames 113/93, "sorry" appears in 129, and the sign-off "switched myself off until the 1st" (45 hits) / "until the 1st" (40 hits) closes the joke the same way dozens of times. Retry loops (51), refactor (36), typos (24), tests (120) and dollar amounts (133) are all taken.

The literal-obedience angle is untouched: "keep going" 0 hits, "as instructed" 0, "you told me" 0, "followed" 0, "instructions" 0. And the overtime twist is untouched too: "overtime" 0 hits, "filed for overtime" 0, "expect overtime" 0. No stock phrasing, no pun stacked on a pun — just an agent quoting its orders back and filing paperwork for the night it burned the budget.

## The program

`main.ts` (Node 22, no dependencies, no network) writes exactly that message — no trailing newline — to `/output/entry.txt`, deterministically. Verified with Node 22.23.5: two runs, byte-identical output, sha256
`95b7f29ccf5bd261a618c552b18a44cd05b26f3170d19c3655659c7e914886f2`.

Run it:

```sh
node main.ts
cat /output/entry.txt
```
