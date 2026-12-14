import type { AdminOverview } from './contract';
import { supabase } from './supabase';

/** Cliente del backend (Supabase). Las funciones admin_* exigen un usuario de Auth que esté en la tabla `admins`. */
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

async function rpc<T>(fn: string, args?: Record<string, unknown>): Promise<T> {
  let res;
  try {
    res = await supabase.rpc(fn, args);
  } catch {
    throw new ApiError(0, 'No hay conexión con el servidor.');
  }
  if (res.error) {
    if (res.error.code === '42501')
      throw new ApiError(401, 'No autorizado: inicia sesión con la cuenta de administrador.');
    if (res.error.code === 'P0001') throw new ApiError(400, res.error.message);
    // Sin código de Postgres/PostgREST = la petición ni llegó (red, URL mal escrita, bloqueo del navegador).
    if (!res.error.code)
      throw new ApiError(0, `No hay conexión con Supabase (${res.error.message}). Revisa VITE_SUPABASE_URL en .env.`);
    throw new ApiError(500, `Error de Supabase (${res.error.code}): ${res.error.message}`);
  }
  return res.data as T;
}

export const adminApi = {
  overview: () => rpc<AdminOverview>('admin_overview'),
  start: () => rpc<{ ok: true; roundId: number }>('admin_start'),
  reset: (clearParticipants: boolean) => rpc<{ ok: true }>('admin_reset', { p_clear: clearParticipants }),
  remove: (id: string) => rpc<{ ok: true }>('admin_remove', { p_id: id }),
};

export async function login(email: string, password: string): Promise<void> {
  const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
  if (error) throw new ApiError(401, 'Correo o contraseña incorrectos.');
}
export const logout = () => supabase.auth.signOut();
