import { ball, box, dirCone, ring, fz, tz, bodyRing, cuff, smile, hat } from '../helpers';
import { M, mat } from '../materials';
import { makeBase } from '../makeBase';
import type { Puppet } from '../types';

/** El Grinch: piel verde peluda, ojos amarillos, sonrisa traviesa, traje de Santa robado. */
export function grinch(): Puppet {
  const green = mat(0x6fae3a, 0.95),
    c = makeBase({
      skin: green,
      bodyMat: M.red,
      legMat: green,
      armMat: M.red,
      armLen: 0.8,
      armR: 0.11,
      armX: 0.6,
      hs: [0.52, 0.66, 0.48],
      ts: [0.66, 0.72, 0.46],
      handMat: green,
      legX: 0.27,
    });
  for (const x of [-1, 1]) {
    dirCone(c.head, [x * 0.46, 1.85, 0], [x * 0.7, 1, 0], 0.1, 0.4, green);
  }
  const yel = mat(0xe8e060, 0.4);
  for (const x of [-0.2, 0.2]) {
    const z = fz(c, x, 1.68, 0.02);
    ball(c.head, 'eye', [x, 1.68, z], [0.095, 0.1, 0.05], yel);
    ball(c.head, 'slit', [x, 1.68, z + 0.045], [0.02, 0.075, 0.02], M.black);
    ball(c.head, 'red rim', [x, 1.68, z - 0.005], [0.105, 0.11, 0.04], mat(0xd9552a));
  }
  for (const x of [-0.2, 0.2])
    ball(c.head, 'brow', [x, 1.84, fz(c, x, 1.84, 0.03)], [0.17, 0.045, 0.05], mat(0x4b8a26)).rotation.z =
      x < 0 ? -0.5 : 0.5;
  ball(c.head, 'nose', [0, 1.5, fz(c, 0, 1.5, 0.04)], [0.06, 0.07, 0.06], mat(0x5a9a2e));
  smile(c, { y: 1.3, w: 0.25, d: 0.17, material: M.black, r: 0.022 });
  for (let i = -2; i <= 2; i++)
    box(c.head, [i * 0.07, 1.27 - 0.025 * Math.abs(i), fz(c, i * 0.07, 1.27, 0.0)], [0.05, 0.035, 0.02], M.white);
  dirCone(c.head, [0, 0.98, fz(c, 0, 1.0, -0.05)], [0, -0.5, 0.6], 0.12, 0.22, green);
  bodyRing(c, -0.04, 0.07, M.white, 0.03);
  ball(c.body, 'coat trim', [0, 0.5, tz(c, 0, 0.5, -0.03)], [0.09, 0.62, 0.08], M.white);
  bodyRing(c, 0.28, 0.07, M.black, 0.025);
  box(c.body, [0, 0.28, tz(c, 0, 0.28, 0.05)], [0.2, 0.18, 0.05], M.gold);
  ring(c.body, 1.0, 0.34, 0.28, 0.07, M.white);
  for (const a of c.arms) cuff(a, -0.72, 0.14, 0.055, M.white);
  for (const l of c.legs) ball(l, 'boot', [0, -0.43, 0.07], [0.2, 0.12, 0.27], M.black);
  hat(c.head, 2.1, { lean: -0.7, h: 1.0, r: 0.44, brim: [0.54, 0.13, 0.5], pomR: 0.13 });
  return c;
}
