import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import EquipmentCard from '../components/EquipmentCard'
import UpcomingMaintenance from '../components/UpcomingMaintenance'

export default function Dashboard() {
  const [equipment, setEquipment] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchEquipment() {
      setLoading(true)
      const { data, error } = await supabase
        .from('equipment')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        setError(error.message)
      } else {
        setEquipment(data ?? [])
      }
      setLoading(false)
    }

    fetchEquipment()
  }, [])

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return equipment

    return equipment.filter(
      (item) =>
        item.name?.toLowerCase().includes(term) ||
        item.serial_no?.toLowerCase().includes(term) ||
        item.location?.toLowerCase().includes(term)
    )
  }, [equipment, search])

  const counts = useMemo(
    () => ({
      total: equipment.length,
      active: equipment.filter((e) => e.status === 'active').length,
      passive: equipment.filter((e) => e.status === 'passive').length,
    }),
    [equipment]
  )

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-slate-900">Ekipmanlar</h1>
          <Link
            to="/equipment/new"
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            + Ekipman Ekle
          </Link>
        </div>

        <input
          type="search"
          placeholder="Ad, seri no veya konuma göre ara..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="mb-6 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />

        <div className="mb-6 grid grid-cols-3 gap-4">
          <SummaryCard label="Toplam" value={counts.total} />
          <SummaryCard label="Aktif" value={counts.active} />
          <SummaryCard label="Pasif" value={counts.passive} />
        </div>

        {error && (
          <p className="mb-4 rounded-md bg-red-50 px-4 py-2 text-sm text-red-600">
            {error}
          </p>
        )}

        <UpcomingMaintenance />

        {loading ? (
          <p className="text-sm text-slate-500">Yükleniyor...</p>
        ) : filtered.length === 0 ? (
          <p className="text-sm text-slate-500">Henüz ekipman eklenmemiş.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {filtered.map((item) => (
              <EquipmentCard key={item.id} equipment={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function SummaryCard({ label, value }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 text-center shadow-sm">
      <p className="text-2xl font-semibold text-slate-900">{value}</p>
      <p className="text-sm text-slate-500">{label}</p>
    </div>
  )
}
