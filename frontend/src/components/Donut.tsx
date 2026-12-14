import type { Series } from "../services/analyticsService";
export function Donut({ series }: { series: Series }) {
  const entries = Object.entries(series).sort((a, b) => b[1] - a[1]);
  const groups = entries.slice(0, 5);
  if (entries.length > 5)
    groups.push(["Resto", entries.slice(5).reduce((sum, x) => sum + x[1], 0)]);
  const genreData = groups.map(([name, value], i) => ({
    name,
    value,
    color: ["#FFE600", "#c7b915", "#968d22", "#726923", "#554e1b", "#555"][i],
  }));
  let offset = 0;
  const total = genreData.reduce((a, b) => a + b.value, 0);
  if (!total) return <p>Sin ventas.</p>;
  return (
    <div className="donut-wrap">
      <svg viewBox="0 0 42 42" className="donut">
        {genreData.map((g, i) => {
          const p = (g.value / total) * 100;
          const el = (
            <circle
              key={g.color}
              cx="21"
              cy="21"
              r="15.9"
              fill="none"
              stroke={g.color}
              strokeWidth="5"
              strokeDasharray={`${p} ${100 - p}`}
              strokeDashoffset={-offset}
            />
          );
          offset += p;
          return el;
        })}
        <text x="21" y="20" textAnchor="middle">
          {Number(total.toFixed(2))}
        </text>
        <text className="sub" x="21" y="24" textAnchor="middle">
          MILLONES
        </text>
      </svg>
      <div className="legend">
        {genreData.map((g) => (
          <div key={g.color}>
            <i style={{ background: g.color }} />
            <span>{g.name}</span>
            <b>{Math.round((g.value / total) * 100)}%</b>
          </div>
        ))}
      </div>
    </div>
  );
}
