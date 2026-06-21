import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'

export default function EquipmentCard({ equipment }) {
  return (
    <Link
      to={`/equipment/${equipment.id}`}
      className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:border-blue-300 hover:shadow-md"
    >
      <div>
        <p className="font-medium text-slate-900">{equipment.name}</p>
        <p className="text-sm text-slate-500">Seri No: {equipment.serial_no || '-'}</p>
      </div>
      <StatusBadge status={equipment.status} />
    </Link>
  )
}
