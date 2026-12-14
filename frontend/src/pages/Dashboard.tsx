import type { View, IconName } from "../types";
import type { Series } from "../services/analyticsService";
import { Icon } from "../components/Icon";
import { Filters } from "../components/Filters";
import { Kpi } from "../components/Kpi";
import { Card } from "../components/Card";
import { LineChart } from "../components/LineChart";
import { Donut } from "../components/Donut";

export function Dashboard({ go }: { go: (v: View) => void }) {
  function leader(series: Series) {
    return Object.entries(series).sort((a, b) => b[1] - a[1])[0];
  }
  return (
    <div className="view dashboard">
      <Filters>
        {(data) => {
          const { summary, regional_sales, top_games } = data;
          const games = Object.entries(top_games)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5);
          const genre = leader(data.sales_by_genre),
            platform = leader(data.sales_by_platform);
          return (
            <>
              <div className="welcome">
                <div>
                  <span>// RESUMEN EJECUTIVO</span>
                  <h2>Mercado de videojuegos</h2>
                  <p>
                    {summary.total_games} títulos · {summary.total_platforms} plataformas ·{" "}
                    {summary.total_publishers} editoras
                  </p>
                </div>
              </div>
              <div className="kpi-grid">
                <Kpi
                  icon="gamepad"
                  label="REGISTROS"
                  value={summary.total_records.toLocaleString("es-CO")}
                  detail="Filas seleccionadas"
                />
                <Kpi
                  icon="globe"
                  label="VENTAS GLOBALES"
                  value={summary.global_sales.toLocaleString("es-CO")}
                  detail="Millones de unidades"
                />
                <Kpi
                  icon="trend"
                  label="GÉNERO LÍDER"
                  value={genre?.[0] ?? "—"}
                  detail={genre ? genre[1] + " M" : "Sin género"}
                />
                <Kpi
                  icon="layers"
                  label="PLATAFORMA LÍDER"
                  value={platform?.[0] ?? "—"}
                  detail={platform ? platform[1] + " M" : "Sin plataforma"}
                />
              </div>
              <div className="dash-grid">
                <Card
                  className="sales-history"
                  title="EVOLUCIÓN HISTÓRICA DE VENTAS"
                  action={
                    <div className="chart-tag">
                      <i /> MILLONES
                    </div>
                  }
                >
                  <LineChart series={data.sales_by_year} />
                </Card>
                <Card
                  title="DISTRIBUCIÓN POR GÉNEROS"
                  action={
                    <button className="text-btn" onClick={() => go("analysis")}>
                      Ver análisis <Icon name="arrow" size={13} />
                    </button>
                  }
                >
                  <Donut series={data.sales_by_genre} />
                </Card>
                <Card
                  title="TOP 5 VIDEOJUEGOS"
                  action={<span className="unit">MILLONES DE UNIDADES</span>}
                >
                  <div className="ranking">
                    {games.map(([name, sales], i) => (
                      <div key={name}>
                        <span>0{i + 1}</span>
                        <div>
                          <b>{name}</b>
                        </div>
                        <div className="rank-bar">
                          <i style={{ width: `${(sales / (games[0][1] || 1)) * 100}%` }} />
                        </div>
                        <strong>{sales.toFixed(2)}M</strong>
                      </div>
                    ))}
                  </div>
                </Card>
                <Card title="VENTAS POR REGIÓN">
                  <div className="regions">
                    {Object.entries(regional_sales)
                      .map(([n, v]) => ({
                        n,
                        v,
                        p: (v / (Math.max(...Object.values(regional_sales)) || 1)) * 100,
                      }))
                      .map((r, i) => (
                        <div key={r.n}>
                          <span>
                            <i>0{i + 1}</i>
                            {r.n}
                            <b>{r.v.toLocaleString("es")}M</b>
                          </span>
                          <em>
                            <i style={{ width: `${r.p}%` }} />
                          </em>
                        </div>
                      ))}
                  </div>
                </Card>
              </div>
            </>
          );
        }}
      </Filters>
      <div className="quick">
        <span>ACCESOS RÁPIDOS</span>
        {[
          { i: "upload" as IconName, t: "Importar dataset", v: "import" as View },
          { i: "sliders" as IconName, t: "Procesar datos", v: "processing" as View },
          { i: "chart" as IconName, t: "Análisis visual", v: "analysis" as View },
          { i: "file" as IconName, t: "Generar informe", v: "reports" as View },
        ].map((x) => (
          <button key={x.t} onClick={() => go(x.v)}>
            <Icon name={x.i} />
            <b>{x.t}</b>
            <Icon name="chevron" size={14} />
          </button>
        ))}
      </div>
    </div>
  );
}
