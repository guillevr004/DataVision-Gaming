import type { ReactNode } from 'react'

export function Badge({
  children,
  tone = 'yellow'
}: {
  children: ReactNode
  tone?: 'yellow' | 'gray' | 'success' | 'error'
}) {
  return (
    <span className={`badge ${tone}`}>
      <i />
      {children}
    </span>
  )
}