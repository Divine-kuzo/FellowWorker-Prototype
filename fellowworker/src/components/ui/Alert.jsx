const VARIANTS = {
  error:   'bg-red-50 border-red-200 text-red-700',
  success: 'bg-brand-50 border-brand-200 text-brand-700',
  info:    'bg-blue-50 border-blue-200 text-blue-700',
  warning: 'bg-amber-50 border-amber-200 text-amber-700',
}

export default function Alert({ variant = 'info', children }) {
  return (
    <div className={`rounded border px-4 py-3 text-sm ${VARIANTS[variant]}`}>
      {children}
    </div>
  )
}
