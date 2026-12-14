import { HEAD_Y, ball, line, webLines, fz, tz, cuff, hat } from '../helpers';
import { M, mat } from '../materials';
import { makeBase } from '../makeBase';
import type { Puppet } from '../types';

/** Spider-Man: máscara completa con telaraña, lentes grandes, traje rojo y azul. */
export function spider(): Puppet {
  const red = mat(0xb51f2b),
    blue = mat(0x1f4aa0),
    c = makeBase({ skin: red, bodyMat: red, legMat: blue, handMat: red, ts: [0.56, 0.67, 0.34] });
  ball(c.body, 'blue waist', [0, 0.14, 0], [0.575, 0.34, 0.35], blue);
  const web = mat(0x1a1a22, 0.8);
  webLines(c.head, HEAD_Y, c.hs, {
    mer: [0, -0.45, 0.45, -0.9, 0.9, -1.3, 1.3],
    rings: [0.55, 0.85, 1.15, 1.85, 2.15, 2.45],
    material: web,
    r: 0.009,
    grow: 1.01,
  });
  webLines(c.body, 0.52, c.ts, {
    mer: [0, -0.4, 0.4, -0.8, 0.8, -1.2, 1.2],
    rings: [0.8, 1.15, 1.5, 1.85, 2.2],
    thMin: 0.45,
    thMax: 2.5,
    phiMax: 1.3,
    material: web,
    r: 0.009,
    grow: 1.012,
  });
  for (const x of [-1, 1]) {
    const px = x * 0.22,
      z = fz(c, px, 1.7, 0.0);
    const o = ball(c.head, 'lens rim', [px, 1.7, z + 0.01], [0.2, 0.125, 0.05], M.black);
    o.rotation.z = x < 0 ? -0.38 : 0.38;
    const l = ball(c.head, 'lens', [px, 1.7, z + 0.035], [0.17, 0.098, 0.045], M.white);
    l.rotation.z = o.rotation.z;
  }
  const em = M.black;
  ball(c.body, 'spider body', [0, 0.82, tz(c, 0, 0.82, 0.0)], [0.05, 0.1, 0.03], em);
  ball(c.body, 'spider head', [0, 0.93, tz(c, 0, 0.93, 0.0)], [0.035, 0.035, 0.03], em);
  for (const x of [-1, 1])
    for (const [dy, dx] of [
      [0.08, 0.15],
      [0.02, 0.17],
      [-0.04, 0.16],
      [-0.1, 0.12],
    ])
      line(c.body, [0, 0.82, tz(c, 0, 0.82, 0.0)], [x * dx, 0.82 + dy, tz(c, x * dx, 0.82 + dy, 0.0)], 0.01, em);
  for (const l of c.legs) ball(l, 'boot', [0, -0.43, 0.06], [0.18, 0.1, 0.24], red);
  for (const a of c.arms) cuff(a, -0.56, 0.155, 0.03, web);
  hat(c.head, 2.1, { lean: -0.4, h: 1 });
  return c;
}
