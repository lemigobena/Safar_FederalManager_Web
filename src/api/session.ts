import type { FederalUser } from '../types';

export interface Session {
  token: string;
  user: FederalUser;
}

const SESSION_KEY = 'safar_federal_session';

/** Kept here too, so sign-in still works until a reload when the browser blocks storage. */
let current: Session | null = readStored();

function readStored(): Session | null {
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

export function loadSession(): Session | null {
  return current;
}

export function saveSession(session: Session): void {
  current = session;
  try {
    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // Storage can be blocked.
  }
}

export function clearSession(): void {
  current = null;
  try {
    window.sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Nothing was stored.
  }
}
