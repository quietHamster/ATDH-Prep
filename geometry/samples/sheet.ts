// Sample sheet: one page showing every drawing feature of the shared engine in the
// official style. Used by scripts/render-samples.ts (Node) and ui/gallery.html (browser).
import { buildSolid, drawViews, outlineOf, projectSolid, type Drawing, type ShadeRule, type SolidSpec, type V2 } from '../index';
import { commonScale, figureSvg, orthoLayout } from '../../render';
import * as P from './parts';

const outlineDrawing = (rings: V2[][]): Drawing => {
  const xs = rings.flat().map((p) => p[0]), ys = rings.flat().map((p) => p[1]);
  return {
    visible: rings.map((r) => [...r, r[0]]), hidden: [], fills: [],
    bounds: { minX: Math.min(...xs), minY: Math.min(...ys), maxX: Math.max(...xs), maxY: Math.max(...ys) },
  };
};

const ortho = (spec: SolidSpec) => drawViews(spec, { top: 'top', front: 'front', end: 'end' });

export function buildSampleSheet(): { html: string; files: Record<string, string>; ms: Record<string, number> } {
  const files: Record<string, string> = {};
  const ms: Record<string, number> = {};
  const time = <T>(k: string, f: () => T): T => { const t = performance.now(); const r = f(); ms[k] = Math.round(performance.now() - t); return r; };
  const sections: string[] = [];
  const add = (title: string, note: string, svgs: string[]) =>
    sections.push(`<section><h2>${title}</h2><p>${note}</p><div class="row">${svgs.join('')}</div></section>`);

  // 1. View Recognition layout, three curved parts.
  for (const [name, spec] of [['tapered-block', P.taperedBlockWithHole], ['cone-boss-plate', P.plateWithConeBoss], ['bracket', P.roundedBracket]] as const) {
    const v = time(`ortho:${name}`, () => ortho(spec));
    const { svg } = orthoLayout(v, { maxWidth: 380, maxHeight: 340 });
    files[`view-${name}.svg`] = svg;
  }
  add('View Recognition layout', 'Top upper left, Front lower left, End lower right. Hidden edges dotted; hidden lines under visible ones removed.',
    ['tapered-block', 'cone-boss-plate', 'bracket'].map((n) => files[`view-${n}.svg`]));

  // 2. Same, with the End view asked for: empty quadrant + 4 choices on gray panels at the layout's scale.
  {
    const v = ortho(P.plateWithConeBoss);
    const q = orthoLayout(v, { maxWidth: 380, maxHeight: 340, hide: 'end' });
    const other = drawViews(P.roundedBracket, { a: 'end' as const, b: 'left' as const });
    const back = drawViews(P.taperedBlockWithHole, { a: 'end' as const });
    const choices = [v.end, v.front, other.a, back.a];
    const s = Math.min(q.scale, commonScale(choices, 150, 110));
    files['view-question.svg'] = q.svg;
    choices.forEach((d, i) => { files[`view-choice-${i + 1}.svg`] = figureSvg(d, { width: 170, height: 130, scale: s, panel: true }); });
    add('Question with choices', 'The asked view is left empty. Choices sit on gray panels at one common scale.',
      [q.svg, ...choices.map((_, i) => files[`view-choice-${i + 1}.svg`])]);
  }

  // 3. Apertures-style: oblique object, no hidden lines, no shading; openings = silhouettes at the same scale.
  {
    const shape = buildSolid(P.notchedBevelPrism);
    const obj = time('aper:oblique', () => projectSolid(shape, { azimuth: 35, elevation: 28 }, { hidden: false }));
    const outs = time('aper:outlines', () => (['front', 'top', 'end'] as const).map((v) => outlineDrawing(outlineOf(shape, v))));
    shape.delete();
    // A "right shape but too small" opening: the front outline scaled down 15%.
    const small = outlineDrawing(outs[0].visible.map((r) => r.map(([x, y]) => [x * 0.85, y * 0.85] as V2)));
    const opts = [outs[0], outs[1], outs[2], small];
    const s = commonScale([obj, ...opts], 140, 120);
    files['aper-object.svg'] = figureSvg(obj, { width: 260, height: 200, scale: s * 1.0 });
    opts.forEach((d, i) => { files[`aper-opening-${i + 1}.svg`] = figureSvg(d, { width: 150, height: 130, scale: s, panel: true }); });
    add('Apertures style', 'Line art at a random angle, no shading. Openings are exact silhouettes, all at the object\'s scale (the 4th is the same shape 15% smaller).',
      [files['aper-object.svg'], ...opts.map((_, i) => files[`aper-opening-${i + 1}.svg`])]);
  }

  // 4. Spatial Relations-style: gray-shaded faces, clipped to what is visible.
  {
    const shape = buildSolid(P.cutHouse);
    // Shade the front roof slope, the cut corner and the right gable end.
    const shade: ShadeRule = { faces: [{ normal: [0, -12, 15] }, { normal: [1, -1, 0.4] }, { normal: [1, 0, 0] }] };
    const views = [{ azimuth: 40, elevation: 25 }, { azimuth: -30, elevation: 30 }, { azimuth: 120, elevation: 35 }];
    const ds = time('spatial:3 views', () => views.map((v) => projectSolid(shape, v, { hidden: false, shade })));
    shape.delete();
    const s = commonScale(ds, 150, 120);
    ds.forEach((d, i) => { files[`spatial-${i + 1}.svg`] = figureSvg(d, { width: 170, height: 140, scale: s, panel: true }); });
    add('Spatial Relations style', 'Chosen faces shaded gray, clipped to their visible part; one solid from three angles.',
      ds.map((_, i) => files[`spatial-${i + 1}.svg`]));
  }

  // 5. Oblique with hidden lines (engine check).
  {
    const shape = buildSolid(P.plateWithConeBoss);
    const a = projectSolid(shape, { azimuth: 30, elevation: 25 });
    const b = buildSolid(P.roundedBracket);
    const c = projectSolid(b, { azimuth: -35, elevation: 30 });
    shape.delete(); b.delete();
    files['oblique-1.svg'] = figureSvg(a, { width: 260, height: 220 });
    files['oblique-2.svg'] = figureSvg(c, { width: 260, height: 220 });
    add('Oblique with hidden lines', 'Curved silhouettes, hole intersections, dotted hidden edges.', [files['oblique-1.svg'], files['oblique-2.svg']]);
  }

  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Dolphin Preparation: engine samples</title>
<style>body{font:14px Arial,sans-serif;margin:16px;background:#fff;color:#111;width:1180px}h1{font-size:18px;margin:0 0 4px}
h2{font-size:15px;margin:14px 0 2px}p{margin:0 0 6px;color:#444}.row{display:flex;gap:14px;align-items:center;flex-wrap:wrap}
section{border-top:1px solid #ccc;padding-top:6px}</style></head><body>
<h1>Dolphin Preparation: shared 3D engine and official drawing style (Phase 3 samples)</h1>
<p>All solids are original test shapes. Drawn by OpenCascade hidden-line removal, cleaned and styled by render/.</p>
${sections.join('\n')}</body></html>`;
  return { html, files, ms };
}
