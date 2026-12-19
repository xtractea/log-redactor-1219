import { readFileSync } from 'node:fs';

const KEY = /(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const CARD = /\b(?:\d{4}[- ]?){3}\d{4}\b/g;

let text = readFileSync(0, 'utf8');
// One pass collects every trigger flag up front instead of rescanning the
// whole log per pattern. Flags stay valid across passes: the replacement
// markers '[KEY]' / '[EMAIL]' introduce no '_', '@', or digit, so a pass
// whose trigger was absent originally is still a no-op later.
let hasUnderscore = false;
let hasAt = false;
let digitCount = 0;
for (let i = 0; i < text.length; i++) {
  const c = text.charCodeAt(i);
  if (c === 95) hasUnderscore = true; // '_'
  else if (c === 64) hasAt = true; // '@'
  // A card needs 16 digits; counting past 16 buys nothing.
  else if (c >= 48 && c <= 57 && digitCount < 16) digitCount++;
  // Every pass is already armed; the rest of the scan cannot change that.
  if (hasUnderscore && hasAt && digitCount === 16) break;
}
if (hasUnderscore) text = text.replace(KEY, '[KEY]');
if (hasAt) text = text.replace(EMAIL, '[EMAIL]');
// Fewer than 16 digits in the whole log => no card can match, skip the pass.
if (digitCount === 16) text = text.replace(CARD, '[CARD]');
process.stdout.write(text);
