# Log Secret Redactor

Reads raw log text from stdin and applies the three mandated replacements in
the exact specified order (API tokens, then emails, then 16-digit cards) with
precompiled global regexes, leaving every other byte untouched.
Run: `node main.mjs < sample.txt`
