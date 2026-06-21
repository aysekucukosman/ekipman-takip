import RecordSection from './RecordSection'
import { inspectionFields, maintenanceFields, partsFields } from '../lib/recordFields'

const TAB_CONFIG = {
  Muayene: { table: 'inspections', fields: inspectionFields, addLabel: 'Muayene Kaydı Ekle' },
  Bakım: { table: 'maintenance_records', fields: maintenanceFields, addLabel: 'Bakım Kaydı Ekle' },
  Parçalar: { table: 'parts_records', fields: partsFields, addLabel: 'Parça Kaydı Ekle' },
}

export default function RecordTabContent({ tab, equipmentId }) {
  const config = TAB_CONFIG[tab]
  if (!config) return null

  if (!equipmentId) {
    return (
      <p className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
        Önce ekipmanı kaydedin, sonra bu kayıtları ekleyebilirsiniz.
      </p>
    )
  }

  return (
    <RecordSection
      equipmentId={equipmentId}
      table={config.table}
      fields={config.fields}
      addLabel={config.addLabel}
    />
  )
}
