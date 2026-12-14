import { MatrixRain } from "../components/MatrixRain";
import { Logo } from "../components/Logo";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Icon } from "../components/Icon";

export function Login({
  onLogin,
  effects,
  setEffects,
}: {
  onLogin: () => void;
  effects: boolean;
  setEffects: (v: boolean) => void;
}) {
  return (
    <main className="login-screen">
      <MatrixRain disabled={!effects} />
      <div className="login-grid" />
      <button className="effects-toggle login-toggle" onClick={() => setEffects(!effects)}>
        <span className={effects ? "on" : ""} />
        {effects ? "Efectos activos" : "Efectos desactivados"}
      </button>
      <section className="login-intro">
        <Logo />
        <div className="terminal-kicker">
          <span>SYS://</span> INTELIGENCIA DE MERCADO
        </div>
        <h1>
          DECODIFICA
          <br />
          EL <em>MERCADO.</em>
        </h1>
        <p>
          Transforma datos históricos de videojuegos en decisiones estratégicas mediante análisis
          visual.
        </p>
        <small className="source-note">FUENTE DE REFERENCIA // VIDEO GAME SALES — KAGGLE</small>
      </section>
      <section className="login-panel">
        <div className="panel-screws">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="login-heading">
          <span>ACCESO_01</span>
          <Badge>ENTORNO DEMO</Badge>
        </div>
        <h2>Bienvenido de nuevo</h2>
        <p>Explora tus datos locales sin crear una cuenta.</p>
        <Button variant="secondary" icon="gamepad" className="full" onClick={onLogin}>
          EXPLORAR DEMO
        </Button>
        <div className="security">
          <Icon name="check" size={14} /> PROTOTIPO ACADÉMICO · SIN DATOS REALES DE USUARIO
        </div>
      </section>
    </main>
  );
}
