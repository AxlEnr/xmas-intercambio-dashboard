/**
 * Contrato de datos entre esta app, el dashboard y el backend.
 * Copia de ../christmas-puppets-react/src/data/contract.ts: mantenlas iguales.
 * Cuando se conecte Supabase, estos mismos tipos describen las tablas/respuestas.
 */
export type CharacterId = string;

export type Taste = { kind: 'text'; text: string } | { kind: 'photo'; photos: string[] /* data URLs */ };

/** Lo que cualquiera puede ver de un participante (lista del intercambio). */
export interface PublicParticipant {
  id: string;
  name: string;
  characterId: CharacterId;
  createdAt: string;
}

/** Datos completos: solo los ve quien le tocó esa persona, y el admin. */
export interface Participant extends PublicParticipant {
  colors: string[];
  tastes: Taste[];
}

export type ExchangeStatus = 'open' | 'started';

export interface ExchangeState {
  status: ExchangeStatus;
  /** Sube en 1 cada vez que el admin comienza el intercambio. */
  roundId: number;
  startedAt: string | null;
  participants: PublicParticipant[];
}

export interface NewParticipantPayload {
  name: string;
  characterId: CharacterId;
  colors: string[];
  tastes: Taste[];
}

/** Respuesta para un participante: a quién le tocó regalar. */
export interface ResultResponse {
  roundId: number;
  me: PublicParticipant;
  target: Participant;
}

export interface AdminOverview {
  status: ExchangeStatus;
  roundId: number;
  startedAt: string | null;
  participants: Participant[];
  /** idDelQueRegala → idDelQueRecibe */
  assignments: Record<string, string>;
}
