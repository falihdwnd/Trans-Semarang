'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import faqData from '@/data/faq.json'

export default function FAQPage() {
  const [activeId, setActiveId] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedKategori, setSelectedKategori] = useState('Semua')

  const kategoris = ['Semua', ...new Set(faqData.map(f => f.kategori))]

  const filteredFaq = faqData.filter(f => {
    const matchSearch = f.pertanyaan.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       f.jawaban.toLowerCase().includes(searchTerm.toLowerCase())
    const matchKategori = selectedKategori === 'Semua' || f.kategori === selectedKategori
    return matchSearch && matchKategori
  })

  return (
    <main className="min-h-screen bg-background dark:bg-gray-900">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-text dark:text-white mb-2">
            Pertanyaan Umum (FAQ)
          </h1>
          <p className="text-text-light dark:text-gray-400">
            Temukan jawaban untuk pertanyaan yang sering diajukan
          </p>
        </div>

        {/* Search & Filter */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Cari pertanyaan..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary outline-none bg-white dark:bg-gray-700 dark:text-white"
              />
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <div className="flex gap-2 flex-wrap">
              {kategoris.map(k => (
                <button
                  key={k}
                  onClick={() => setSelectedKategori(k)}
                  className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                    selectedKategori === k
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-text-light dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ List */}
        <div className="space-y-3">
          {filteredFaq.map(faq => (
            <div 
              key={faq.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden"
            >
              <button
                onClick={() => setActiveId(activeId === faq.id ? null : faq.id)}
                className="w-full text-left p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary/20 dark:bg-primary/30 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-primary dark:text-primary-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs text-primary dark:text-primary-light font-medium">{faq.kategori}</span>
                    <h3 className="font-medium text-text dark:text-white">{faq.pertanyaan}</h3>
                  </div>
                </div>
                <svg 
                  className={`w-5 h-5 text-gray-500 transition-transform ${activeId === faq.id ? 'rotate-180' : ''}`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {activeId === faq.id && (
                <div className="px-4 pb-4 border-t border-gray-100 dark:border-gray-700">
                  <div className="pt-4 pl-11 text-gray-600 dark:text-gray-300 whitespace-pre-line">
                    {faq.jawaban}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredFaq.length === 0 && (
          <div className="text-center py-12">
            <svg className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-gray-500 dark:text-gray-400">Tidak ada pertanyaan yang cocok</p>
          </div>
        )}

        {/* Contact Section */}
        <div className="mt-8 bg-gradient-to-r from-primary to-primary-dark rounded-xl p-6 text-white">
          <h2 className="text-xl font-bold mb-2">Masih punya pertanyaan?</h2>
          <p className="text-primary-light mb-4">Hubungi kami untuk bantuan lebih lanjut</p>
          <div className="flex flex-wrap gap-4">
            <a href="tel:0243547000" className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              (024) 3547-000
            </a>
            <a href="mailto:info@transsemarang.id" className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              info@transsemarang.id
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
