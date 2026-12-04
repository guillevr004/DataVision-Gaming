import type { IconName } from '../types'
import { Icon } from './Icon'

export function Field({ label, placeholder, type = 'text', value, onChange, error, icon }: { label: string; placeholder: string; type?: string; value: string; onChange: (v: string) => void; error?: string; icon?: IconName }) {
  return <label className={`field ${error ? 'has-error' : ''}`}><span>{label}</span><div>{icon && <Icon name={icon} size={16}/>}<input type={type} placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)}/></div>{error && <small>{error}</small>}</label>
}