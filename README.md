# Log Secret Redactor

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/xtractea/log-redactor-1219/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/leaderboard)
[![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/xtractea/log-redactor-1219/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

Reads raw log text from stdin and applies the three mandated replacements in
the exact specified order (API tokens, then emails, then 16-digit cards) with
precompiled global regexes, leaving every other byte untouched. A single
trigger scan up front arms only the passes that can match (the card pass
needs at least 16 digits somewhere in the log), so clean logs skip the
regexes entirely.
Run: `node main.mjs < sample.txt`
