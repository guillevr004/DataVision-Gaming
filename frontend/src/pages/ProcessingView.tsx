import { useState } from 'react'
import type { View, IconName } from '../types'
import { Icon } from '../components/Icon'
import { Badge } from '../components/Badge'
import { Kpi } from '../components/Kpi'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { DataTable } from '../components/DataTable'

export function ProcessingView({ go }: { go:(v:View)=>void }) {
  const [cleaned,setCleaned]=useState(false), [missing,setMissing]=useState(true), [duplicates,setDuplicates]=useState(true), [validate,setValidate]=useState(true)
  return <div className="view processing-view">
    <div className="status-strip"><div><Icon name="database"/><span><small>DATASET ACTIVO</small><b>vgsales_historical.csv</b></span></div><Badge tone={cleaned?'success':'yellow'}>{cleaned?'LIMPIO':'PENDIENTE DE LIMPIEZA'}</Badge><div><span><small>INTEGRIDAD</small><b>{cleaned?'100%':'96.8%'}</b></span><em><i style={{width:cleaned?'100%':'96.8%'}}/></em></div></div>
    <div className="kpi-grid processing-kpis"><Kpi icon="table" label="TOTAL DE REGISTROS" value={cleaned?'16.532':'16.598'} detail={cleaned?'Registros finales':'Datos originales'}/><Kpi icon="x" label="VALORES FALTANTES" value={cleaned?'0':'271'} detail={cleaned?'Corregidos':'1.63% del total'}/><Kpi icon="layers" label="DUPLICADOS" value={cleaned?'0':'66'} detail={cleaned?'Eliminados':'0.40% del total'}/><Kpi icon="sliders" label="TIPOS DE VARIABLES" value="4" detail="Numérico · Texto · Año"/></div>
    <div className="process-grid">
      <Card title="ACCIONES DE LIMPIEZA"><div className="clean-actions">
        {[{i:'trash' as IconName,t:'Eliminar duplicados',d:'Se detectaron 66 filas idénticas',v:duplicates,set:setDuplicates},{i:'wand' as IconName,t:'Tratar valores faltantes',d:'Imputar año por mediana del género',v:missing,set:setMissing},{i:'check' as IconName,t:'Validar columnas',d:'Comprobar tipos y rangos permitidos',v:validate,set:setValidate}].map(x=><div key={x.t}><span><Icon name={x.i}/></span><div><b>{x.t}</b><small>{x.d}</small></div><button className={`switch ${x.v?'on':''}`} onClick={()=>x.set(!x.v)}><i/></button></div>)}
      </div><Button className="full" icon="spark" onClick={()=>setCleaned(true)}>APLICAR LIMPIEZA</Button></Card>
      <Card title="ANTES Y DESPUÉS"><div className="comparison"><div><span>ESTADO ORIGINAL</span><b>96.8<small>%</small></b><em><i style={{width:'96.8%'}}/></em><p><i className="error-dot"/>337 incidencias detectadas</p></div><Icon name="arrow"/><div className={cleaned?'done':''}><span>RESULTADO ESTIMADO</span><b>{cleaned?'100':'99.9'}<small>%</small></b><em><i style={{width:cleaned?'100%':'99.9%'}}/></em><p><i/>Dataset listo para análisis</p></div></div></Card>
    </div>
    <Card title="INSPECCIÓN DE DATOS" action={<div className="tabs"><button className="active">DATOS</button><button>INCIDENCIAS <span>{cleaned?0:337}</span></button><button>VARIABLES</button></div>}><DataTable compact/></Card>
    <div className="page-actions"><Button variant="ghost" onClick={()=>go('import')}>VOLVER A IMPORTACIÓN</Button><Button icon="chart" disabled={!cleaned} onClick={()=>go('analysis')}>ANALIZAR DATOS</Button></div>
  </div>
}