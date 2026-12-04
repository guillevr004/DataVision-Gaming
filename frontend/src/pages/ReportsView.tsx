import { useState } from 'react'
import { reports } from '../data/mockData'
import { Icon } from '../components/Icon'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Badge } from '../components/Badge'
import { Logo } from '../components/Logo'
import { LineChart } from '../components/LineChart'

export function ReportsView() {
  const [query,setQuery]=useState(''),[selected,setSelected]=useState(0),[downloaded,setDownloaded]=useState('')
  const filtered=reports.filter(r=>r.type.toLowerCase().includes(query.toLowerCase())||r.data.toLowerCase().includes(query.toLowerCase()))
  return <div className="view reports-view">{downloaded&&<div className="toast"><Icon name="check"/><span><b>EXPORTACIÓN COMPLETA</b>{downloaded} generado correctamente.</span><button onClick={()=>setDownloaded('')}><Icon name="x"/></button></div>}
    <div className="report-tools"><div className="big-search"><Icon name="search"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar por análisis o dataset..."/></div><Button variant="secondary" icon="filter">FILTROS</Button><Button icon="file">NUEVO INFORME</Button></div>
    <div className="reports-grid"><Card title="HISTORIAL DE ANÁLISIS" action={<span className="unit">{filtered.length} REGISTROS</span>}><div className="history">{filtered.map((r,i)=><button key={r.date} onClick={()=>setSelected(reports.indexOf(r))} className={selected===reports.indexOf(r)?'active':''}><span className="history-date"><Icon name="clock"/><b>{r.date}</b><small>14:32 UTC</small></span><span><b>{r.type}</b><small><Icon name="database" size={12}/>{r.data}</small></span><Badge tone={r.status==='COMPLETADO'?'success':'gray'}>{r.status}</Badge><Icon name="chevron"/></button>)}</div></Card>
    <Card className="preview-card" title="VISTA PREVIA" action={<button><Icon name="eye" size={15}/> Pantalla completa</button>}><div className="paper"><div className="paper-head"><Logo compact/><div><b>DATAVISION GAMING</b><span>INFORME DE ANÁLISIS // 2025</span></div></div><div className="paper-title"><span>MARKET ANALYSIS_01</span><h3>{reports[selected].type}</h3><p>Resumen histórico del mercado global de videojuegos</p></div><div className="paper-kpis"><div><b>16.598</b><span>REGISTROS</span></div><div><b>8.82B</b><span>VENTAS</span></div><div><b>PS2</b><span>PLAT. LÍDER</span></div></div><LineChart height={90}/><div className="paper-note"><b>HALLAZGO PRINCIPAL</b><p>El mercado alcanzó su mayor volumen histórico durante la séptima generación de consolas.</p></div><small>DATOS DE DEMOSTRACIÓN · FUENTE DE REFERENCIA: VIDEO GAME SALES</small></div>
    <div className="export-actions"><Button variant="secondary" icon="download" onClick={()=>setDownloaded('CSV')}>EXPORTAR CSV</Button><Button icon="download" onClick={()=>setDownloaded('PDF')}>EXPORTAR PDF</Button></div></Card></div>
  </div>
}