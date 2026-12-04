import { useState } from 'react'
import type { View } from '../types'
import { Card } from '../components/Card'
import { Icon } from '../components/Icon'
import { Button } from '../components/Button'
import { Badge } from '../components/Badge'
import { DataTable } from '../components/DataTable'

export function ImportView({ go }: { go:(v:View)=>void }) {
  const [loaded,setLoaded]=useState(false), [drag,setDrag]=useState(false)
  return <div className="view import-view"><div className="stepper">{['IMPORTAR','VALIDAR','PROCESAR','ANALIZAR'].map((s,i)=><div className={i===0?'active':''} key={s}><span>0{i+1}</span><b>{s}</b><i/></div>)}</div>
    {!loaded ? <Card className={`dropzone ${drag?'drag':''}`}><div onDragOver={e=>{e.preventDefault();setDrag(true)}} onDragLeave={()=>setDrag(false)} onDrop={e=>{e.preventDefault();setLoaded(true);setDrag(false)}}><span className="upload-icon"><Icon name="upload" size={32}/></span><div className="terminal-line">DATA_INGESTION://READY</div><h2>Arrastra tu dataset aquí</h2><p>Importa archivos estructurados para comenzar el análisis.</p><Button icon="file" onClick={()=>setLoaded(true)}>SELECCIONAR ARCHIVO</Button><small>FORMATOS COMPATIBLES: CSV, XLSX · TAMAÑO MÁXIMO: 50 MB</small></div></Card> :
    <><Card className="file-loaded"><div className="file-icon"><Icon name="file" size={24}/></div><div><Badge tone="success">ARCHIVO VALIDADO</Badge><h3>vgsales_historical.csv</h3><p>2.14 MB · Cargado hace unos segundos</p></div><div className="file-stats"><span><b>16.598</b><small>FILAS</small></span><span><b>11</b><small>COLUMNAS</small></span><span><b>UTF-8</b><small>CODIFICACIÓN</small></span></div><button onClick={()=>setLoaded(false)}><Icon name="trash"/></button></Card>
    <Card title="VISTA PREVIA DEL DATASET" action={<Badge tone="success">ESTRUCTURA VÁLIDA</Badge>}><DataTable compact/><div className="table-footer"><span>Mostrando 4 de 16.598 registros</span><span><Icon name="check" size={14}/> 11 columnas reconocidas correctamente</span></div></Card></>}
    <div className="sample-card"><div><Icon name="database"/><span><b>¿No tienes un archivo?</b><small>Prueba el flujo completo con nuestro dataset de referencia.</small></span></div><Button variant="secondary" icon="download" onClick={()=>setLoaded(true)}>CARGAR DATASET DE EJEMPLO</Button></div>
    <div className="page-actions"><Button variant="ghost" onClick={()=>go('dashboard')}>VOLVER AL DASHBOARD</Button><Button icon="arrow" disabled={!loaded} onClick={()=>go('processing')}>CONTINUAR AL PROCESAMIENTO</Button></div>
  </div>
}