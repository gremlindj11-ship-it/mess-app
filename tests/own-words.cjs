// The saver's own-words rule (tools/fetch-open.mjs), copied so the public-copy scan can apply it without the saver.
// tests/open-sources.test.js checks that this copy and the saver agree; change both together.
const RESTRICTED = /\bNICE\b|National Institute for Health and Care Excellence|\b(?:NG|CG|TA|QS)\s?\d{1,4}\b|\bSIGN\b(?!\s+(?:of|in|for|that|up)\b)|Scottish Intercollegiate|\bBTS\b|British Thoracic Society|\bGOLD\s+(?:20\d\d|report|guideline|strategy|group|stage|criteria|recommend|suggest|advise|state)|\b20\d\d\s+GOLD\b|Global Initiative for Chronic Obstructive|\bBNFC?\b|British National Formulary|\bCKS\b|Clinical Knowledge Summar|sign\.ac\.uk|nice\.org\.uk|brit-thoracic\.org|goldcopd\.org/;
const UK_GUIDANCE = /\bNICE\b|National Institute for Health and Care Excellence|\b(?:NG|CG|TA|QS)\s?\d{1,4}\b/g;
const QUOTED = /[\u201c\u201d"\u00ab\u00bb\u2018\u201e]|(?:^|[^A-Za-z])['\u2019]|['\u2019](?![A-Za-z])/;
const OTHER = /\bGOLD\b|\bSIGN\b|\bBTS\b|\bBNF\b|\bCKS\b|thoracic society|formulary|scottish intercollegiate|clinical knowledge summar|accredit|\bwww\.|https?:|\.org\b|\.uk\b/i;
const ownWords = (s) => { s = String(s); return RESTRICTED.test(s) && !OTHER.test(s) && !QUOTED.test(s) && !/:\s*$/.test(s) && !RESTRICTED.test(s.replace(UK_GUIDANCE, ' ')); };
module.exports = { ownWords, RESTRICTED };
