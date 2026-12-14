import { useWorkspace } from "../layouts/Workspace";
import type { View, IconName } from "../types";
import { Icon } from "../components/Icon";
import { Badge } from "../components/Badge";
import { Kpi } from "../components/Kpi";
import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { DataTable } from "../components/DataTable";

export function ProcessingView({ go }: { go: (v: View) => void }) {
  const { file, dataset, options, clean, saved, busy, error, toggle, process, save, select } =
    useWorkspace();
  if (!file || !dataset)
    return (
      <Card title="SIN ARCHIVO">
        <Button disabled={!!busy} onClick={() => go("import")}>
          {busy || "IMPORTAR CSV"}
        </Button>
      </Card>
    );
  const stats = clean?.after ?? dataset;
  const actions = [
    { key: "remove_duplicates", i: "trash", t: "Eliminar duplicados", d: "Quitar filas idénticas" },
    {
      key: "remove_missing",
      i: "wand",
      t: "Eliminar faltantes",
      d: "Quitar filas con valores nulos",
    },
    {
      key: "validate_types",
      i: "check",
      t: "Validar números",
      d: "Convertir rangos, años o ventas inválidos en nulos",
    },
  ] as const;
  return (
    <div className="view processing-view">
      <div className="status-strip">
        <div>
          <Icon name="database" />
          <span>
            <small>ARCHIVO EN PROCESO</small>
            <b>{file.name}</b>
          </span>
        </div>
        <Badge tone={clean ? "success" : "yellow"}>
          {busy || (saved ? "GUARDADO #" + saved : clean ? "PROCESADO" : "PENDIENTE")}
        </Badge>
      </div>
      {error && <p role="alert">{error}</p>}
      <div className="kpi-grid processing-kpis">
        {(
          [
            ["table", "REGISTROS", stats.rows],
            ["x", "VALORES NULOS", stats.missing_values],
            ["layers", "DUPLICADOS", stats.duplicate_rows],
            ["sliders", "COLUMNAS", dataset.columns],
          ] as const
        ).map(([icon, label, n]) => (
          <Kpi
            key={label}
            icon={icon}
            label={label}
            value={n.toLocaleString("es-CO")}
            detail={clean ? "Resultado" : "Original"}
          />
        ))}
      </div>
      <div className="process-grid">
        <Card title="ACCIONES DE LIMPIEZA">
          <div className="clean-actions">
            {actions.map((x) => (
              <div key={x.key}>
                <span>
                  <Icon name={x.i} />
                </span>
                <div>
                  <b>{x.t}</b>
                  <small>{x.d}</small>
                </div>
                <button
                  role="switch"
                  aria-label={x.t}
                  aria-checked={options[x.key]}
                  disabled={!!busy || !!saved}
                  className={options[x.key] ? "switch on" : "switch"}
                  onClick={() => toggle(x.key)}
                >
                  <i />
                </button>
              </div>
            ))}
          </div>
          <Button className="full" icon="sliders" disabled={!!busy || !!saved} onClick={process}>
            APLICAR LIMPIEZA
          </Button>
        </Card>
        <Card title="ANTES Y DESPUÉS">
          <div className="comparison">
            <div>
              <span>FILAS ORIGINALES</span>
              <b>{dataset.rows}</b>
              <p>{dataset.missing_values} valores nulos</p>
            </div>
            <Icon name="arrow" />
            <div className={clean ? "done" : ""}>
              <span>FILAS FINALES</span>
              <b>{clean?.after.rows ?? "—"}</b>
              <p>{clean ? clean.rows_removed + " filas eliminadas" : "Aplica la limpieza"}</p>
            </div>
          </div>
        </Card>
      </div>
      <Card title="VISTA PREVIA · PRIMERAS 10 FILAS">
        <DataTable rows={clean?.preview ?? dataset.preview} />
      </Card>
      <div className="page-actions">
        <Button variant="ghost" onClick={() => go("import")}>
          VOLVER A IMPORTACIÓN
        </Button>
        {saved ? (
          <Button
            icon="chart"
            onClick={() => {
              select(saved);
              go("analysis");
            }}
          >
            ANALIZAR #{saved}
          </Button>
        ) : (
          <Button icon="database" disabled={!clean?.after.rows || !!busy} onClick={save}>
            {busy || "GUARDAR EN MYSQL"}
          </Button>
        )}
      </div>
    </div>
  );
}
