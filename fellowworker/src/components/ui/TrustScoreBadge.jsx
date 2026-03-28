const SIZE = {
  sm: 'w-10 h-10 text-sm',
  md: 'w-16 h-16 text-xl',
  lg: 'w-24 h-24 text-3xl',
}

function scoreColor(score) {
  if (score == null) return 'bg-surface-200'
  if (score >= 80)   return 'bg-brand-600'
  if (score >= 60)   return 'bg-amber-500'
  if (score >= 40)   return 'bg-orange-500'
  return 'bg-red-500'
}

function textColor(score) {
  if (score == null) return 'text-surface-400'
  return 'text-white'
}

export default function TrustScoreBadge({ score, size = 'md' }) {
  const display = score != null ? Math.round(score) : '—'
  return (
    <div className={`trust-ring ${SIZE[size]} ${scoreColor(score)} ${textColor(score)}`}>
      {display}
    </div>
  )
}