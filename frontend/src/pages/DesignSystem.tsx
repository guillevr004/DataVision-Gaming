import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Badge } from '../components/Badge'
import { Icon } from '../components/Icon'
import { Kpi } from '../components/Kpi'

export function DesignSystem() {
  return <div className="view design-view"><div className="ds-intro"><span>YELLOW MATRIX EDITION // V1.0</span><h2>Claridad analítica.<br/><em>Energía digital.</em></h2><p>Un sistema visual diseñado para convertir grandes volúmenes de datos en interfaces precisas, inmersivas y legibles.</p></div>
    <div className="ds-grid"><Card title="01 // COLORES"><div className="swatches">{[{n:'ELECTRIC',c:'#FFE600',x:'#080808'},{n:'VOID',c:'#080808',x:'#fff'},{n:'GRAPHITE',c:'#171717',x:'#fff'},{n:'STEEL',c:'#292929',x:'#fff'},{n:'SOFT YELLOW',c:'#FFF4A3',x:'#080808'},{n:'WHITE',c:'#FFFFFF',x:'#080808'}].map(s=><div key={s.n} style={{background:s.c,color:s.x}}><b>{s.n}</b><span>{s.c}</span></div>)}</div></Card>
    <Card title="02 // TIPOGRAFÍA"><div className="type-spec"><div><span>DISPLAY // ORBITRON</span><h2>DATAVISION</h2><p>ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789</p></div><div><span>INTERFACE // INTER</span><h3>Inteligencia de mercado</h3><p>Diseñada para máxima legibilidad en datos complejos.</p></div><div><span>TERMINAL // JETBRAINS MONO</span><code>QUERY:// GLOBAL_SALES [2025]</code></div></div></Card>
    <Card title="03 // BOTONES"><div className="component-row"><Button>ACCIÓN PRIMARIA</Button><Button variant="secondary">SECUNDARIO</Button><Button variant="ghost">BOTÓN GHOST</Button><Button disabled>DESHABILITADO</Button></div></Card>
    <Card title="04 // ESTADOS"><div className="component-row"><Badge>PROCESANDO</Badge><Badge tone="success">COMPLETADO</Badge><Badge tone="error">ERROR</Badge><Badge tone="gray">ARCHIVADO</Badge></div></Card>
    <Card title="05 // CAMPOS Y CONTROLES"><div className="fields-demo"><label><span>CAMPO DE TEXTO</span><div><Icon name="search"/><input placeholder="Buscar en el sistema..."/></div></label><label><span>SELECTOR</span><select><option>Selecciona una opción</option></select></label><div><span>INTERRUPTOR</span><button className="switch on"><i/></button></div></div></Card>
    <Card title="06 // TARJETA KPI"><Kpi icon="trend" label="VENTAS GLOBALES" value="8.82B" detail="Millones de unidades" trend="+5.8%"/></Card></div>
    <Card title="07 // PRINCIPIOS DEL SISTEMA"><div className="principles"><div><span>01</span><b>PRECISIÓN</b><p>Cada elemento cumple una función clara.</p></div><div><span>02</span><b>CONTRASTE</b><p>El amarillo guía sin comprometer legibilidad.</p></div><div><span>03</span><b>CONSISTENCIA</b><p>Patrones predecibles en todo el producto.</p></div><div><span>04</span><b>ACCESIBILIDAD</b><p>Foco visible y movimiento configurable.</p></div></div></Card>
  </div>
}