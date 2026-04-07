const FILTERS = ['All', 'Active', 'Completed']

export default function TodoFilter({ current, onChange, counts }) {
  return (
    <div className="flex items-center gap-1 px-4 py-2">
      {FILTERS.map((filter) => (
        <button
          key={filter}
          onClick={() => onChange(filter)}
          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
            current === filter
              ? 'bg-blue-50 text-blue-600'
              : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
          }`}
        >
          {filter}
          {counts[filter] > 0 && (
            <span className={`ml-1.5 text-xs ${current === filter ? 'text-blue-400' : 'text-gray-400'}`}>
              {counts[filter]}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}
