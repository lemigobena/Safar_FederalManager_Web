type Cell = string | number;

function toCsvCell(value: Cell): string {
  if (typeof value === 'number') return String(value);
  // Text starting with these would run as a formula when opened in a spreadsheet.
  const text = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

export function toCsv(rows: Cell[][]): string {
  return rows.map((row) => row.map(toCsvCell).join(',')).join('\r\n');
}

export function downloadCsv(fileName: string, rows: Cell[][]): void {
  // The byte order mark lets Excel read Amharic text correctly.
  const url = URL.createObjectURL(new Blob([`\uFEFF${toCsv(rows)}\r\n`], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
