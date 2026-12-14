import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

if (!url || !key) {
  throw new Error(
    'Faltan VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en el archivo .env (reinicia `npm run dev` tras crearlo).',
  );
}

/** La sesión del admin se conserva en el navegador; la seguridad real la dan las funciones admin_* de supabase/schema.sql. */
export const supabase = createClient(url, key);
