import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function RecordSection({ equipmentId, table, fields, addLabel }) {
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(initialForm(fields))
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    async function fetchRecords() {
      setLoading(true)
      const { data, error } = await supabase
        .from(table)
        .select('*')
        .eq('equipment_id', equipmentId)
        .order('created_at', { ascending: false })

      if (error) {
        setError(error.message)
      } else {
        setRecords(data ?? [])
      }
      setLoading(false)
    }

    fetchRecords()
  }, [equipmentId, table, reloadKey])

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError(null)

    const payload = { ...form, equipment_id: equipmentId }
    const { error } = await supabase.from(table).insert(payload)

    setSaving(false)

    if (error) {
      setError(error.message)
      return
    }

    setForm(initialForm(fields))
    setShowForm(false)
    setReloadKey((key) => key + 1)
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-medium text-slate-700">
          {records.length} kayıt
        </h2>
        <button
          onClick={() => setShowForm((prev) => !prev)}
          className="rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          {showForm ? 'Vazgeç' : addLabel}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-6 flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4"
        >
          {fields.map((field) => (
            <label key={field.name} className="flex flex-col gap-1">
              <span className="text-sm font-medium text-slate-700">
                {field.label} {field.required && <span className="text-red-500">*</span>}
              </span>
              {field.type === 'textarea' ? (
                <textarea
                  rows={2}
                  required={field.required}
                  value={form[field.name] ?? ''}
                  onChange={(e) => updateField(field.name, e.target.value)}
                  className="input"
                />
              ) : (
                <input
                  type={field.type}
                  required={field.required}
                  value={form[field.name] ?? ''}
                  onChange={(e) => updateField(field.name, e.target.value)}
                  onClick={
                    field.type === 'date'
                      ? (e) => e.currentTarget.showPicker?.()
                      : undefined
                  }
                  className="input"
                />
              )}
            </label>
          ))}

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={saving}
            className="self-end rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {saving ? 'Kaydediliyor...' : 'Kaydet'}
          </button>
        </form>
      )}

      {loading ? (
        <p className="text-sm text-slate-500">Yükleniyor...</p>
      ) : records.length === 0 ? (
        <p className="text-sm text-slate-500">Henüz kayıt yok.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {records.map((record) => (
            <div
              key={record.id}
              className="rounded-lg border border-slate-200 bg-white p-4 text-sm"
            >
              {fields.map((field) => (
                <p key={field.name}>
                  <span className="font-medium text-slate-700">
                    {field.label}:
                  </span>{' '}
                  <span className="text-slate-600">
                    {record[field.name] ?? '-'}
                  </span>
                </p>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function initialForm(fields) {
  return fields.reduce((acc, field) => {
    acc[field.name] = field.type === 'date' && field.defaultToday
      ? new Date().toISOString().slice(0, 10)
      : ''
    return acc
  }, {})
}
