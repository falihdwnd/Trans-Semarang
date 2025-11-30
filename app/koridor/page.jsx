import Link from 'next/link'
import Navbar from '@/components/Navbar'
import koridor from '@/data/koridor.json'
import halte from '@/data/halte.json'

export const metadata = {
  title: 'Daftar Koridor - Trans Semarang',
  description: 'Informasi lengkap koridor dan rute Trans Semarang',
}

export default function KoridorPage() {
  return (
    <main className="min-h-screen bg-background dark:bg-gray-900">
      <Navbar />
      
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/" 
            className="text-primary dark:text-primary-light hover:text-primary-dark flex items-center gap-2 mb-4"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Kembali ke Peta
          </Link>
          <h1 className="text-3xl font-bold text-text dark:text-white">Daftar Koridor</h1>
          <p className="text-text-light dark:text-gray-300 mt-2">Informasi lengkap seluruh koridor Trans Semarang</p>
        </div>

        {/* Koridor Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {koridor.map((k) => {
            const halteKoridor = halte.filter(h => h.koridorId.includes(k.id))
            
            return (
              <div 
                key={k.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                {/* Header Card */}
                <div 
                  className="p-4 text-white"
                  style={{ backgroundColor: k.warna }}
                >
                  <h3 className="text-xl font-bold">{k.nama}</h3>
                  <p className="text-sm opacity-90 mt-1">{k.rute}</p>
                </div>
                
                {/* Content */}
                <div className="p-4">
                  {/* Info Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                      <p className="text-xs text-text-light dark:text-gray-400 mb-1">Jam Operasional</p>
                      <p className="font-semibold text-text dark:text-white">{k.jamOperasional}</p>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                      <p className="text-xs text-text-light dark:text-gray-400 mb-1">Interval</p>
                      <p className="font-semibold text-text dark:text-white">{k.interval}</p>
                    </div>
                  </div>

                  {/* Halte List */}
                  <div>
                    <p className="text-sm font-medium text-text-light dark:text-gray-300 mb-2">
                      Halte ({halteKoridor.length} pemberhentian)
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {halteKoridor.slice(0, 5).map((h) => (
                        <span 
                          key={h.id}
                          className="text-xs bg-primary/20 text-primary dark:bg-primary/30 dark:text-primary-light px-2 py-1 rounded"
                        >
                          {h.nama}
                        </span>
                      ))}
                      {halteKoridor.length > 5 && (
                        <span className="text-xs bg-gray-100 dark:bg-gray-700 text-text-light dark:text-gray-400 px-2 py-1 rounded">
                          +{halteKoridor.length - 5} lainnya
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action */}
                  <Link 
                    href={`/?koridor=${k.id}`}
                    className="mt-4 w-full bg-primary hover:bg-primary-dark text-white py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                    Lihat di Peta
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </main>
  )
}
