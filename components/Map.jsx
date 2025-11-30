'use client'

import { useState, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet'
import { Icon } from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Custom icon untuk marker halte
const halteIcon = new Icon({
  iconUrl: 'data:image/svg+xml;base64,' + btoa(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#2563eb" width="32" height="32">
      <circle cx="12" cy="12" r="10" fill="#2563eb"/>
      <circle cx="12" cy="12" r="6" fill="white"/>
      <circle cx="12" cy="12" r="3" fill="#2563eb"/>
    </svg>
  `),
  iconSize: [32, 32],
  iconAnchor: [16, 16],
  popupAnchor: [0, -16],
})

const favoriteIcon = new Icon({
  iconUrl: 'data:image/svg+xml;base64,' + btoa(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#f59e0b" width="32" height="32">
      <circle cx="12" cy="12" r="10" fill="#f59e0b"/>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="white" transform="translate(4, 4) scale(0.7)"/>
    </svg>
  `),
  iconSize: [32, 32],
  iconAnchor: [16, 16],
  popupAnchor: [0, -16],
})

// Komponen untuk handle favorites
function HalteMarker({ halte, favorites, onToggleFavorite }) {
  const isFavorite = favorites.includes(halte.id)
  
  return (
    <Marker 
      key={halte.id} 
      position={[halte.lat, halte.lng]} 
      icon={isFavorite ? favoriteIcon : halteIcon}
    >
      <Popup>
        <div className="min-w-[220px]">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-bold text-gray-800">{halte.nama}</h3>
            <button
              onClick={() => onToggleFavorite(halte.id)}
              className={`p-1 rounded transition-colors ${
                isFavorite 
                  ? 'text-yellow-500 hover:text-yellow-600' 
                  : 'text-gray-400 hover:text-yellow-500'
              }`}
            >
              <svg className="w-5 h-5" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            </button>
          </div>
          <p className="text-xs text-gray-500 mb-2">{halte.alamat}</p>
          
          <div className="border-t pt-2 mt-2">
            <p className="text-xs font-medium text-gray-700 mb-1">Koridor yang melewati:</p>
            <div className="flex flex-wrap gap-1">
              {halte.koridorNama.map((nama, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded"
                >
                  {nama}
                </span>
              ))}
            </div>
          </div>

          {halte.fasilitas && halte.fasilitas.length > 0 && (
            <div className="border-t pt-2 mt-2">
              <p className="text-xs font-medium text-gray-700 mb-1">Fasilitas:</p>
              <div className="flex flex-wrap gap-1">
                {halte.fasilitas.map((f, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </Popup>
    </Marker>
  )
}

export default function Map({ halte, koridor }) {
  // Pusat kota Semarang
  const centerPosition = [-6.9666, 110.4196]
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    const saved = localStorage.getItem('favoriteHalte')
    if (saved) {
      setFavorites(JSON.parse(saved))
    }
  }, [])

  const toggleFavorite = (halteId) => {
    const newFavorites = favorites.includes(halteId)
      ? favorites.filter(id => id !== halteId)
      : [...favorites, halteId]
    setFavorites(newFavorites)
    localStorage.setItem('favoriteHalte', JSON.stringify(newFavorites))
  }

  return (
    <MapContainer
      center={centerPosition}
      zoom={13}
      className="w-full h-full"
      scrollWheelZoom={true}
    >
      {/* Tile Layer - Peta dasar dari OpenStreetMap */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Polyline untuk setiap koridor */}
      {koridor.map((k) => (
        <Polyline
          key={k.id}
          positions={k.coordinates}
          pathOptions={{
            color: k.warna,
            weight: 5,
            opacity: 0.8,
          }}
        >
          <Popup>
            <div className="min-w-[200px]">
              <div
                className="px-3 py-2 -mx-3 -mt-3 mb-2 rounded-t"
                style={{ backgroundColor: k.warna }}
              >
                <h3 className="font-bold text-white">{k.nama}</h3>
              </div>
              <p className="text-sm text-gray-600 mb-2">{k.rute}</p>
              <div className="flex items-center gap-2 text-xs">
                <span className="bg-green-100 text-green-700 px-2 py-1 rounded">
                  {k.jamOperasional}
                </span>
                <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded">
                  {k.interval}
                </span>
              </div>
            </div>
          </Popup>
        </Polyline>
      ))}

      {/* Marker untuk setiap halte */}
      {halte.map((h) => (
        <HalteMarker 
          key={h.id}
          halte={h}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
        />
      ))}
    </MapContainer>
  )
}
