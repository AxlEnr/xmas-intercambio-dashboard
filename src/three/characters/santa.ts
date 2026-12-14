import { ball, box, fz, tz, onHead, bodyRing, cuff, eyes, hat } from '../helpers';
import { M, mat } from '../materials';
import { makeBase } from '../makeBase';
import type { Puppet } from '../types';

/** Santa: panzón, barba enorme, cinturón con hebilla, botas y gorro. */
export function santa(): Puppet {
  const skin = mat(0xe8a58d),
    c = makeBase({
      skin,
      bodyMat: M.red,
      ts: [0.72, 0.7, 0.5],
      armX: 0.64,
      legMat: M.black,
      legX: 0.3,
      handMat: M.white,
      hs: [0.6, 0.62, 0.52],
    });
  bodyRing(c, -0.04, 0.07, M.white, 0.03);
  ball(c.body, 'coat trim', [0, 0.5, tz(c, 0, 0.5, -0.03)], [0.1, 0.62, 0.08], M.white);
  bodyRing(c, 0.3, 0.07, M.black, 0.025);
  box(c.body, [0, 0.3, tz(c, 0, 0.3, 0.05)], [0.22, 0.2, 0.05], M.gold);
  box(c.body, [0, 0.3, tz(c, 0, 0.3, 0.08)], [0.12, 0.1, 0.04], M.black);
  for (const a of c.arms) cuff(a, -0.55, 0.165, 0.06, M.white);
  for (const l of c.legs) ball(l, 'boot', [0, -0.43, 0.07], [0.2, 0.12, 0.28], M.black);
  eyes(c, { y: 1.68, sp: 0.22, s: 0.85 });
  for (const x of [-0.24, 0.24]) {
    ball(c.head, 'brow', [x, 1.81, fz(c, x, 1.81, 0.03)], [0.15, 0.055, 0.06], M.white).rotation.z = x < 0 ? 0.2 : -0.2;
    onHead(c, 'cheek', x * 1.35, 1.5, [0.1, 0.08, 0.04], mat(0xe58a8f), 0.0);
  }
  onHead(c, 'nose', 0, 1.52, [0.1, 0.09, 0.09], mat(0xe3897f), 0.06);
  ball(c.head, 'beard', [0, 1.2, 0.27], [0.52, 0.4, 0.3], M.white);
  for (const x of [-0.17, 0.17]) {
    ball(c.head, 'moustache', [x, 1.42, 0.45], [0.24, 0.1, 0.12], M.white).rotation.z = x < 0 ? 0.25 : -0.25;
  }
  ball(c.head, 'beard tuft', [0, 0.92, 0.4], [0.2, 0.2, 0.12], M.white);
  hat(c.head, 2.07, { lean: -0.42, h: 1.05 });
  return c;
}
