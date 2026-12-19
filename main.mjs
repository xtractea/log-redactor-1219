import { readFileSync } from 'node:fs';

const KEY = /(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const CARD = /\b(?:\d{4}[- ]?){3}\d{4}\b/g;

let text = readFileSync(0, 'utf8');
// Each pattern needs its trigger character; absent trigger => pass is a no-op.
if (text.includes('_')) text = text.replace(KEY, '[KEY]');
if (text.includes('@')) text = text.replace(EMAIL, '[EMAIL]');
if (/\d/.test(text)) text = text.replace(CARD, '[CARD]');
process.stdout.write(text);
