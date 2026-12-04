export function MatrixRain({
  subtle = false,
  disabled = false
}: {
  subtle?: boolean
  disabled?: boolean
}) {
  if (disabled) return null

  const columns = [
    '01データ01', 'VISION_101', '売上0110',
    'GAME//DATA', '101市場01', 'GLOBAL_1',
    'ANALYTICS', '0101ランク', 'DATA//SET',
    '11010101', 'PLATFORM', '年次_0101',
    'FORECAST', '101//SALE', 'CYBER_01',
    '010市場11', 'VIDEOGAME', 'AI_INSIGHT'
  ]

  return (
    <div
      className={`matrix-rain ${subtle ? 'subtle' : ''}`}
      aria-hidden="true"
    >
      {columns.map((text, i) => (
        <span
          key={i}
          style={{
            left: `${i * 5.7}%`,
            animationDelay: `${-(i * 0.73) % 8}s`,
            animationDuration: `${6 + (i % 5)}s`
          }}
        >
          {text}<br />
          01{text}<br />
          10_01<br />
          {text}
        </span>
      ))}
    </div>
  )
}