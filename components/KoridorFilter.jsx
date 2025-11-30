'use client'

export default function KoridorFilter({ koridor, activeKoridors, onToggle }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 mb-4">
      <h3 className="font-semibold text-gray-800 dark:text-white mb-3 flex items-center gap-2">
        <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
        </svg>
        Filter Koridor
      </h3>

      <div className="space-y-2">
        {koridor.map((k) => (
          <label 
            key={k.id}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors"
          >
            <input
              type="checkbox"
              checked={activeKoridors.includes(k.id)}
              onChange={() => onToggle(k.id)}
              className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <div 
              className="w-4 h-4 rounded-full flex-shrink-0"
              style={{ backgroundColor: k.warna }}
            ></div>
            <span className="text-sm text-gray-700 dark:text-gray-300 flex-1">
              {k.nama}
            </span>
          </label>
        ))}
      </div>

      <div className="flex gap-2 mt-3 pt-3 border-t border-gray-200 dark:border-gray-600">
        <button
          onClick={() => koridor.forEach(k => !activeKoridors.includes(k.id) && onToggle(k.id))}
          className="flex-1 text-xs py-1.5 px-3 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
        >
          Pilih Semua
        </button>
        <button
          onClick={() => koridor.forEach(k => activeKoridors.includes(k.id) && onToggle(k.id))}
          className="flex-1 text-xs py-1.5 px-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
        >
          Hapus Semua
        </button>
      </div>
    </div>
  )
}
