import { ball, dirCone, fz, tz, smile, hat } from '../helpers';
import { M, mat } from '../materials';
import { makeBase } from '../makeBase';
import type { Puppet } from '../types';

/** Flash (Zootopia): perezoso de brazos largos, ojeras oscuras, sonrisa enorme y garras. */
export function sloth(): Puppet {
  const fur = mat(0x8a7a63, 0.9),
    dk = mat(0x4a3a2c),
    c = makeBase({
      skin: fur,
      bodyMat: mat(0x5f7a86),
      legMat: fur,
      armMat: fur,
      armLen: 0.95,
      armR: 0.12,
      hs: [0.64, 0.58, 0.5],
      ts: [0.58, 0.66, 0.36],
      armX: 0.56,
    });
  const hornClaw = mat(0xeadfc4, 0.5);
  ball(c.head, 'face', [0, 1.5, 0.3], [0.38, 0.36, 0.26], mat(0xcdb799));
  for (const x of [-1, 1]) {
    const px = x * 0.26,
      py = 1.66,
      z = fz(c, px, py, 0.0);
    const p = ball(c.head, 'eye patch', [px, py, z], [0.2, 0.15, 0.07], dk);
    p.rotation.z = x < 0 ? 0.45 : -0.45;
    ball(c.head, 'eye', [px + x * 0.0, py, z + 0.05], [0.05, 0.06, 0.03], M.white);
    ball(c.head, 'pupil', [px, py, z + 0.075], [0.025, 0.032, 0.02], M.black);
    ball(c.head, 'ear', [x * 0.62, 1.86, 0], [0.1, 0.13, 0.1], fur);
  }
  ball(c.head, 'nose', [0, 1.5, 0.55], [0.08, 0.06, 0.05], M.black);
  smile(c, { y: 1.32, w: 0.26, d: 0.14, r: 0.02 });
  hat(c.head, 2.07, { lean: -0.4, h: 0.95, r: 0.5, brim: [0.66, 0.13, 0.56] });
  ball(c.body, 'tie', [0, 0.78, tz(c, 0, 0.78, 0.0)], [0.06, 0.22, 0.03], M.red);
  for (const x of [-1, 1])
    ball(c.body, 'collar', [x * 0.13, 1.0, 0.24], [0.14, 0.06, 0.1], mat(0xe8e8e8)).rotation.z = x * 0.5;
  for (const a of c.arms)
    for (const x of [-0.07, 0, 0.07]) dirCone(a, [x, -0.99, 0.03], [x * 0.5, -1, 0.25], 0.035, 0.24, hornClaw);
  for (const l of c.legs) ball(l, 'foot', [0, -0.43, 0.06], [0.18, 0.1, 0.22], fur);
  return c;
}
