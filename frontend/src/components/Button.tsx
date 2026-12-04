import type { ReactNode } from 'react'
import type { IconName } from '../types'
import { Icon } from './Icon'

export function Button({ children, variant = 'primary', icon, onClick, disabled, type = 'button', className = '' }: { children: ReactNode; variant?: 'primary' | 'secondary' | 'ghost' | 'danger'; icon?: IconName; onClick?: () => void; disabled?: boolean; type?: 'button' | 'submit'; className?: string }) {
  return <button type={type} disabled={disabled} onClick={onClick} className={`btn ${variant} ${className}`}>{icon && <Icon name={icon} size={16}/>}<span>{children}</span></button>
}