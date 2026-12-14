import { useEffect, useState } from 'react';
import { adminApi, uploadPhoto } from '../api/client';
import { CHARACTERS } from '../api/characters';
import type { Taste } from '../api/contract';
import { resizeImage } from '../api/images';
import { Button } from './Button';

const MAX = 8;
const input = 'min-h-12 w-full bg-snow px-4 text-lg normal-case text-ink border-2 border-ink/20';

interface Props {
  onDone: () => void;
  onCancel: () => void;
}

/** El admin registra a alguien que no usa la app (nombre, personaje, colores y gustos en texto o foto). */
export function AddParticipantDialog({ onDone, onCancel }: Props) {
  const [name, setName] = useState('');
  const [characterId, setCharacterId] = useState('santa');
  const [colors, setColors] = useState(['']);
  const [texts, setTexts] = useState(['']);
  const [photos, setPhotos] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && !busy && onCancel();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCancel, busy]);

  const list = (items: string[], set: (v: string[]) => void, label: string, placeholder: string) => (
    <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
      <legend className="mb-2 p-0 text-sm uppercase">{label}</legend>
      {items.map((v, i) => (
        <div key={i} className="flex gap-2">
          <input
            value={v}
            maxLength={60}
            placeholder={placeholder}
            aria-label={`${label} ${i + 1}`}
            onChange={(e) => set(items.map((x, j) => (j === i ? e.target.value : x)))}
            className={input}
          />
          {items.length > 1 && (
            <button
              type="button"
              aria-label={`Quitar ${label.toLowerCase()} ${i + 1}`}
              onClick={() => set(items.filter((_, j) => j !== i))}
              className="size-12 shrink-0 cursor-pointer bg-ink/10 font-display text-2xl leading-none hover:bg-berry hover:text-snow"
            >
              ×
            </button>
          )}
        </div>
      ))}
      {items.length < MAX && (
        <button
          type="button"
          onClick={() => set([...items, ''])}
          className="min-h-11 cursor-pointer self-start px-1 text-xs uppercase text-berry underline underline-offset-4"
        >
          + Agregar otro
        </button>
      )}
    </fieldset>
  );

  const submit = async () => {
    const cleanColors = colors.map((c) => c.trim()).filter(Boolean);
    const cleanTexts = texts.map((t) => t.trim()).filter(Boolean);
    if (!name.trim()) return setError('Escribe el nombre.');
    if (cleanColors.length === 0) return setError('Agrega al menos un color.');
    if (cleanTexts.length === 0 && photos.length === 0) return setError('Agrega al menos un gusto (texto o foto).');
    setBusy(true);
    setError('');
    try {
      const urls = await Promise.all(photos.map(async (f) => uploadPhoto(await resizeImage(f))));
      const tastes: Taste[] = [
        ...cleanTexts.map((text): Taste => ({ kind: 'text', text })),
        ...(urls.length > 0 ? [{ kind: 'photo', photos: urls } as Taste] : []),
      ];
      await adminApi.add({ name: name.trim(), characterId, colors: cleanColors, tastes });
      onDone();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudo agregar.');
      setBusy(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Agregar participante"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/70 p-3"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void submit();
        }}
        className="mx-auto flex max-w-md flex-col gap-5 bg-snow p-6 text-ink"
      >
        <h2 className="m-0 font-display text-3xl uppercase leading-none">Agregar participante</h2>

        <label className="flex flex-col gap-2 text-sm uppercase">
          Nombre
          <input
            value={name}
            maxLength={20}
            autoFocus
            onChange={(e) => setName(e.target.value)}
            className={input}
          />
        </label>

        <label className="flex flex-col gap-2 text-sm uppercase">
          Personaje
          <select value={characterId} onChange={(e) => setCharacterId(e.target.value)} className={input}>
            {Object.entries(CHARACTERS).map(([id, c]) => (
              <option key={id} value={id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>

        {list(colors, setColors, 'Colores favoritos', 'Ej. Rojo')}
        {list(texts, setTexts, 'Gustos', 'Ej. Café, tejer…')}

        <div className="flex flex-col gap-2">
          <label htmlFor="admin-photos" className="text-sm uppercase">
            Fotos de gustos (opcional)
          </label>
          <input
            id="admin-photos"
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => setPhotos(Array.from(e.target.files ?? []).slice(0, 6))}
            className="text-sm normal-case"
          />
          {photos.length > 0 && <p className="m-0 text-xs">{photos.length} foto(s) seleccionada(s)</p>}
        </div>

        {error && (
          <p role="alert" className="m-0 bg-berry px-3 py-2 text-sm text-snow">
            {error}
          </p>
        )}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button tone="ghost" onClick={onCancel} disabled={busy} className="!text-ink !outline-ink/40 hover:!bg-ink/10">
            Cancelar
          </Button>
          <Button type="submit" tone="gold" disabled={busy}>
            {busy ? 'Guardando…' : 'Agregar'}
          </Button>
        </div>
      </form>
    </div>
  );
}
