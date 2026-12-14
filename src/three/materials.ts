import * as THREE from 'three';

export const mat = (color: number, roughness = 0.72, metalness = 0, extra: THREE.MeshStandardMaterialParameters = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });

/** Paleta compartida. */
export const M = {
  white: mat(0xf7f2e8),
  snow: mat(0xf3f8fb),
  black: mat(0x20252b),
  dark: mat(0x382a29),
  red: mat(0xc9363e),
  green: mat(0x17694f),
  gold: mat(0xe8b64e, 0.4, 0.3),
  skin: mat(0xe8b58d),
  brown: mat(0x8c512f),
  ginger: mat(0xb96b35),
  blue: mat(0x2876a8),
  pink: mat(0xeaa0a8),
  cream: mat(0xf0d8b5),
};
