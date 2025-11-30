'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import beritaData from '@/data/berita.json'

export default function BeritaPage() {
  const [selectedKategori, setSelectedKategori] = useState('semua')

  const kategoris = [
    { id: 'semua', label: 'Semua', icon: '📰' },
    { id: 'jadwal', label: 'Jadwal', icon: '🕐' },
    { id: 'pengalihan', label: 'Pengalihan', icon: '🚧' },
    { id: 'info', label: 'Info', icon: 'ℹ️' },
    { id: 'event', label: 'Event', icon: '🎉' },
    { id: 'maintenance', label: 'Maintenance', icon: '🔧' }
  ]

  const filteredBerita = selectedKategori === 'semua' 
    ? beritaData 
    : beritaData.filter(b => b.kategori === selectedKategori)

  const formatDate = (dateStr) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  const getKategoriColor = (kategori) => {
    const colors = {
      jadwal: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
      pengalihan: 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300',
      info: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
      event: 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300',
      maintenance: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
    }
    return colors[kategori] || colors.info
  }

  return (
    <main className="min-h-screen bg-background dark:bg-gray-900">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-text dark:text-white mb-2">
            Berita & Pengumuman
          </h1>
          <p className="text-text-light dark:text-gray-400">
            Informasi terbaru seputar Trans Semarang
          </p>
        </div>

        {/* Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
          {kategoris.map(k => (
            <button
              key={k.id}
              onClick={() => setSelectedKategori(k.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
                selectedKategori === k.id
                  ? 'bg-primary text-white'
                  : 'bg-white dark:bg-gray-800 text-text-light dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 shadow'
              }`}
            >
              <span>{k.icon}</span>
              {k.label}
            </button>
          ))}
        </div>

        {/* Berita Penting */}
        {selectedKategori === 'semua' && beritaData.some(b => b.penting) && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-3 flex items-center gap-2">
              <span className="text-red-500">🔴</span> Pengumuman Penting
            </h2>
            <div className="space-y-3">
              {beritaData.filter(b => b.penting).map(berita => (
                <div 
                  key={berita.id}
                  className="bg-secondary/10 dark:bg-secondary/20 border border-secondary/30 dark:border-secondary/50 rounded-xl p-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-secondary-dark dark:text-secondary-light">{berita.judul}</h3>
                      <p className="text-sm text-secondary dark:text-secondary-light mt-1">{berita.konten}</p>
                      <p className="text-xs text-secondary/70 dark:text-secondary-light/70 mt-2">{formatDate(berita.tanggal)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Semua Berita */}
        <div className="space-y-4">
          {filteredBerita.map(berita => (
            <div 
              key={berita.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-5 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${getKategoriColor(berita.kategori)}`}>
                      {berita.kategori.charAt(0).toUpperCase() + berita.kategori.slice(1)}
                    </span>
                    {berita.penting && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300">
                        Penting
                      </span>
                    )}
                  </div>
                  <h3 className="font-semibold text-text dark:text-white text-lg mb-2">
                    {berita.judul}
                  </h3>
                  <p className="text-text-light dark:text-gray-300 text-sm">
                    {berita.konten}
                  </p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-3">
                    {formatDate(berita.tanggal)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredBerita.length === 0 && (
          <div className="text-center py-12">
            <svg className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
            <p className="text-gray-500 dark:text-gray-400">Belum ada berita untuk kategori ini</p>
          </div>
        )}
      </div>
    </main>
  )
}
