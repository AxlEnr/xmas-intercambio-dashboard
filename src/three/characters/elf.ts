import { ball, box, dirCone, ring, tz, onHead, bodyRing, cuff, eyes, smile, hat } from '../helpers';
import { M, mat } from '../materials';
import { makeBase } from '../makeBase';
import type { Puppet } from '../types';

/** Elfo: orejas puntiagudas, gorro con cascabel, medias a rayas, zapatos curvos. */
export function elf(): Puppet {
  const c = makeBase({ bodyMat: M.green, ts: [0.52, 0.64, 0.34], legMat: M.red, armX: 0.5 });
  const bell = mat(0xf2c75a, 0.3, 0.5);
  bodyRing(c, 0.0, 0.06, M.red, 0.02);
  bodyRing(c, 0.4, 0.06, M.dark, 0.02);
  box(c.body, [0, 0.4, tz(c, 0, 0.4, 0.04)], [0.15, 0.14, 0.04], M.gold);
  ring(c.body, 0.99, 0.3, 0.22, 0.07, M.red);
  ring(c.body, 0.99, 0.31, 0.23, 0.025, M.white);
  for (const a of c.arms) cuff(a, -0.54, 0.165, 0.05, M.red);
  for (const l of c.legs) {
    cuff(l, -0.1, 0.165, 0.035, M.white);
    cuff(l, -0.22, 0.165, 0.035, M.white);
    cuff(l, -0.34, 0.165, 0.035, M.white);
    ball(l, 'shoe', [0, -0.45, 0.1], [0.19, 0.1, 0.28], M.green);
    ball(l, 'bell', [0, -0.4, 0.4], [0.06, 0.06, 0.06], bell);
  }
  for (const x of [-1, 1]) dirCone(c.head, [x * 0.5, 1.64, 0], [x, 0.55, 0], 0.13, 0.75, c.skin);
  eyes(c, { y: 1.68, sp: 0.23, s: 1.1, iris: mat(0x3a7a4a) });
  smile(c, { y: 1.38, w: 0.2, d: 0.15 });
  for (const x of [-0.34, 0.34]) onHead(c, 'cheek', x, 1.5, [0.1, 0.07, 0.04], mat(0xe58a8f));
  onHead(c, 'nose', 0, 1.52, [0.05, 0.05, 0.05], mat(0xe0a07e), 0.04);
  for (const x of [-0.14, 0.14]) ball(c.head, 'brown hair', [x, 2.0, 0.38], [0.14, 0.08, 0.1], mat(0x8a4a22));
  hat(c.head, 2.05, { cap: M.green, brimMat: M.red, pom: bell, lean: 0.55, h: 1.15, r: 0.46, pomR: 0.1 });
  return c;
}
