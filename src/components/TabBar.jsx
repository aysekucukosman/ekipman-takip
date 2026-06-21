const TABS = ['Genel', 'Muayene', 'Bakım', 'Parçalar']

export default function TabBar({ activeTab, onChange, disabledTabs = [] }) {
  return (
    <div className="mb-6 flex gap-2 border-b border-slate-200">
      {TABS.map((tab) => {
        const isActive = activeTab === tab
        const isDisabled = disabledTabs.includes(tab)

        return (
          <button
            key={tab}
            onClick={() => onChange(tab)}
            className={`px-4 py-2 text-sm font-medium ${
              isActive
                ? 'border-b-2 border-blue-600 text-blue-600'
                : isDisabled
                  ? 'text-slate-300'
                  : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {tab}
          </button>
        )
      })}
    </div>
  )
}
