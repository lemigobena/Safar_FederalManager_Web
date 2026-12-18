import { useState, type FormEvent } from 'react';
import { MAX_FARE_ETB, MAX_STOPS, updateOfficialRoute } from '../api/fares.api';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language, OfficialRoute } from '../types';
import { describeRouteChange, formatEtb } from '../utils/format';
import { parseFare, parseStops } from '../utils/validation';
import { FormField } from './FormField';
import { Modal } from './Modal';

interface EditRouteModalProps {
  route: OfficialRoute;
  lang: Language;
  actorName: string;
  onClose: () => void;
  onSaved: (updated: OfficialRoute) => void;
}

export function EditRouteModal({ route, lang, actorName, onClose, onSaved }: EditRouteModalProps) {
  const { fares: t, common } = TRANSLATIONS[lang];
  // Both start at the current values so either one can be changed on its own.
  const [fareText, setFareText] = useState(() => formatEtb(route.officialFareEtb));
  const [stopsText, setStopsText] = useState(() => String(route.stops));
  const [reason, setReason] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  const fare = parseFare(fareText);
  const stops = parseStops(stopsText, MAX_STOPS);
  const change = fare !== null && stops !== null
    ? describeRouteChange(route, { officialFareEtb: fare, stops }, t.stopCount)
    : '';

  const errors = {
    fare: (() => {
      if (fare === null) return t.fareInvalid;
      if (fare > MAX_FARE_ETB) return t.fareTooHigh(`${formatEtb(MAX_FARE_ETB)} ETB`);
      if (stops !== null && !change) return t.nothingChanged;
      return undefined;
    })(),
    stops: stops === null ? t.stopsInvalid(MAX_STOPS) : undefined,
    reason: reason.trim() ? undefined : t.reasonRequired,
  };
  const shown: Partial<typeof errors> = submitted ? errors : {};

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setSaveFailed(false);
    const firstInvalid = (['fare', 'stops', 'reason'] as const).find((field) => errors[field]);
    if (fare === null || stops === null || firstInvalid) {
      document.getElementById(`route-${firstInvalid}`)?.focus();
      return;
    }
    setSaving(true);
    try {
      onSaved(await updateOfficialRoute({ routeId: route.id, officialFareEtb: fare, stops, reason: reason.trim(), actorName }));
    } catch {
      setSaveFailed(true);
      setSaving(false);
    }
  };

  const inputProps = (field: keyof typeof errors, value: string, onChange: (value: string) => void) => ({
    id: `route-${field}`,
    autoComplete: 'off',
    value,
    onChange: (e: { target: { value: string } }) => onChange(e.target.value),
    'aria-invalid': Boolean(shown[field]),
    'aria-describedby': shown[field] ? `route-${field}-error` : undefined,
  });

  return (
    <Modal
      title={t.editTitle}
      subtitle={`${route.origin} – ${route.destination} · ${t.stopCount(route.stops)}`}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate>
        <div className="field-row">
          <FormField id="route-current-fare" label={t.currentFare}>
            <input id="route-current-fare" className="mono" value={`${formatEtb(route.officialFareEtb)} ETB`} disabled />
          </FormField>
          <FormField id="route-fare" label={t.newFare} error={shown.fare}>
            <input {...inputProps('fare', fareText, setFareText)} className="mono" inputMode="decimal" />
          </FormField>
        </div>
        <div className="field-row">
          <FormField id="route-current-stops" label={t.currentStops}>
            <input id="route-current-stops" className="mono" value={route.stops} disabled />
          </FormField>
          <FormField id="route-stops" label={t.newStops} error={shown.stops}>
            <input {...inputProps('stops', stopsText, setStopsText)} className="mono" inputMode="numeric" />
          </FormField>
        </div>
        <FormField id="route-reason" label={t.reason} error={shown.reason}>
          <input {...inputProps('reason', reason, setReason)} maxLength={200} />
        </FormField>

        {change && !errors.fare && (
          <div className="modal-note modal-note-warning">
            <p>{t.warningIntro}</p>
            <p className="mono">{t.warningEntry(change)}</p>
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
