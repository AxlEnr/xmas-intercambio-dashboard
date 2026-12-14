import type { Participant } from './contract';
import { characterOf } from './characters';
import type { CharacterId } from '../three/types';
import { renderPortrait } from '../three/portrait';

const W = 1080;
const PAD = 72;
const C = { pine: '#0c5a34', berry: '#d62839', gold: '#ffd23f', snow: '#ffffff', ink: '#12301f' };
const DISPLAY = '"Changa One", "Arial Black", sans-serif';

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > maxWidth) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

/** Arma la "tarjeta" de quién te tocó como imagen PNG: personaje, nombre, colores, gustos y fotos. */
export async function buildCardImage(target: Participant): Promise<Blob> {
  await document.fonts.load(`80px ${DISPLAY}`).catch(() => undefined);
  const texts = target.tastes.flatMap((t) => (t.kind === 'text' ? [t.text] : []));
  const photoUrls = target.tastes.flatMap((t) => (t.kind === 'photo' ? t.photos : [])).slice(0, 4);
  const photos = (await Promise.all(photoUrls.map(loadImage))).filter((i): i is HTMLImageElement => !!i);

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = 4200; // se recorta al final
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('No se pudo crear la imagen.');
  ctx.fillStyle = C.pine;
  ctx.fillRect(0, 0, W, canvas.height);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  let y = 120;
  ctx.fillStyle = C.gold;
  ctx.font = `44px Arial, sans-serif`;
  ctx.fillText('✉ CARTA DE NAVIDAD', W / 2, y);
  y += 78;
  ctx.fillStyle = C.snow;
  ctx.font = `52px Arial, sans-serif`;
  ctx.fillText('TE TOCÓ REGALARLE A', W / 2, y);

  // nombre: se reduce hasta que quepa
  const name = target.name.toUpperCase();
  let size = 190;
  ctx.font = `${size}px ${DISPLAY}`;
  while (ctx.measureText(name).width > W - PAD * 2 && size > 60) {
    size -= 6;
    ctx.font = `${size}px ${DISPLAY}`;
  }
  y += size * 0.95 + 30;
  ctx.fillStyle = C.gold;
  ctx.fillText(name, W / 2, y);

  // personaje sobre círculo dorado (el gorro sobresale del círculo, así que se deja aire bajo el nombre)
  y += 120;
  const circle = 560;
  ctx.fillStyle = C.gold;
  ctx.beginPath();
  ctx.arc(W / 2, y + circle / 2, circle / 2, 0, Math.PI * 2);
  ctx.fill();
  const portrait = renderPortrait(target.characterId as CharacterId, 760);
  const pw = 700;
  ctx.drawImage(portrait, (W - pw) / 2, y + circle / 2 - pw * 0.56, pw, pw);
  y += circle + 70;
  ctx.fillStyle = C.snow;
  ctx.font = `46px ${DISPLAY}`;
  ctx.fillText(characterOf(target.characterId).name.toUpperCase(), W / 2, y);
  y += 90;

  const label = (t: string) => {
    ctx.textAlign = 'left';
    ctx.fillStyle = C.gold;
    ctx.font = `38px Arial, sans-serif`;
    ctx.fillText(t.toUpperCase(), PAD, y);
    y += 24;
  };

  // colores (fichas)
  label('Sus colores favoritos');
  ctx.font = `60px ${DISPLAY}`;
  let x = PAD;
  y += 20;
  for (const color of target.colors) {
    const w = ctx.measureText(color).width + 56;
    if (x + w > W - PAD) {
      x = PAD;
      y += 100;
    }
    ctx.fillStyle = C.gold;
    ctx.fillRect(x, y, w, 84);
    ctx.fillStyle = C.ink;
    ctx.fillText(color, x + 28, y + 62);
    x += w + 20;
  }
  y += 84 + 80;

  // gustos (texto)
  if (texts.length > 0) {
    label('Lo que le gusta');
    y += 30;
    ctx.fillStyle = C.snow;
    ctx.font = `64px ${DISPLAY}`;
    for (const t of texts) {
      for (const [i, line] of wrap(ctx, t, W - PAD * 2 - 50).entries()) {
        ctx.fillText(i === 0 ? `· ${line}` : `  ${line}`, PAD, y + 56);
        y += 76;
      }
      y += 14;
    }
    y += 40;
  }

  // gustos (fotos) en cuadrícula de 2 columnas
  if (photos.length > 0) {
    if (texts.length === 0) label('Lo que le gusta');
    y += 20;
    const gap = 24;
    const cell = (W - PAD * 2 - gap) / 2;
    photos.forEach((img, i) => {
      const cx = PAD + (i % 2) * (cell + gap);
      const cy = y + Math.floor(i / 2) * (cell + gap);
      const s = Math.min(img.width, img.height);
      ctx.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, cx, cy, cell, cell);
    });
    y += Math.ceil(photos.length / 2) * (cell + gap) + 30;
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = C.snow;
  ctx.globalAlpha = 0.75;
  ctx.font = `36px Arial, sans-serif`;
  ctx.fillText('INTERCAMBIO NAVIDEÑO FAMILIAR 2026', W / 2, y + 40);
  ctx.fillText('ES UN SECRETO · ¡NO SE LO DIGAS!', W / 2, y + 90);
  ctx.globalAlpha = 1;
  const height = Math.min(canvas.height, Math.ceil(y + 170));

  const out = document.createElement('canvas');
  out.width = W;
  out.height = height;
  out.getContext('2d')?.drawImage(canvas, 0, 0);
  return new Promise((resolve, reject) =>
    out.toBlob((b) => (b ? resolve(b) : reject(new Error('No se pudo crear la imagen.'))), 'image/png'),
  );
}
