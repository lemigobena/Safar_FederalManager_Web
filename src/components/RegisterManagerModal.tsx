import { useState, type FormEvent } from 'react';
import { registerRegionalManager } from '../api/managers.api';
import { LANGUAGES } from '../i18n/language';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language, Region, RegionalManagerAccount } from '../types';
import { isEmail, toEthiopianPhone } from '../utils/validation';
import { FormField } from './FormField';
import { Modal } from './Modal';

interface RegisterManagerModalProps {
  regions: Region[];
  lang: Language;
  onClose: () => void;
  onRegistered: (manager: RegionalManagerAccount, temporaryPassword: string) => void;
}

type Field = 'name' | 'phone' | 'email' | 'regionId';
type FieldError = 'missing' | 'taken';

const FIELD_ORDER: Field[] = ['name', 'phone', 'email', 'regionId'];

export function RegisterManagerModal({ regions, lang, onClose, onRegistered }: RegisterManagerModalProps) {
  const { managers: t, common } = TRANSLATIONS[lang];
  const [values, setValues] = useState<Record<Field, string>>({ name: '', phone: '', email: '', regionId: '' });
  const [preferredLang, setPreferredLang] = useState<Language>('EN');
  const [errors, setErrors] = useState<Partial<Record<Field, FieldError>>>({});
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  const setValue = (field: Field, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const showErrors = (next: Partial<Record<Field, FieldError>>) => {
    setErrors(next);
    const first = FIELD_ORDER.find((field) => next[field]);
    if (first) document.getElementById(`rm-${first}`)?.focus();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const phone = toEthiopianPhone(values.phone);
    const invalid: Partial<Record<Field, FieldError>> = {
      ...(!values.name.trim() && { name: 'missing' }),
      ...(!phone && { phone: 'missing' }),
      ...(!isEmail(values.email) && { email: 'missing' }),
      ...(!values.regionId && { regionId: 'missing' }),
    };
    setSaveFailed(false);
    if (!phone || Object.keys(invalid).length > 0) {
      showErrors(invalid);
      return;
    }

    setSaving(true);
    try {
      const result = await registerRegionalManager({
        name: values.name.trim(),
        phone,
        email: values.email.trim(),
        regionId: values.regionId,
        preferredLang,
      });
      if (result.ok) {
        onRegistered(result.manager, result.temporaryPassword);
        return;
      }
      showErrors(Object.fromEntries(result.conflicts.map((field) => [field, 'taken'])));
    } catch {
      setSaveFailed(true);
    }
    setSaving(false);
  };

  const messages: Record<Field, Record<FieldError, string>> = {
    name: { missing: t.nameRequired, taken: t.nameRequired },
    phone: { missing: t.phoneInvalid, taken: t.phoneTaken },
    email: { missing: t.emailInvalid, taken: t.emailTaken },
    regionId: { missing: t.regionRequired, taken: t.regionRequired },
  };
  const messageFor = (field: Field) => {
    const error = errors[field];
    return error && messages[field][error];
  };
  const controlProps = (field: Field) => ({
    id: `rm-${field}`,
    value: values[field],
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `rm-${field}-error` : undefined,
    onChange: (e: { target: { value: string } }) => setValue(field, e.target.value),
  });

  return (
    <Modal title={t.registerTitle} subtitle={t.registerSubtitle} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate>
        <FormField id="rm-name" label={t.fullName} error={messageFor('name')}>
          <input {...controlProps('name')} autoComplete="off" />
        </FormField>
        <FormField id="rm-phone" label={t.phoneLabel} error={messageFor('phone')}>
          <input {...controlProps('phone')} type="tel" className="mono" autoComplete="off" placeholder="+251" />
        </FormField>
        <FormField id="rm-email" label={t.email} error={messageFor('email')}>
          <input {...controlProps('email')} type="email" autoComplete="off" />
        </FormField>
        <FormField id="rm-regionId" label={t.region} error={messageFor('regionId')}>
          <select {...controlProps('regionId')}>
            <option value="" disabled>{t.chooseRegion}</option>
            {regions.map((region) => (
              <option key={region.id} value={region.id}>{region.name}</option>
            ))}
          </select>
        </FormField>

        <div className="field">
          <span id="rm-lang-label" className="field-label">{t.preferredLanguage}</span>
          <div className="choice-group" role="group" aria-labelledby="rm-lang-label">
            {LANGUAGES.map((code) => (
              <button key={code} type="button" aria-pressed={preferredLang === code} onClick={() => setPreferredLang(code)}>
                {code}
              </button>
            ))}
          </div>
        </div>
        <p className="field-hint">{t.passwordHint}</p>

        {saveFailed && <p className="modal-note modal-note-danger" role="alert">{common.saveFailed}</p>}
        <div className="modal-actions">
          <button type="button" className="btn btn-outline" onClick={onClose}>{common.cancel}</button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? common.saving : t.register}
          </button>
        </div>
      </form>
    </Modal>
  );
}
