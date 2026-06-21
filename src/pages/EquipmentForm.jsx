import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { parseAdditionalInfo, serializeAdditionalInfo } from '../lib/additionalInfo'
import KeyValueRows from '../components/KeyValueRows'
import TabBar from '../components/TabBar'
import RecordTabContent from '../components/RecordTabContent'

const emptyForm = {
  name: '',
  brand: '',
  model: '',
  equipment_type: '',
  line: '',
  serial_no: '',
  location: '',
  status: 'active',
}

const DISABLED_TABS = ['Muayene', 'Bakım', 'Parçalar']

export default function EquipmentForm() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()

  const [form, setForm] = useState(emptyForm)
  const [infoRows, setInfoRows] = useState([])
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)
  const [activeTab, setActiveTab] = useState('Genel')

  useEffect(() => {
    if (!isEdit) return

    async function fetchEquipment() {
      const { data, error } = await supabase
        .from('equipment')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        setError(error.message)
      } else {
        setForm(data)
        setInfoRows(
          parseAdditionalInfo(data.additional_info).map((row) => ({
            id: crypto.randomUUID(),
            ...row,
          }))
        )
      }
      setLoading(false)
    }

    fetchEquipment()
  }, [id, isEdit])

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError(null)

    const payload = {
      name: form.name,
      brand: form.brand || null,
      model: form.model || null,
      equipment_type: form.equipment_type || null,
      line: form.line || null,
      serial_no: form.serial_no || null,
      location: form.location || null,
      status: form.status,
      additional_info: serializeAdditionalInfo(infoRows),
    }

    const { error } = isEdit
      ? await supabase.from('equipment').update(payload).eq('id', id)
      : await supabase.from('equipment').insert(payload)

    setSaving(false)

    if (error) {
      setError(error.message)
      return
    }

    navigate(isEdit ? `/equipment/${id}` : '/', { replace: true })
  }

  if (loading) {
    return <p className="p-6 text-sm text-slate-500">Yükleniyor...</p>
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-xl font-semibold text-slate-900">
          {isEdit ? 'Ekipman Düzenle' : 'Yeni Ekipman'}
        </h1>

        <TabBar
          activeTab={activeTab}
          onChange={setActiveTab}
          disabledTabs={isEdit ? [] : DISABLED_TABS}
        />

        {activeTab === 'Genel' && (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 rounded-xl bg-white p-6 shadow-sm"
          >
            <Field label="Ekipman Adı" required>
              <input
                required
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
                className="input"
              />
            </Field>

            <Field label="Marka">
              <input
                value={form.brand ?? ''}
                onChange={(e) => updateField('brand', e.target.value)}
                className="input"
              />
            </Field>

            <Field label="Model">
              <input
                value={form.model ?? ''}
                onChange={(e) => updateField('model', e.target.value)}
                className="input"
              />
            </Field>

            <Field label="Ekipman Türü">
              <input
                value={form.equipment_type ?? ''}
                onChange={(e) => updateField('equipment_type', e.target.value)}
                className="input"
              />
            </Field>

            <Field label="Hat">
              <input
                value={form.line ?? ''}
                onChange={(e) => updateField('line', e.target.value)}
                className="input"
              />
            </Field>

            <Field label="Seri No">
              <input
                value={form.serial_no ?? ''}
                onChange={(e) => updateField('serial_no', e.target.value)}
                className="input"
              />
            </Field>

            <Field label="Konum">
              <input
                value={form.location ?? ''}
                onChange={(e) => updateField('location', e.target.value)}
                className="input"
              />
            </Field>

            <Field label="Durum" required>
              <select
                value={form.status}
                onChange={(e) => updateField('status', e.target.value)}
                className="input"
              >
                <option value="active">Aktif</option>
                <option value="passive">Pasif</option>
              </select>
            </Field>

            <Field label="Ek Bilgiler">
              <KeyValueRows rows={infoRows} onChange={setInfoRows} />
            </Field>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="rounded-md px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
              >
                İptal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {saving ? 'Kaydediliyor...' : 'Kaydet'}
              </button>
            </div>
          </form>
        )}

        {activeTab !== 'Genel' && (
          <RecordTabContent tab={activeTab} equipmentId={isEdit ? id : null} />
        )}
      </div>
    </div>
  )
}

function Field({ label, required, children }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-sm font-medium text-slate-700">
        {label} {required && <span className="text-red-500">*</span>}
      </span>
      {children}
    </label>
  )
}
