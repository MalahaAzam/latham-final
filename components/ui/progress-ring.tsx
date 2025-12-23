export function ProgressRing({ value }: { value: number }) {
  const radius = 18
  const stroke = 4
  const normalizedRadius = radius - stroke * 2
  const circumference = normalizedRadius * 2 * Math.PI
  const progress = Math.min(value, 100)

  const strokeDashoffset =
    circumference - (progress / 100) * circumference

  return (
    <svg height="48" width="48">
      <circle
        stroke="#E5E7EB"
        fill="transparent"
        strokeWidth={stroke}
        r={normalizedRadius}
        cx="24"
        cy="24"
      />
      <circle
        stroke="#10B981"
        fill="transparent"
        strokeWidth={stroke}
        strokeDasharray={`${circumference} ${circumference}`}
        strokeDashoffset={strokeDashoffset}
        strokeLinecap="round"
        r={normalizedRadius}
        cx="24"
        cy="24"
      />
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dy=".3em"
        className="text-xs font-semibold fill-current"
      >
        {value}
      </text>
    </svg>
  )
}
