import type { Series } from "../services/analyticsService";
const yellow = "#FFE600";
export function Bars({ series, horizontal = false }: { series: Series; horizontal?: boolean }) {
  const data = Object.entries(series).map(([n, v]) => ({ n, v }));
  if (!data.length) return <p>Sin datos.</p>;
  const max = Math.max(0, ...data.map((x) => x.v)) || 1;
  return (
    <div style={{ overflowX: "auto" }}>
      <div
        style={{ minWidth: horizontal ? 0 : data.length * 86 }}
        className={horizontal ? "h-bars" : "v-bars"}
      >
        {data.map((x, i) => (
          <div key={x.n}>
            {horizontal ? (
              <>
                <span>{x.n}</span>
                <em>
                  <i style={{ width: `${(x.v / max) * 100}%` }} />
                </em>
                <b>{x.v}M</b>
              </>
            ) : (
              <>
                <b>{x.v}M</b>
                <em>
                  <i
                    style={{
                      height: `${(x.v / max) * 100}%`,
                      background: i === 0 ? yellow : "#6c650d",
                    }}
                  />
                </em>
                <span>{x.n}</span>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
