/**
 * Script untuk generate rute akurat menggunakan OSRM API
 * 
 * Cara pakai:
 * 1. Install node-fetch: npm install node-fetch
 * 2. Jalankan: node scripts/generate-routes.js
 * 3. Copy hasil dari console ke data/koridor.json
 */

const fs = require('fs');
const path = require('path');

// Definisi titik awal dan akhir setiap koridor (koordinat real)
const koridorEndpoints = [
  {
    id: 1,
    nama: "BRT Koridor 1",
    rute: "Terminal Mangkang - Terminal Penggaron",
    warna: "#e74c3c",
    jamOperasional: "05:30 - 21:00",
    interval: "10-15 menit",
    // Waypoints: Mangkang -> Siliwangi -> Tugu Muda -> Pemuda -> Penggaron
    waypoints: [
      [110.2923, -6.9719], // Terminal Mangkang
      [110.3505, -6.9763], // Jl. Siliwangi
      [110.3809, -6.9788], // Karangayu
      [110.4054, -6.9843], // Tugu Muda
      [110.4194, -6.9833], // Jl. Pemuda
      [110.4509, -6.9778], // Majapahit
      [110.4964, -6.9688], // Terminal Penggaron
    ]
  },
  {
    id: 2,
    nama: "BRT Koridor 2",
    rute: "Terminal Terboyo - Sisemut Ungaran",
    warna: "#3498db",
    jamOperasional: "05:30 - 21:00",
    interval: "10-15 menit",
    waypoints: [
      [110.4538, -6.9432], // Terminal Terboyo
      [110.4318, -6.9652], // Kaligawe
      [110.4218, -6.9848], // Simpang Lima
      [110.4083, -6.9932], // Pandanaran
      [110.3993, -7.0047], // Bergota
      [110.3793, -7.0222], // Gombel
      [110.3623, -7.0497], // Sisemut Ungaran
    ]
  },
  {
    id: 3,
    nama: "BRT Koridor 3",
    rute: "Pelabuhan Tanjung Emas - Balai Kota",
    warna: "#2ecc71",
    jamOperasional: "05:30 - 21:00",
    interval: "15-20 menit",
    waypoints: [
      [110.4082, -6.9385], // Pelabuhan
      [110.4117, -6.9505], // Ronggowarsito
      [110.4177, -6.9685], // Kota Lama
      [110.4177, -6.9845], // Balai Kota
    ]
  },
  {
    id: 4,
    nama: "BRT Koridor 4",
    rute: "Cangkiran - Bandara Ahmad Yani",
    warna: "#9b59b6",
    jamOperasional: "05:00 - 21:00",
    interval: "15-20 menit",
    waypoints: [
      [110.3128, -7.0705], // Cangkiran
      [110.3388, -7.0485], // Mijen
      [110.3668, -7.0270], // Ngaliyan
      [110.3938, -7.0045], // Krapyak
      [110.4153, -6.9805], // Tugu Muda
      [110.4538, -6.9385], // Bandara
    ]
  },
  {
    id: 5,
    nama: "BRT Koridor 5",
    rute: "Marina - Simpang Lima",
    warna: "#f39c12",
    jamOperasional: "06:00 - 20:00",
    interval: "15-20 menit",
    waypoints: [
      [110.3598, -6.9628], // Marina
      [110.3808, -6.9688], // Puri Anjasmoro
      [110.4018, -6.9793], // Tugu Muda
      [110.4218, -6.9848], // Simpang Lima
    ]
  },
  {
    id: 6,
    nama: "BRT Koridor 6",
    rute: "UNNES Sekaran - RS Elizabeth",
    warna: "#1abc9c",
    jamOperasional: "05:30 - 21:00",
    interval: "10-15 menit",
    waypoints: [
      [110.3878, -7.0548], // UNNES
      [110.4013, -7.0343], // Srondol
      [110.4088, -7.0218], // Jatingaleh
      [110.4193, -6.9993], // Kagok
      [110.4218, -6.9848], // Simpang Lima
      [110.4258, -6.9593], // RS Elizabeth
    ]
  },
  {
    id: 7,
    nama: "Feeder 1",
    rute: "Banyumanik - Stasiun Tawang",
    warna: "#e67e22",
    jamOperasional: "06:00 - 20:00",
    interval: "20-25 menit",
    waypoints: [
      [110.4138, -7.0478], // Banyumanik
      [110.4198, -7.0078], // Tembalang
      [110.4198, -6.9928], // Kagok
      [110.4188, -6.9778], // Simpang Lima
      [110.4158, -6.9553], // Tawang
    ]
  },
  {
    id: 8,
    nama: "Feeder 2",
    rute: "Mijen - Karangayu",
    warna: "#7f8c8d",
    jamOperasional: "06:00 - 19:00",
    interval: "20-30 menit",
    waypoints: [
      [110.3098, -7.0638], // Mijen
      [110.3458, -7.0398], // Jatisari
      [110.3728, -7.0198], // Ngaliyan
      [110.3933, -6.9878], // Karangayu
    ]
  }
];

async function getRouteFromOSRM(waypoints) {
  // Format: longitude,latitude;longitude,latitude;...
  const coordsString = waypoints.map(wp => `${wp[0]},${wp[1]}`).join(';');
  
  const url = `https://router.project-osrm.org/route/v1/driving/${coordsString}?overview=full&geometries=geojson`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.code === 'Ok' && data.routes && data.routes[0]) {
      // Konversi dari [lng, lat] ke [lat, lng] untuk Leaflet
      const coordinates = data.routes[0].geometry.coordinates.map(coord => [coord[1], coord[0]]);
      return coordinates;
    } else {
      console.error('OSRM Error:', data);
      return null;
    }
  } catch (error) {
    console.error('Fetch Error:', error);
    return null;
  }
}

async function generateAllRoutes() {
  console.log('🚌 Generating accurate routes from OSRM...\n');
  
  const result = [];
  
  for (const koridor of koridorEndpoints) {
    console.log(`📍 Processing ${koridor.nama}...`);
    
    const coordinates = await getRouteFromOSRM(koridor.waypoints);
    
    if (coordinates) {
      result.push({
        id: koridor.id,
        nama: koridor.nama,
        rute: koridor.rute,
        warna: koridor.warna,
        jamOperasional: koridor.jamOperasional,
        interval: koridor.interval,
        coordinates: coordinates
      });
      console.log(`   ✅ Got ${coordinates.length} points\n`);
    } else {
      console.log(`   ❌ Failed to get route\n`);
    }
    
    // Delay to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  
  // Write to file
  const outputPath = path.join(__dirname, '..', 'data', 'koridor.json');
  fs.writeFileSync(outputPath, JSON.stringify(result, null, 2));
  
  console.log('\n✅ Routes saved to data/koridor.json');
  console.log('🔄 Restart your dev server to see changes!');
}

generateAllRoutes();
