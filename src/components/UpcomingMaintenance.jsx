import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'

const UPCOMING_WINDOW_DAYS = 30

function toDateStr(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function parseDateOnly(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number)
  return new Date(y, m - 1, d)
}

function daysFromToday(dateStr) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return Math.round((parseDateOnly(dateStr) - today) / (1000 * 60 * 60 * 24))
}

export default function UpcomingMaintenance() {
  const [items, setItems] = useState(null) // null = henüz yüklenmedi

  useEffect(() => {
    let ignore = false

    async function fetchItems() {
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      const future = new Date(today)
      future.setDate(future.getDate() + UPCOMING_WINDOW_DAYS)
      const futureStr = toDateStr(future)

      const [inspectionsRes, partsRes] = await Promise.all([
        supabase
          .from('inspections')
          .select('id, next_inspection_date, equipment(id, name)')
          .not('next_inspection_date', 'is', null)
          .lte('next_inspection_date', futureStr),
        supabase
          .from('parts_records')
          .select('id, next_change_date, equipment(id, name)')
          .not('next_change_date', 'is', null)
          .lte('next_change_date', futureStr),
      ])

      const inspectionItems = (inspectionsRes.data ?? []).map((row) => ({
        id: `inspection-${row.id}`,
        equipmentId: row.equipment?.id,
        equipmentName: row.equipment?.name,
        type: 'Muayene',
        date: row.next_inspection_date,
      }))

      const partItems = (partsRes.data ?? []).map((row) => ({
        id: `part-${row.id}`,
        equipmentId: row.equipment?.id,
        equipmentName: row.equipment?.name,
        type: 'Parça Değişimi',
        date: row.next_change_date,
      }))

      const combined = [...inspectionItems, ...partItems]
        .filter((item) => item.equipmentId)
        .sort((a, b) => a.date.localeCompare(b.date))

      if (!ignore) setItems(combined)
    }

    fetchItems()

    return () => {
      ignore = true
    }
  }, [])

  if (items === null) return null

  return (
    <div className="mb-6">
      <h2 className="mb-3 text-sm font-semibold text-slate-700">
        Yaklaşan Bakım/Muayene
      </h2>

      {items.length === 0 ? (
        <p className="text-sm text-slate-500">Yaklaşan bakım/muayene yok.</p>
      ) : (
        <div className="flex flex-col gap-2">
          {items.map((item) => (
            <UpcomingRow key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  )
}

function UpcomingRow({ item }) {
  const daysDiff = daysFromToday(item.date)
  const isOverdue = daysDiff < 0

  return (
    <Link
      to={`/equipment/${item.equipmentId}`}
      className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-3 text-sm shadow-sm transition hover:border-blue-300 hover:shadow-md"
    >
      <div>
        <p className="font-medium text-slate-900">{item.equipmentName}</p>
        <p className="text-slate-500">
          {item.type} · {parseDateOnly(item.date).toLocaleDateString('tr-TR')} ·{' '}
          {isOverdue
            ? `${Math.abs(daysDiff)} gün geçti`
            : daysDiff === 0
              ? 'Bugün'
              : `${daysDiff} gün kaldı`}
        </p>
      </div>
      <span
        className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
          isOverdue ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
        }`}
      >
        {isOverdue ? 'Gecikmiş' : 'Yaklaşıyor'}
      </span>
    </Link>
  )
}
