import { useState } from "react";
import type { View, IconName } from "../types";
import { Filters } from "../components/Filters";
import { Icon } from "../components/Icon";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Donut } from "../components/Donut";
import { DataTable } from "../components/DataTable";
import { LineChart } from "../components/LineChart";
import { Bars } from "../components/Bars";

export function AnalysisView({ go }: { go: (v: View) => void }) {
  const [chart, setChart] = useState<IconName>("line");
  const [search, setSearch] = useState("");
  return (
    <div className="view analysis-view">
      <Filters>
        {(data) => {
          const years = data.sales_by_year;
          const ranking = Object.entries(data.top_games)
            .sort((a, b) => b[1] - a[1])
            .map(([Título, Ventas], i) => ({ Puesto: i + 1, Título, "Ventas (M)": Ventas }))
            .filter((x) => x.Título.toLowerCase().includes(search.toLowerCase()));
          return (
            <>
              <div className="analysis-toolbar">
                <div>
                  <span>VISUALIZACIÓN</span>
                  {(["line", "bar", "pie", "table"] as IconName[]).map((x) => (
                    <button
                      className={chart === x ? "active" : ""}
                      onClick={() => setChart(x)}
                      key={x}
                    >
                      <Icon name={x} />
                    </button>
                  ))}
                </div>
                <Button variant="secondary" icon="download" onClick={() => go("reports")}>
                  IR A INFORMES
                </Button>
              </div>
              <div className="analysis-grid">
                <Card
                  className="main-analysis"
                  title="VENTAS GLOBALES POR AÑO"
                  action={<span className="unit">MILLONES DE UNIDADES</span>}
                >
                  {chart === "bar" ? (
                    <Bars series={years} />
                  ) : chart === "pie" ? (
                    <Donut series={years} />
                  ) : chart === "table" ? (
                    <DataTable
                      rows={Object.entries(years).map(([Año, v]) => ({ Año, "Ventas (M)": v }))}
                    />
                  ) : (
                    <LineChart series={years} height={240} />
                  )}
                </Card>
                <Card title="TOP 5 PLATAFORMAS">
                  <Bars
                    series={Object.fromEntries(
                      Object.entries(data.sales_by_platform)
                        .sort((a, b) => b[1] - a[1])
                        .slice(0, 5),
                    )}
                    horizontal
                  />
                </Card>
                <Card title="VENTAS POR GÉNERO">
                  <Bars series={data.sales_by_genre} />
                </Card>
                <Card title="DISTRIBUCIÓN REGIONAL">
                  <div className="region-big">
                    <Donut series={data.regional_sales} />
                  </div>
                </Card>
              </div>
              <Card
                title="TOP 10 VIDEOJUEGOS"
                action={
                  <div className="table-search">
                    <Icon name="search" size={14} />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Buscar en el top 10..."
                    />
                  </div>
                }
              >
                <DataTable rows={ranking} />
              </Card>
            </>
          );
        }}
      </Filters>
    </div>
  );
}
