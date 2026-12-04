import type { ReactNode } from 'react'

export function Card({ children, className = '', title, action }: { children: ReactNode; className?: string; title?: string; action?: ReactNode }) {
  return <section className={`card ${className}`}>{title && <div className="card-title"><h3>{title}</h3>{action}</div>}{children}</section>
}