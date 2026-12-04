import type { IconName } from '../types'
import { Icon } from './Icon'
import { Card } from './Card'

export function Kpi({ icon, label, value, detail, trend }: { icon: IconName; label: string; value: string; detail: string; trend?: string }) {
  return <Card className="kpi"><div className="kpi-head"><span><Icon name={icon}/></span>{trend && <small><Icon name="trend" size={12}/>{trend}</small>}</div><p>{label}</p><h2>{value}</h2><div className="kpi-foot"><i/><span>{detail}</span></div></Card>
}