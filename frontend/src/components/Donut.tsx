import { genreData } from '../data/mockData'

export function Donut() {
  let offset = 0
  const total = genreData.reduce((a,b) => a+b.value, 0)
  return <div className="donut-wrap"><svg viewBox="0 0 42 42" className="donut">{genreData.map((g,i) => { const p = g.value/total*100; const el = <circle key={g.name} cx="21" cy="21" r="15.9" fill="none" stroke={g.color} strokeWidth="5" strokeDasharray={`${p} ${100-p}`} strokeDashoffset={-offset} />; offset += p; return el })}<text x="21" y="20" textAnchor="middle">6.7B</text><text className="sub" x="21" y="24" textAnchor="middle">UNIDADES</text></svg>
    <div className="legend">{genreData.map(g => <div key={g.name}><i style={{background:g.color}}/><span>{g.name}</span><b>{Math.round(g.value/total*100)}%</b></div>)}</div></div>
}
