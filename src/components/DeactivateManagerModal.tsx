import { useState } from 'react';
import { setRegionalManagerActive } from '../api/regions.api';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language, RegionalManagerAccount } from '../types';
import { Modal } from './Modal';

interface DeactivateManagerModalProps {
  manager: RegionalManagerAccount;
  lang: Language;
  onClose: () => void;
  onDeactivated: () => void;
}

export function DeactivateManagerModal({ manager, lang, onClose, onDeactivated }: DeactivateManagerModalProps) {
  const { managers: t, common } = TRANSLATIONS[lang];
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  const handleConfirm = async () => {
    setSaving(true);
    setSaveFailed(false);
    try {
      await setRegionalManagerActive(manager.id, false);
      onDeactivated();
    } catch {
      setSaveFailed(true);
      setSaving(false);
    }
  };

  return (
    <Modal title={t.deactivateTitle(manager.name)} subtitle={t.roleAndRegion(manager.region)} onClose={onClose}>
      <p className="modal-text">{t.deactivateText(manager.region)}</p>
      <p className="modal-note modal-note-danger">{t.deactivateNote}</p>
      {saveFailed && <p className="modal-note modal-note-danger" role="alert">{common.saveFailed}</p>}
      <div className="modal-actions">
        <button type="button" className="btn btn-outline" onClick={onClose}>{common.cancel}</button>
        <button type="button" className="btn btn-danger" disabled={saving} onClick={handleConfirm}>
          {saving ? common.saving : t.deactivate}
        </button>
      </div>
    </Modal>
  );
}
