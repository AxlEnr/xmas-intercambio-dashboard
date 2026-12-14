import * as THREE from 'three';
import { M } from './materials';
import type { Puppet, Vec3 } from './types';

/** Altura del centro de la cabeza y del torso en el modelo base. */
export const HEAD_Y = 1.62;
export const TORSO_Y = 0.52;

const sphereGeo = new THREE.SphereGeometry(1, 24, 18);
export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const v = (a: Vec3) => V(a[0], a[1], a[2]);

export function ball(parent: THREE.Object3D, name: string, pos: Vec3, scale: Vec3, material: THREE.Material) {
  const o = new THREE.Mesh(sphereGeo, material);
  o.name = name;
  o.position.set(...pos);
  o.scale.set(...scale);
  parent.add(o);
  return o;
}

export function box(parent: THREE.Object3D, pos: Vec3, size: Vec3, material: THREE.Material) {
  const o = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  o.position.set(...pos);
  parent.add(o);
  return o;
}

export function cyl(
  parent: THREE.Object3D,
  pos: Vec3,
  rTop: number,
  rBot: number,
  h: number,
  material: THREE.Material,
) {
  const o = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, 24), material);
  o.position.set(...pos);
  parent.add(o);
  return o;
}

/** Extremidad con pivote en la articulación (se anima rotando el grupo). */
export function limb(parent: THREE.Object3D, pos: Vec3, len: number, material: THREE.Material, r = 0.12) {
  const pivot = new THREE.Group();
  pivot.position.set(...pos);
  parent.add(pivot);
  const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.05, len - r * 2), 4, 10), material);
  mesh.position.y = -len / 2;
  pivot.add(mesh);
  return pivot;
}

/** Cono con la base en `pos` apuntando hacia `dir`. `userData.tip` guarda la punta. */
export function dirCone(parent: THREE.Object3D, pos: Vec3, dir: Vec3, r: number, h: number, material: THREE.Material) {
  const d = v(dir).normalize();
  const o = new THREE.Mesh(new THREE.ConeGeometry(r, h, 20), material);
  o.position.copy(v(pos).addScaledVector(d, h / 2));
  o.quaternion.setFromUnitVectors(V(0, 1, 0), d);
  parent.add(o);
  o.userData.tip = v(pos).addScaledVector(d, h);
  return o;
}

export function line(parent: THREE.Object3D, a: Vec3, b: Vec3, r: number, material: THREE.Material) {
  const A = v(a);
  const d = new THREE.Vector3().subVectors(v(b), A);
  const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 10), material);
  o.position.copy(A).add(v(b)).multiplyScalar(0.5);
  o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
  parent.add(o);
  return o;
}

/** Banda elíptica horizontal (cinturones, bufandas, puños, dobladillos). */
export function ring(
  parent: THREE.Object3D,
  y: number,
  rx: number,
  rz: number,
  tube: number,
  material: THREE.Material,
  cx = 0,
  cz = 0,
) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    pts.push(V(cx + Math.cos(a) * rx, y, cz + Math.sin(a) * rz));
  }
  const o = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 48, tube, 8, true), material);
  parent.add(o);
  return o;
}

interface WebOptions {
  mer?: number[];
  rings?: number[];
  thMin?: number;
  thMax?: number;
  phiMax?: number;
  material: THREE.Material;
  r?: number;
  grow?: number;
}

/** Líneas dibujadas sobre un elipsoide (telaraña de Spider-Man). */
export function webLines(
  parent: THREE.Object3D,
  cy: number,
  rad: Vec3,
  {
    mer = [],
    rings = [],
    thMin = 0.2,
    thMax = Math.PI - 0.2,
    phiMax = 1.4,
    material,
    r = 0.011,
    grow = 1.012,
  }: WebOptions,
) {
  const P = (th: number, ph: number) =>
    V(
      rad[0] * Math.sin(th) * Math.sin(ph) * grow,
      cy + rad[1] * Math.cos(th) * grow,
      rad[2] * Math.sin(th) * Math.cos(ph) * grow,
    );
  const tube = (pts: THREE.Vector3[]) =>
    parent.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, r, 5, false), material));
  for (const ph of mer) {
    const pts: THREE.Vector3[] = [];
    for (let k = 0; k <= 16; k++) pts.push(P(thMin + ((thMax - thMin) * k) / 16, ph));
    tube(pts);
  }
  for (const th of rings) {
    const pts: THREE.Vector3[] = [];
    for (let k = 0; k <= 16; k++) pts.push(P(th, -phiMax + (2 * phiMax * k) / 16));
    tube(pts);
  }
}

