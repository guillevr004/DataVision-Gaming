import { useState, useMemo } from "react";
import type { View } from "../types";

import { MatrixRain } from "../components/MatrixRain";

import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

import { Dashboard } from "../pages/Dashboard";
import { ImportView } from "../pages/ImportView";
import { ProcessingView } from "../pages/ProcessingView";
import { AnalysisView } from "../pages/AnalysisView";
import { Workspace } from "./Workspace";
import { ReportsView } from "../pages/ReportsView";
import { DesignSystem } from "../pages/DesignSystem";

export function Shell({ onLogout }: { onLogout: () => void }) {
  const [view, setView] = useState<View>("dashboard");
  const [effects, setEffects] = useState(true);
  const [collapsed, setCollapsed] = useState(false);

  const content = useMemo(
    () => ({
      dashboard: <Dashboard go={setView} />,
      import: <ImportView go={setView} />,
      processing: <ProcessingView go={setView} />,
      analysis: <AnalysisView go={setView} />,

      reports: <ReportsView />,
      design: <DesignSystem />,
    }),
    [],
  );

  return (
    <div className="app-shell">
      <MatrixRain subtle disabled={!effects} />

      <Sidebar
        {...{
          view,
          setView,
          effects,
          setEffects,
          collapsed,
          setCollapsed,
        }}
      />

      <div className={`app-main ${collapsed ? "wide" : ""}`}>
        <Header view={view} setView={setView} />

        <Workspace>
          <div className="content" key={view}>
            {content[view]}
          </div>
        </Workspace>

        <button className="logout" onClick={onLogout}>
          SALIR // 00
        </button>
      </div>
    </div>
  );
}
