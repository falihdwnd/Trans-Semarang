'use client'

import Navbar from '@/components/Navbar'
import koridorData from '@/data/koridor.json'
import halteData from '@/data/halte.json'

export default function StatistikPage() {
  // Hitung statistik
  const totalKoridor = koridorData.length
  const totalHalte = halteData.length
  
  // Hitung total panjang rute (dalam km) - menggunakan Haversine formula
  const calculateRouteLength = (coordinates) => {
    let totalDistance = 0
    for (let i = 0; i < coordinates.length - 1; i++) {
      const [lat1, lon1] = coordinates[i]
      const [lat2, lon2] = coordinates[i + 1]
      
      const R = 6371 // Radius bumi dalam km
      const dLat = (lat2 - lat1) * Math.PI / 180
      const dLon = (lon2 - lon1) * Math.PI / 180
      const a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
        Math.sin(dLon/2) * Math.sin(dLon/2)
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
      totalDistance += R * c
    }
    return totalDistance
  }

  const koridorStats = koridorData.map(k => ({
    ...k,
    panjang: calculateRouteLength(k.coordinates),
    jumlahHalte: halteData.filter(h => h.koridorId.includes(k.id)).length
  }))

  const totalPanjangRute = koridorStats.reduce((sum, k) => sum + k.panjang, 0)
  const rataRataHaltePerKoridor = Math.round(totalHalte / totalKoridor)

  // Halte dengan koridor terbanyak
  const halteTransit = [...halteData].sort((a, b) => b.koridorId.length - a.koridorId.length).slice(0, 5)

  return (
    <main className="min-h-screen bg-background dark:bg-gray-900">
      <Navbar />
      
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-text dark:text-white mb-2">
            Statistik Trans Semarang
          </h1>
          <p className="text-text-light dark:text-gray-400">
            Data dan informasi menarik tentang layanan Trans Semarang
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-primary to-primary-dark rounded-xl p-5 text-white">
            <div className="text-3xl font-bold">{totalKoridor}</div>
            <div className="text-white/80 text-sm">Total Koridor</div>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-700 rounded-xl p-5 text-white">
            <div className="text-3xl font-bold">{totalHalte}</div>
            <div className="text-white/80 text-sm">Total Halte</div>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl p-5 text-white">
            <div className="text-3xl font-bold">{totalPanjangRute.toFixed(1)} km</div>
            <div className="text-white/80 text-sm">Total Panjang Rute</div>
          </div>
          <div className="bg-gradient-to-br from-secondary to-secondary-dark rounded-xl p-5 text-white">
            <div className="text-3xl font-bold">{rataRataHaltePerKoridor}</div>
            <div className="text-white/80 text-sm">Rata-rata Halte/Koridor</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Panjang Rute per Koridor */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-lg font-semibold text-text dark:text-white mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Panjang Rute per Koridor
            </h2>
            <div className="space-y-3">
              {koridorStats.map(k => (
                <div key={k.id}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: k.warna }}
                      ></div>
                      <span className="text-sm text-gray-700 dark:text-gray-300">{k.nama}</span>
                    </div>
                    <span className="text-sm font-medium text-gray-800 dark:text-white">
                      {k.panjang.toFixed(1)} km
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all"
                      style={{ 
                        backgroundColor: k.warna,
                        width: `${(k.panjang / Math.max(...koridorStats.map(x => x.panjang))) * 100}%`
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Jumlah Halte per Koridor */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-lg font-semibold text-text dark:text-white mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              Jumlah Halte per Koridor
            </h2>
            <div className="space-y-3">
              {koridorStats.map(k => (
                <div key={k.id}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: k.warna }}
                      ></div>
                      <span className="text-sm text-gray-700 dark:text-gray-300">{k.nama}</span>
                    </div>
                    <span className="text-sm font-medium text-gray-800 dark:text-white">
                      {k.jumlahHalte} halte
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all"
                      style={{ 
                        backgroundColor: k.warna,
                        width: `${(k.jumlahHalte / Math.max(...koridorStats.map(x => x.jumlahHalte))) * 100}%`
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Halte Transit Utama */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-lg font-semibold text-text dark:text-white mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
              Halte Transit Utama
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              Halte dengan koridor terbanyak yang melewati
            </p>
            <div className="space-y-3">
              {halteTransit.map((h, idx) => (
                <div 
                  key={h.id}
                  className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                    idx === 0 ? 'bg-yellow-500' : idx === 1 ? 'bg-gray-400' : idx === 2 ? 'bg-amber-700' : 'bg-gray-500'
                  }`}>
                    {idx + 1}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-text dark:text-white">{h.nama}</div>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {h.koridorNama.map((k, i) => (
                        <span key={i} className="text-xs bg-primary/20 dark:bg-primary/30 text-primary dark:text-primary-light px-1.5 py-0.5 rounded">
                          {k}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-gray-800 dark:text-white">{h.koridorId.length}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">koridor</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Info Layanan */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Info Layanan
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-medium text-gray-800 dark:text-white">Jam Operasional</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">05.30 - 21.00 WIB</div>
                </div>
              </div>
              
              <div className="flex items-center gap-4 p-3 bg-green-50 dark:bg-green-900/30 rounded-lg">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="font-medium text-gray-800 dark:text-white">Tarif</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Rp 3.500 (umum)</div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-3 bg-orange-50 dark:bg-orange-900/30 rounded-lg">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <div className="font-medium text-gray-800 dark:text-white">Interval Kedatangan</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">10-15 menit</div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-3 bg-purple-50 dark:bg-purple-900/30 rounded-lg">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M4 16c0 .88.39 1.67 1 2.22V20c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h8v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1.78c.61-.55 1-1.34 1-2.22V6c0-3.5-3.58-4-8-4s-8 .5-8 4v10z"/>
                  </svg>
                </div>
                <div>
                  <div className="font-medium text-gray-800 dark:text-white">Estimasi Armada</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">~100 unit bus</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
