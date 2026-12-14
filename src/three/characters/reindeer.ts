import { ball, box, line, tz, bodyRing, eyes, smile } from '../helpers';
import { M, mat } from '../materials';
import { makeBase } from '../makeBase';
import type { Puppet, Vec3 } from '../types';

/** Reno: hocico largo, nariz roja brillante, cornamenta ramificada, bufanda. */
export function reindeer(): Puppet {
  const c = makeBase({ skin: M.brown, bodyMat: M.brown, legMat: M.brown, handMat: M.dark, hs: [0.54, 0.6, 0.5] });
  const tan = mat(0xc98d65),
    antler = mat(0xd2b07a, 0.6),
    nose = mat(0xe02222, 0.35, 0, { emissive: 0xb01010, emissiveIntensity: 0.7 });
  ball(c.head, 'muzzle', [0, 1.38, 0.4], [0.27, 0.23, 0.27], tan);
  ball(c.head, 'nose', [0, 1.43, 0.65], [0.11, 0.1, 0.09], nose);
  eyes(c, { y: 1.72, sp: 0.22, s: 1.15, iris: mat(0x2a1a10) });
  smile(c, { y: 1.31, w: 0.1, d: 0.05, r: 0.012 });
  for (const x of [-1, 1]) {
    const e = ball(c.head, 'ear', [x * 0.56, 1.98, 0], [0.3, 0.12, 0.14], M.brown);
    e.rotation.z = -x * 0.45;
    const ei = ball(c.head, 'ear inner', [x * 0.54, 1.97, 0.06], [0.2, 0.06, 0.07], M.pink);
    ei.rotation.z = -x * 0.45;
    const P = (a: number, b: number): Vec3 => [x * a, b, 0];
    line(c.head, P(0.28, 2.12), P(0.45, 2.62), 0.065, antler);
    line(c.head, P(0.45, 2.62), P(0.68, 3.0), 0.055, antler);
    line(c.head, P(0.36, 2.38), P(0.72, 2.45), 0.045, antler);
    line(c.head, P(0.45, 2.62), P(0.2, 2.95), 0.04, antler);
    line(c.head, P(0.55, 2.8), P(0.95, 2.85), 0.04, antler);
    for (const p of [P(0.45, 2.62), P(0.68, 3.0), P(0.72, 2.45), P(0.2, 2.95), P(0.95, 2.85)])
      ball(c.head, 'tine', p, [0.05, 0.05, 0.05], antler);
  }
  ball(c.body, 'chest tuft', [0, 0.7, tz(c, 0, 0.7, -0.02)], [0.26, 0.32, 0.1], M.cream);
  bodyRing(c, 1.0, 0.1, M.red, 0.03);
  bodyRing(c, 0.96, 0.04, M.white, 0.045);
  box(c.body, [0.2, 0.8, 0.3], [0.15, 0.45, 0.05], M.red).rotation.z = 0.12;
  for (const l of c.legs) ball(l, 'hoof', [0, -0.43, 0.06], [0.18, 0.1, 0.2], M.dark);
  return c;
}
