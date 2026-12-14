import type { View } from "../types";
import { Logo } from "../components/Logo";
import { Icon } from "../components/Icon";
import { nav } from "./navigation";

export function Sidebar({
  view,
  setView,
  effects,
  setEffects,
  collapsed,
  setCollapsed,
}: {
  view: View;
  setView: (v: View) => void;
  effects: boolean;
  setEffects: (v: boolean) => void;
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
}) {
  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="side-logo">
        <Logo compact={collapsed} />
        {!collapsed && (
          <button onClick={() => setCollapsed(true)}>
            <Icon name="menu" />
          </button>
        )}
      </div>
      {collapsed && (
        <button className="expand" onClick={() => setCollapsed(false)}>
          <Icon name="chevron" />
        </button>
      )}
      <div className="side-label">{collapsed ? "///" : "NAVEGACIÓN PRINCIPAL"}</div>
      <nav>
        {nav.map((item) => (
          <button
            key={item.id}
            className={view === item.id ? "active" : ""}
            onClick={() => setView(item.id)}
          >
            <span className="nav-code">{item.code}</span>
            <Icon name={item.icon} />
            {!collapsed && <b>{item.label}</b>}
            {view === item.id && <i />}
          </button>
        ))}
      </nav>
      <div className="sidebar-bottom">
        {!collapsed && (
          <>
            <div className="system-card">
              <div>
                <i />
                <span>MODO LOCAL</span>
              </div>
              <small>YELLOW MATRIX</small>
            </div>
            <button className="effects-toggle" onClick={() => setEffects(!effects)}>
              <span className={effects ? "on" : ""} />
              {effects ? "Efectos activos" : "Efectos desactivados"}
            </button>
          </>
        )}
        <div className="profile">
          <div>DV</div>
          {!collapsed && (
            <>
              <span>
                <b>Visitante</b>
                <small>Sesión demo</small>
              </span>
              <Icon name="chevron" size={14} />
            </>
          )}
        </div>
      </div>
    </aside>
  );
}
