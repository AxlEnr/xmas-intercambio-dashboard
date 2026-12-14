import type * as THREE from 'three';

export type Vec3 = [number, number, number];

export const CHARACTER_IDS = [
  'santa',
  'ginger',
  'reindeer',
  'snowman',
  'elf',
  'judy',
  'nick',
  'spider',
  'goku',
  'vegeta',
  'sloth',
  'nutcracker',
  'grinch',
  'polar',
] as const;

export type CharacterId = (typeof CHARACTER_IDS)[number];

/** Un personaje procedural: grupos de Three.js listos para animar. */
export interface Puppet {
  root: THREE.Group;
  body: THREE.Group;
  head: THREE.Group;
  arms: [THREE.Group, THREE.Group];
  hands: THREE.Mesh[];
  legs: [THREE.Group, THREE.Group];
  /** Radios del elipsoide de la cabeza y del torso (para pegar detalles a la superficie). */
  hs: Vec3;
  ts: Vec3;
  torso: THREE.Mesh;
  headMesh: THREE.Mesh;
  skin: THREE.Material;
  /** Solo el cascanueces: mandíbula articulada. */
  jaw?: THREE.Group;
}

export type PuppetFactory = () => Puppet;

/** Gesto al pasar el cursor: ángulos [brazo izquierdo, brazo derecho]. */
export interface Gesture {
  rest?: [number, number];
  hover: [number, number];
  wave?: [number, number];
  speed?: number;
  lerp?: number;
}
