import { INSCRIPT_KEY_MAP } from '../engine/devanagari';
import type { Language } from '../types';

interface KeySpec {
  code: string;
  label: string;
  shift?: string;
  finger: 'lp' | 'lr' | 'lm' | 'li' | 'ri' | 'rm' | 'rr' | 'rp' | 'th';
  wide?: string;
}

const KEY_ROWS: KeySpec[][] = [
  [
    { code: '1', label: '1', shift: '!', finger: 'lp' },
    { code: '2', label: '2', shift: '@', finger: 'lr' },
    { code: '3', label: '3', shift: '#', finger: 'lm' },
    { code: '4', label: '4', shift: '$', finger: 'li' },
    { code: '5', label: '5', shift: '%', finger: 'li' },
    { code: '6', label: '6', shift: '^', finger: 'ri' },
    { code: '7', label: '7', shift: '&', finger: 'ri' },
    { code: '8', label: '8', shift: '*', finger: 'rm' },
    { code: '9', label: '9', shift: '(', finger: 'rr' },
    { code: '0', label: '0', shift: ')', finger: 'rp' },
    { code: '-', label: '-', shift: '_', finger: 'rp' },
    { code: '=', label: '=', shift: '+', finger: 'rp' },
  ],
  [
    { code: 'q', label: 'Q', finger: 'lp' },
    { code: 'w', label: 'W', finger: 'lr' },
    { code: 'e', label: 'E', finger: 'lm' },
    { code: 'r', label: 'R', finger: 'li' },
    { code: 't', label: 'T', finger: 'li' },
    { code: 'y', label: 'Y', finger: 'ri' },
    { code: 'u', label: 'U', finger: 'ri' },
    { code: 'i', label: 'I', finger: 'rm' },
    { code: 'o', label: 'O', finger: 'rr' },
    { code: 'p', label: 'P', finger: 'rp' },
    { code: '[', label: '[', shift: '{', finger: 'rp' },
    { code: ']', label: ']', shift: '}', finger: 'rp' },
  ],
  [
    { code: 'a', label: 'A', finger: 'lp' },
    { code: 's', label: 'S', finger: 'lr' },
    { code: 'd', label: 'D', finger: 'lm' },
    { code: 'f', label: 'F', finger: 'li' },
    { code: 'g', label: 'G', finger: 'li' },
    { code: 'h', label: 'H', finger: 'ri' },
    { code: 'j', label: 'J', finger: 'ri' },
    { code: 'k', label: 'K', finger: 'rm' },
    { code: 'l', label: 'L', finger: 'rr' },
    { code: ';', label: ';', shift: ':', finger: 'rp' },
    { code: "'", label: "'", shift: '"', finger: 'rp' },
  ],
  [
    { code: 'z', label: 'Z', finger: 'lp' },
    { code: 'x', label: 'X', finger: 'lr' },
    { code: 'c', label: 'C', finger: 'lm' },
    { code: 'v', label: 'V', finger: 'li' },
    { code: 'b', label: 'B', finger: 'li' },
    { code: 'n', label: 'N', finger: 'ri' },
    { code: 'm', label: 'M', finger: 'ri' },
    { code: ',', label: ',', shift: '<', finger: 'rm' },
    { code: '.', label: '.', shift: '>', finger: 'rr' },
    { code: '/', label: '/', shift: '?', finger: 'rp' },
  ],
  [{ code: ' ', label: 'SPACE', finger: 'th', wide: 'space' }],
];

const FINGER_NAMES: Record<KeySpec['finger'], string> = {
  lp: 'Left Pinky',
  lr: 'Left Ring',
  lm: 'Left Middle',
  li: 'Left Index',
  ri: 'Right Index',
  rm: 'Right Middle',
  rr: 'Right Ring',
  rp: 'Right Pinky',
  th: 'Either Thumb',
};

function findKeyForExpectedChar(expectedChar: string, language: Language): KeySpec | null {
  if (!expectedChar) return null;
  if (expectedChar === ' ') {
    return KEY_ROWS[4][0];
  }

  // For Devanagari characters, match first code point against InScript map
  if (language !== 'english') {
    const firstUnit = Array.from(expectedChar)[0];
    for (const [latinKey, devChar] of Object.entries(INSCRIPT_KEY_MAP)) {
      if (devChar === firstUnit) {
        const lower = latinKey.toLowerCase();
        for (const row of KEY_ROWS) {
          for (const k of row) {
            if (k.code === lower) return k;
          }
        }
      }
    }
  }

  const lower = expectedChar.toLowerCase();
  for (const row of KEY_ROWS) {
    for (const k of row) {
      if (k.code === lower || k.shift === expectedChar) {
        return k;
      }
    }
  }
  return null;
}

export function renderVisualKeyboard(
  container: HTMLElement,
  expectedChar: string,
  language: Language,
  showDevanagariLegend: boolean
): void {
  const activeKey = findKeyForExpectedChar(expectedChar, language);
  const fingerText = activeKey
    ? `Next: "${expectedChar === ' ' ? 'Space' : expectedChar}" — ${FINGER_NAMES[activeKey.finger]}`
    : 'Rest fingers on A S D F  |  J K L ;';

  const rowsHtml = KEY_ROWS.map((row) => {
    const keysHtml = row
      .map((k) => {
        const isActive = activeKey?.code === k.code;
        const isHome = k.code === 'f' || k.code === 'j';
        const devLabel = showDevanagariLegend ? INSCRIPT_KEY_MAP[k.code] ?? '' : '';
        return `
          <div class="vk-key finger-${k.finger} ${k.wide ? 'vk-' + k.wide : ''} ${isActive ? 'vk-active' : ''} ${isHome ? 'vk-home' : ''}">
            <span class="vk-main">${k.label}</span>
            ${devLabel ? `<span class="vk-sub">${devLabel}</span>` : ''}
          </div>
        `;
      })
      .join('');
    return `<div class="vk-row">${keysHtml}</div>`;
  }).join('');

  container.innerHTML = `
    <div class="vk-header">
      <span class="vk-hint">${fingerText}</span>
      <div class="vk-legend">
        <span class="vk-dot finger-lp">Pinky</span>
        <span class="vk-dot finger-lr">Ring</span>
        <span class="vk-dot finger-lm">Middle</span>
        <span class="vk-dot finger-li">Index</span>
        <span class="vk-dot finger-th">Thumb</span>
      </div>
    </div>
    <div class="vk-board">${rowsHtml}</div>
  `;
}
