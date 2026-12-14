import { Filters } from "../components/Filters";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { DataTable } from "../components/DataTable";
import { useWorkspace } from "../layouts/Workspace";
import { download } from "../services/export";

export function ReportsView() {
  const { id, filters } = useWorkspace();
  return (
    <div className="view reports-view">
      <Filters>
        {(data) => {
          const rows = [
            ["Resumen", data.summary],
            ["Región", data.regional_sales],
            ["Año", data.sales_by_year],
            ["Plataforma", data.sales_by_platform],
            ["Género", data.sales_by_genre],
            ["Top juegos", data.top_games],
            ["Top editoras", data.top_publishers],
          ] as const;
          const report = rows.flatMap(([Grupo, series]) =>
            Object.entries(series).map(([Indicador, Valor]) => ({
              Grupo,
              Indicador,
              Valor,
              Unidad: Grupo === "Resumen" && Indicador !== "global_sales" ? "Cantidad" : "Millones",
            })),
          );
          return (
            <Card
              title={"INFORME #" + id + " · " + report.length + " INDICADORES"}
              action={
                <Button
                  icon="download"
                  onClick={() =>
                    download(
                      id!,
                      report.map((row) => ({ Dataset: id, ...filters, ...row })),
                    )
                  }
                >
                  DESCARGAR CSV
                </Button>
              }
            >
              <DataTable rows={report} />
            </Card>
          );
        }}
      </Filters>
    </div>
  );
}
