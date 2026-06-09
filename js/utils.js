/* ══════════════════════════════════════
   SHARED UTILITIES — Rendering helpers,
   tooltip, tab navigation
   ══════════════════════════════════════ */

/* ── AC badge class from code ── */
function cls(code) {
  const m = code.match(/AC(\d)(\d)\./);
  return m ? `ac-c${m[2]}` : 'ac-c1';
}

/* ── Star rating HTML ── */
const LVL_LABEL = {1:'Découverte', 2:'Notions', 3:'Intermédiaire', 4:'Maîtrise', 5:'Expert'};

function starsHtml(n) {
  let h = '';
  for (let i = 1; i <= 5; i++)
    h += `<span class="${i <= n ? 'star-on' : 'star-off'}">${i <= n ? '★' : '☆'}</span>`;
  return h;
}

/* ── AC level rows ── */
function acLevels(acs) {
  return '<div class="ac-levels">' + acs.map(c => {
    const info = AC[c]; if (!info) return '';
    const s = info.s || 0;
    return `<div class="ac-level-row">
      <span class="ac-level-code font-mono">${c}</span>
      <span class="ac-stars">${starsHtml(s)}</span>
      <span class="ac-level-lbl font-mono">${LVL_LABEL[s] || ''}</span>
    </div>`;
  }).join('') + '</div>';
}

/* ── AC badges row ── */
function badges(acs) {
  return acs.map(c => {
    const info = AC[c];
    const s = info && info.s ? ' · ' + '★'.repeat(info.s) + '☆'.repeat(5 - info.s) : '';
    return `<span class="ac-badge ${cls(c)} font-mono" data-tip="${info ? info.l + s : c}">${c}</span>`;
  }).join('');
}

/* ── Shared card fragments (eliminates duplication between stage/non-stage) ── */
function techTagsHtml(techs) {
  return techs.map(t => `<span class="tech-tag font-mono">${t}</span>`).join('');
}

function acSectionHtml(acs) {
  return `<div class="ac-section">
    <div class="ac-label font-mono">Apprentissages critiques (AC)</div>
    <div class="ac-badges">${badges(acs)}</div>
    ${acLevels(acs)}
  </div>`;
}

function renduBtnHtml(rendu) {
  const href = rendu || 'error.html';
  return `<a href="${href}" class="btn-rendu font-mono"><i class="fa-solid fa-eye"></i>Voir le rendu</a>`;
}

/* ── Unified card renderer (stage & non-stage share common parts) ── */
function card(p) {
  const techHtml = techTagsHtml(p.tech);
  const acHtml   = acSectionHtml(p.acs);
  const rendu    = renduBtnHtml(p.rendu);

  const stageExtra = p.stage ? `
    <div class="stage-head">
      <h3>${p.title}</h3>
      <span class="stage-dur font-mono">${p.duration}</span>
    </div>
    <p class="stage-company font-mono text-primary-light">${p.company}</p>` : `
    <h3>${p.title}</h3>`;

  return `<div class="card${p.stage ? ' stage-card' : ''}">
    <div class="card-icon icon-box"><i class="${p.icon}"></i></div>
    ${stageExtra}
    <p>${p.desc}</p>
    <div class="tech-tags">${techHtml}</div>
    ${acHtml}
    ${rendu}
  </div>`;
}

/* ── Data-driven rendering (replaces 4 near-identical getElementById calls) ── */
function renderCards(mapping) {
  for (const [elementId, data] of Object.entries(mapping)) {
    const el = document.getElementById(elementId);
    if (el) el.innerHTML = data.map(card).join('');
  }
}

/* ── Competency overview cards ── */
function renderCompetencyOverview(containerId, defs) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = defs.map(c => `
    <div class="c-card glass-card">
      <div class="c-card-head">
        <div class="c-dot" style="background:${c.col}"></div>
        <span class="c-name font-title">C${c.id} — ${c.name}</span>
        <span class="c-level font-mono">${c.level}</span>
      </div>
      <p class="text-dim" style="font-size:.78rem;margin-bottom:.6rem">${c.desc}</p>
      <div class="c-acs">${badges(c.acs.filter(a => AC[a]))}</div>
    </div>
  `).join('');
}

/* ── Tab navigation ── */
function tab(id, btn) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  btn.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ── Tooltip ── */
function initTooltip() {
  const tip = document.getElementById('tooltip');
  if (!tip) return;
  let tId;

  document.addEventListener('mouseover', e => {
    const b = e.target.closest('[data-tip]');
    if (!b) return;
    clearTimeout(tId);
    tip.textContent = b.dataset.tip;
    tip.classList.add('on');
  });

  document.addEventListener('mousemove', e => {
    let x = e.clientX + 14, y = e.clientY - 10;
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
    const r = tip.getBoundingClientRect();
    if (r.right > window.innerWidth - 8)   tip.style.left = (e.clientX - r.width - 14) + 'px';
    if (r.bottom > window.innerHeight - 8) tip.style.top  = (e.clientY - r.height - 10) + 'px';
  });

  document.addEventListener('mouseout', e => {
    if (e.target.closest('[data-tip]')) tId = setTimeout(() => tip.classList.remove('on'), 80);
  });
}
