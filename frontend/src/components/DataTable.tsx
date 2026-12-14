import type { Row } from "../services/datasetService";
export function DataTable({ rows }: { rows: Row[] }) {
  if (!rows.length) return <p>Sin registros.</p>;
  const columns = Object.keys(rows[0]);
  return (
    <div className="table-wrap" style={{ overflowX: "auto" }}>
      <table>
        <thead>
          <tr>
            {columns.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {columns.map((k) => (
                <td key={k}>{String(row[k] ?? "—")}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
