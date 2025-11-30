'use client'

import { useState } from 'react'
import halteData from '@/data/halte.json'
import koridorData from '@/data/koridor.json'

export default function RouteFinder({ onRouteFound }) {
  const [dari, setDari] = useState('')
  const [ke, setKe] = useState('')
  const [result, setResult] = useState(null)
  const [showDariDropdown, setShowDariDropdown] = useState(false)
  const [showKeDropdown, setShowKeDropdown] = useState(false)

  const filteredDari = halteData.filter(h => 
    h.nama.toLowerCase().includes(dari.toLowerCase())
  )
  const filteredKe = halteData.filter(h => 
    h.nama.toLowerCase().includes(ke.toLowerCase())
  )

  // Algoritma pencarian rute sederhana
  const findRoute = () => {
    const halteAsal = halteData.find(h => h.nama.toLowerCase() === dari.toLowerCase())
    const halteTujuan = halteData.find(h => h.nama.toLowerCase() === ke.toLowerCase())

    if (!halteAsal || !halteTujuan) {
      setResult({ error: 'Halte tidak ditemukan. Pilih dari daftar yang tersedia.' })
      return
    }

    if (halteAsal.id === halteTujuan.id) {
      setResult({ error: 'Halte asal dan tujuan sama!' })
      return
    }

    // Cek apakah ada koridor langsung
    const koridorLangsung = halteAsal.koridorId.find(kId => 
      halteTujuan.koridorId.includes(kId)
    )

    if (koridorLangsung) {
      const koridor = koridorData.find(k => k.id === koridorLangsung)
      setResult({
        type: 'langsung',
        steps: [
          {
            action: 'naik',
            koridor: koridor,
            dari: halteAsal,
            ke: halteTujuan,
            estimasi: Math.floor(Math.random() * 20) + 10 // Simulasi waktu
          }
        ],
        totalWaktu: Math.floor(Math.random() * 20) + 10,
        totalTransit: 0
      })
    } else {
      // Cari jalur dengan transit
      let foundRoute = null

      for (const koridorAsal of halteAsal.koridorId) {
        for (const koridorTujuan of halteTujuan.koridorId) {
          // Cari halte transit yang menghubungkan kedua koridor
          const halteTransit = halteData.find(h => 
            h.koridorId.includes(koridorAsal) && 
            h.koridorId.includes(koridorTujuan) &&
            h.id !== halteAsal.id &&
            h.id !== halteTujuan.id
          )

          if (halteTransit) {
            const koridor1 = koridorData.find(k => k.id === koridorAsal)
            const koridor2 = koridorData.find(k => k.id === koridorTujuan)
            
            const waktu1 = Math.floor(Math.random() * 15) + 5
            const waktu2 = Math.floor(Math.random() * 15) + 5

            foundRoute = {
              type: 'transit',
              steps: [
                {
                  action: 'naik',
                  koridor: koridor1,
                  dari: halteAsal,
                  ke: halteTransit,
                  estimasi: waktu1
                },
                {
                  action: 'transit',
                  halte: halteTransit
                },
                {
                  action: 'naik',
                  koridor: koridor2,
                  dari: halteTransit,
                  ke: halteTujuan,
                  estimasi: waktu2
                }
              ],
              totalWaktu: waktu1 + waktu2 + 5, // +5 menit untuk transit
              totalTransit: 1
            }
            break
          }
        }
        if (foundRoute) break
      }

      if (foundRoute) {
        setResult(foundRoute)
      } else {
        setResult({ 
          error: 'Maaf, tidak ditemukan rute langsung atau dengan 1x transit. Rute mungkin memerlukan transit lebih dari 1 kali.' 
        })
      }
    }

    if (onRouteFound) {
      onRouteFound(result)
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 mb-4">
      <h3 className="font-semibold text-gray-800 dark:text-white mb-3 flex items-center gap-2">
        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
        Cari Rute
      </h3>

      <div className="space-y-3">
        {/* Input Dari */}
        <div className="relative">
          <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">Dari</label>
          <div className="relative">
            <input
              type="text"
              value={dari}
              onChange={(e) => setDari(e.target.value)}
              onFocus={() => setShowDariDropdown(true)}
              onBlur={() => setTimeout(() => setShowDariDropdown(false), 200)}
              placeholder="Pilih halte asal..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm bg-white dark:bg-gray-700 dark:text-white"
            />
            <div className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 bg-green-500 rounded-full"></div>
          </div>
          {showDariDropdown && dari && filteredDari.length > 0 && (
            <div className="absolute z-50 w-full mt-1 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg max-h-40 overflow-y-auto">
              {filteredDari.slice(0, 5).map(h => (
                <button
                  key={h.id}
                  onClick={() => { setDari(h.nama); setShowDariDropdown(false) }}
                  className="w-full text-left px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 text-sm dark:text-white"
                >
                  {h.nama}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Input Ke */}
        <div className="relative">
          <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">Ke</label>
          <div className="relative">
            <input
              type="text"
              value={ke}
              onChange={(e) => setKe(e.target.value)}
              onFocus={() => setShowKeDropdown(true)}
              onBlur={() => setTimeout(() => setShowKeDropdown(false), 200)}
              placeholder="Pilih halte tujuan..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm bg-white dark:bg-gray-700 dark:text-white"
            />
            <div className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 bg-red-500 rounded-full"></div>
          </div>
          {showKeDropdown && ke && filteredKe.length > 0 && (
            <div className="absolute z-50 w-full mt-1 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg max-h-40 overflow-y-auto">
              {filteredKe.slice(0, 5).map(h => (
                <button
                  key={h.id}
                  onClick={() => { setKe(h.nama); setShowKeDropdown(false) }}
                  className="w-full text-left px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 text-sm dark:text-white"
                >
                  {h.nama}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Tombol Cari */}
        <button
          onClick={findRoute}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          Cari Rute
        </button>
      </div>

      {/* Hasil Pencarian */}
      {result && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
          {result.error ? (
            <div className="bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 p-3 rounded-lg text-sm">
              {result.error}
            </div>
          ) : (
            <div className="space-y-3">
              {/* Summary */}
              <div className="flex items-center justify-between bg-blue-50 dark:bg-blue-900/30 p-3 rounded-lg">
                <div className="text-sm">
                  <span className="text-blue-800 dark:text-blue-300 font-medium">
                    {result.type === 'langsung' ? '🚌 Rute Langsung' : '🔄 Dengan Transit'}
                  </span>
                </div>
                <div className="text-right text-sm">
                  <div className="text-blue-800 dark:text-blue-300 font-bold">~{result.totalWaktu} menit</div>
                  {result.totalTransit > 0 && (
                    <div className="text-xs text-blue-600 dark:text-blue-400">{result.totalTransit}x transit</div>
                  )}
                </div>
              </div>

              {/* Steps */}
              <div className="space-y-2">
                {result.steps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    {step.action === 'naik' ? (
                      <>
                        <div 
                          className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                          style={{ backgroundColor: step.koridor.warna }}
                        >
                          {step.koridor.id}
                        </div>
                        <div className="flex-1 text-sm">
                          <div className="font-medium text-gray-800 dark:text-white">
                            Naik {step.koridor.nama}
                          </div>
                          <div className="text-gray-500 dark:text-gray-400 text-xs">
                            {step.dari.nama} → {step.ke.nama}
                          </div>
                          <div className="text-gray-400 dark:text-gray-500 text-xs">
                            ~{step.estimasi} menit
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="w-6 h-6 rounded-full bg-yellow-500 flex items-center justify-center text-white flex-shrink-0">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                          </svg>
                        </div>
                        <div className="flex-1 text-sm">
                          <div className="font-medium text-yellow-600 dark:text-yellow-400">
                            Transit di {step.halte.nama}
                          </div>
                          <div className="text-gray-400 dark:text-gray-500 text-xs">
                            Pindah koridor
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
