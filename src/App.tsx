import { useState } from 'react';
import { adminApi, logout } from './api/client';
import { buildCardImage } from './api/cardImage';
import { fetchImage, saveImage, saveImages, slug } from './api/saveImage';
import { AddParticipantDialog } from './components/AddParticipantDialog';
import type { Participant } from './api/contract';
import { LoginForm } from './components/LoginForm';
import { Button } from './components/Button';
import { ConfirmDialog } from './components/ConfirmDialog';
import { ParticipantCard } from './components/ParticipantCard';
import { useOverview } from './useOverview';

type Action = { kind: 'start' } | { kind: 'reset' } | { kind: 'wipe' } | { kind: 'remove'; participant: Participant };

export default function App() {
  const { data, error, unauthorized, refresh } = useOverview();
  const [action, setAction] = useState<Action | null>(null);
  const [busy, setBusy] = useState(false);
  // Oculto por defecto: quien administra también puede participar y no debería ver las parejas por accidente.
  const [showPairs, setShowPairs] = useState(false);
  const [actionError, setActionError] = useState('');
  const [adding, setAdding] = useState(false);
  const [cardFor, setCardFor] = useState<string | null>(null);
  const [cardError, setCardError] = useState('');
  const [photosFor, setPhotosFor] = useState<string | null>(null);

  if (unauthorized) return <LoginForm onLoggedIn={() => void refresh()} />;

  if (!data) {
    return (
      <main className="grid min-h-svh place-items-center px-4 text-center">
        <p role={error ? 'alert' : undefined} className="m-0 max-w-sm font-display text-3xl leading-tight">
          {error || 'Cargando…'}
        </p>
      </main>
    );
  }

  const started = data.status === 'started';
  const byId = new Map(data.participants.map((p) => [p.id, p]));
  const enough = data.participants.length >= 2;

  // Arma la carta de a quién le toca a `giver` y la guarda/comparte directo: el admin nunca la ve en pantalla.
  // El nombre del archivo lleva el de quien la recibe (el que regala), nunca el de la persona sorteada.
  const sendCard = async (giver: Participant) => {
    const target = byId.get(data.assignments[giver.id] ?? '');
    if (!target) return;
    setCardFor(giver.id);
    setCardError('');
    try {
      await saveImage(await buildCardImage(target), `carta-${slug(giver.name)}.png`);
    } catch (e) {
      setCardError(e instanceof Error ? e.message : 'No se pudo preparar la carta.');
    } finally {
      setCardFor(null);
    }
  };

  const photosOf = (giver: Participant) =>
    (byId.get(data.assignments[giver.id] ?? '')?.tastes ?? []).flatMap((t) => (t.kind === 'photo' ? t.photos : []));

  // Igual que la carta: sin mostrarlas, y con nombre de archivo del que regala (no del sorteado).
  const sendPhotos = async (giver: Participant) => {
    const urls = photosOf(giver);
    if (urls.length === 0) return;
    setPhotosFor(giver.id);
    setCardError('');
    try {
      const items = await Promise.all(
        urls.map(async (url, i) => {
          const blob = await fetchImage(url);
          return { blob, filename: `fotos-${slug(giver.name)}-${i + 1}.${blob.type.includes('png') ? 'png' : 'jpg'}` };
        }),
      );
      await saveImages(items);
    } catch (e) {
      setCardError(e instanceof Error ? e.message : 'No se pudieron preparar las fotos.');
    } finally {
      setPhotosFor(null);
    }
  };

  const run = async () => {
    if (!action) return;
    setBusy(true);
    setActionError('');
    try {
      if (action.kind === 'start') await adminApi.start();
      if (action.kind === 'reset') await adminApi.reset(false);
      if (action.kind === 'wipe') await adminApi.reset(true);
      if (action.kind === 'remove') await adminApi.remove(action.participant.id);
      await refresh();
      setAction(null);
    } catch (e) {
      setActionError(e instanceof Error ? e.message : 'No se pudo completar la acción.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-5xl flex-col gap-6 px-4 pb-16 pt-6 sm:px-6">
      <header className="flex flex-col gap-1">
        <div className="flex items-center justify-between gap-4">
          <p className="m-0 text-xs uppercase text-gold">Panel del administrador</p>
          <button
            type="button"
            onClick={async () => {
              await logout();
              await refresh();
            }}
            className="min-h-11 cursor-pointer px-2 text-xs uppercase text-snow/80 underline underline-offset-4 hover:text-snow"
          >
            Cerrar sesión
          </button>
        </div>
        <h1 className="m-0 -rotate-1 font-display text-[clamp(40px,11vw,80px)] font-normal uppercase leading-[.85]">
          Intercambio
          <br />
          navideño 2026
        </h1>
      </header>

      <section
        aria-label="Estado"
        className="flex flex-col gap-4 bg-pine p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6"
      >
        <div className="flex items-center gap-4">
          <p className="m-0 font-display text-[64px] leading-none text-gold" aria-live="polite">
            {data.participants.length}
          </p>
          <div>
            <p className="m-0 text-sm uppercase">{data.participants.length === 1 ? 'participante' : 'participantes'}</p>
            <p
              className={`m-0 mt-1 inline-block px-2 py-1 text-xs uppercase ${started ? 'bg-berry text-snow' : 'bg-gold text-ink'}`}
            >
              {started ? `En curso · ronda ${data.roundId}` : 'Registro abierto'}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          {started ? (
            <>
              <Button tone="gold" onClick={() => setAction({ kind: 'reset' })}>
                Reiniciar intercambio
              </Button>
            </>
          ) : (
            <>
              <Button tone="gold" onClick={() => setAdding(true)}>
                + Agregar participante
              </Button>
              <Button tone="berry" disabled={!enough} onClick={() => setAction({ kind: 'start' })}>
                Comenzar intercambio
              </Button>
            </>
          )}
        </div>
      </section>

      {!started && !enough && (
        <p className="m-0 text-sm uppercase text-snow/80">Se necesitan al menos 2 participantes para comenzar.</p>
      )}
      {error && (
        <p role="alert" className="m-0 bg-berry px-4 py-3 text-sm">
          {error}
        </p>
      )}

      {data.participants.length === 0 ? (
        <p className="m-0 py-10 text-center font-display text-3xl leading-tight">
          Aún no hay participantes registrados.
        </p>
      ) : (
        <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {data.participants.map((p) => (
            <ParticipantCard
              key={p.id}
              participant={p}
              givesTo={started && showPairs ? byId.get(data.assignments[p.id] ?? '') : undefined}
              canRemove={!started}
              onRemove={(participant) => setAction({ kind: 'remove', participant })}
              onSendCard={started ? (g) => void sendCard(g) : undefined}
              sendingCard={cardFor === p.id}
              onSendPhotos={started ? (g) => void sendPhotos(g) : undefined}
              photoCount={started ? photosOf(p).length : 0}
              sendingPhotos={photosFor === p.id}
            />
          ))}
        </ul>
      )}

      {cardError && (
        <p role="alert" className="m-0 bg-berry px-4 py-3 text-sm">
          {cardError}
        </p>
      )}

      {started && (
        <div className="flex items-center gap-4 bg-pine p-4">
          <button
            type="button"
            role="switch"
            aria-checked={showPairs}
            aria-labelledby="pairs-label"
            onClick={() => setShowPairs((v) => !v)}
            className={`relative h-8 w-14 shrink-0 cursor-pointer ${showPairs ? 'bg-gold' : 'bg-snow/30'}`}
          >
            <span
              className={`absolute top-1 size-6 bg-ink transition-[left] duration-150 motion-reduce:transition-none ${showPairs ? 'left-7' : 'left-1'}`}
            />
          </button>
          <div>
            <p id="pairs-label" className="m-0 text-sm uppercase">
              Mostrar quién le regala a quién
            </p>
            <p className="m-0 text-xs text-snow/70">
              {showPairs ? 'Visible: cuidado si también participas.' : 'Oculto: no verás las parejas del sorteo.'}
            </p>
          </div>
        </div>
      )}

      {started && (
        <p className="m-0 text-xs uppercase text-snow/70">
          Los participantes ven la animación en sus celulares y reciben su carta. A quien no use la app, toca «Descargar
          la carta» en su tarjeta: en el celular se abre «Compartir» (WhatsApp) y en la computadora se descarga el
          archivo, sin mostrarte quién le tocó. Para empezar de nuevo, reinicia el intercambio.
        </p>
      )}

      <footer className="mt-4 border-t-2 border-snow/20 pt-6">
        <Button tone="ghost" onClick={() => setAction({ kind: 'wipe' })} className="!min-h-10 !py-2 !text-base">
          Borrar todo (incluidos los participantes)
        </Button>
      </footer>

      {adding && (
        <AddParticipantDialog
          onCancel={() => setAdding(false)}
          onDone={() => {
            setAdding(false);
            void refresh();
          }}
        />
      )}

      {action && (
        <ConfirmDialog
          title={
            action.kind === 'start'
              ? '¿Comenzar el intercambio?'
              : action.kind === 'reset'
                ? '¿Reiniciar el intercambio?'
                : action.kind === 'wipe'
                  ? '¿Borrar todo?'
                  : `¿Quitar a ${action.participant.name}?`
          }
          confirmLabel={
            action.kind === 'start'
              ? 'Comenzar'
              : action.kind === 'remove'
                ? 'Quitar'
                : action.kind === 'wipe'
                  ? 'Borrar todo'
                  : 'Reiniciar'
          }
          danger={action.kind !== 'start'}
          busy={busy}
          onConfirm={() => void run()}
          onCancel={() => {
            setAction(null);
            setActionError('');
          }}
        >
          {action.kind === 'start' && (
            <p className="m-0">
              Se sortean las parejas con los <strong>{data.participants.length}</strong> participantes y ya{' '}
              <strong>no se podrá registrar nadie más</strong>. A todos les empezará la animación en su celular.
            </p>
          )}
          {action.kind === 'reset' && (
            <p className="m-0">
              Se borra el sorteo actual y el registro se vuelve a abrir. Los participantes se conservan; al comenzar de
              nuevo habrá un sorteo distinto.
            </p>
          )}
          {action.kind === 'wipe' && (
            <p className="m-0">
              Se borran el sorteo <strong>y todos los participantes</strong>. No se puede deshacer.
            </p>
          )}
          {action.kind === 'remove' && <p className="m-0">Dejará de aparecer en el intercambio.</p>}
          {actionError && (
            <p role="alert" className="m-0 mt-3 bg-berry px-3 py-2 text-sm text-snow">
              {actionError}
            </p>
          )}
        </ConfirmDialog>
      )}
    </main>
  );
}
