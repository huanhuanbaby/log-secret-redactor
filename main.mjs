import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

// Mask API keys, then emails, then cards, in that order: each pass sees
// the previous pass's replacements, exactly as the brief specifies.
//
// The file is read and written as latin1, which maps bytes 1:1 to code
// points. Every pattern character is ASCII and bytes >= 0x80 are
// non-word characters under both readings, so matches are identical to
// the UTF-8 reading while every other byte (multi-byte characters, CR,
// spacing, a missing final newline) round-trips unchanged -- and no
// UTF-8 decode/encode is paid for. Cheap marker checks skip a regex
// pass entirely on logs that cannot contain that kind of secret.
const id = readdirSync('/input').find((f) => f.endsWith('.in')).slice(0, -3);
let text = readFileSync(`/input/${id}.in`, 'latin1');
if (text.includes('_'))
  text = text.replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]');
if (text.includes('@'))
  text = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]');
if (/[0-9]/.test(text))
  text = text.replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');
writeFileSync(`/output/${id}.out`, text, 'latin1');
