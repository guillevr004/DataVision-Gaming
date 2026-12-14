import type { Series } from "../services/analyticsService";
const yellow = "#FFE600";
export function LineChart({ series, height = 190 }: { series: Series; height?: number }) {
  const data = Object.values(series),
    years = Object.keys(series);
  if (data.length < 2)
    return <p>{data.length ? years[0] + " · " + data[0] + " M" : "Sin años registrados"}</p>;
  const width = 700,
    pad = 15;
  const max = Math.max(...data) || 1,
    min = 0;
  const points = data
    .map(
      (v, i) =>
        `${pad + i * ((width - pad * 2) / (data.length - 1))},${height - pad - ((v - min) / (max - min)) * (height - pad * 2)}`,
    )
    .join(" ");
  const area = `${pad},${height - pad} ${points} ${width - pad},${height - pad}`;
  return (
    <div className="line-chart">
      <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={yellow} stopOpacity=".3" />
            <stop offset="100%" stopColor={yellow} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.2, 0.4, 0.6, 0.8].map((y) => (
          <line
            key={y}
            x1="0"
            y1={height * y}
            x2={width}
            y2={height * y}
            stroke="#292929"
            strokeDasharray="4 5"
          />
        ))}
        <polygon points={area} fill="url(#chartGlow)" />
        <polyline
          points={points}
          fill="none"
          stroke={yellow}
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
        />
        {data.map((v, i) => (
          <circle
            key={i}
            cx={pad + i * ((width - pad * 2) / (data.length - 1))}
            cy={height - pad - ((v - min) / (max - min)) * (height - pad * 2)}
            r="4"
            fill="#080808"
            stroke={yellow}
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          >
            <title>
              {years[i]} · {v} M
            </title>
          </circle>
        ))}
      </svg>
      <div className="axis">
        {years
          .filter((_, i) => i % Math.ceil(years.length / 7) === 0 || i === years.length - 1)
          .map((x) => (
            <span key={x}>{x}</span>
          ))}
      </div>
    </div>
  );
}
