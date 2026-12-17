import { useState, type FormEvent } from 'react';
import { MAX_FARE_ETB, updateOfficialFare } from '../api/fares.api';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language, OfficialRoute } from '../types';
import { formatEtb } from '../utils/format';
import { parseFare } from '../utils/validation';
import { FormField } from './FormField';
import { Modal } from './Modal';

interface EditFareModalProps {
  route: OfficialRoute;
  lang: Language;
  actorName: string;
  onClose: () => void;
  onSaved: (newFareEtb: number) => void;
}

export function EditFareModal({ route, lang, actorName, onClose, onSaved }: EditFareModalProps) {
  const { fares: t, common } = TRANSLATIONS[lang];
  const [fareText, setFareText] = useState('');
  const [reason, setReason] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  const newFare = parseFare(fareText);
  const fareError = (() => {
    if (newFare === null) return t.fareInvalid;
    if (newFare > MAX_FARE_ETB) return t.fareTooHigh(`${formatEtb(MAX_FARE_ETB)} ETB`);
    if (newFare === route.officialFareEtb) return t.fareUnchanged;
    return undefined;
  })();
  const reasonError = reason.trim() ? undefined : t.reasonRequired;
  const shownFareError = submitted ? fareError : undefined;
  const shownReasonError = submitted ? reasonError : undefined;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setSaveFailed(false);
    if (newFare === null || fareError || reasonError) {
      document.getElementById(fareError ? 'fare-new' : 'fare-reason')?.focus();
      return;
    }
    setSaving(true);
    try {
      await updateOfficialFare({ routeId: route.id, newFareEtb: newFare, reason: reason.trim(), actorName });
      onSaved(newFare);
    } catch {
      setSaveFailed(true);
      setSaving(false);
    }
  };

  return (
    <Modal
      title={t.editTitle}
      subtitle={`${route.origin} – ${route.destination} · ${t.stopCount(route.stops)}`}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate>
        <div className="field-row">
          <FormField id="fare-current" label={t.currentFare}>
            <input id="fare-current" className="mono" value={`${formatEtb(route.officialFareEtb)} ETB`} disabled />
          </FormField>
          <FormField id="fare-new" label={t.newFare} error={shownFareError}>
            <input
              id="fare-new"
              className="mono"
              inputMode="decimal"
              autoComplete="off"
              value={fareText}
              onChange={(e) => setFareText(e.target.value)}
              aria-invalid={Boolean(shownFareError)}
              aria-describedby={shownFareError ? 'fare-new-error' : undefined}
            />
          </FormField>
        </div>
        <FormField id="fare-reason" label={t.reason} error={shownReasonError}>
          <input
            id="fare-reason"
            autoComplete="off"
            maxLength={200}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            aria-invalid={Boolean(shownReasonError)}
            aria-describedby={shownReasonError ? 'fare-reason-error' : undefined}
          />
        </FormField>

        {newFare !== null && !fareError && (
          <div className="modal-note modal-note-warning">
            <p>{t.warningIntro}</p>
            <p className="mono">
              {t.warningEntry(`${formatEtb(route.officialFareEtb)} → ${formatEtb(newFare)} ETB`)}
            </p>
          </div>
        )}
        {saveFailed && <p className="modal-note modal-note-danger" role="alert">{common.saveFailed}</p>}
        <div className="modal-actions">
          <button type="button" className="btn btn-outline" onClick={onClose}>{common.cancel}</button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? common.saving : t.save}
          </button>
        </div>
      </form>
    </Modal>
  );
}
