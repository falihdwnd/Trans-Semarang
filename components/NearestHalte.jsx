'use client'

import { useState, useEffect } from 'react'
import halteData from '@/data/halte.json'

export default function NearestHalte({ onHalteSelect }) {
  const [location, setLocation] = useState(null)
  const [nearestHaltes, setNearestHaltes] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Hitung jarak menggunakan Haversine formula
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371 // Radius bumi dalam km
    const dLat = (lat2 - lat1) * Math.PI / 180
    const dLon = (lon2 - lon1) * Math.PI / 180
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
    return R * c
  }

  const findNearestHaltes = () => {
    setLoading(true)
    setError(null)

    if (!navigator.geolocation) {
      setError('Browser tidak mendukung Geolocation')
      setLoading(false)
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userLat = position.coords.latitude
        const userLng = position.coords.longitude
        setLocation({ lat: userLat, lng: userLng })

        // Hitung jarak ke semua halte
        const haltesWithDistance = halteData.map(h => ({
          ...h,
          distance: calculateDistance(userLat, userLng, h.lat, h.lng)
        }))

        // Sort berdasarkan jarak dan ambil 5 terdekat
        haltesWithDistance.sort((a, b) => a.distance - b.distance)
        setNearestHaltes(haltesWithDistance.slice(0, 5))
        setLoading(false)
      },
      (err) => {
        switch(err.code) {
          case err.PERMISSION_DENIED:
            setError('Izin lokasi ditolak. Aktifkan GPS dan izinkan akses lokasi.')
            break
          case err.POSITION_UNAVAILABLE:
            setError('Lokasi tidak tersedia.')
            break
          case err.TIMEOUT:
            setError('Waktu permintaan lokasi habis.')
            break
          default:
            setError('Terjadi kesalahan saat mengambil lokasi.')
        }
        setLoading(false)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    )
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 mb-4">
      <h3 className="font-semibold text-gray-800 dark:text-white mb-3 flex items-center gap-2">
        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        Halte Terdekat
      </h3>

      <button
        onClick={findNearestHaltes}
        disabled={loading}
        className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 mb-3"
      >
        {loading ? (
          <>
            <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
            Mencari lokasi...
          </>
        ) : (
          <>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Cari Halte Terdekat
          </>
        )}
      </button>

      {error && (
        <div className="bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 p-3 rounded-lg text-sm mb-3">
          {error}
        </div>
      )}

      {nearestHaltes.length > 0 && (
        <div className="space-y-2">
          {nearestHaltes.map((h, idx) => (
            <button
              key={h.id}
              onClick={() => onHalteSelect && onHalteSelect(h)}
              className="w-full text-left p-3 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-lg transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  idx === 0 ? 'bg-green-500 text-white' : 'bg-gray-300 dark:bg-gray-500 text-gray-700 dark:text-white'
                }`}>
                  {idx + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-800 dark:text-white text-sm truncate">
                    {h.nama}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {h.distance < 1 
                      ? `${Math.round(h.distance * 1000)} meter` 
                      : `${h.distance.toFixed(1)} km`
                    }
                  </div>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {h.koridorNama.slice(0, 2).map((k, i) => (
                      <span key={i} className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-1.5 py-0.5 rounded">
                        {k}
                      </span>
                    ))}
                    {h.koridorNama.length > 2 && (
                      <span className="text-xs text-gray-400">+{h.koridorNama.length - 2}</span>
                    )}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
