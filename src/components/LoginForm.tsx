import { useState } from 'react';
import { login } from '../api/client';
import { Button } from './Button';

/** Inicio de sesión del administrador (usuario de Supabase Auth). */
export function LoginForm({ onLoggedIn, notice }: { onLoggedIn: () => void; notice?: string }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const input = 'min-h-12 bg-snow px-4 text-lg normal-case text-ink';
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setError('');
        try {
          await login(email, password);
          onLoggedIn();
        } catch (err) {
          setError(err instanceof Error ? err.message : 'No se pudo iniciar sesión.');
        } finally {
          setBusy(false);
        }
      }}
      className="mx-auto flex max-w-sm flex-col gap-4 px-4 pt-20"
    >
      <p className="m-0 text-xs uppercase text-gold">Panel del administrador</p>
      <h1 className="m-0 -rotate-1 font-display text-5xl font-normal uppercase leading-[.9]">Iniciar sesión</h1>
      <label className="flex flex-col gap-2 text-sm uppercase">
        Correo
        <input
          type="email"
          autoComplete="username"
          required
          autoFocus
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={input}
        />
      </label>
      <label className="flex flex-col gap-2 text-sm uppercase">
        Contraseña
        <input
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={input}
        />
      </label>
      {(error || notice) && (
        <p role="alert" className="m-0 bg-berry px-3 py-2 text-sm text-snow">
          {error || notice}
        </p>
      )}
      <Button type="submit" tone="gold" disabled={busy}>
        {busy ? 'Entrando…' : 'Entrar'}
      </Button>
    </form>
  );
}
