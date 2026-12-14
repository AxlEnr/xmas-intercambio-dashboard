import { useCallback, useEffect, useState } from 'react';
import { ApiError, adminApi } from './api/client';
import type { AdminOverview } from './api/contract';

export interface OverviewState {
  data: AdminOverview | null;
  error: string;
  unauthorized: boolean;
  refresh: () => Promise<void>;
}

/** Trae el resumen del admin y lo refresca solo (por si alguien se registra mientras tanto). */
export function useOverview(pollMs = 4000): OverviewState {
  const [data, setData] = useState<AdminOverview | null>(null);
  const [error, setError] = useState('');
  const [unauthorized, setUnauthorized] = useState(false);

  const refresh = useCallback(async () => {
    try {
      setData(await adminApi.overview());
      setError('');
      setUnauthorized(false);
    } catch (e) {
      setUnauthorized(e instanceof ApiError && e.status === 401);
      setError(e instanceof Error ? e.message : 'Error desconocido');
    }
  }, []);

  useEffect(() => {
    void refresh();
    const id = window.setInterval(() => void refresh(), pollMs);
    return () => window.clearInterval(id);
  }, [refresh, pollMs]);

  return { data, error, unauthorized, refresh };
}