// ---- Superficie de un elipsoide: z frontal y semiancho a una altura dada ----
export const sz = (s: Vec3, cy: number, x: number, y: number) =>
  s[2] * Math.sqrt(Math.max(0.02, 1 - (x / s[0]) ** 2 - ((y - cy) / s[1]) ** 2));
export const sx = (s: Vec3, cy: number, y: number) => s[0] * Math.sqrt(Math.max(0.02, 1 - ((y - cy) / s[1]) ** 2));
export const fz = (c: Puppet, x: number, y: number, off = 0) => sz(c.hs, HEAD_Y, x, y) + off;
export const tz = (c: Puppet, x: number, y: number, off = 0) => sz(c.ts, TORSO_Y, x, y) + off;

export const onHead = (c: Puppet, name: string, x: number, y: number, scale: Vec3, material: THREE.Material, off = 0) =>
  ball(c.head, name, [x, y, fz(c, x, y, off)], scale, material);

export const bodyRing = (c: Puppet, y: number, tube: number, material: THREE.Material, grow = 0.02) =>
  ring(c.body, y, sx(c.ts, TORSO_Y, y) + grow, sz(c.ts, TORSO_Y, 0, y) + grow, tube, material);

export const cuff = (arm: THREE.Object3D, y: number, r: number, tube: number, material: THREE.Material) =>
  ring(arm, y, r, r, tube, material);

interface EyeOptions {
  y?: number;
  sp?: number;
  s?: number;
  iris?: THREE.Material;
  white?: THREE.Material;
  dx?: number;
}

export function eyes(
  c: Puppet,
  { y = 1.68, sp = 0.23, s = 1, iris = M.black, white = M.white, dx = 0 }: EyeOptions = {},
) {
  for (const x of [-sp, sp]) {
    const z = fz(c, x, y, 0.02);
    ball(c.head, 'eye', [x, y, z], [0.075 * s, 0.095 * s, 0.045 * s], white);
    ball(c.head, 'pupil', [x + dx, y - 0.005, z + 0.04], [0.036 * s, 0.05 * s, 0.022 * s], iris);
  }
}

interface SmileOptions {
  y?: number;
  w?: number;
  d?: number;
  material?: THREE.Material;
  r?: number;
}

export function smile(c: Puppet, { y = 1.4, w = 0.15, d = 0.1, material = M.dark, r = 0.018 }: SmileOptions = {}) {
  const curve = new THREE.QuadraticBezierCurve3(
    V(-w, y, fz(c, -w, y, 0.012)),
    V(0, y - d, fz(c, 0, y - d, 0.03)),
    V(w, y, fz(c, w, y, 0.012)),
  );
  c.head.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 14, r, 6, false), material));
}

interface HatOptions {
  cap?: THREE.Material;
  brimMat?: THREE.Material;
  pom?: THREE.Material;
  lean?: number;
  h?: number;
  r?: number;
  brim?: Vec3;
  pomR?: number;
}

/** Gorro navideño: ala, cono inclinado y pompón en la punta. */
export function hat(
  parent: THREE.Object3D,
  y: number,
  {
    cap = M.red,
    brimMat = M.white,
    pom = M.white,
    lean = -0.4,
    h = 1,
    r = 0.5,
    brim = [0.6, 0.14, 0.56],
    pomR = 0.13,
  }: HatOptions = {},
) {
  const g = new THREE.Group();
  g.position.y = y;
  parent.add(g);
  ball(g, 'brim', [0, 0, 0], brim, brimMat);
  const cone = dirCone(g, [0, 0.04, 0], [lean, 1, 0], r, h, cap);
  const tip = cone.userData.tip as THREE.Vector3;
  ball(g, 'pom', [tip.x, tip.y, tip.z], [pomR, pomR, pomR], pom);
  return g;
}
