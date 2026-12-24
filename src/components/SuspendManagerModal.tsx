import { useState, type FormEvent } from 'react';
import { suspendRegionalManager } from '../api/managers.api';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language, RegionalManagerAccount } from '../types';
import { FormField } from './FormField';
import { Modal } from './Modal';

interface SuspendManagerModalProps {
  manager: RegionalManagerAccount;
  lang: Language;
  onClose: () => void;
  onSuspended: () => void;
}

export function SuspendManagerModal({ manager, lang, onClose, onSuspended }: SuspendManagerModalProps) {
  const { managers: t, common } = TRANSLATIONS[lang];
  const [reason, setReason] = useState('');
  const [reasonMissing, setReasonMissing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!reason.trim()) {
      setReasonMissing(true);
      document.getElementById('suspend-reason')?.focus();
      return;
    }
    setSaving(true);
    setSaveFailed(false);
    try {
      await suspendRegionalManager(manager.id, reason.trim());
      onSuspended();
    } catch {
      setSaveFailed(true);
      setSaving(false);
    }
  };

  return (
    <Modal title={t.suspendTitle(manager.name)} subtitle={t.roleAndRegion(manager.region)} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate>
        <p className="modal-text">{t.suspendText}</p>
        <FormField id="suspend-reason" label={t.reason} error={reasonMissing ? t.reasonRequired : undefined}>
          <textarea
            id="suspend-reason"
            rows={3}
            maxLength={500}
            value={reason}
            aria-invalid={reasonMissing}
            aria-describedby={reasonMissing ? 'suspend-reason-error' : undefined}
            onChange={(e) => {
              setReason(e.target.value);
              setReasonMissing(false);
            }}
          />
        </FormField>
        {saveFailed && <p className="modal-note modal-note-danger" role="alert">{common.saveFailed}</p>}
        <div className="modal-actions">
          <button type="button" className="btn btn-outline" onClick={onClose}>{common.cancel}</button>
          <button type="submit" className="btn btn-danger" disabled={saving}>{saving ? common.saving : t.suspend}</button>
        </div>
      </form>
    </Modal>
  );
}
