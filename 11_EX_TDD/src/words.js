// Normaliser: små bogstaver + kun bogstaver (inkl. unicode)
function normalizeLetters(str) {
  if (!str) return '';
  return [...str.toLowerCase()]
    .filter((ch) => /\p{L}/u.test(ch)) // \p{L} matcher alle bogstaver (unicode)
    .join('');
}

function letterCount(word) {
  const letters = normalizeLetters(word);
  const out = {};
  for (const ch of letters) {
    out[ch] = (out[ch] || 0) + 1;
  }
  return out;
}

function areAnagrams(a, b) {
  const A = normalizeLetters(a);
  const B = normalizeLetters(b);
  if (A.length !== B.length) return false;

  // Brug tælling (O(n)) i stedet for sortering (O(n log n))
  const count = {};
  for (const ch of A) count[ch] = (count[ch] || 0) + 1;
  for (const ch of B) {
    if (!count[ch]) return false;
    count[ch]--;
  }
  return true;
}

module.exports = { letterCount, areAnagrams };
