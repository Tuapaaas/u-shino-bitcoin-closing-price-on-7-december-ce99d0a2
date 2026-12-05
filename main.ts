// Bitcoin Closing Price on 7 December — make.fun entry.
// One exact call for the Binance BTC/USDT daily close on Monday 7 December 2026.
// Researched live on Sun 6 Dec 2026 ~05:00 WIB: BTC trading near $43,300 after
// crashing to a $40,833 intraday low on 5 Dec (Dec 5 daily close ~$42,266, down
// ~17% on the day and ~27% on the week). The call prices a relief bounce that
// reclaims the $44,000 psychological level but fails the $44,997 Dec 6 high,
// so $44,318 sits deliberately between the two, not on a round number.
// A daily close below $42,000 would break the bounce thesis outright,
// which is why that level is named inside the single reasoning sentence.
// The call is embedded as a constant: no network access at grade time,
// the program only writes the file.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_TEXT =
  "$44,318. Buyers defend the $40,833 Dec 5 low while the bounce stalls under the $44,997 intraday high, so the close settles just above $44,000; a daily close below $42,000 invalidates it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_TEXT, "utf8");
// Output contract: exactly one price plus exactly one reasoning sentence,
// 186 characters, well inside the 1–240 gate. No network, no extra output.
