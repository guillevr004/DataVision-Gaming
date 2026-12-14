import type { Row } from "./datasetService";
function cell(value: unknown) {
  const text = String(value);
  const safe = typeof value === "string" && /^\s*[=+@-]/.test(text) ? "'" + text : text;
  return '"' + safe.replace(/"/g, '""') + '"';
}
export function toCSV(rows: Row[]) {
  const keys = Object.keys(rows[0]);
  return (
    "\uFEFF" +
    [keys, ...rows.map((row) => keys.map((k) => row[k]))]
      .map((line) => line.map(cell).join(","))
      .join("\r\n")
  );
}
export function download(id: number, rows: Row[]) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([toCSV(rows)], { type: "text/csv;charset=utf-8" }));
  a.download = "datavision-" + id + ".csv";
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
