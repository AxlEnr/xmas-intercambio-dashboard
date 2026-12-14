import { ball, box, ring, fz, tz, onHead, bodyRing, cuff, eyes, smile, hat } from '../helpers';
import { M, mat } from '../materials';
import { makeBase } from '../makeBase';
import type { Puppet } from '../types';

/** Judy Hopps vestida de elfo: coneja gris, orejas largas, túnica verde, medias a rayas y gorro. */
export function judy(): Puppet {
  const gray = mat(0x8d93a3),
    bell = mat(0xf2c75a, 0.3, 0.5),
    c = makeBase({
      skin: gray,
      bodyMat: M.green,
      legMat: M.red,
      ts: [0.54, 0.66, 0.32],
      hs: [0.6, 0.6, 0.5],
      armX: 0.5,
    });
  for (const x of [-1, 1]) {
    const e = ball(c.head, 'ear', [x * 0.4, 2.6, 0], [0.14, 0.58, 0.1], gray);
    e.rotation.z = x < 0 ? 0.3 : -0.42;
    const ei = ball(c.head, 'ear inner', [x * 0.4, 2.6, 0.07], [0.08, 0.45, 0.04], M.pink);
    ei.rotation.z = e.rotation.z;
    if (x > 0) {
      e.position.x = 0.42;
      ei.position.x = 0.42;
    }
  }
  ball(c.head, 'muzzle', [0, 1.42, 0.36], [0.3, 0.2, 0.2], mat(0xdadde4));
  ball(c.head, 'nose', [0, 1.5, 0.55], [0.07, 0.055, 0.05], mat(0xe58a98));
  eyes(c, { y: 1.7, sp: 0.22, s: 1.25, iris: mat(0x6a4a9a) });
  smile(c, { y: 1.34, w: 0.16, d: 0.1, r: 0.014 });
  for (const x of [-0.14, 0.14])
    ball(c.head, 'lash', [x * 2.2, 1.8, fz(c, x * 2.2, 1.8, 0.03)], [0.07, 0.012, 0.02], M.black);
  for (const x of [-0.34, 0.34]) onHead(c, 'cheek', x, 1.5, [0.09, 0.06, 0.03], mat(0xe58a8f));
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
  hat(c.head, 2.12, {
    cap: M.green,
    brimMat: M.red,
    pom: bell,
    lean: 0.5,
    h: 0.85,
    r: 0.3,
    brim: [0.4, 0.1, 0.38],
    pomR: 0.08,
  });
  return c;
}
