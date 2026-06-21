export const inspectionFields = [
  { name: 'inspection_type', label: 'Muayene Türü', type: 'text' },
  { name: 'company', label: 'Firma', type: 'text' },
  { name: 'result', label: 'Sonuç', type: 'text' },
  { name: 'notes', label: 'Notlar', type: 'textarea' },
  { name: 'inspection_date', label: 'Muayene Tarihi', type: 'date', defaultToday: true },
  { name: 'next_inspection_date', label: 'Sonraki Muayene', type: 'date' },
]

export const maintenanceFields = [
  { name: 'work_done', label: 'Yapılan İş', type: 'text' },
  { name: 'technician', label: 'Teknisyen', type: 'text' },
  { name: 'cost', label: 'Maliyet (₺)', type: 'number' },
  { name: 'notes', label: 'Notlar', type: 'textarea' },
  { name: 'maintenance_date', label: 'Bakım Tarihi', type: 'date', defaultToday: true },
]

export const partsFields = [
  { name: 'part_name', label: 'Parça Adı', type: 'text', required: true },
  { name: 'supplier', label: 'Tedarikçi', type: 'text' },
  { name: 'notes', label: 'Notlar', type: 'textarea' },
  { name: 'change_date', label: 'Değişim Tarihi', type: 'date' },
  { name: 'next_change_date', label: 'Sonraki Değişim', type: 'date' },
]
