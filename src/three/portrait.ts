import * as THREE from 'three';
import { CHARACTERS } from './characters';
import { createRenderer } from './createRenderer';
import type { CharacterId } from './types';

/** Dibuja un personaje (fondo transparente) en un canvas cuadrado, con la misma luz y cámara de las tarjetas. */
export function renderPortrait(id: CharacterId, size = 720): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const renderer = createRenderer(canvas);
  renderer.setPixelRatio(1);
  renderer.setSize(size, size, false);

  const scene = new THREE.Scene();
  scene.add(new THREE.AmbientLight(0xffffff, 2.0));
  const key = new THREE.DirectionalLight(0xffe7c4, 3.1);
  key.position.set(-3, 5, 7);
  const rim = new THREE.DirectionalLight(0x8ac9d8, 1.6);
  rim.position.set(4, 2, -4);
  scene.add(key, rim);

  const puppet = CHARACTERS[id]();
  scene.add(puppet.root);
  const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 100);
  camera.position.set(0, 1.35, 7.5);
  camera.lookAt(0, 1.15, 0);
  renderer.render(scene, camera);

  // Se copia ya: sin preserveDrawingBuffer el contenido solo es válido justo después de renderizar.
  const out = document.createElement('canvas');
  out.width = size;
  out.height = size;
  out.getContext('2d')?.drawImage(canvas, 0, 0);

  renderer.dispose();
  renderer.forceContextLoss();
  return out;
}
