import { useState, type FormEvent } from 'react';
import { REGIONS } from '../api/regions';
import { addStation } from '../api/stations.api';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language, Station } from '../types';
import { FormField } from './FormField';
import { Modal } from './Modal';

interface AddStationModalProps {
  lang: Language;
  actorName: string;
  onClose: () => void;
  onAdded: (station: Station) => void;
}

const FIELDS = ['name', 'city', 'region'] as const;
type Field = (typeof FIELDS)[number];

export function AddStationModal({ lang, actorName, onClose, onAdded }: AddStationModalProps) {
  const { stations: t, managers, common } = TRANSLATIONS[lang];
  const [values, setValues] = useState<Record<Field, string>>({ name: '', city: '', region: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isTaken, setIsTaken] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  const missing: Record<Field, string> = { name: t.nameRequired, city: t.cityRequired, region: managers.regionRequired };
  const errorFor = (field: Field) => {
    if (submitted && !values[field].trim()) return missing[field];
    return field === 'name' && isTaken ? t.nameTaken : undefined;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setSaveFailed(false);
    const firstMissing = FIELDS.find((field) => !values[field].trim());
    if (firstMissing) {
      document.getElementById(`station-${firstMissing}`)?.focus();
      return;
    }
    setSaving(true);
    try {
      const station = await addStation({ name: values.name.trim(), city: values.city.trim(), region: values.region }, actorName);
      if (station) {
        onAdded(station);
        return;
      }
      setIsTaken(true);
      document.getElementById('station-name')?.focus();
    } catch {
      setSaveFailed(true);
    }
    setSaving(false);
  };

  const controlProps = (field: Field) => ({
    id: `station-${field}`,
    value: values[field],
    onChange: (e: { target: { value: string } }) => {
      setValues((v) => ({ ...v, [field]: e.target.value }));
      setIsTaken(false);
    },
    'aria-invalid': Boolean(errorFor(field)),
    'aria-describedby': errorFor(field) ? `station-${field}-error` : undefined,
  });

  return (
    <Modal title={t.add} subtitle={t.addSubtitle} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate>
        <FormField id="station-name" label={t.name} error={errorFor('name')}>
          <input {...controlProps('name')} autoComplete="off" maxLength={80} />
        </FormField>
        <FormField id="station-city" label={t.city} error={errorFor('city')}>
          <input {...controlProps('city')} autoComplete="off" maxLength={80} />
        </FormField>
        <FormField id="station-region" label={managers.region} error={errorFor('region')}>
          <select {...controlProps('region')}>
            <option value="" disabled>{managers.chooseRegion}</option>
            {REGIONS.map((region) => <option key={region} value={region}>{region}</option>)}
          </select>
        </FormField>
        {saveFailed && <p className="modal-note modal-note-danger" role="alert">{common.saveFailed}</p>}
        <div className="modal-actions">
          <button type="button" className="btn btn-outline" onClick={onClose}>{common.cancel}</button>
          <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? common.saving : t.add}</button>
        </div>
      </form>
    </Modal>
  );
}
