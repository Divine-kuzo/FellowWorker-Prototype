const MAP = {
  pending:  { cls: 'badge-amber', label: 'Pending' },
  approved: { cls: 'badge-green', label: 'Verified' },
  rejected: { cls: 'badge-red',   label: 'Rejected' },
  verified: { cls: 'badge-green', label: 'Verified' },
}

export default function StatusBadge({ status }) {
  const { cls, label } = MAP[status] ?? { cls: 'badge-gray', label: status }
  return <span className={cls}>{label}</span>
}
