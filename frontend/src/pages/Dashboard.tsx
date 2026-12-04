import { useState } from 'react'
import type { View, IconName } from '../types'
import { yearly, games } from '../data/mockData'
import { Icon } from '../components/Icon'
import { Filters } from '../components/Filters'
import { Kpi } from '../components/Kpi'
import { Card } from '../components/Card'
import { LineChart } from '../components/LineChart'
import { Donut } from '../components/Donut'

export function Dashboard({ go }: { go: (v:View)=>void }) {
  const [year,setYear]=useState('Todos'), [genre,setGenre]=useState('Todos'), [platform,setPlatform]=useState('Todas')
  const modifier = year==='Todos' && genre==='Todos' && platform==='Todas' ? 1 : .82
  return <div className="view dashboard">
    <div className="welcome"><div><span>// RESUMEN EJECUTIVO</span><h2>Buenas tardes, Alex.</h2><p>El mercado acumula <b>{(8.82*modifier).toFixed(2)} mil millones</b> de unidades en el periodo analizado.</p></div><div><span>ÚLTIMA ACTUALIZACIÓN</span><b>HOY, 14:32 UTC</b></div></div>
    <Filters {...{year,setYear,genre,setGenre,platform,setPlatform}}/>
    <div className="kpi-grid"><Kpi icon="gamepad" label="VIDEOJUEGOS ANALIZADOS" value={Math.round(16598*modifier).toLocaleString('es-ES')} detail="Registros válidos" trend="+2.4%"/><Kpi icon="globe" label="VENTAS GLOBALES" value={`${(8.82*modifier).toFixed(2)}B`} detail="Millones de unidades" trend="+5.8%"/><Kpi icon="trend" label="GÉNERO LÍDER" value="ACCIÓN" detail="1.751M unidades"/><Kpi icon="layers" label="PLATAFORMA LÍDER" value="PS2" detail="1.255M unidades"/></div>
    <div className="dash-grid">
      <Card className="sales-history" title="EVOLUCIÓN HISTÓRICA DE VENTAS" action={<div className="chart-tag"><i/> VENTAS GLOBALES</div>}><LineChart data={yearly.map(v=>v*modifier)}/></Card>
      <Card title="DISTRIBUCIÓN POR GÉNEROS" action={<button className="text-btn" onClick={()=>go('analysis')}>Ver análisis <Icon name="arrow" size={13}/></button>}><Donut/></Card>
      <Card title="TOP 5 VIDEOJUEGOS" action={<span className="unit">MILLONES DE UNIDADES</span>}><div className="ranking">{games.map((g,i)=><div key={g.name}><span>0{i+1}</span><div><b>{g.name}</b><small>{g.platform} · {g.year}</small></div><div className="rank-bar"><i style={{width:`${g.global/games[0].global*100}%`}}/></div><strong>{g.global.toFixed(2)}M</strong></div>)}</div></Card>
      <Card title="VENTAS POR REGIÓN"><div className="regions">{[{n:'NORTEAMÉRICA',v:4392,p:100},{n:'EUROPA',v:2434,p:55},{n:'JAPÓN',v:1291,p:29},{n:'OTRAS',v:798,p:18}].map((r,i)=><div key={r.n}><span><i>0{i+1}</i>{r.n}<b>{r.v.toLocaleString('es')}M</b></span><em><i style={{width:`${r.p}%`}}/></em></div>)}</div></Card>
    </div>
    <div className="quick"><span>ACCESOS RÁPIDOS</span>{[{i:'upload' as IconName,t:'Importar dataset',v:'import' as View},{i:'sliders' as IconName,t:'Procesar datos',v:'processing' as View},{i:'spark' as IconName,t:'Consultar a la IA',v:'ai' as View},{i:'file' as IconName,t:'Generar informe',v:'reports' as View}].map(x=><button key={x.t} onClick={()=>go(x.v)}><Icon name={x.i}/><b>{x.t}</b><Icon name="chevron" size={14}/></button>)}</div>
  </div>
}