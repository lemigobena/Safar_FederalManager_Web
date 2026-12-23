import { useState } from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../types';
import { Modal } from './Modal';

interface ConfirmModalProps {
  title: string;
  subtitle: string;
  text: string;
  note: string;
  confirmLabel: string;
  lang: Language;
  onClose: () => void;
  /** Saves the change. The popup stays open with a message if it fails. */
  onConfirm: () => Promise<void>;
}

export function ConfirmModal({ title, subtitle, text, note, confirmLabel, lang, onClose, onConfirm }: ConfirmModalProps) {
  const { common } = TRANSLATIONS[lang];
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  const handleConfirm = async () => {
    setSaving(true);
    setSaveFailed(false);
    try {
      await onConfirm();
    } catch {
      setSaveFailed(true);
      setSaving(false);
    }
  };

  return (
    <Modal title={title} subtitle={subtitle} onClose={onClose}>
      <p className="modal-text">{text}</p>
      <p className="modal-note modal-note-danger">{note}</p>
      {saveFailed && <p className="modal-note modal-note-danger" role="alert">{common.saveFailed}</p>}
      <div className="modal-actions">
        <button type="button" className="btn btn-outline" onClick={onClose}>{common.cancel}</button>
        <button type="button" className="btn btn-danger" disabled={saving} onClick={handleConfirm}>
          {saving ? common.saving : confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
