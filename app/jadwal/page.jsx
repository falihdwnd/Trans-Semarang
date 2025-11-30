import Link from 'next/link'
import Navbar from '@/components/Navbar'
import koridor from '@/data/koridor.json'

export const metadata = {
  title: 'Jadwal - Trans Semarang',
  description: 'Informasi jadwal operasional Trans Semarang',
}

export default function JadwalPage() {
  return (
    <main className="min-h-screen bg-background dark:bg-gray-900">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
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
          <h1 className="text-3xl font-bold text-text dark:text-white">Jadwal Operasional</h1>
          <p className="text-text-light dark:text-gray-300 mt-2">Jam operasional dan interval keberangkatan Trans Semarang</p>
        </div>

        {/* Jadwal Table */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="px-4 py-3 text-left">Koridor</th>
                  <th className="px-4 py-3 text-left">Rute</th>
                  <th className="px-4 py-3 text-center">Jam Operasional</th>
                  <th className="px-4 py-3 text-center">Interval</th>
                </tr>
              </thead>
              <tbody>
                {koridor.map((k, index) => (
                  <tr 
                    key={k.id}
                    className={`border-b dark:border-gray-600 ${index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-700/50' : 'bg-white dark:bg-gray-800'} hover:bg-primary/10 dark:hover:bg-gray-600 transition-colors`}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: k.warna }}
                        ></div>
                        <span className="font-medium text-text dark:text-white">{k.nama}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-text-light dark:text-gray-200">{k.rute}</td>
                    <td className="px-4 py-3 text-center">
                      <span className="bg-green-100 dark:bg-green-800/50 text-green-800 dark:text-green-200 px-2 py-1 rounded text-sm font-medium">
                        {k.jamOperasional}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-text dark:text-gray-200">{k.interval}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-green-800 dark:text-green-300 mb-3">🕐 Hari Kerja (Senin - Jumat)</h3>
            <ul className="space-y-2 text-green-700 dark:text-green-400">
              <li>• Jam sibuk pagi: 06:00 - 08:00</li>
              <li>• Jam sibuk sore: 16:00 - 18:00</li>
              <li>• Interval bus lebih rapat saat jam sibuk</li>
            </ul>
          </div>
          
          <div className="bg-secondary/10 dark:bg-secondary/20 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-secondary-dark dark:text-secondary-light mb-3">📅 Akhir Pekan & Libur</h3>
            <ul className="space-y-2 text-secondary dark:text-secondary-light">
              <li>• Jadwal operasional tetap sama</li>
              <li>• Interval bus mungkin lebih lama</li>
              <li>• Jumlah armada dikurangi</li>
            </ul>
          </div>
        </div>

        {/* Tips */}
        <div className="mt-8 bg-primary/10 dark:bg-primary/20 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-primary-dark dark:text-primary-light mb-3">💡 Tips Menggunakan Trans Semarang</h3>
          <ul className="space-y-2 text-primary dark:text-primary-light">
            <li className="flex items-start gap-2">
              <span>•</span>
              <span>Datang ke halte 5-10 menit sebelum estimasi kedatangan bus</span>
            </li>
            <li className="flex items-start gap-2">
              <span>•</span>
              <span>Siapkan uang pas atau kartu elektronik untuk mempercepat pembayaran</span>
            </li>
            <li className="flex items-start gap-2">
              <span>•</span>
              <span>Perhatikan papan informasi digital di halte untuk jadwal real-time</span>
            </li>
          </ul>
        </div>
      </div>
    </main>
  )
}
