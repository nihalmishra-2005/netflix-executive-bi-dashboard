/**
 * Export utilities
 * -----------------
 * Deliberately dependency-free: the popular `xlsx` (SheetJS) npm package
 * has an unpatched prototype-pollution/ReDoS advisory (GHSA-4r6h-8v6p-xvw6),
 * so instead of pulling it in for one feature, we generate:
 *   - CSV directly (true CSV, works everywhere)
 *   - "Excel" export as an HTML table served with an .xls MIME type —
 *     Excel opens this natively, no library required, no vulnerable dep.
 *   - PDF via the browser's native print-to-PDF (window.print), styled
 *     with a print stylesheet so it looks like a report, not a webpage.
 */

function download(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function toCSVValue(value) {
  if (value == null) return "";
  const str = Array.isArray(value) ? value.join("; ") : String(value);
  if (/[",\n]/.test(str)) return `"${str.replace(/"/g, '""')}"`;
  return str;
}

export function exportCSV(rows, filename = "netflix-titles-export.csv") {
  if (!rows?.length) return;
  const headers = Object.keys(rows[0]);
  const lines = [
    headers.join(","),
    ...rows.map((row) => headers.map((h) => toCSVValue(row[h])).join(",")),
  ];
  download(filename, lines.join("\n"), "text/csv;charset=utf-8;");
}

export function exportExcel(rows, filename = "netflix-titles-export.xls", sheetTitle = "Netflix Titles") {
  if (!rows?.length) return;
  const headers = Object.keys(rows[0]);
  const escapeHtml = (v) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const tableRows = rows
    .map(
      (row) =>
        `<tr>${headers
          .map((h) => `<td>${escapeHtml(Array.isArray(row[h]) ? row[h].join("; ") : row[h])}</td>`)
          .join("")}</tr>`
    )
    .join("");

  const html = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel">
    <head><meta charset="utf-8" />
      <!--[if gte mso 9]><xml>
        <x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet>
          <x:Name>${sheetTitle}</x:Name>
          <x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions>
        </x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook>
      </xml><![endif]-->
    </head>
    <body>
      <table border="1">
        <thead><tr>${headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead>
        <tbody>${tableRows}</tbody>
      </table>
    </body>
    </html>`;

  download(filename, html, "application/vnd.ms-excel");
}

export function printReport() {
  window.print();
}
