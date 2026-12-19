/**
 * Nova Quest — Painted 16:9 Star System World Vistas (v7.0.0)
 * Zero broken <img> tags: systems with Nano Banana widescreen art render the
 * painted vista with subtle Ken Burns drift; remaining systems render a rich
 * multi-layered cosmic gradient matching their Star System palette.
 */

export const WORLD_VISTA_IDS = new Set([
  'physics',
  'world-history',
  'algebra-functions',
  'psychology-mind'
]);

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

export function renderWorldVistaBanner(mod, opts = {}) {
  const id = (mod && mod.id) || 'physics';
  const accent = (mod && mod.accent) || '#38BDF8';
  const sec = (mod && mod.secondaryAccent) || '#A78BFA';
  const heightClass = opts.heightClass || 'min-h-[7rem]';
  const badge = opts.badge || '';
  const title = opts.title || '';
  const subtitle = opts.subtitle || '';
  const hasArt = WORLD_VISTA_IDS.has(id);

  const fallbackDiv = `<div class="world-vista-fallback" style="background: radial-gradient(circle at 22% 28%, ${accent}55 0%, transparent 52%), radial-gradient(circle at 78% 72%, ${sec}55 0%, transparent 55%), linear-gradient(135deg, #0b1228 0%, #161d3a 55%, #090e1f 100%);"></div>`;
  const bgHtml = hasArt
    ? `${fallbackDiv}<img src="./img/worlds/${escapeHtml(id)}.jpg" alt="${escapeHtml((mod && mod.name) || 'World Vista')}" loading="eager" decoding="async" class="world-vista-img kb-drift" />`
    : fallbackDiv;

  const hasText = Boolean(badge || title || subtitle);
  const textHtml = hasText
    ? `
      <div class="relative z-10 mt-auto p-3 flex flex-col justify-end text-left">
        ${badge ? `<span class="inline-flex self-start items-center gap-1 px-2 py-0.5 mb-1 rounded-full font-mono text-[9px] font-bold uppercase tracking-wider border backdrop-blur-md" style="background:rgba(8,14,32,0.72); border-color:${accent}77; color:${accent};">${escapeHtml(badge)}</span>` : ''}
        ${title ? `<p class="font-display font-bold text-base text-white leading-tight truncate drop-shadow">${escapeHtml(title)}</p>` : ''}
        ${subtitle ? `<p class="text-[11px] text-slate-200 leading-snug line-clamp-1 drop-shadow">${escapeHtml(subtitle)}</p>` : ''}
      </div>
    `
    : '';

  return `
    <div class="world-vista-banner ${heightClass} relative rounded-2xl overflow-hidden border flex flex-col" style="border-color:${accent}44;">
      ${bgHtml}
      <div class="world-vista-scrim"></div>
      ${textHtml}
    </div>
  `;
}
