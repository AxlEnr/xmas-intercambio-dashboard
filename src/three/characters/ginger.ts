import { ball, fz, tz, onHead, cuff, smile } from '../helpers';
import { M, mat } from '../materials';
import { makeBase } from '../makeBase';
import type { Puppet } from '../types';

/** Galleta de jengibre: plana, glaseado, botones de caramelo y moño. */
export function ginger(): Puppet {
  const c = makeBase({
    skin: M.ginger,
    bodyMat: M.ginger,
    hs: [0.66, 0.58, 0.3],
    ts: [0.5, 0.62, 0.27],
    armLen: 0.6,
    armR: 0.15,
    armX: 0.58,
    legX: 0.24,
    legMat: M.ginger,
    handScale: [0.19, 0.19, 0.14],
    armMat: M.ginger,
  });
  const icing = M.white;
  for (const x of [-0.2, 0.2]) {
    const z = fz(c, x, 1.7, 0.015);
    ball(c.head, 'icing eye', [x, 1.7, z], [0.075, 0.085, 0.04], icing);
    ball(c.head, 'eye dot', [x, 1.7, z + 0.03], [0.03, 0.04, 0.02], M.dark);
  }
  smile(c, { y: 1.42, w: 0.2, d: 0.16, material: icing, r: 0.03 });
  for (const x of [-0.36, 0.36]) onHead(c, 'cheek', x, 1.52, [0.09, 0.07, 0.03], mat(0xe58a8f));
  const cols = [M.red, M.green, M.blue];
  [0.82, 0.58, 0.34].forEach((y, i) =>
    ball(c.body, 'candy button', [0, y, tz(c, 0, y, 0.01)], [0.09, 0.09, 0.05], cols[i]),
  );
  for (const a of c.arms) cuff(a, -0.5, 0.17, 0.04, icing);
  for (const l of c.legs) {
    cuff(l, -0.36, 0.17, 0.04, icing);
    ball(l, 'foot', [0, -0.44, 0.05], [0.2, 0.1, 0.17], M.ginger);
  }
  ball(c.body, 'bow L', [-0.15, 1.02, 0.2], [0.15, 0.09, 0.07], M.red).rotation.z = 0.3;
  ball(c.body, 'bow R', [0.15, 1.02, 0.2], [0.15, 0.09, 0.07], M.red).rotation.z = -0.3;
  ball(c.body, 'bow knot', [0, 1.02, 0.22], [0.06, 0.06, 0.06], M.red);
  return c;
}
