import { useEffect, type ReactNode } from 'react';
import { Button } from './Button';

interface Props {
  title: string;
  children: ReactNode;
  confirmLabel: string;
  busy?: boolean;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/** Confirmación antes de acciones que afectan a todos (comenzar / reiniciar). */
export function ConfirmDialog({ title, children, confirmLabel, busy, danger, onConfirm, onCancel }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onCancel();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCancel]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 grid place-items-end bg-black/70 p-3 sm:place-items-center"
    >
      <div className="w-full max-w-md bg-snow p-6 text-ink">
        <h2 className="m-0 font-display text-3xl uppercase leading-none">{title}</h2>
        <div className="mt-3 text-base leading-snug">{children}</div>
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button tone="ghost" onClick={onCancel} className="!text-ink !outline-ink/40 hover:!bg-ink/10">
            Cancelar
          </Button>
          <Button tone={danger ? 'berry' : 'gold'} onClick={onConfirm} disabled={busy}>
            {busy ? 'Un momento…' : confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
