import type { FederalUser } from '../types';
import { DEMO_FEDERAL_MANAGER, mockDelay } from './client';

export type LoginFailure =
  | { code: 'INVALID_CREDENTIALS'; attemptsLeft: number }
  | { code: 'ACCOUNT_LOCKED'; minutesLeft: number };

export type LoginResult = { ok: true; user: FederalUser } | { ok: false; failure: LoginFailure };

// SRS NFR-SEC-03: five consecutive failures lock the account for 15 minutes.
const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 15 * 60_000;
const SESSION_KEY = 'safar_federal_user';

let failedAttempts = 0;
let lockedUntil = 0;

export async function loginFederalManager(email: string, password: string): Promise<LoginResult> {
  await mockDelay();

  if (lockedUntil > Date.now()) {
    return { ok: false, failure: lockedFailure() };
  }

  const { password: demoPassword, ...user } = DEMO_FEDERAL_MANAGER;
  if (email.trim().toLowerCase() === user.email && password === demoPassword) {
    failedAttempts = 0;
    saveSession(user);
    return { ok: true, user };
  }

  failedAttempts += 1;
  if (failedAttempts >= MAX_ATTEMPTS) {
    failedAttempts = 0;
    lockedUntil = Date.now() + LOCKOUT_MS;
    return { ok: false, failure: lockedFailure() };
  }
  return {
    ok: false,
    failure: { code: 'INVALID_CREDENTIALS', attemptsLeft: MAX_ATTEMPTS - failedAttempts },
  };
}

function lockedFailure(): LoginFailure {
  return { code: 'ACCOUNT_LOCKED', minutesLeft: Math.ceil((lockedUntil - Date.now()) / 60_000) };
}

function saveSession(user: FederalUser): void {
  try {
    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } catch {
    // Storage can be blocked; the user stays signed in until the page reloads.
  }
}

export function loadSession(): FederalUser | null {
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as FederalUser) : null;
  } catch {
    return null;
  }
}

export function clearSession(): void {
  try {
    window.sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Nothing was stored.
  }
}
