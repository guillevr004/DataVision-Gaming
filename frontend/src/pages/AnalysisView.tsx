import { useState } from 'react'
import type { View, IconName } from '../types'
import { Filters } from '../components/Filters'
import { Icon } from '../components/Icon'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Donut } from '../components/Donut'
import { DataTable } from '../components/DataTable'
import { LineChart } from '../components/LineChart'
import { Bars } from '../components/Bars'

export function AnalysisView({ go }: { go:(v:View)=>void }) {
  const [year,setYear]=useState('Todos'),[genre,setGenre]=useState('Todos'),[platform,setPlatform]=useState('Todas'),[chart,setChart]=useState<IconName>('line')
  return <div className="view analysis-view"><Filters {...{year,setYear,genre,setGenre,platform,setPlatform}}/>
    <div className="analysis-toolbar"><div><span>VISUALIZACIÓN</span>{(['line','bar','pie','table'] as IconName[]).map(x=><button className={chart===x?'active':''} onClick={()=>setChart(x)} key={x}><Icon name={x}/></button>)}</div><Button variant="secondary" icon="download" onClick={()=>go('reports')}>EXPORTAR VISTA</Button></div>
    <div className="analysis-grid">
      <Card className="main-analysis" title="VENTAS GLOBALES POR AÑO" action={<span className="unit">MILLONES DE UNIDADES</span>}>{chart==='bar'?<Bars/>:chart==='pie'?<Donut/>:chart==='table'?<DataTable compact/>:<LineChart height={240}/>}</Card>
      <Card title="COMPARACIÓN DE PLATAFORMAS"><Bars horizontal/></Card>
      <Card title="VENTAS POR GÉNERO"><Bars/></Card>
      <Card title="DISTRIBUCIÓN REGIONAL"><div className="region-big"><Donut/><div className="region-callout"><span>REGIÓN LÍDER</span><b>NORTEAMÉRICA</b><strong>49.3%</strong></div></div></Card>
    </div>
    <Card title="RANKING DE VIDEOJUEGOS" action={<div className="table-search"><Icon name="search" size={14}/><input placeholder="Buscar videojuego..."/></div>}><DataTable/></Card>
    <div className="insight-banner"><Icon name="spark"/><div><b>INSIGHT DETECTADO</b><p>El pico histórico de ventas se concentra entre 2007 y 2010, impulsado por Wii y Nintendo DS.</p></div><Button variant="secondary" onClick={()=>go('ai')}>EXPLORAR CON IA <Icon name="arrow" size={14}/></Button></div>
  </div>
}