import { Icon } from "./Icon";
import { useWorkspace } from "../layouts/Workspace";
import { emptyFilters, type Analytics } from "../services/analyticsService";
import type { ReactNode } from "react";
export function Filters({ children }: { children: (data: Analytics) => ReactNode }) {
  const { id, select, datasets, listing, data, filters, setFilters, problem, retry } =
    useWorkspace();
  return (
    <>
      <div className="filters" style={{ flexWrap: "wrap" }}>
        <div>
          <Icon name="filter" />
          <b>FILTROS</b>
        </div>
        <label className="select">
          <span>DATASET</span>
          <select value={id ?? ""} onChange={(e) => select(Number(e.target.value))}>
            {datasets.map((x) => (
              <option key={x.id} value={x.id}>
                #{x.id} · {x.filename} ({x.total_rows})
              </option>
            ))}
          </select>
          <Icon name="chevron" size={13} />
        </label>
        {data &&
          (
            [
              ["year", "AÑO"],
              ["genre", "GÉNERO"],
              ["platform", "PLATAFORMA"],
            ] as const
          ).map(([k, label]) => (
            <label className="select" key={k}>
              <span>{label}</span>
              <select
                value={filters[k]}
                onChange={(e) => setFilters({ ...filters, [k]: e.target.value })}
              >
                <option value="">Todos</option>
                {data.options[k].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
              <Icon name="chevron" size={13} />
            </label>
          ))}
        <button onClick={() => setFilters({ ...emptyFilters })}>
          <Icon name="refresh" size={14} /> Restablecer
        </button>
      </div>
      {problem ? (
        <p role="alert">
          {problem} <button onClick={retry}>REINTENTAR</button>
        </p>
      ) : listing ? (
        <p>Consultando MySQL…</p>
      ) : !id ? (
        <p>Importa, procesa y guarda un CSV para comenzar.</p>
      ) : !data ? (
        <p>Calculando ventas…</p>
      ) : !data.summary.total_records ? (
        <p>Sin resultados para estos filtros.</p>
      ) : (
        children(data)
      )}
    </>
  );
}
