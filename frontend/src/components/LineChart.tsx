import { yearly, yellow } from '../data/mockData'

export function LineChart({ data = yearly, height = 190 }: { data?: number[]; height?: number }) {
  const width = 700, pad = 15
  const max = Math.max(...data), min = Math.min(...data)
  const points = data.map((v, i) => `${pad + i * ((width - pad * 2) / (data.length - 1))},${height - pad - ((v - min) / (max - min)) * (height - pad * 2)}`).join(' ')
  const area = `${pad},${height - pad} ${points} ${width - pad},${height - pad}`
  return <div className="line-chart"><svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
    <defs><linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={yellow} stopOpacity=".3"/><stop offset="100%" stopColor={yellow} stopOpacity="0"/></linearGradient></defs>
    {[.2,.4,.6,.8].map(y => <line key={y} x1="0" y1={height*y} x2={width} y2={height*y} stroke="#292929" strokeDasharray="4 5"/>)}
    <polygon points={area} fill="url(#chartGlow)"/><polyline points={points} fill="none" stroke={yellow} strokeWidth="3" vectorEffect="non-scaling-stroke"/>
    {data.map((v,i) => i % 3 === 0 && <circle key={i} cx={pad + i*((width-pad*2)/(data.length-1))} cy={height-pad-((v-min)/(max-min))*(height-pad*2)} r="4" fill="#080808" stroke={yellow} strokeWidth="2" vectorEffect="non-scaling-stroke"/>)}
  </svg><div className="axis">{['2000','2003','2006','2009','2012','2015','2017'].map(x => <span key={x}>{x}</span>)}</div></div>
}