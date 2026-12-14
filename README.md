# Panel del intercambio

Dashboard del administrador (React + Vite + Tailwind + Supabase). Ve a los participantes, comienza el intercambio y lo reinicia.

## Uso
1. `.env` con `VITE_SUPABASE_URL` (solo la raíz, `https://xxxx.supabase.co`) y `VITE_SUPABASE_ANON_KEY` (la publishable/anon, nunca la secret).
2. `npm run dev` → http://localhost:5174 e inicia sesión con el usuario admin de Supabase Auth (debe estar en la tabla `admins`).

`src/api/client.ts` es lo único que habla con el backend. `src/api/contract.ts` es copia de `../christmas-puppets-react/src/data/contract.ts`.
