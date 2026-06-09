/**
 * Pure rendering helpers — extracted from index.html for testability.
 * These functions take data in and return HTML strings.
 */

const { AC, LVL_LABEL } = require('./data');

/**
 * Derive a colour-class from an AC code.
 *   "AC13.04" → "ac-c3"   (second digit of the competency number)
 *   Returns "ac-c1" as fallback if the pattern doesn't match.
 */
function cls(code) {
  const m = code.match(/AC(\d)(\d)\./);
  return m ? `ac-c${m[2]}` : 'ac-c1';
}

/**
 * Return an HTML string of 5 stars, the first `n` filled.
 */
function starsHtml(n) {
  let h = '';
  for (let i = 1; i <= 5; i++)
    h += `<span class="${i <= n ? 'star-on' : 'star-off'}">${i <= n ? '★' : '☆'}</span>`;
  return h;
}

/**
 * Build the "AC level rows" block for a list of AC codes.
 */
function acLevels(acs) {
  return '<div class="ac-levels">' + acs.map(c => {
    const info = AC[c];
    if (!info) return '';
    const s = info.s || 0;
    return `<div class="ac-level-row"><span class="ac-level-code">${c}</span><span class="ac-stars">${starsHtml(s)}</span><span class="ac-level-lbl">${LVL_LABEL[s] || ''}</span></div>`;
  }).join('') + '</div>';
}

/**
 * Build badge HTML for an array of AC codes.
 */
function badges(acs) {
  return acs.map(c => {
    const info = AC[c];
    const s = info && info.s ? ' · ' + '★'.repeat(info.s) + '☆'.repeat(5 - info.s) : '';
    return `<span class="ac-badge ${cls(c)}" data-tip="${info ? info.l + s : c}">${c}</span>`;
  }).join('');
}

/**
 * Render a project/experience card to HTML.
 */
function card(p) {
  const techHtml = p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('');
  const acHtml   = badges(p.acs);
  const lvlHtml  = acLevels(p.acs);
  const rendu    = p.rendu || 'error.html';

  if (p.stage) {
    return `<div class="card stage-card">
      <div class="card-icon"><i class="${p.icon}"></i></div>
      <div class="stage-head">
        <h3>${p.title}</h3>
        <span class="stage-dur">${p.duration}</span>
      </div>
      <p style="font-size:.78rem;color:var(--p-light);margin-bottom:.5rem;font-family:'JetBrains Mono',monospace">${p.company}</p>
      <p>${p.desc}</p>
      <div class="tech-tags">${techHtml}</div>
      <div class="ac-section">
        <div class="ac-label">Apprentissages critiques (AC)</div>
        <div class="ac-badges">${acHtml}</div>
        ${lvlHtml}
      </div>
      <a href="${rendu}" class="btn-rendu"><i class="fa-solid fa-eye"></i>Voir le rendu</a>
    </div>`;
  }

  return `<div class="card">
    <div class="card-icon"><i class="${p.icon}"></i></div>
    <h3>${p.title}</h3>
    <p>${p.desc}</p>
    <div class="tech-tags">${techHtml}</div>
    <div class="ac-section">
      <div class="ac-label">Apprentissages critiques (AC)</div>
      <div class="ac-badges">${acHtml}</div>
      ${lvlHtml}
    </div>
    <a href="${rendu}" class="btn-rendu"><i class="fa-solid fa-eye"></i>Voir le rendu</a>
  </div>`;
}

module.exports = { cls, starsHtml, acLevels, badges, card };
