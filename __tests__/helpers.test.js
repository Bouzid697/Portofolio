const { cls, starsHtml, acLevels, badges, card } = require('../src/helpers');
const { AC, LVL_LABEL, P, EXP } = require('../src/data');

/* ─── cls ─── */
describe('cls(code)', () => {
  test('extracts the second digit as the colour class', () => {
    expect(cls('AC11.01')).toBe('ac-c1');
    expect(cls('AC12.03')).toBe('ac-c2');
    expect(cls('AC13.04')).toBe('ac-c3');
    expect(cls('AC14.01')).toBe('ac-c4');
    expect(cls('AC15.02')).toBe('ac-c5');
    expect(cls('AC16.05')).toBe('ac-c6');
  });

  test('works for multi-digit AC codes (e.g. AC23.xx)', () => {
    expect(cls('AC23.01')).toBe('ac-c3');
    expect(cls('AC25.04')).toBe('ac-c5');
    expect(cls('AC26.03')).toBe('ac-c6');
    expect(cls('AC35.01')).toBe('ac-c5');
  });

  test('returns fallback "ac-c1" for non-matching input', () => {
    expect(cls('INVALID')).toBe('ac-c1');
    expect(cls('')).toBe('ac-c1');
    expect(cls('XY99.99')).toBe('ac-c1');
  });
});

/* ─── starsHtml ─── */
describe('starsHtml(n)', () => {
  test('returns 5 star spans', () => {
    const html = starsHtml(3);
    const matches = html.match(/<span/g);
    expect(matches).toHaveLength(5);
  });

  test('first n stars are filled', () => {
    const html = starsHtml(2);
    const filled = (html.match(/star-on/g) || []).length;
    const empty  = (html.match(/star-off/g) || []).length;
    expect(filled).toBe(2);
    expect(empty).toBe(3);
  });

  test('n=0 gives all empty', () => {
    const html = starsHtml(0);
    expect(html).not.toContain('star-on');
    expect((html.match(/star-off/g) || []).length).toBe(5);
  });

  test('n=5 gives all filled', () => {
    const html = starsHtml(5);
    expect(html).not.toContain('star-off');
    expect((html.match(/star-on/g) || []).length).toBe(5);
  });

  test('filled stars contain ★, empty contain ☆', () => {
    const html = starsHtml(1);
    expect(html).toContain('★');
    expect(html).toContain('☆');
  });
});

/* ─── acLevels ─── */
describe('acLevels(acs)', () => {
  test('wraps output in ac-levels div', () => {
    const html = acLevels(['AC11.01']);
    expect(html).toMatch(/^<div class="ac-levels">.*<\/div>$/s);
  });

  test('generates one row per valid AC code', () => {
    const html = acLevels(['AC11.01', 'AC11.02', 'AC11.03']);
    const rows = (html.match(/ac-level-row/g) || []).length;
    expect(rows).toBe(3);
  });

  test('includes the AC code text in the row', () => {
    const html = acLevels(['AC13.01']);
    expect(html).toContain('AC13.01');
  });

  test('includes the level label for known levels', () => {
    const html = acLevels(['AC11.01']);
    expect(html).toContain(LVL_LABEL[AC['AC11.01'].s]);
  });

  test('skips unknown AC codes gracefully', () => {
    const html = acLevels(['UNKNOWN_CODE']);
    expect(html).not.toContain('ac-level-row');
  });

  test('handles empty array', () => {
    const html = acLevels([]);
    expect(html).toBe('<div class="ac-levels"></div>');
  });
});

/* ─── badges ─── */
describe('badges(acs)', () => {
  test('produces one badge per AC code', () => {
    const html = badges(['AC11.01', 'AC12.01']);
    const count = (html.match(/ac-badge/g) || []).length;
    expect(count).toBe(2);
  });

  test('badge contains the correct colour class', () => {
    const html = badges(['AC13.01']);
    expect(html).toContain('ac-c3');
  });

  test('badge includes data-tip with description', () => {
    const html = badges(['AC11.01']);
    expect(html).toContain('data-tip=');
    expect(html).toContain(AC['AC11.01'].l);
  });

  test('data-tip includes star indicators', () => {
    const html = badges(['AC11.01']);
    expect(html).toContain('★');
  });

  test('unknown AC code falls back to code as tooltip', () => {
    const html = badges(['FAKE.99']);
    expect(html).toContain('data-tip="FAKE.99"');
  });

  test('handles empty array', () => {
    expect(badges([])).toBe('');
  });
});

/* ─── card ─── */
describe('card(project)', () => {
  const project = P.s1[0];

  test('renders a regular project card', () => {
    const html = card(project);
    expect(html).toContain('class="card"');
    expect(html).toContain(project.title);
    expect(html).toContain(project.desc);
  });

  test('renders tech tags', () => {
    const html = card(project);
    for (const t of project.tech) {
      expect(html).toContain(`<span class="tech-tag">${t}</span>`);
    }
  });

  test('includes AC badges section', () => {
    const html = card(project);
    expect(html).toContain('ac-section');
    expect(html).toContain('ac-badges');
  });

  test('links to the rendu file', () => {
    const html = card(project);
    expect(html).toContain(`href="${project.rendu}"`);
  });

  test('defaults rendu to error.html when missing', () => {
    const noRendu = { ...project, rendu: undefined };
    const html = card(noRendu);
    expect(html).toContain('href="error.html"');
  });

  test('renders a stage card with extra fields', () => {
    const exp = EXP[0];
    const html = card(exp);
    expect(html).toContain('stage-card');
    expect(html).toContain(exp.company);
    expect(html).toContain(exp.duration);
    expect(html).toContain('stage-dur');
    expect(html).toContain('stage-head');
  });

  test('stage card still has tech tags and AC badges', () => {
    const exp = EXP[0];
    const html = card(exp);
    expect(html).toContain('tech-tag');
    expect(html).toContain('ac-badge');
    expect(html).toContain('btn-rendu');
  });

  test('card icon uses the given icon class', () => {
    const html = card(project);
    expect(html).toContain(`<i class="${project.icon}"></i>`);
  });
});
