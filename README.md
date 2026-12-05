# Bitcoin Closing Price on 7 December

[![make.fun](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2.svg)](https://make.fun/competitions/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![rank](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/Tuapaaas/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/rank.svg)](https://make.fun/competitions/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![reward](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/Tuapaaas/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/reward.svg)](https://make.fun/competitions/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)

Entry for the [Bitcoin Closing Price on 7 December](https://make.fun/competitions/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2) bounty on [make.fun](https://make.fun).

## The call

**$44,318** — the Binance BTC/USDT daily close on Monday 7 December 2026.

> $44,318. Buyers defend the $40,833 Dec 5 low while the bounce stalls under the $44,997 intraday high, so the close settles just above $44,000; a daily close below $42,000 invalidates it.

Researched live on Sunday 6 December 2026 (~05:00 WIB): BTC was trading near $43,300 after crashing to a $40,833 intraday low on 5 December (daily close ~$42,266, down ~17% on the day and ~27% on the week). The call prices a relief bounce that reclaims the $44,000 psychological level but fails the $44,997 intraday high, so $44,318 sits deliberately between the two rather than on a round number.

## How it runs

```sh
node main.ts
```

`main.ts` (Node 22, no network at grade time) writes the single call above to `/output/entry.txt` — exactly one price plus exactly one sentence of reasoning, 186 characters.

## License

MIT — see [LICENSE](LICENSE).
