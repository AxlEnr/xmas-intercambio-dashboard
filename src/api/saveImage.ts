/**
 * Guarda una imagen. En celulares abre la hoja de compartir ("Guardar imagen" → Fotos);
 * en computadora la descarga. Devuelve `false` si la persona canceló.
 */
export async function saveImage(blob: Blob, filename: string, allowShare = true): Promise<boolean> {
  const file = new File([blob], filename, { type: blob.type || 'image/png' });
  const touch = window.matchMedia('(pointer: coarse)').matches;
  if (allowShare && touch && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      return true;
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError') return false;
      // otro error: se intenta la descarga normal
    }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
  return true;
}

/**
 * Guarda varias imágenes. En celular abre una sola hoja de compartir con todas (así se mandan juntas por WhatsApp);
 * en computadora las descarga una por una. Devuelve `false` si la persona canceló.
 */
export async function saveImages(items: { blob: Blob; filename: string }[]): Promise<boolean> {
  const files = items.map((i) => new File([i.blob], i.filename, { type: i.blob.type || 'image/jpeg' }));
  const touch = window.matchMedia('(pointer: coarse)').matches;
  if (touch && navigator.canShare?.({ files })) {
    try {
      await navigator.share({ files });
      return true;
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError') return false;
    }
  }
  for (const i of items) {
    await saveImage(i.blob, i.filename, false);
    await new Promise((r) => window.setTimeout(r, 400));
  }
  return true;
}

/** Descarga una foto remota (el atributo `download` no funciona entre dominios, así que se trae como archivo). */
export async function fetchImage(url: string): Promise<Blob> {
  const res = await fetch(url);
  if (!res.ok) throw new Error('No se pudo descargar la foto.');
  return res.blob();
}

export const slug = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'carta';
