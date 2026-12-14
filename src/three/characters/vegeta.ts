import { ball, dirCone, fz, tz, cuff, eyes, smile, hat } from '../helpers';
import { M, mat } from '../materials';
import { makeBase } from '../makeBase';
import type { Puppet } from '../types';

/** Vegeta: peak de viudo, ceño fruncido, armadura saiyajin blanca con hombreras doradas y gorro navideño. */
export function vegeta(): Puppet {
  const blue = mat(0x2b3f8f),
    hair = mat(0x17171b, 0.5),
    gold = mat(0xe8b64e, 0.35, 0.4),
    c = makeBase({
      bodyMat: blue,
      legMat: blue,
      handMat: M.white,
      ts: [0.58, 0.68, 0.36],
      hs: [0.58, 0.62, 0.5],
      armX: 0.6,
    });
  ball(c.head, 'hair cap', [0, 1.97, -0.08], [0.6, 0.32, 0.52], hair);
  dirCone(c.head, [0, 2.04, 0.38], [0, -0.8, 0.45], 0.14, 0.36, hair);
  for (const x of [-1, 1]) {
    dirCone(c.head, [x * 0.26, 2.04, 0.34], [x * 0.1, -0.5, 0.5], 0.1, 0.2, hair);
    dirCone(c.head, [x * 0.52, 1.95, 0.05], [x * 0.4, -0.7, 0.1], 0.1, 0.4, hair);
  }
  eyes(c, { y: 1.66, sp: 0.22, s: 1 });
  for (const x of [-0.22, 0.22])
    ball(c.head, 'brow', [x, 1.81, fz(c, x, 1.81, 0.03)], [0.14, 0.04, 0.04], M.black).rotation.z = x < 0 ? -0.4 : 0.4;
  smile(c, { y: 1.35, w: 0.13, d: 0.02, r: 0.014 });
  ball(c.body, 'armor', [0, 0.7, 0], [0.595, 0.36, 0.375], M.white);
  ball(c.body, 'armor waist', [0, 0.32, 0], [0.585, 0.1, 0.365], M.white);
  for (const x of [-1, 1]) {
    ball(c.body, 'shoulder pad', [x * 0.48, 1.04, 0], [0.22, 0.15, 0.22], gold);
  }
  ball(c.body, 'armor trim', [0, 0.5, tz(c, 0, 0.5, 0.0)], [0.5, 0.03, 0.04], gold);
  for (const a of c.arms) cuff(a, -0.56, 0.15, 0.03, M.white);
  for (const l of c.legs) {
    ball(l, 'boot', [0, -0.36, 0.04], [0.19, 0.17, 0.22], M.white);
    cuff(l, -0.26, 0.17, 0.03, gold);
  }
  hat(c.head, 2.14, { lean: -0.4, h: 1.05, r: 0.5, brim: [0.63, 0.14, 0.57] });
  return c;
}
