import type { AuditEntry } from '../types';

export const INITIAL_AUDIT_LOGS: AuditEntry[] = [
  { id: 9041, entityType: 'Route', entityId: 'rt-101', action: 'UPDATE_OFFICIAL_FARE', actorRole: 'FederalManager', channel: 'Web', createdAt: '2026-12-09 14:12' },
  { id: 9040, entityType: 'Trip', entityId: 'TRP-2026-082', action: 'APPROVE_DEPARTURE', actorRole: 'StationOperator', channel: 'Web', createdAt: '2026-12-09 08:55' },
  { id: 9039, entityType: 'Trip', entityId: 'TRP-2026-077', action: 'FLAG_UNAPPROVED_DEPARTURE', actorRole: 'SystemCron', channel: 'Worker', createdAt: '2026-12-09 06:45' },
];
