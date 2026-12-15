import { useState } from 'react';
import { characterOf } from '../api/characters';
import type { Participant } from '../api/contract';
import { Button } from './Button';

interface Props {
  participant: Participant;
  /** A quién le regala (solo cuando ya comenzó). */
  givesTo?: Participant;
  canRemove: boolean;
  onRemove: (p: Participant) => void;
  /** Genera y guarda la carta de esta persona SIN mostrarla (para pasársela por WhatsApp sin verla). */
  onSendCard?: (p: Participant) => void;
  sendingCard?: boolean;
  /** Guarda las fotos que subió la persona sorteada (sin mostrarlas). */
  onSendPhotos?: (p: Participant) => void;
  photoCount?: number;
  sendingPhotos?: boolean;
}

export function ParticipantCard({
  participant: p,
  givesTo,
  canRemove,
  onRemove,
  onSendCard,
  sendingCard,
  onSendPhotos,
  photoCount = 0,
  sendingPhotos,
}: Props) {
  const [open, setOpen] = useState(false);
  const ch = characterOf(p.characterId);
  const photos = p.tastes.flatMap((t) => (t.kind === 'photo' ? t.photos : []));
  const texts = p.tastes.flatMap((t) => (t.kind === 'text' ? [t.text] : []));

  return (
    <li className="flex flex-col bg-snow text-ink">
      <div className="flex items-center gap-4 p-4">
        <span
          aria-hidden="true"
          style={{ background: ch.color }}
          className="grid size-14 shrink-0 place-items-center rounded-[1440px] font-display text-3xl uppercase leading-none text-snow"
        >
          {p.name.slice(0, 1)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="m-0 truncate font-display text-2xl leading-none">{p.name}</p>
          <p className="m-0 mt-1 text-xs uppercase text-ink/60">{ch.name}</p>
        </div>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="min-h-11 shrink-0 cursor-pointer px-3 text-xs uppercase text-berry underline underline-offset-4"
        >
          {open ? 'Ocultar' : 'Ver datos'}
        </button>
      </div>

      {givesTo && (
        <p className="m-0 bg-gold px-4 py-2 text-sm uppercase">
          Le regala a <strong className="font-display text-lg normal-case">{givesTo.name}</strong>
        </p>
      )}

      {onSendCard && (
        <button
          type="button"
          onClick={() => onSendCard(p)}
          disabled={sendingCard}
          className="min-h-11 cursor-pointer bg-berry px-4 py-3 text-left text-sm uppercase text-snow hover:bg-pine disabled:cursor-wait disabled:opacity-60"
        >
          {sendingCard ? 'Preparando…' : `↓ Carta para ${p.name}`}
        </button>
      )}

      {onSendPhotos && photoCount > 0 && (
        <button
          type="button"
          onClick={() => onSendPhotos(p)}
          disabled={sendingPhotos}
          className="min-h-11 cursor-pointer bg-pine px-4 py-3 text-left text-sm uppercase text-snow hover:bg-ink disabled:cursor-wait disabled:opacity-60"
        >
          {sendingPhotos ? 'Preparando…' : `↓ Fotos para ${p.name} (${photoCount})`}
        </button>
      )}

      {open && (
        <div className="flex flex-col gap-3 border-t-2 border-ink/10 p-4 text-sm">
          <div>
            <p className="m-0 text-xs uppercase text-ink/60">Colores</p>
            <p className="m-0 mt-1 font-display text-xl leading-tight">{p.colors.join(' · ')}</p>
          </div>
          <div>
            <p className="m-0 text-xs uppercase text-ink/60">Gustos</p>
            {texts.length > 0 && <p className="m-0 mt-1 font-display text-xl leading-tight">{texts.join(' · ')}</p>}
            {photos.length > 0 && (
              <ul className="m-0 mt-2 grid list-none grid-cols-3 gap-2 p-0">
                {photos.map((src, i) => (
                  <li key={i} className="aspect-square bg-ink/10">
                    <img
                      src={src}
                      alt={`Foto ${i + 1} de ${p.name}`}
                      loading="lazy"
                      className="size-full object-cover"
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>
          {canRemove && (
            <Button tone="berry" onClick={() => onRemove(p)} className="self-start !min-h-10 !py-2 !text-base">
              Quitar participante
            </Button>
          )}
        </div>
      )}
    </li>
  );
}
