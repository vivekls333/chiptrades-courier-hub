export default function TabBar({ tabs, active, onChange }) {
  return (
    <div className="flex gap-1 mb-5 bg-gray-100 rounded-lg p-1 flex-wrap">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`px-3.5 py-2 border-none rounded-lg cursor-pointer text-xs transition-all ${
            active === tab.id
              ? "bg-white text-gray-900 font-semibold shadow-sm"
              : "bg-transparent text-gray-500 font-normal hover:text-gray-700"
          }`}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span className="text-gray-400 ml-1">{tab.count}</span>
          )}
        </button>
      ))}
    </div>
  );
}
