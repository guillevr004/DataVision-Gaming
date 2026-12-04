import type { View } from '../types'
import { Badge } from '../components/Badge'
import { Icon } from '../components/Icon'
import { titles } from './navigation'

export function Header({ view, setView }: { view: View; setView: (v: View) => void }) {
  return <header className="topbar">
    <div><div className="breadcrumbs"><button onClick={() => setView('dashboard')}>DATAVISION</button><span>/</span><b>{titles[view][0]}</b></div><h1>{titles[view][0]}</h1><p>{titles[view][1]}</p></div>
    <div className="top-actions"><Badge>DATOS DE DEMOSTRACIÓN</Badge><button><Icon name="search"/></button><button className="notification"><Icon name="bell"/><i/></button><button><Icon name="settings"/></button></div>
  </header>
}