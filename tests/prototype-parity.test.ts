// Proves the prototype was carried over unchanged: the generators shipped in the app
// produce exactly the same questions as the original artifact for the same set numbers.
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { SECTIONS, buildSet } from '../core/prototype/generators.js';
import { buildItems, parseItemId, protoItemId } from '../core/items';
import { PAT_FULL_TEST, timeLimitSeconds } from '../core/test-settings';

const html = fs.readFileSync(new URL('./fixtures/prototype.html', import.meta.url), 'utf8');
const script = html.split('<script>\n')[1].split('if(false)module.exports')[0];
// eslint-disable-next-line no-new-func
const original = new Function(`${script}; return { SECTIONS, buildSet };`)() as { SECTIONS: typeof SECTIONS; buildSet: typeof buildSet };

const digest = (x: unknown) => createHash('sha256').update(JSON.stringify(x)).digest('hex');

describe('prototype carried over unchanged', () => {
  it('generator source is byte-identical to the artifact', () => {
    const shipped = fs.readFileSync(new URL('../core/prototype/generators.js', import.meta.url), 'utf8');
    expect(shipped).toContain(script);
  });

  it('has the same six subtests in the same order', () => {
    expect(SECTIONS.map((s) => s.id)).toEqual(original.SECTIONS.map((s) => s.id));
    expect(SECTIONS.map((s) => s.rule)).toEqual(original.SECTIONS.map((s) => s.rule));
  });

  for (const setNo of [1, 2, 3, 17, 250, 9999, 1001, 1002]) {
    it(`set ${setNo}: every subtest matches the original`, () => {
      SECTIONS.forEach((s, i) => {
        expect(digest(buildSet(s, setNo, 15))).toBe(digest(original.buildSet(original.SECTIONS[i], setNo, 15)));
      });
    });
  }
});

describe('item contract and ids', () => {
  it('ids are generator.version.seed and unique within a full test form', () => {
    const ids = SECTIONS.flatMap((s) => buildItems(s, 1001, 15).map((it) => it.id));
    expect(new Set(ids).size).toBe(90);
    expect(ids[0]).toBe('aper.proto1.s1001.q1');
    expect(parseItemId(ids[0])).toEqual({ generator: 'aper', version: 'proto1', seed: 's1001.q1' });
    expect(protoItemId('cubes', 5, 14)).toBe('cubes.proto1.s5.q15');
  });

  it('items keep the answer within the options', () => {
    for (const s of SECTIONS) for (const it of buildItems(s, 3, 15)) {
      expect(it.answer).toBeGreaterThanOrEqual(0);
      expect(it.answer).toBeLessThan(it.options.length);
      expect(it.section).toBe('PAT');
    }
  });

  it('full test settings keep the prototype pace (90 items, 67:30)', () => {
    expect(timeLimitSeconds(PAT_FULL_TEST)).toBe(4050);
    expect(Object.values(PAT_FULL_TEST.mix).reduce((a, b) => a + b, 0)).toBe(PAT_FULL_TEST.items);
  });
});
