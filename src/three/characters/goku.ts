import { ball, dirCone, ring, fz, tz, bodyRing, cuff, eyes, smile, hat } from '../helpers';
import { M, mat } from '../materials';
import { makeBase } from '../makeBase';
import type { Puppet, Vec3 } from '../types';

/** Goku: pelo negro en picos, gi naranja con cinta azul, botas azules y símbolo. */
export function goku(): Puppet {
  const c = makeBase({ bodyMat: mat(0xe87525), legMat: mat(0xe87525), ts: [0.58, 0.68, 0.36], hs: [0.58, 0.62, 0.5] });
  const hair = mat(0x17171b, 0.5),
    blue = mat(0x1c4fa6);
  ball(c.head, 'hair cap', [0, 2.0, -0.08], [0.6, 0.34, 0.52], hair);
  const S: [Vec3, Vec3, number, number][] = [
    [[-0.5, 2.1, -0.05], [-1, 0.55, 0], 0.17, 0.7],
    [[0.5, 2.1, -0.05], [1, 0.55, 0], 0.17, 0.7],
    [[-0.4, 2.0, -0.3], [-0.6, 0.8, -1], 0.16, 0.55],
    [[0.4, 2.0, -0.3], [0.6, 0.8, -1], 0.16, 0.55],
    [[-0.22, 2.1, 0.3], [-0.3, -0.7, 0.6], 0.1, 0.3],
    [[0, 2.12, 0.36], [0, -0.8, 0.5], 0.1, 0.32],
    [[0.22, 2.1, 0.3], [0.3, -0.7, 0.6], 0.1, 0.3],
  ];
  for (const [p, d, r, h] of S) dirCone(c.head, p, d, r, h, hair);
  eyes(c, { y: 1.66, sp: 0.22, s: 1 });
  for (const x of [-0.22, 0.22])
    ball(c.head, 'brow', [x, 1.82, fz(c, x, 1.82, 0.03)], [0.13, 0.035, 0.04], M.black).rotation.z = x < 0 ? -0.3 : 0.3;
  smile(c, { y: 1.36, w: 0.14, d: 0.06, r: 0.014 });
  ring(c.body, 0.99, 0.3, 0.22, 0.07, blue);
  bodyRing(c, 0.22, 0.09, blue, 0.02);
  ball(c.body, 'knot', [0.18, 0.18, tz(c, 0.18, 0.18, 0.04)], [0.09, 0.09, 0.05], blue);
  ball(c.body, 'kai', [0.2, 0.78, tz(c, 0.2, 0.78, 0.0)], [0.11, 0.11, 0.025], M.white);
  ball(c.body, 'kai dot', [0.2, 0.78, tz(c, 0.2, 0.78, 0.02)], [0.05, 0.05, 0.015], M.black);
  for (const a of c.arms) cuff(a, -0.52, 0.165, 0.05, blue);
  hat(c.head, 2.22, { lean: -0.4, h: 1.05, r: 0.52, brim: [0.64, 0.14, 0.58] });
  for (const l of c.legs) {
    ball(l, 'boot', [0, -0.38, 0.05], [0.19, 0.15, 0.22], blue);
    cuff(l, -0.3, 0.17, 0.03, mat(0xf2c75a));
  }
  return c;
}
