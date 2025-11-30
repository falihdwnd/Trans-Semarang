'use client'

import { useState, useEffect } from 'react'

export default function ETADisplay({ selectedHalte, selectedKoridor }) {
  const [eta, setEta] = useState(null)
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    // Update waktu setiap detik
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (selectedHalte && selectedKoridor) {
      // Simulasi ETA (dalam implementasi nyata, ini dari API/realtime data)
      const baseInterval = selectedKoridor.interval || '10-15 menit'
      const minInterval = parseInt(baseInterval.split('-')[0]) || 10
      const maxInterval = parseInt(baseInterval.split('-')[1]) || 15
      
      // Generate ETA acak untuk simulasi
      const nextBus = Math.floor(Math.random() * (maxInterval - 2)) + 2
      const secondBus = nextBus + Math.floor(Math.random() * (maxInterval - minInterval + 1)) + minInterval
      
      setEta({
        halte: selectedHalte,
        koridor: selectedKoridor,
        buses: [
          { id: 1, minutes: nextBus, status: nextBus <= 3 ? 'arriving' : 'onway' },
          { id: 2, minutes: secondBus, status: 'onway' }
        ]
      })
    }
  }, [selectedHalte, selectedKoridor])

  if (!eta) return null

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-gray-800 dark:text-white flex items-center gap-2">
          <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Estimasi Kedatangan
        </h3>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {currentTime.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>

      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 mb-3">
        <div className="flex items-center gap-2 mb-1">
          <div 
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: eta.koridor.warna }}
          ></div>
          <span className="text-sm font-medium text-gray-800 dark:text-white">
            {eta.koridor.nama}
          </span>
        </div>
        <div className="text-xs text-gray-500 dark:text-gray-400">
          {eta.halte.nama}
        </div>
      </div>

      <div className="space-y-2">
        {eta.buses.map((bus, idx) => (
          <div 
            key={bus.id}
            className={`flex items-center justify-between p-3 rounded-lg ${
              bus.status === 'arriving' 
                ? 'bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800' 
                : 'bg-gray-50 dark:bg-gray-700'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                bus.status === 'arriving' ? 'bg-green-500' : 'bg-blue-500'
              } text-white`}>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4 16c0 .88.39 1.67 1 2.22V20c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h8v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1.78c.61-.55 1-1.34 1-2.22V6c0-3.5-3.58-4-8-4s-8 .5-8 4v10z"/>
                </svg>
              </div>
              <div>
                <div className={`text-sm font-medium ${
                  bus.status === 'arriving' 
                    ? 'text-green-700 dark:text-green-400' 
                    : 'text-gray-700 dark:text-gray-300'
                }`}>
                  Bus {idx + 1}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  {bus.status === 'arriving' ? 'Segera tiba' : 'Dalam perjalanan'}
                </div>
              </div>
            </div>
            <div className={`text-right ${
              bus.status === 'arriving' 
                ? 'text-green-600 dark:text-green-400' 
                : 'text-gray-600 dark:text-gray-300'
            }`}>
              <div className="text-lg font-bold">{bus.minutes}</div>
              <div className="text-xs">menit</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 text-center text-xs text-gray-400 dark:text-gray-500">
        * Estimasi berdasarkan jadwal rata-rata
      </div>
    </div>
  )
}
