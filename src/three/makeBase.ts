import * as THREE from 'three';
import { HEAD_Y, TORSO_Y, ball, limb } from './helpers';
import { M } from './materials';
import type { Puppet, Vec3 } from './types';

export interface BaseOptions {
  skin?: THREE.Material;
  bodyMat?: THREE.Material;
  armMat?: THREE.Material;
  legMat?: THREE.Material;
  handMat?: THREE.Material;
  hs?: Vec3;
  ts?: Vec3;
  armX?: number;
  armLen?: number;
  armR?: number;
  legX?: number;
  handScale?: Vec3;
}

/** Cuerpo base común: torso, cabeza, brazos con manos y piernas. */
export function makeBase(o: BaseOptions = {}): Puppet {
  const skin = o.skin ?? M.skin;
  const bodyMat = o.bodyMat ?? M.red;
  const armMat = o.armMat ?? bodyMat;
  const legMat = o.legMat ?? M.dark;
  const hs = o.hs ?? [0.58, 0.62, 0.5];
  const ts = o.ts ?? [0.56, 0.67, 0.34];
  const armX = o.armX ?? 0.53;
  const armLen = o.armLen ?? 0.66;
  const armR = o.armR ?? 0.14;
  const legX = o.legX ?? 0.25;

  const root = new THREE.Group();
  const body = new THREE.Group();
  const head = new THREE.Group();
  root.add(body);
  body.add(head);

  const torso = ball(body, 'torso', [0, TORSO_Y, 0], ts, bodyMat);
  const headMesh = ball(head, 'head', [0, HEAD_Y, 0], hs, skin);
  const arms: Puppet['arms'] = [
    limb(body, [-armX, 0.95, 0], armLen, armMat, armR),
    limb(body, [armX, 0.95, 0], armLen, armMat, armR),
  ];
  const hands = arms.map((a) =>
    ball(a, 'hand', [0, -(armLen + 0.02), 0.02], o.handScale ?? [0.17, 0.17, 0.16], o.handMat ?? skin),
  );
  const legs: Puppet['legs'] = [
    limb(body, [-legX, 0.02, 0], 0.42, legMat, 0.16),
    limb(body, [legX, 0.02, 0], 0.42, legMat, 0.16),
  ];

  return { root, body, head, arms, hands, legs, hs, ts, torso, headMesh, skin };
}
