import { useRef, useState } from "react";
import type { View } from "../types";
import { Card } from "../components/Card";
import { Icon } from "../components/Icon";
import { Button } from "../components/Button";
import { Badge } from "../components/Badge";
import { useWorkspace } from "../layouts/Workspace";

export function ImportView({ go }: { go: (v: View) => void }) {
  const [drag, setDrag] = useState(false);
  const { busy, error, file, dataset, handleFile, removeFile } = useWorkspace();
  const loading = !!busy;
  const inputRef = useRef<HTMLInputElement>(null);
  const loaded = file !== null && dataset !== null;

  return (
    <div className="view import-view">
      <div className="stepper">
        {["IMPORTAR", "VALIDAR", "PROCESAR", "ANALIZAR"].map((s, i) => (
          <div className={i === 0 ? "active" : ""} key={s}>
            <span>0{i + 1}</span>
            <b>{s}</b>
            <i />
          </div>
        ))}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept=".csv"
        style={{ display: "none" }}
        onChange={(e) => {
          const selectedFile = e.target.files?.[0];
          e.target.value = "";
          if (selectedFile) void handleFile(selectedFile);
        }}
      />

      {error && (
        <Card>
          <p style={{ color: "#ef4444" }}>{error}</p>
        </Card>
      )}

      {!loaded ? (
        <Card className={`dropzone ${drag ? "drag" : ""}`}>
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDrag(true);
            }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDrag(false);

              const selectedFile = e.dataTransfer.files[0];

              if (selectedFile && !loading) {
                void handleFile(selectedFile);
              }
            }}
          >
            <span className="upload-icon">
              <Icon name="upload" size={32} />
            </span>

            <div className="terminal-line">
              {loading ? "DATA_INGESTION://PROCESSING" : "DATA_INGESTION://READY"}
            </div>

            <h2>Arrastra tu dataset aquí</h2>

            <p>Importa archivos estructurados para comenzar el análisis.</p>

            <Button icon="file" disabled={loading} onClick={() => inputRef.current?.click()}>
              {loading ? "IMPORTANDO..." : "SELECCIONAR ARCHIVO"}
            </Button>

            <small>FORMATO COMPATIBLE: CSV · TAMAÑO MÁXIMO: 50 MB</small>
          </div>
        </Card>
      ) : (
        <>
          <Card className="file-loaded">
            <div className="file-icon">
              <Icon name="file" size={24} />
            </div>

            <div>
              <Badge tone="success">ARCHIVO IMPORTADO</Badge>
              <h3>{file.name}</h3>
              <p>{(file.size / 1024 / 1024).toFixed(2)} MB · Cargado correctamente</p>
            </div>

            <div className="file-stats">
              <span>
                <b>{dataset.rows.toLocaleString("es-CO")}</b>
                <small>FILAS</small>
              </span>

              <span>
                <b>{dataset.columns}</b>
                <small>COLUMNAS</small>
              </span>

              <span>
                <b>{dataset.missing_values}</b>
                <small>VALORES NULOS</small>
              </span>
            </div>

            <button disabled={loading} onClick={removeFile}>
              <Icon name="trash" />
            </button>
          </Card>

          <Card
            title="VISTA PREVIA DEL DATASET"
            action={<Badge tone="success">CSV IMPORTADO</Badge>}
          >
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    {dataset.column_names.map((column) => (
                      <th key={column} style={{ padding: "12px", textAlign: "left" }}>
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {dataset.preview.map((row, index) => (
                    <tr key={index}>
                      {dataset.column_names.map((column) => (
                        <td key={column} style={{ padding: "12px" }}>
                          {String(row[column] ?? "—")}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="table-footer">
              <span>
                Mostrando {dataset.preview.length} de {dataset.rows.toLocaleString("es-CO")}{" "}
                registros
              </span>

              <span>
                <Icon name="check" size={14} /> {dataset.columns} columnas reconocidas
              </span>
            </div>
          </Card>
        </>
      )}

      {!loaded && (
        <div className="sample-card">
          <div>
            <Icon name="database" />
            <span>
              <b>¿No tienes un archivo?</b>
              <small>Selecciona nuestro dataset de referencia vgsales.csv.</small>
            </span>
          </div>

          <Button
            variant="secondary"
            icon="download"
            disabled={loading}
            onClick={() => void handleFile()}
          >
            {loading ? "ESPERE…" : "CARGAR DATASET DE EJEMPLO"}
          </Button>
        </div>
      )}

      <div className="page-actions">
        <Button variant="ghost" onClick={() => go("dashboard")}>
          VOLVER AL DASHBOARD
        </Button>

        <Button icon="arrow" disabled={!loaded || loading} onClick={() => go("processing")}>
          CONTINUAR AL PROCESAMIENTO
        </Button>
      </div>
    </div>
  );
}
