'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar'
import Sidebar from '@/components/Sidebar'
import RouteFinder from '@/components/RouteFinder'
import NearestHalte from '@/components/NearestHalte'
import KoridorFilter from '@/components/KoridorFilter'
import koridor from '@/data/koridor.json'
import halte from '@/data/halte.json'

// Import Map secara dynamic untuk menghindari SSR error dengan Leaflet
const Map = dynamic(() => import('@/components/Map'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-background dark:bg-gray-800">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-text-light dark:text-gray-300">Memuat peta...</p>
      </div>
    </div>
  ),
})

export default function Home() {
  const [selectedKoridor, setSelectedKoridor] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeKoridors, setActiveKoridors] = useState(koridor.map(k => k.id))
  const [activeTab, setActiveTab] = useState('koridor') // koridor, cari, terdekat, filter

  const handleKoridorSelect = (koridorId) => {
    if (koridorId === null) {
      setSelectedKoridor(null)
      setActiveKoridors(koridor.map(k => k.id))
    } else {
      setSelectedKoridor(koridorId)
      setActiveKoridors([koridorId])
    }
  }

  const handleFilterToggle = (koridorId) => {
    if (activeKoridors.includes(koridorId)) {
      setActiveKoridors(activeKoridors.filter(id => id !== koridorId))
    } else {
      setActiveKoridors([...activeKoridors, koridorId])
    }
    setSelectedKoridor(null)
  }

  // Filter halte berdasarkan koridor yang aktif
  const filteredHalte = halte.filter((h) => 
    h.koridorId.some(kId => activeKoridors.includes(kId))
  )

  // Filter koridor untuk polyline
  const filteredKoridor = koridor.filter((k) => activeKoridors.includes(k.id))

  return (
    <main className="h-screen flex flex-col bg-background dark:bg-gray-900">
      <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside
          className={`
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            fixed lg:relative lg:translate-x-0
            w-80 h-full bg-white dark:bg-gray-800 shadow-lg z-40
            transition-transform duration-300 ease-in-out
            flex flex-col overflow-hidden
          `}
        >
          {/* Tabs */}
          <div className="flex border-b border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setActiveTab('koridor')}
              className={`flex-1 py-3 text-xs font-medium transition-colors ${
                activeTab === 'koridor' 
                  ? 'text-primary border-b-2 border-primary bg-primary/10 dark:bg-primary/20' 
                  : 'text-text-light dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              🚌 Koridor
            </button>
            <button
              onClick={() => setActiveTab('cari')}
              className={`flex-1 py-3 text-xs font-medium transition-colors ${
                activeTab === 'cari' 
                  ? 'text-primary border-b-2 border-primary bg-primary/10 dark:bg-primary/20' 
                  : 'text-text-light dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              🔍 Cari Rute
            </button>
            <button
              onClick={() => setActiveTab('terdekat')}
              className={`flex-1 py-3 text-xs font-medium transition-colors ${
                activeTab === 'terdekat' 
                  ? 'text-primary border-b-2 border-primary bg-primary/10 dark:bg-primary/20' 
                  : 'text-text-light dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              📍 Terdekat
            </button>
            <button
              onClick={() => setActiveTab('filter')}
              className={`flex-1 py-3 text-xs font-medium transition-colors ${
                activeTab === 'filter' 
                  ? 'text-primary border-b-2 border-primary bg-primary/10 dark:bg-primary/20' 
                  : 'text-text-light dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              ⚙️ Filter
            </button>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-4">
            {activeTab === 'koridor' && (
              <Sidebar
                isOpen={true}
                koridor={koridor}
                selectedKoridor={selectedKoridor}
                onKoridorSelect={handleKoridorSelect}
                embedded={true}
              />
            )}
            {activeTab === 'cari' && (
              <RouteFinder />
            )}
            {activeTab === 'terdekat' && (
              <NearestHalte />
            )}
            {activeTab === 'filter' && (
              <KoridorFilter 
                koridor={koridor}
                activeKoridors={activeKoridors}
                onToggle={handleFilterToggle}
              />
            )}
          </div>
        </aside>

        {/* Map Container */}
        <div className="flex-1 relative">
          <Map
            halte={filteredHalte}
            koridor={filteredKoridor}
          />
          
          {/* Legend */}
          <div className="absolute bottom-4 right-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 z-[1000] max-h-60 overflow-y-auto">
            <h4 className="font-semibold text-sm mb-2 text-text dark:text-white">Legenda Koridor</h4>
            <div className="space-y-1">
              {filteredKoridor.map((k) => (
                <div key={k.id} className="flex items-center gap-2 text-xs text-text-light dark:text-gray-300">
                  <div
                    className="w-4 h-1 rounded"
                    style={{ backgroundColor: k.warna }}
                  ></div>
                  <span>{k.nama}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Sidebar Toggle */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden absolute top-4 left-4 z-[1000] bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg"
          >
            <svg className="w-5 h-5 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </main>
  )
}
