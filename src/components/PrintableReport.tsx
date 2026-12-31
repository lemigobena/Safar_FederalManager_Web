import { createPortal } from 'react-dom';
import type { ReportTable } from '../utils/reportTable';

interface PrintableReportProps {
  title: string;
  /** Period, scope and who produced it. */
  details: string[];
  table: ReportTable;
}

/** Hidden on screen. When printing it replaces the page, so "Save as PDF" gives a clean report. */
export function PrintableReport({ title, details, table }: PrintableReportProps) {
  return createPortal(
    <article className="print-report">
      <p className="print-brand">SAFAR</p>
      <h1>{title}</h1>
      {details.map((line) => <p key={line}>{line}</p>)}
      <table>
        <thead>
          <tr>
            {table.headers.map((header, i) => (
              <th key={header} scope="col" className={table.numeric[i] ? 'numeric' : undefined}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.display.map((row, r) => (
            <tr key={r}>
              {row.map((cell, i) => <td key={i} className={table.numeric[i] ? 'numeric' : undefined}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
        {table.totals && (
          <tfoot>
            <tr>
              {table.totals.display.map((cell, i) => <td key={i} className={table.numeric[i] ? 'numeric' : undefined}>{cell}</td>)}
            </tr>
          </tfoot>
        )}
      </table>
    </article>,
    document.body,
  );
}
