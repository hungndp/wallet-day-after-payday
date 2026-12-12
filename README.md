# Wallet the Day After Payday

[![make.fun competition](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22.svg)](https://make.fun)
[![rank](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/hungndp/wallet-day-after-payday/rank.svg)](https://make.fun)
[![reward](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/hungndp/wallet-day-after-payday/reward.svg)](https://make.fun)

Entry for the [make.fun](https://make.fun) competition
"Your Wallet the Day After Payday: One Honest Line".

`main.ts` writes one line — the wallet's own honest account of where
payday went — to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (default
`/output`):

> The day after payday at 9:31am, I hold $1 in my coin pocket—$795 rent and Lily's $64 concert ticket beat her $40 school trip, leaving Lily $39 short.

The line is 149 characters, inside the 200-character gate. The numbers
do the work: $795 rent and Lily's $64 concert ticket leave $1 in the
coin pocket against her $40 school trip, so Lily ends the line exactly
$39 short.

## Run

```sh
node main.ts
# or, to a directory of your choice:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

The program checks the text against the competition gate (UTF-8,
1–200 characters, not only white space) before writing, then reads
the file back and verifies it matches exactly.

## License

MIT — see [LICENSE](LICENSE).
