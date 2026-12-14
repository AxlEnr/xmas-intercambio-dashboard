import { ball, box, dirCone, ring, fz, tz, bodyRing, cuff, eyes, smile, hat } from '../helpers';
import { M, mat } from '../materials';
import { makeBase } from '../makeBase';
import type { Puppet } from '../types';

/** Nick Wilde vestido de Santa Claus: zorro con traje rojo, cinturón, botas y gorro. */
export function nick(): Puppet {
  const orange = mat(0xd9742f),
    c = makeBase({
      skin: orange,
      bodyMat: M.red,
      legMat: M.black,
      hs: [0.6, 0.58, 0.5],
      ts: [0.64, 0.68, 0.44],
      armX: 0.6,
      legX: 0.28,
      handMat: M.white,
    });
  for (const x of [-1, 1]) {
    dirCone(c.head, [x * 0.46, 2.0, 0], [x * 0.6, 1, 0], 0.19, 0.7, orange);
    dirCone(c.head, [x * 0.47, 2.02, 0.07], [x * 0.6, 1, 0], 0.11, 0.5, M.cream);
    dirCone(c.head, [x * 0.7, 2.53, 0], [x * 0.6, 1, 0], 0.07, 0.12, M.black);
  }
  ball(c.head, 'muzzle', [0, 1.4, 0.36], [0.34, 0.2, 0.26], M.cream);
  ball(c.head, 'nose', [0, 1.5, 0.62], [0.08, 0.06, 0.05], M.black);
  for (const x of [-0.4, 0.4]) ball(c.head, 'cheek fur', [x, 1.4, 0.3], [0.12, 0.12, 0.12], M.cream);
  eyes(c, { y: 1.68, sp: 0.23, s: 1.05, iris: mat(0x3fa65a) });
  for (const x of [-0.23, 0.23]) ball(c.head, 'eyelid', [x, 1.725, fz(c, x, 1.72, 0.04)], [0.095, 0.052, 0.05], orange);
  for (const x of [-0.23, 0.23])
    ball(c.head, 'brow', [x, 1.83, fz(c, x, 1.83, 0.03)], [0.1, 0.025, 0.03], mat(0xa5521f)).rotation.z =
      x < 0 ? -0.15 : 0.15;
  smile(c, { y: 1.31, w: 0.17, d: 0.07, r: 0.014 });
  bodyRing(c, -0.04, 0.07, M.white, 0.03);
  ball(c.body, 'coat trim', [0, 0.5, tz(c, 0, 0.5, -0.03)], [0.09, 0.6, 0.08], M.white);
  bodyRing(c, 0.3, 0.07, M.black, 0.025);
  box(c.body, [0, 0.3, tz(c, 0, 0.3, 0.05)], [0.2, 0.18, 0.05], M.gold);
  box(c.body, [0, 0.3, tz(c, 0, 0.3, 0.08)], [0.11, 0.09, 0.04], M.black);
  ring(c.body, 1.0, 0.32, 0.26, 0.07, M.white);
  for (const a of c.arms) cuff(a, -0.55, 0.165, 0.06, M.white);
  for (const l of c.legs) ball(l, 'boot', [0, -0.43, 0.07], [0.2, 0.12, 0.27], M.black);
  const tail = ball(c.body, 'tail', [0.5, 0.15, -0.4], [0.2, 0.4, 0.2], orange);
  tail.rotation.z = -0.5;
  ball(c.body, 'tail tip', [0.74, 0.47, -0.4], [0.15, 0.15, 0.15], M.white);
  hat(c.head, 2.1, { lean: -0.4, h: 0.95, r: 0.4, brim: [0.5, 0.12, 0.46], pomR: 0.12 });
  return c;
}
