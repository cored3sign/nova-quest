/**
 * Nova Quest — Cross-Platform Math Glyph Formatter (Chrome 69 / Android 9 / macOS)
 *
 * Converts Unicode subscripts, superscripts, and rare math symbols that can render
 * as tofu placeholder boxes ("□") in bundled JetBrains Mono / DroidSansMono into
 * semantic HTML (<sub>, <sup>) and crisp inline SVGs / sans-fallback spans.
 */

const SUB_MAP = {
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9',
  'ₐ': 'a',
  'ₑ': 'e',
  'ₒ': 'o',
  'ₓ': 'x',
  'ᵢ': 'i',
  'ₙ': 'n',
  '₋': '−',
  '₊': '+'
};

const SUP_MAP = {
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
  '⁺': '+',
  '⁻': '−',
  'ⁿ': 'n',
  'ⁱ': 'i',
  'ᵐ': 'm'
};

// Tiny inline SVGs (currentColor) so rare symbols never depend on OS/WebView fonts
const SVG_GLYPHS = {
  '⇄': '<svg class="math-svg" viewBox="0 0 18 14" aria-hidden="true"><path d="M2 5h12M11 2l3 3-3 3M16 9H4M7 6L4 9l3 3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  '⇔': '<svg class="math-svg" viewBox="0 0 18 14" aria-hidden="true"><path d="M4.5 5.2h9M4.5 8.8h9M5.5 2.5L2 7l3.5 4.5M12.5 2.5L16 7l-3.5 4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  '∝': '<svg class="math-svg" viewBox="0 0 18 12" aria-hidden="true"><path d="M15 2.5C12 2.5 9.5 6 7 8.5C5.2 10.3 2.5 9.8 2.5 6S5.2 1.7 7 3.5C9.5 6 12 9.5 15 9.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  '⊕': '<svg class="math-svg" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 3.5v9M3.5 8h9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  '∫': '<svg class="math-svg" viewBox="0 0 10 18" aria-hidden="true"><path d="M8 2.5C6.5 1.5 5.5 2.5 5.3 5L4.7 13C4.5 15.5 3.5 16.5 2 15.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
};

const SANS_SYMBOLS = new Set([
  'Δ', 'Σ', 'Ω', 'δ', 'η', 'θ', 'λ', 'π', 'ρ', 'σ', 'τ', 'ω',
  '∂', '√', '≈', '≠', '≤', '≥', '→', '↓', '↑', '←', '↔', '−', '×', '÷', '·', '±', '°', '¼', '½', '⅓', '⅔', '¾'
]);

const UNICODE_ESCAPE_RE = /[&<>"']/g;
const HTML_ENTITIES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
};

function escapeHtml(str) {
  return String(str === null || str === undefined ? '' : str).replace(
    UNICODE_ESCAPE_RE,
    (ch) => HTML_ENTITIES[ch]
  );
}

/**
 * Safely escapes arbitrary text and upgrades Unicode subscripts, superscripts,
 * and rare math symbols to guaranteed-renderable HTML/SVG markup.
 */
export function formatMathHtml(text) {
  const src = String(text === null || text === undefined ? '' : text);
  if (!src) return '';

  let out = '';
  let i = 0;
  while (i < src.length) {
    const ch = src[i];

    // Group consecutive Unicode subscripts into a single <sub>
    if (SUB_MAP[ch]) {
      let buf = '';
      while (i < src.length && SUB_MAP[src[i]]) {
        buf += SUB_MAP[src[i]];
        i += 1;
      }
      out += `<sub class="math-sub">${escapeHtml(buf)}</sub>`;
      continue;
    }

    // Group consecutive Unicode superscripts into a single <sup>
    if (SUP_MAP[ch]) {
      let buf = '';
      while (i < src.length && SUP_MAP[src[i]]) {
        buf += SUP_MAP[src[i]];
        i += 1;
      }
      out += `<sup class="math-sup">${escapeHtml(buf)}</sup>`;
      continue;
    }

    // Render rare math symbols as crisp currentColor inline SVGs
    if (SVG_GLYPHS[ch]) {
      out += SVG_GLYPHS[ch];
      i += 1;
      continue;
    }

    // Force reliable sans-serif fallback for Greek & mathematical operators
    if (SANS_SYMBOLS.has(ch)) {
      out += `<span class="math-sym">${escapeHtml(ch)}</span>`;
      i += 1;
      continue;
    }

    out += HTML_ENTITIES[ch] || ch;
    i += 1;
  }

  return out;
}
