import { MOCK_FEDERAL_MANAGER } from './client';

export function loginFederalManager(email: string) {
  return { ...MOCK_FEDERAL_MANAGER, email: email || MOCK_FEDERAL_MANAGER.email };
}
