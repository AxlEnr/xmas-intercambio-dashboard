import * as THREE from 'three';
import { ball, box, cyl, dirCone, line, fz, tz, onHead, bodyRing, cuff, eyes } from '../helpers';
import { M, mat } from '../materials';
import { makeBase } from '../makeBase';
import type { Puppet } from '../types';

/** Cascanueces clásico: cara cuadrada, bocota con dientes y mandíbula articulada, chacó alto y barba blanca. */
export function nutcracker(): Puppet {
  const wood = mat(0xe3b48a),
    gold = mat(0xe8b64e, 0.35, 0.4),
    mouthMat = mat(0x4a0f12, 0.9),
    tooth = mat(0xfffaf0, 0.4),
    c = makeBase({
      skin: wood,
      bodyMat: M.red,
      legMat: M.white,
      handMat: M.white,
      ts: [0.58, 0.7, 0.36],
      hs: [0.58, 0.62, 0.5],
      armX: 0.6,
    });
  eyes(c, { y: 1.7, sp: 0.23, s: 1.25, iris: mat(0x2a1a10) });
  for (const x of [-0.23, 0.23])
    ball(c.head, 'brow', [x, 1.88, fz(c, x, 1.88, 0.03)], [0.15, 0.045, 0.04], M.black).rotation.z =
      x < 0 ? 0.18 : -0.18;
  for (const x of [-0.36, 0.36]) onHead(c, 'cheek', x, 1.46, [0.12, 0.1, 0.04], mat(0xe0645f), 0.0);
  onHead(c, 'nose', 0, 1.53, [0.08, 0.08, 0.08], mat(0xd9987a), 0.06);
  // bocota: interior oscuro, dientes de arriba y mandíbula que se abre
  box(c.head, [0, 1.23, 0.37], [0.56, 0.2, 0.12], mouthMat);
  for (let i = -2; i <= 2; i++) box(c.head, [i * 0.105, 1.3, 0.45], [0.095, 0.14, 0.05], tooth);
  const jaw = new THREE.Group();
  jaw.position.set(0, 1.27, 0);
  c.head.add(jaw);
  box(jaw, [0, -0.19, 0.18], [0.64, 0.28, 0.54], wood);
  for (let i = -2; i <= 2; i++) box(jaw, [i * 0.105, -0.06, 0.46], [0.095, 0.11, 0.05], tooth);
  ball(jaw, 'beard', [0, -0.36, 0.3], [0.4, 0.3, 0.2], M.white);
  ball(jaw, 'beard tuft', [0, -0.58, 0.28], [0.2, 0.18, 0.12], M.white);
  c.jaw = jaw;
  for (const x of [-1, 1])
    ball(c.head, 'moustache', [x * 0.2, 1.41, 0.45], [0.22, 0.07, 0.09], M.white).rotation.z = -x * 0.3;
  cyl(c.head, [0, 2.62, 0], 0.4, 0.43, 0.8, M.black);
  cyl(c.head, [0, 2.28, 0], 0.46, 0.46, 0.07, gold);
  cyl(c.head, [0, 3.02, 0], 0.43, 0.4, 0.06, gold);
  box(c.head, [0, 2.55, 0.42], [0.22, 0.3, 0.03], gold);
  ball(c.head, 'visor', [0, 2.22, 0.4], [0.4, 0.04, 0.22], M.black);
  dirCone(c.head, [0, 3.04, 0], [0, 1, 0], 0.05, 0.18, M.red);
  ball(c.head, 'plume', [0, 3.28, 0], [0.1, 0.1, 0.1], M.red);
  for (const x of [-1, 1]) {
    ball(c.body, 'epaulette', [x * 0.5, 1.05, 0], [0.2, 0.1, 0.2], gold);
    for (const dx of [-0.12, 0, 0.12]) ball(c.body, 'fringe', [x * 0.5 + dx * x, 0.95, 0], [0.03, 0.1, 0.03], gold);
  }
  [0.85, 0.65, 0.45, 0.25].forEach((y) => {
    for (const x of [-0.14, 0.14]) ball(c.body, 'button', [x, y, tz(c, x, y, 0.0)], [0.045, 0.045, 0.03], gold);
  });
  box(c.body, [0, 0.5, tz(c, 0, 0.5, 0.0)], [0.05, 0.7, 0.03], gold);
  line(c.body, [-0.42, 1.0, tz(c, -0.42, 1.0, 0.03)], [0.38, 0.15, tz(c, 0.38, 0.15, 0.03)], 0.045, M.white);
  bodyRing(c, 0.05, 0.05, M.black, 0.02);
  for (const a of c.arms) cuff(a, -0.55, 0.165, 0.05, gold);
  for (const l of c.legs) ball(l, 'boot', [0, -0.37, 0.05], [0.2, 0.18, 0.24], M.black);
  return c;
}
