/**
 * Built-in InScript-inspired single-key Devanagari helper so users on an English
 * QWERTY keyboard can type Hindi and Marathi directly without installing an OS IME.
 * Users with a native OS Hindi/Marathi IME can simply leave this toggle off.
 */
export const INSCRIPT_KEY_MAP: Record<string, string> = {
  // Lowercase row - vowels/matras (left) & consonants (right)
  q: 'ौ',
  w: 'ै',
  e: 'ा',
  r: 'ी',
  t: 'ू',
  y: 'ब',
  u: 'ह',
  i: 'ग',
  o: 'द',
  p: 'ज',
  '[': 'ड',
  ']': '़',

  a: 'ो',
  s: 'े',
  d: '्',
  f: 'ि',
  g: 'ु',
  h: 'प',
  j: 'र',
  k: 'क',
  l: 'त',
  ';': 'च',
  "'": 'ट',

  z: 'ॉ',
  x: 'ं',
  c: 'म',
  v: 'न',
  b: 'व',
  n: 'ल',
  m: 'स',
  ',': ',',
  '.': '।',
  '/': 'य',

  // Uppercase (Shift) - independent vowels & aspirated consonants
  Q: 'औ',
  W: 'ऐ',
  E: 'आ',
  R: 'ई',
  T: 'ऊ',
  Y: 'भ',
  U: 'ङ',
  I: 'घ',
  O: 'ध',
  P: 'झ',
  '{': 'ढ',
  '}': 'ञ',

  A: 'ओ',
  S: 'ए',
  D: 'अ',
  F: 'इ',
  G: 'उ',
  H: 'फ',
  J: 'ऱ',
  K: 'ख',
  L: 'थ',
  ':': 'छ',
  '"': 'ठ',

  Z: 'ऑ',
  X: 'ँ',
  C: 'ण',
  V: 'ऩ',
  B: 'ळ',
  N: 'ळ',
  M: 'श',
  '<': 'ष',
  '>': '।',
  '?': 'य',
};

export function mapKeyToDevanagari(key: string): string | null {
  if (key.length !== 1) return null;
  return INSCRIPT_KEY_MAP[key] ?? null;
}
