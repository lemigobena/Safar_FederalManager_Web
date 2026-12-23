import { useState, type FormEvent } from 'react';
import { addOfficialRoute, MAX_FARE_ETB, MAX_STOPS } from '../api/fares.api';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language, OfficialRoute, Station } from '../types';
import { formatEtb } from '../utils/format';
import { parseFare, parseStops } from '../utils/validation';
import { FormField } from './FormField';
import { Modal } from './Modal';

interface AddRouteModalProps {
  /** Active stations only. */
  stations: Station[];
  lang: Language;
  actorName: string;
  onClose: () => void;
  onAdded: (route: OfficialRoute) => void;
}

const FIELDS = ['origin', 'destination', 'fare', 'stops'] as const;
type Field = (typeof FIELDS)[number];

export function AddRouteModal({ stations, lang, actorName, onClose, onAdded }: AddRouteModalProps) {
  const { fares: t, common } = TRANSLATIONS[lang];
  const [values, setValues] = useState<Record<Field, string>>({ origin: '', destination: '', fare: '', stops: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isDuplicate, setIsDuplicate] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  const fare = parseFare(values.fare);
  const stops = parseStops(values.stops, MAX_STOPS);
  const errors: Partial<Record<Field, string>> = {
    ...(!values.origin && { origin: t.stationRequired }),
    ...(!values.destination && { destination: t.stationRequired }),
    ...(values.destination && values.destination === values.origin && { destination: t.sameStation }),
    ...(isDuplicate && { destination: t.routeTaken }),
    ...(fare === null && { fare: t.fareInvalid }),
    ...(fare !== null && fare > MAX_FARE_ETB && { fare: t.fareTooHigh(`${formatEtb(MAX_FARE_ETB)} ETB`) }),
    ...(stops === null && { stops: t.stopsInvalid(MAX_STOPS) }),
  };
  const shown = submitted ? errors : {};

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setSaveFailed(false);
    const firstInvalid = FIELDS.find((field) => errors[field]);
    if (fare === null || stops === null || firstInvalid) {
      document.getElementById(`new-route-${firstInvalid}`)?.focus();
      return;
    }
    setSaving(true);
    try {
      const route = await addOfficialRoute(
        { originStationId: values.origin, destinationStationId: values.destination, officialFareEtb: fare, stops },
        actorName,
      );
      if (route) {
        onAdded(route);
        return;
      }
      setIsDuplicate(true);
    } catch {
      setSaveFailed(true);
    }
    setSaving(false);
  };

  const controlProps = (field: Field) => ({
    id: `new-route-${field}`,
    value: values[field],
    onChange: (e: { target: { value: string } }) => {
      setValues((v) => ({ ...v, [field]: e.target.value }));
      setIsDuplicate(false);
    },
    'aria-invalid': Boolean(shown[field]),
    'aria-describedby': shown[field] ? `new-route-${field}-error` : undefined,
  });
  const stationOptions = (
    <>
      <option value="" disabled>{t.chooseStation}</option>
      {stations.map((s) => <option key={s.id} value={s.id}>{s.name === s.city ? s.name : `${s.name}, ${s.city}`}</option>)}
    </>
  );

  return (
    <Modal title={t.addRoute} subtitle={t.addRouteSubtitle} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate>
        <FormField id="new-route-origin" label={t.origin} error={shown.origin}>
          <select {...controlProps('origin')}>{stationOptions}</select>
        </FormField>
        <FormField id="new-route-destination" label={t.destination} error={shown.destination}>
          <select {...controlProps('destination')}>{stationOptions}</select>
        </FormField>
        <div className="field-row">
          <FormField id="new-route-fare" label={t.fareLabel} error={shown.fare}>
            <input {...controlProps('fare')} className="mono" inputMode="decimal" autoComplete="off" />
          </FormField>
          <FormField id="new-route-stops" label={t.stopsLabel} error={shown.stops}>
            <input {...controlProps('stops')} className="mono" inputMode="numeric" autoComplete="off" />
          </FormField>
        </div>
        {saveFailed && <p className="modal-note modal-note-danger" role="alert">{common.saveFailed}</p>}
        <div className="modal-actions">
          <button type="button" className="btn btn-outline" onClick={onClose}>{common.cancel}</button>
          <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? common.saving : t.addRoute}</button>
        </div>
      </form>
    </Modal>
  );
}
