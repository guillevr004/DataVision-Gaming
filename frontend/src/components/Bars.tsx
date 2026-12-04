import { genreData, yellow } from '../data/mockData'

export function Bars({ horizontal = false }: { horizontal?: boolean }) {
  const data = horizontal ? [{n:'PS2',v:1255},{n:'X360',v:980},{n:'PS3',v:957},{n:'Wii',v:926},{n:'DS',v:822}] : genreData.slice(0,4).map(x=>({n:x.name,v:x.value}))
  const max=Math.max(...data.map(x=>x.v))
  return <div className={horizontal?'h-bars':'v-bars'}>{data.map((x,i)=><div key={x.n}>{horizontal?<><span>{x.n}</span><em><i style={{width:`${x.v/max*100}%`}}/></em><b>{x.v}M</b></>:<><b>{x.v}M</b><em><i style={{height:`${x.v/max*100}%`,background:i===0?yellow:'#6c650d'}}/></em><span>{x.n}</span></>}</div>)}</div>
}