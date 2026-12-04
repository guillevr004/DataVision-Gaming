export function Logo({
  compact = false
}: {
  compact?: boolean
}) {
  return (
    <div className="logo-lockup">
      <div className={`logo-mark ${compact ? 'compact' : ''}`}>
        <span>D</span>
        <i>V</i>
      </div>

      {!compact && (
        <div>
          <strong>DATAVISION</strong>
          <small>GAMING // ANALYTICS</small>
        </div>
      )}
    </div>
  )
}