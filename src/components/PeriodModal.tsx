import { useState, type FormEvent } from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../types';
import type { IsoDate } from '../utils/dates';
import { FormField } from './FormField';
import { Modal } from './Modal';

interface PeriodModalProps {
  from: IsoDate;
  to: IsoDate;
  lang: Language;
  onClose: () => void;
  onApply: (from: IsoDate, to: IsoDate) => void;
}

export function PeriodModal({ from, to, lang, onClose, onApply }: PeriodModalProps) {
  const { filters: t, common } = TRANSLATIONS[lang];
  const [start, setStart] = useState(from);
  const [end, setEnd] = useState(to);
  const [submitted, setSubmitted] = useState(false);

  const startError = submitted && !start ? t.dateRequired : undefined;
  const endError = (() => {
    if (!submitted) return undefined;
    if (!end) return t.dateRequired;
    return start && end < start ? t.endBeforeStart : undefined;
  })();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (start && end && end >= start) onApply(start, end);
    else document.getElementById(start ? 'period-to' : 'period-from')?.focus();
  };

  return (
    <Modal title={t.periodTitle} subtitle={t.periodSubtitle} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate>
        <div className="field-row">
          <FormField id="period-from" label={t.from} error={startError}>
            <input
              id="period-from"
              type="date"
              value={start}
              onChange={(e) => setStart(e.target.value)}
              aria-invalid={Boolean(startError)}
              aria-describedby={startError ? 'period-from-error' : undefined}
            />
          </FormField>
          <FormField id="period-to" label={t.to} error={endError}>
            <input
              id="period-to"
              type="date"
              value={end}
              onChange={(e) => setEnd(e.target.value)}
              aria-invalid={Boolean(endError)}
              aria-describedby={endError ? 'period-to-error' : undefined}
            />
          </FormField>
        </div>
        <div className="modal-actions">
          <button type="button" className="btn btn-outline" onClick={onClose}>{common.cancel}</button>
          <button type="submit" className="btn btn-primary">{t.apply}</button>
        </div>
      </form>
    </Modal>
  );
}
