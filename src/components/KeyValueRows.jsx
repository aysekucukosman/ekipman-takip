export default function KeyValueRows({ rows, onChange }) {
  function updateRow(id, field, value) {
    onChange(rows.map((row) => (row.id === id ? { ...row, [field]: value } : row)))
  }

  function addRow() {
    onChange([...rows, { id: crypto.randomUUID(), label: '', value: '' }])
  }

  function removeRow(id) {
    onChange(rows.filter((row) => row.id !== id))
  }

  return (
    <div className="flex flex-col gap-2">
      {rows.map((row) => (
        <div key={row.id} className="flex items-center gap-2">
          <input
            placeholder="Etiket"
            value={row.label}
            onChange={(e) => updateRow(row.id, 'label', e.target.value)}
            className="input"
          />
          <input
            placeholder="Değer"
            value={row.value}
            onChange={(e) => updateRow(row.id, 'value', e.target.value)}
            className="input"
          />
          <button
            type="button"
            onClick={() => removeRow(row.id)}
            aria-label="Satırı sil"
            className="shrink-0 rounded-md px-2 py-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
          >
            ✕
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={addRow}
        className="self-start rounded-md px-3 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50"
      >
        + Satır Ekle
      </button>
    </div>
  )
}
