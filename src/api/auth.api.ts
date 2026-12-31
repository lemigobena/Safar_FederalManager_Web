import type { FederalUser } from '../types';
import { ApiError, request } from './client';
import { saveSession } from './session';

export type LoginFailure =
  | { code: 'INVALID_CREDENTIALS' | 'ACCOUNT_DISABLED' | 'TOO_MANY_REQUESTS' }
  | { code: 'ACCOUNT_LOCKED'; minutesLeft: number };

export type LoginResult = { ok: true; user: FederalUser } | { ok: false; failure: LoginFailure };

export async function loginFederalManager(email: string, password: string): Promise<LoginResult> {
  try {
    const { token, user } = await request<{ token: string; user: FederalUser }>('/api/auth/federal/login', {
      method: 'POST',
      body: { email: email.trim(), password },
    });
    saveSession({ token, user: { id: user.id, name: user.name, email: user.email } });
    return { ok: true, user };
  } catch (error) {
    const failure = error instanceof ApiError ? toFailure(error) : null;
    if (!failure) throw error;
    return { ok: false, failure };
  }
}

function toFailure({ status, code, details }: ApiError): LoginFailure | null {
  if (status === 429) return { code: 'TOO_MANY_REQUESTS' };
  if (code === 'ACCOUNT_LOCKED') {
    return { code, minutesLeft: Math.max(1, Math.ceil(Number(details.remainingSeconds ?? 0) / 60)) };
  }
  return code === 'INVALID_CREDENTIALS' || code === 'ACCOUNT_DISABLED' ? { code } : null;
}
