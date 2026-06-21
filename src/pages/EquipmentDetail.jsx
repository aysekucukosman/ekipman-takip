import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { parseAdditionalInfo } from '../lib/additionalInfo'
import StatusBadge from '../components/StatusBadge'
import TabBar from '../components/TabBar'
import RecordTabContent from '../components/RecordTabContent'

export default function EquipmentDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [equipment, setEquipment] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeTab, setActiveTab] = useState('Genel')

  useEffect(() => {
    async function fetchEquipment() {
      setLoading(true)
      const { data, error } = await supabase
        .from('equipment')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        setError(error.message)
      } else {
        setEquipment(data)
      }
      setLoading(false)
    }

    fetchEquipment()
  }, [id])

  async function handleDelete() {
    if (!window.confirm('Bu ekipmanı silmek istediğinize emin misiniz?')) return

    const { error } = await supabase.from('equipment').delete().eq('id', id)

    if (error) {
      setError(error.message)
      return
    }

    navigate('/', { replace: true })
  }

  if (loading) {
    return <p className="p-6 text-sm text-slate-500">Yükleniyor...</p>
  }

  if (error || !equipment) {
    return (
      <p className="p-6 text-sm text-red-600">{error ?? 'Ekipman bulunamadı.'}</p>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6">
      <div className="mx-auto max-w-3xl">
        <Link to="/" className="mb-4 inline-block text-sm text-blue-600 hover:underline">
          ← Ekipmanlar
        </Link>

        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-slate-900">{equipment.name}</h1>
            <p className="text-sm text-slate-500">Seri No: {equipment.serial_no || '-'}</p>
          </div>
          <StatusBadge status={equipment.status} />
        </div>

        <TabBar activeTab={activeTab} onChange={setActiveTab} />

        {activeTab === 'Genel' && (
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <Info label="Marka" value={equipment.brand || '-'} />
              <Info label="Model" value={equipment.model || '-'} />
              <Info label="Ekipman Türü" value={equipment.equipment_type || '-'} />
              <Info label="Hat" value={equipment.line || '-'} />
              <Info label="Konum" value={equipment.location || '-'} />
              <Info label="Durum" value={equipment.status === 'active' ? 'Aktif' : 'Pasif'} />
            </dl>

            <div className="mt-4">
              <p className="mb-2 text-sm text-slate-500">Ek Bilgiler</p>
              <AdditionalInfoList text={equipment.additional_info} />
            </div>

            <div className="mt-6 flex gap-3">
              <Link
                to={`/equipment/${id}/edit`}
                className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Düzenle
              </Link>
              <button
                onClick={handleDelete}
                className="rounded-md bg-red-50 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
              >
                Sil
              </button>
            </div>
          </div>
        )}

        {activeTab !== 'Genel' && <RecordTabContent tab={activeTab} equipmentId={id} />}
      </div>
    </div>
  )
}

function Info({ label, value, full }) {
  return (
    <div className={full ? 'col-span-2' : ''}>
      <dt className="text-slate-500">{label}</dt>
      <dd className="font-medium text-slate-900">{value}</dd>
    </div>
  )
}

function AdditionalInfoList({ text }) {
  const rows = parseAdditionalInfo(text)

  if (rows.length === 0) {
    return <p className="text-sm text-slate-900">-</p>
  }

  return (
    <dl className="flex flex-col gap-1 text-sm">
      {rows.map((row, index) => (
        <div key={index} className="flex gap-2">
          <dt className="font-medium text-slate-500">{row.label}:</dt>
          <dd className="text-slate-900">{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}
