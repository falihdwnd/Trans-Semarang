'use client'

import { useState } from 'react'

export default function Sidebar({ isOpen, koridor, selectedKoridor, onKoridorSelect, embedded = false }) {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredKoridor = koridor.filter(
    (k) =>
      k.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      k.rute.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Jika embedded, tampilkan konten saja tanpa wrapper aside
  if (embedded) {
    return (
      <div className="flex flex-col h-full">
        {/* Search */}
        <div className="mb-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Cari koridor atau rute..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm bg-white dark:bg-gray-700 dark:text-white"
            />
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>

        {/* Show All Button */}
        <button
          onClick={() => onKoridorSelect(null)}
          className={`
            w-full py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 mb-4
            ${
              selectedKoridor === null
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }
          `}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
          </svg>
          Tampilkan Semua
        </button>

        {/* Koridor List */}
        <div className="space-y-2">
          {filteredKoridor.map((k) => (
            <button
              key={k.id}
              onClick={() => onKoridorSelect(k.id)}
              className={`
                w-full text-left p-3 rounded-lg transition-all
                ${
                  selectedKoridor === k.id
                    ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/30'
                    : 'hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-600'
                }
              `}
            >
              <div className="flex items-start gap-3">
                <div
                  className="w-4 h-4 rounded-full mt-0.5 flex-shrink-0"
                  style={{ backgroundColor: k.warna }}
                ></div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-800 dark:text-white text-sm">{k.nama}</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">{k.rute}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-1.5 py-0.5 rounded">
                      {k.jamOperasional}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}

          {filteredKoridor.length === 0 && (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              <p className="text-sm">Koridor tidak ditemukan</p>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <aside
      className={`
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        fixed lg:relative lg:translate-x-0
        w-80 h-full bg-white dark:bg-gray-800 shadow-lg z-40
        transition-transform duration-300 ease-in-out
        flex flex-col
      `}
    >
      {/* Header */}
      <div className="p-4 border-b">
        <h2 className="font-semibold text-gray-800 mb-3">Pilih Koridor</h2>
        
        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder="Cari koridor atau rute..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
          />
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      {/* Show All Button */}
      <div className="p-4 border-b">
        <button
          onClick={() => onKoridorSelect(null)}
          className={`
            w-full py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2
            ${
              selectedKoridor === null
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }
          `}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 10h16M4 14h16M4 18h16"
            />
          </svg>
          Tampilkan Semua Koridor
        </button>
      </div>

      {/* Koridor List */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-2">
          {filteredKoridor.map((k) => (
            <button
              key={k.id}
              onClick={() => onKoridorSelect(k.id)}
              className={`
                w-full text-left p-3 rounded-lg transition-all
                ${
                  selectedKoridor === k.id
                    ? 'ring-2 ring-blue-500 bg-blue-50'
                    : 'hover:bg-gray-50 border border-gray-200'
                }
              `}
            >
              <div className="flex items-start gap-3">
                <div
                  className="w-4 h-4 rounded-full mt-0.5 flex-shrink-0"
                  style={{ backgroundColor: k.warna }}
                ></div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-800 text-sm">{k.nama}</h3>
                  <p className="text-xs text-gray-500 truncate mt-0.5">{k.rute}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded">
                      {k.jamOperasional}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}

          {filteredKoridor.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <svg
                className="w-12 h-12 mx-auto mb-2 text-gray-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <p className="text-sm">Koridor tidak ditemukan</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t bg-gray-50">
        <p className="text-xs text-gray-500 text-center">
          Total {koridor.length} koridor tersedia
        </p>
      </div>
    </aside>
  )
}
