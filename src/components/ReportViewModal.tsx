import { useState } from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../types';
import type { ReportTable } from '../utils/reportTable';
import { Modal } from './Modal';

interface ReportViewModalProps {
  title: string;
  subtitle: string;
  table: ReportTable;
  lang: Language;
  onClose: () => void;
}

/** A report on screen. Choosing a column heading sorts by it, and choosing it again reverses the order. */
export function ReportViewModal({ title, subtitle, table, lang, onClose }: ReportViewModalProps) {
  const { reports: t, common } = TRANSLATIONS[lang];
  const [sort, setSort] = useState<{ column: number; direction: 1 | -1 } | null>(null);

  const order = table.values.map((_, i) => i);
  if (sort) {
    order.sort((a, b) => {
      const [x, y] = [table.values[a][sort.column], table.values[b][sort.column]];
      const difference = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y));
      return difference * sort.direction;
    });
  }

  const handleSort = (column: number) =>
    setSort((s) => ({ column, direction: s?.column === column && s.direction === 1 ? -1 : 1 }));

  return (
    <Modal title={title} subtitle={subtitle} wide onClose={onClose}>
      <p className="field-hint">{t.rowCount(table.values.length)} · {t.sortHint}</p>
      <div tabIndex={0} role="region" aria-label={title} className="table-wrapper panel-table report-view">
        <table>
          <thead>
            <tr>
              {table.headers.map((header, i) => {
                const direction = sort?.column === i ? sort.direction : 0;
                return (
                  <th
                    key={header}
                    scope="col"
                    className={table.numeric[i] ? 'numeric' : undefined}
                    aria-sort={direction ? (direction === 1 ? 'ascending' : 'descending') : undefined}
                  >
                    <button type="button" className="sort-button" onClick={() => handleSort(i)}>
                      {header}
                      <span aria-hidden="true">{direction ? (direction === 1 ? ' ↑' : ' ↓') : ''}</span>
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {order.map((row) => (
              <tr key={row}>
                {table.display[row].map((cell, i) => (
                  <td key={i} className={table.numeric[i] ? 'numeric' : undefined}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="modal-actions">
        <button type="button" className="btn btn-outline" onClick={onClose}>{common.close}</button>
      </div>
    </Modal>
  );
}
