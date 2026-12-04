import { games } from '../data/mockData'

export function DataTable({ compact = false }: { compact?: boolean }) {
  return <div className="table-wrap"><table><thead><tr>{['Rank','Name','Platform','Year','Genre','Publisher','NA_Sales','EU_Sales','JP_Sales','Global_Sales'].map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{games.slice(0,compact?4:5).map(g=><tr key={g.rank}><td>{g.rank}</td><td><b>{g.name}</b></td><td><span className="table-chip">{g.platform}</span></td><td>{g.year}</td><td>{g.genre}</td><td>{g.publisher}</td><td>{g.na}</td><td>{g.eu}</td><td>{g.jp}</td><td className="accent">{g.global}</td></tr>)}</tbody></table></div>
}