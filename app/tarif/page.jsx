import Link from 'next/link'
import Navbar from '@/components/Navbar'
import tarif from '@/data/tarif.json'

export const metadata = {
  title: 'Tarif - Trans Semarang',
  description: 'Informasi tarif dan harga tiket Trans Semarang',
}

export default function TarifPage() {
  return (
    <main className="min-h-screen bg-background dark:bg-gray-900">
      <Navbar />
      
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/" 
            className="text-primary dark:text-primary-light hover:text-primary-dark dark:hover:text-blue-300 flex items-center gap-2 mb-4"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Kembali ke Peta
          </Link>
          <h1 className="text-3xl font-bold text-text dark:text-white">Tarif Trans Semarang</h1>
          <p className="text-text-light dark:text-gray-300 mt-2">Informasi harga tiket untuk berbagai kategori penumpang</p>
        </div>

        {/* Tarif Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {tarif.map((item) => (
            <div 
              key={item.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className={`p-4 ${item.bgColor}`}>
                <div className="text-4xl mb-2">{item.icon}</div>
                <h3 className="text-xl font-bold text-white">{item.kategori}</h3>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div className="text-center p-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
                    <p className="text-xs text-gray-500 dark:text-gray-400">Tunai</p>
                    <p className="text-lg font-bold text-gray-800 dark:text-white">
                      Rp {item.tarifTunai.toLocaleString('id-ID')}
                    </p>
                  </div>
                  <div className="text-center p-2 bg-green-50 dark:bg-green-900/30 rounded-lg">
                    <p className="text-xs text-green-600 dark:text-green-400">Non-Tunai</p>
                    <p className="text-lg font-bold text-green-600 dark:text-green-400">
                      Rp {item.tarifNonTunai.toLocaleString('id-ID')}
                    </p>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{item.keterangan}</p>
                {item.syarat && (
                  <div className="mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/30 rounded-lg">
                    <p className="text-xs text-yellow-800 dark:text-yellow-300">
                      <span className="font-semibold">⚠️ Syarat:</span> {item.syarat}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Info Tambahan */}
        <div className="bg-blue-50 dark:bg-blue-900/30 rounded-xl p-6 mb-6">
          <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-300 mb-3">💡 Informasi Penting</h3>
          <ul className="space-y-2 text-blue-700 dark:text-blue-300">
            <li className="flex items-start gap-2">
              <span>•</span>
              <span>Tarif berlaku untuk satu kali perjalanan dalam satu koridor</span>
            </li>
            <li className="flex items-start gap-2">
              <span>•</span>
              <span>Pembayaran Non-Tunai bisa menggunakan e-money, e-wallet, atau kartu trans semarang</span>
            </li>
            <li className="flex items-start gap-2">
              <span>•</span>
              <span>Pelajar/Mahasiswa wajib menunjukkan Kartu Pelajar/KTM dan berseragam</span>
            </li>
            <li className="flex items-start gap-2">
              <span>•</span>
              <span>Tarif dapat berubah sewaktu-waktu sesuai kebijakan pemerintah</span>
            </li>
          </ul>
        </div>

        {/* Catatan Khusus */}
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-yellow-800 dark:text-yellow-300 mb-3">📝 Catatan</h3>
          <ul className="space-y-2 text-yellow-700 dark:text-yellow-300 text-sm">
            <li className="flex items-start gap-2">
              <span>*</span>
              <span>Harga Non-Tunai Umum Rp 3.500 merupakan tarif saat menggunakan kartu elektronik</span>
            </li>
            <li className="flex items-start gap-2">
              <span>*</span>
              <span>Anak-anak dengan tinggi badan &gt;80cm atau usia &gt;5 tahun dikenakan tarif penuh</span>
            </li>
            <li className="flex items-start gap-2">
              <span>*</span>
              <span>Lansia masuk kategori umum kecuali memiliki kartu khusus veteran/member tertentu</span>
            </li>
          </ul>
        </div>
      </div>
    </main>
  )
}
