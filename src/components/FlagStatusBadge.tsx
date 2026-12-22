import type { FlagStatus } from '../api/flagged.api';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../types';

const BADGE_CLASS: Record<FlagStatus, string> = {
  Flagged: 'badge-flagged',
  Corrected: 'badge-approved',
  FalseAlarm: 'badge-deactivated',
};

export function FlagStatusBadge({ status, lang }: { status: FlagStatus; lang: Language }) {
  return <span className={`badge ${BADGE_CLASS[status]}`}>{TRANSLATIONS[lang].flagged.statuses[status]}</span>;
}
