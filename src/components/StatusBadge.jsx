export default function StatusBadge({ status }) {
  const isActive = status === 'active'

  return (
    <span
      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
        isActive
          ? 'bg-green-100 text-green-700'
          : 'bg-slate-200 text-slate-600'
      }`}
    >
      {isActive ? 'Aktif' : 'Pasif'}
    </span>
  )
}
