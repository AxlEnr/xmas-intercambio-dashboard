import { ball, box, cyl, dirCone, line, ring, fz, tz, onHead } from '../helpers';
import { M, mat } from '../materials';
import { makeBase } from '../makeBase';
import type { Puppet } from '../types';

/** Muñeco de nieve: tres bolas, nariz de zanahoria, sombrero de copa, bufanda. */
export function snowman(): Puppet {
  const c = makeBase({
    skin: M.snow,
    bodyMat: M.snow,
    hs: [0.52, 0.5, 0.5],
    ts: [0.72, 0.62, 0.62],
    armMat: mat(0x76523b),
    armR: 0.04,
    armLen: 0.7,
    armX: 0.5,
    legMat: M.snow,
  });
  c.legs.forEach((l) => (l.visible = false));
  c.hands.forEach((h) => (h.visible = false));
  ball(c.body, 'base', [0, 0.05, 0], [0.88, 0.5, 0.8], M.snow);
  for (const a of c.arms) {
    const s = a === c.arms[0] ? -1 : 1;
    line(a, [0, -0.5, 0], [s * 0.1, -0.68, 0], 0.025, mat(0x76523b));
    line(a, [0, -0.55, 0], [-s * 0.08, -0.7, 0], 0.022, mat(0x76523b));
  }
  for (const x of [-0.2, 0.2]) ball(c.head, 'coal eye', [x, 1.7, fz(c, x, 1.7, 0.02)], [0.07, 0.07, 0.04], M.black);
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.09,
      y = 1.42 + 0.02 * i * i;
    ball(c.head, 'coal smile', [x, y, fz(c, x, y, 0.015)], [0.03, 0.03, 0.025], M.black);
  }
  dirCone(c.head, [0, 1.54, fz(c, 0, 1.54, -0.04)], [0, -0.06, 1], 0.1, 0.6, mat(0xe58a32, 0.6));
  for (const x of [-0.34, 0.34]) onHead(c, 'cheek', x, 1.5, [0.09, 0.06, 0.03], mat(0xf0a0a0));
  [0.88, 0.62, 0.36].forEach((y) =>
    ball(c.body, 'coal button', [0, y, tz(c, 0, y, 0.01)], [0.06, 0.06, 0.04], M.black),
  );
  ring(c.body, 1.12, 0.46, 0.44, 0.1, M.red);
  ring(c.body, 1.07, 0.47, 0.45, 0.045, M.white);
  box(c.body, [0.22, 0.86, 0.4], [0.16, 0.5, 0.05], M.red).rotation.z = 0.12;
  cyl(c.head, [0, 2.1, 0], 0.58, 0.58, 0.06, M.black);
  cyl(c.head, [0, 2.42, 0], 0.34, 0.36, 0.62, M.black);
  cyl(c.head, [0, 2.2, 0], 0.37, 0.37, 0.12, M.red);
  ball(c.head, 'holly', [0.3, 2.24, 0.2], [0.07, 0.05, 0.05], M.green);
  ball(c.head, 'berry', [0.34, 2.27, 0.24], [0.035, 0.035, 0.035], M.red);
  return c;
}
