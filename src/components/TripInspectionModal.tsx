import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { addFlagReview, type FlaggedTrip, type ReviewOutcome } from '../api/flagged.api';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../types';
import { addDays, todayInAddisAbaba } from '../utils/dates';
import { FlagStatusBadge } from './FlagStatusBadge';
import { FormField } from './FormField';
import { Modal } from './Modal';

interface TripInspectionModalProps {
  trip: FlaggedTrip;
  lang: Language;
  actorName: string;
  onClose: () => void;
  onReviewed: () => void;
}

const OUTCOMES: ReviewOutcome[] = ['followUp', 'falseAlarm'];

/** Trip details are read-only here. The Federal Manager can only add a review note to an open flag. */
export function TripInspectionModal({ trip, lang, actorName, onClose, onReviewed }: TripInspectionModalProps) {
  const { flagged: t, filters: f, common } = TRANSLATIONS[lang];
  const [outcome, setOutcome] = useState<ReviewOutcome>('followUp');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  const { correction } = trip.flag;
  const isOpen = trip.status === 'Flagged';
  const noteError = submitted && !note.trim() ? t.noteRequired : undefined;

  const details = [
    { label: f.route, value: trip.route },
    { label: f.station, value: `${trip.station}, ${trip.region}` },
    { label: t.plate, value: trip.plateNo, mono: true },
    { label: t.driverNid, value: trip.driverNid, mono: true },
    { label: t.departed, value: `${trip.date} ${trip.time}`, mono: true },
    { label: t.passengers, value: String(trip.passengers), mono: true },
    { label: t.flagType, value: t.flagTypes[trip.flag.type] },
    { label: t.finding, value: trip.flag.finding },
  ];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setSaveFailed(false);
    if (!note.trim()) {
      document.getElementById('review-note')?.focus();
      return;
    }
    setSaving(true);
    try {
      await addFlagReview({ tripId: trip.tripId, outcome, note, actorName });
      onReviewed();
    } catch {
      setSaveFailed(true);
      setSaving(false);
    }
  };

  return (
    <Modal title={trip.tripId} subtitle={t.inspectSubtitle} onClose={onClose}>
      <p className="trip-status"><FlagStatusBadge status={trip.status} lang={lang} /></p>
      <dl className="detail-list">
        {details.map(({ label, value, mono }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd className={mono ? 'mono' : undefined}>{value}</dd>
          </div>
        ))}
      </dl>

      <p className="field-hint">
        <Link className="text-link" to={`/audit?record=${trip.tripId}&from=${addDays(trip.date, -1)}&to=${todayInAddisAbaba()}`}>{t.viewHistory}</Link>
      </p>

      {correction && (
        <section className="modal-section" aria-labelledby="correction-title">
          <h3 id="correction-title">{t.correctionTitle}</h3>
          <p>{correction.field}: <span className="mono">{correction.oldValue} → {correction.newValue}</span></p>
          <p>{correction.reason}</p>
          <p className="field-hint">{correction.by} · {correction.at}</p>
        </section>
      )}

      {trip.reviews.length > 0 && (
        <section className="modal-section" aria-labelledby="reviews-title">
          <h3 id="reviews-title">{t.reviewsTitle}</h3>
          <ol>
            {trip.reviews.map((review, i) => (
              <li key={i}>
                <p>{t.outcomes[review.outcome]}: {review.note}</p>
                <p className="field-hint">{review.by} · {review.at}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {isOpen ? (
        <form className="modal-section" onSubmit={handleSubmit} noValidate>
          <h3 id="review-title">{t.addReview}</h3>
          <div className="choice-group" role="group" aria-labelledby="review-title">
            {OUTCOMES.map((value) => (
              <button key={value} type="button" aria-pressed={outcome === value} onClick={() => setOutcome(value)}>
                {t.outcomes[value]}
              </button>
            ))}
          </div>
          <p className="field-hint">{t.outcomeHints[outcome]}</p>
          <FormField id="review-note" label={t.note} error={noteError}>
            <textarea
              id="review-note"
              rows={3}
              maxLength={500}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              aria-invalid={Boolean(noteError)}
              aria-describedby={noteError ? 'review-note-error' : undefined}
            />
          </FormField>
          <p className="modal-note modal-note-warning">{t.noteWarning}</p>
          {saveFailed && <p className="modal-note modal-note-danger" role="alert">{common.saveFailed}</p>}
          <div className="modal-actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>{common.cancel}</button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? common.saving : t.saveReview}
            </button>
          </div>
        </form>
      ) : (
        <div className="modal-actions">
          <button type="button" className="btn btn-outline" onClick={onClose}>{common.close}</button>
        </div>
      )}
    </Modal>
  );
}
