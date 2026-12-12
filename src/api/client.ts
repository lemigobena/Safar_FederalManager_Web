/** Demo account for the prototype. Removed once sign-in uses Safar_Backend (API-148). */
export const DEMO_FEDERAL_MANAGER = {
  id: 'fed-401',
  name: 'Abel T.',
  email: 'abel.tezare@mol.gov.et',
  password: 'safar-federal-2026',
};

/** Stands in for network latency so loading states are visible in the prototype. */
export function mockDelay(ms = 350): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
