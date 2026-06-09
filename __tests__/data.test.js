const { AC, LVL_LABEL, P, EXP, compDefs } = require('../src/data');

describe('AC database', () => {
  test('contains expected keys', () => {
    expect(AC['AC11.01']).toBeDefined();
    expect(AC['AC13.01']).toBeDefined();
    expect(AC['AC26.04']).toBeDefined();
    expect(AC['AC35.01']).toBeDefined();
  });

  test('each entry has s, l, and c fields', () => {
    for (const [key, val] of Object.entries(AC)) {
      expect(val).toHaveProperty('s');
      expect(val).toHaveProperty('l');
      expect(val).toHaveProperty('c');
      expect(typeof val.s).toBe('number');
      expect(typeof val.l).toBe('string');
      expect(typeof val.c).toBe('number');
    }
  });

  test('skill levels are between 1 and 5', () => {
    for (const val of Object.values(AC)) {
      expect(val.s).toBeGreaterThanOrEqual(1);
      expect(val.s).toBeLessThanOrEqual(5);
    }
  });

  test('competency numbers (c) range from 1 to 6', () => {
    const competencies = new Set(Object.values(AC).map(v => v.c));
    for (const c of competencies) {
      expect(c).toBeGreaterThanOrEqual(1);
      expect(c).toBeLessThanOrEqual(6);
    }
  });

  test('AC code format matches AC<digit><digit>.<digit><digit>', () => {
    for (const key of Object.keys(AC)) {
      expect(key).toMatch(/^AC\d\d\.\d\d$/);
    }
  });
});

describe('LVL_LABEL', () => {
  test('maps levels 1–5 to French labels', () => {
    expect(Object.keys(LVL_LABEL)).toHaveLength(5);
    expect(LVL_LABEL[1]).toBe('Découverte');
    expect(LVL_LABEL[2]).toBe('Notions');
    expect(LVL_LABEL[3]).toBe('Intermédiaire');
    expect(LVL_LABEL[4]).toBe('Maîtrise');
    expect(LVL_LABEL[5]).toBe('Expert');
  });
});

describe('P (projects by semester)', () => {
  test('has keys s1, s2, s3', () => {
    expect(P).toHaveProperty('s1');
    expect(P).toHaveProperty('s2');
    expect(P).toHaveProperty('s3');
  });

  test('each project has required fields', () => {
    const allProjects = [...P.s1, ...P.s2, ...P.s3];
    for (const p of allProjects) {
      expect(p).toHaveProperty('icon');
      expect(p).toHaveProperty('title');
      expect(p).toHaveProperty('desc');
      expect(p).toHaveProperty('tech');
      expect(p).toHaveProperty('acs');
      expect(p).toHaveProperty('rendu');
      expect(Array.isArray(p.tech)).toBe(true);
      expect(Array.isArray(p.acs)).toBe(true);
    }
  });

  test('all AC references in projects exist in the AC database', () => {
    const allProjects = [...P.s1, ...P.s2, ...P.s3];
    for (const p of allProjects) {
      for (const ac of p.acs) {
        expect(AC[ac]).toBeDefined();
      }
    }
  });
});

describe('EXP (experiences)', () => {
  test('all entries are stage entries', () => {
    for (const e of EXP) {
      expect(e.stage).toBe(true);
    }
  });

  test('each experience has a duration', () => {
    for (const e of EXP) {
      expect(typeof e.duration).toBe('string');
      expect(e.duration.length).toBeGreaterThan(0);
    }
  });

  test('all AC references in experiences exist in the AC database', () => {
    for (const e of EXP) {
      for (const ac of e.acs) {
        expect(AC[ac]).toBeDefined();
      }
    }
  });
});

describe('compDefs (competency overview)', () => {
  test('has 6 competencies with ids 1–6', () => {
    expect(compDefs).toHaveLength(6);
    const ids = compDefs.map(c => c.id);
    expect(ids).toEqual([1, 2, 3, 4, 5, 6]);
  });

  test('each competency has required fields', () => {
    for (const c of compDefs) {
      expect(c).toHaveProperty('id');
      expect(c).toHaveProperty('name');
      expect(c).toHaveProperty('col');
      expect(c).toHaveProperty('level');
      expect(c).toHaveProperty('desc');
      expect(c).toHaveProperty('acs');
      expect(Array.isArray(c.acs)).toBe(true);
    }
  });

  test('all AC references in compDefs exist in the AC database', () => {
    for (const c of compDefs) {
      for (const ac of c.acs) {
        expect(AC[ac]).toBeDefined();
      }
    }
  });
});
