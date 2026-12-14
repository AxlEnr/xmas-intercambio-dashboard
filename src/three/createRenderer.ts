import * as THREE from 'three';

/** WebGLRenderer transparente y con el mismo color/tono para todas las escenas. */
export function createRenderer(canvas: HTMLCanvasElement): THREE.WebGLRenderer {
  // Algunos drivers antiguos/móviles devuelven null al consultar la precisión del shader,
  // y Three.js espera un objeto. Se normaliza antes de crear el renderer.
  const contextAttributes: WebGLContextAttributes = {
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  };
  const gl = (canvas.getContext('webgl2', contextAttributes) ||
    canvas.getContext('webgl', contextAttributes) ||
    canvas.getContext('experimental-webgl', contextAttributes)) as
    WebGL2RenderingContext | WebGLRenderingContext | null;
  if (!gl) {
    throw new Error('No se pudo crear un contexto WebGL. Activa la aceleración por hardware o prueba otro navegador.');
  }
  const nativePrecisionQuery = gl.getShaderPrecisionFormat.bind(gl);
  gl.getShaderPrecisionFormat = (shaderType, precisionType) => {
    const result = nativePrecisionQuery(shaderType, precisionType);
    if (result) return result;
    const isFloat =
      precisionType === gl.HIGH_FLOAT || precisionType === gl.MEDIUM_FLOAT || precisionType === gl.LOW_FLOAT;
    return {
      rangeMin: isFloat ? 127 : 31,
      rangeMax: isFloat ? 127 : 31,
      precision: precisionType === gl.HIGH_FLOAT ? 23 : 10,
    };
  };

  const renderer = new THREE.WebGLRenderer({
    canvas,
    context: gl,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.setClearColor(0x000000, 0);
  return renderer;
}
