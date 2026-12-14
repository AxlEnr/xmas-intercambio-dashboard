import type * as THREE from 'three';
import { ball, box, ring, onHead, bodyRing, cuff, eyes, smile } from '../helpers';
import { M, mat } from '../materials';
import { makeBase } from '../makeBase';
import type { Puppet } from '../types';

/** Oso polar con suéter navideño, bufanda y gorro de lana. */
export function polar(): Puppet {
  const fur = mat(0xf6f8fa, 0.95),
    c = makeBase({
      skin: fur,
      bodyMat: mat(0x2f7d4f),
      legMat: fur,
      armMat: mat(0x2f7d4f),
      handMat: fur,
      armR: 0.17,
      armLen: 0.58,
      armX: 0.66,
      ts: [0.72, 0.7, 0.5],
      hs: [0.62, 0.58, 0.55],
      legX: 0.3,
      handScale: [0.19, 0.19, 0.18],
    });
  for (const x of [-1, 1]) {
    ball(c.head, 'ear', [x * 0.52, 2.05, 0], [0.17, 0.17, 0.12], fur);
    ball(c.head, 'ear inner', [x * 0.52, 2.05, 0.06], [0.1, 0.1, 0.06], M.pink);
  }
  ball(c.head, 'muzzle', [0, 1.42, 0.4], [0.28, 0.22, 0.24], mat(0xefe4d3));
  ball(c.head, 'nose', [0, 1.5, 0.62], [0.1, 0.075, 0.07], M.black);
  eyes(c, { y: 1.7, sp: 0.25, s: 0.8, iris: M.black });
  smile(c, { y: 1.3, w: 0.12, d: 0.07, r: 0.014 });
  for (const x of [-0.38, 0.38]) onHead(c, 'cheek', x, 1.5, [0.1, 0.07, 0.03], mat(0xf2b4b8));
  for (const [y, m] of <[number, THREE.Material][]>[
    [0.82, M.white],
    [0.62, M.red],
    [0.42, M.white],
  ])
    bodyRing(c, y, 0.05, m, 0.015);
  for (const a of c.arms) {
    cuff(a, -0.5, 0.185, 0.055, M.white);
    cuff(a, -0.38, 0.18, 0.03, M.red);
  }
  bodyRing(c, 0.0, 0.07, M.white, 0.02);
  ring(c.body, 1.02, 0.46, 0.36, 0.1, M.red);
  ring(c.body, 1.02, 0.47, 0.37, 0.035, M.white);
  box(c.body, [0.24, 0.82, 0.4], [0.18, 0.45, 0.05], M.red).rotation.z = 0.12;
  for (const l of c.legs) ball(l, 'paw', [0, -0.43, 0.1], [0.22, 0.12, 0.3], fur);
  ball(c.head, 'beanie', [0, 2.06, 0], [0.56, 0.4, 0.5], M.red);
  ring(c.head, 1.98, 0.6, 0.54, 0.1, M.white);
  ball(c.head, 'pom', [0, 2.45, 0], [0.14, 0.14, 0.14], M.white);
  return c;
}
