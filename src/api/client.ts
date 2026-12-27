import { clearSession, loadSession } from './session';

const API_URL = ((import.meta.env.VITE_API_URL as string | undefined) || 'http://localhost:3000').replace(/\/+$/, '');

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details: Record<string, unknown>;

  constructor(status: number, code: string, message: string, details: Record<string, unknown> = {}) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

let notifySessionEnded = () => {};

/** Called when the server refuses the signed-in account: the session expired or the account was disabled. */
export function onSessionEnded(listener: () => void): () => void {
  notifySessionEnded = listener;
  return () => {
    notifySessionEnded = () => {};
  };
}

interface Envelope<T> {
  success: boolean;
  data: T;
  error?: { code: string; message: string; details?: Record<string, unknown> };
}

/** Calls Safar_Backend as the signed-in user and returns the `data` of its answer. */
export async function request<T>(path: string, options: { method?: 'POST'; body?: unknown } = {}): Promise<T> {
  const token = loadSession()?.token;
  const response = await fetch(`${API_URL}${path}`, {
    method: options.method ?? 'GET',
    headers: {
      ...(options.body !== undefined && { 'Content-Type': 'application/json' }),
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  });
  const answer = (await response.json().catch(() => null)) as Envelope<T> | null;
  if (response.ok && answer?.success) return answer.data;

  // Ignore a late answer that belongs to an earlier sign-in.
  if (response.status === 401 && token && loadSession()?.token === token) {
    clearSession();
    notifySessionEnded();
  }
  throw new ApiError(
    response.status,
    answer?.error?.code ?? 'UNEXPECTED_ANSWER',
    answer?.error?.message ?? `Request failed with status ${response.status}`,
    answer?.error?.details,
  );
}

/** Stands in for network latency on the pages that still use sample figures. */
export function mockDelay(ms = 350): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
