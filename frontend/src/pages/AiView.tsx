import { useState } from 'react'
import type { View } from '../types'
import { Icon } from '../components/Icon'
import { Badge } from '../components/Badge'
import { Card } from '../components/Card'
import { LineChart } from '../components/LineChart'
import { Button } from '../components/Button'

export function AiView({ go }: { go:(v:View)=>void }) {
  const [messages,setMessages]=useState<{user:boolean;text:string}[]>([{user:false,text:'Sistema listo. Puedo ayudarte a explorar patrones en el dataset histórico de ventas de videojuegos.'}])
  const [input,setInput]=useState(''),[loading,setLoading]=useState(false)
  const ask=(q:string)=>{ if(!q.trim())return; setMessages(m=>[...m,{user:true,text:q}]);setInput('');setLoading(true);setTimeout(()=>{setMessages(m=>[...m,{user:false,text:q.toLowerCase().includes('plataforma')?'Según el dataset de demostración, PlayStation 2 lidera las ventas acumuladas por plataforma con aproximadamente 1.255 millones de unidades.':'El género Acción registra el mayor volumen histórico acumulado, con aproximadamente 1.751 millones de unidades. Este resultado refleja ventas históricas, no popularidad actual.'}]);setLoading(false)},650)}
  const suggestions=['¿Qué género obtuvo más ventas globales?','¿Qué plataforma lideró el mercado?','¿En qué año se alcanzó el pico de ventas?']
  return <div className="view ai-view"><div className="ai-hero"><div><div className="ai-orb"><Icon name="spark" size={30}/><i/></div><span><small>ASISTENTE ANALÍTICO</small><h2>DataVision <em>AI</em></h2><p>Consulta los datos utilizando lenguaje natural.</p></span></div><Badge tone="yellow">MODO SIMULACIÓN</Badge></div>
    <div className="ai-grid"><Card className="chat-card"><div className="chat-header"><div><i/><span><b>TERMINAL DE CONSULTA</b><small>MODELO DEMOSTRATIVO // SIN CONEXIÓN EXTERNA</small></span></div><button onClick={()=>setMessages(messages.slice(0,1))}><Icon name="refresh" size={15}/> Nueva conversación</button></div>
      <div className="messages">{messages.map((m,i)=><div className={m.user?'user-message':'ai-message'} key={i}>{!m.user&&<span><Icon name="spark" size={16}/></span>}<div><small>{m.user?'TÚ':'DATAVISION AI'} · AHORA</small><p>{m.text}</p>{!m.user&&i>0&&<Badge>RESULTADO SIMULADO</Badge>}</div></div>)}{loading&&<div className="typing"><i/><i/><i/> ANALIZANDO DATASET...</div>}</div>
      <div className="suggestions"><span>PREGUNTAS SUGERIDAS</span><div>{suggestions.map(s=><button onClick={()=>ask(s)} key={s}>{s}<Icon name="arrow" size={12}/></button>)}</div></div>
      <form className="chat-input" onSubmit={e=>{e.preventDefault();ask(input)}}><span>QUERY://</span><input value={input} onChange={e=>setInput(e.target.value)} placeholder="Escribe una pregunta sobre los datos..."/><button type="submit"><Icon name="send"/></button></form>
    </Card>
    <div className="ai-side"><Card title="INSIGHTS DESTACADOS"><div className="insight-cards"><div><span>01</span><Icon name="trend"/><b>Dominio de Acción</b><p>Representa cerca del 20% de las ventas históricas.</p></div><div><span>02</span><Icon name="layers"/><b>Era de PS2</b><p>Lidera el acumulado por plataforma en el dataset.</p></div><div><span>03</span><Icon name="globe"/><b>Mercado regional</b><p>Norteamérica concentra el mayor volumen.</p></div></div></Card>
    <Card title="PREDICCIÓN EXPLORATORIA"><div className="prediction"><Badge tone="gray">SIMULACIÓN ACADÉMICA</Badge><div><span>ÍNDICE PROYECTADO</span><b>72.4</b><small>/100</small></div><LineChart data={[28,36,31,45,52,49,64,72]} height={85}/><p>Proyección visual ilustrativa. No constituye una predicción real de mercado.</p></div></Card></div></div>
    <div className="page-actions"><Button variant="ghost" onClick={()=>go('analysis')}>VOLVER AL ANÁLISIS</Button><Button icon="file" onClick={()=>go('reports')}>GENERAR INFORME</Button></div>
  </div>
}
