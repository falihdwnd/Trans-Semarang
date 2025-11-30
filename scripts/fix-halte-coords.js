const fs = require('fs');
const path = require('path');

// Baca data koridor yang sudah ada
const koridorPath = path.join(__dirname, '../data/koridor.json');
const koridor = JSON.parse(fs.readFileSync(koridorPath, 'utf8'));

// Fungsi untuk mencari titik terdekat dari koordinat kasar
function findNearestPoint(targetLat, targetLng, koridorIds) {
  let nearest = null;
  let minDistance = Infinity;
  
  koridorIds.forEach(id => {
    const k = koridor.find(k => k.id === id);
    if (!k) return;
    
    k.coordinates.forEach(coord => {
      const lat = coord[0];
      const lng = coord[1];
      const distance = Math.sqrt(
        Math.pow(lat - targetLat, 2) + Math.pow(lng - targetLng, 2)
      );
      
      if (distance < minDistance) {
        minDistance = distance;
        nearest = { lat, lng };
      }
    });
  });
  
  return nearest;
}

// Data halte dengan koordinat kasar - akan diperbaiki
const halteData = [
  // KORIDOR 1: Terminal Mangkang - Terminal Penggaron (Barat ke Timur)
  {
    nama: "Terminal Mangkang",
    targetLat: -6.972, targetLng: 110.292,
    koridorId: [1],
    alamat: "Terminal Mangkang, Tugu, Semarang Barat",
    fasilitas: ["Shelter", "Kursi Tunggu", "Toilet", "Mushola"]
  },
  {
    nama: "Halte Tambak Aji",
    targetLat: -6.973, targetLng: 110.335,
    koridorId: [1],
    alamat: "Jl. Siliwangi, Tambak Aji",
    fasilitas: ["Shelter", "Kursi Tunggu"]
  },
  {
    nama: "Halte Karangayu",
    targetLat: -6.975, targetLng: 110.382,
    koridorId: [1],
    alamat: "Jl. Siliwangi, Karangayu",
    fasilitas: ["Shelter", "Kursi Tunggu"]
  },
  {
    nama: "Halte Tugu Muda",
    targetLat: -6.984, targetLng: 110.408,
    koridorId: [1, 2, 4, 5],
    alamat: "Jl. Imam Bonjol, Tugu Muda",
    fasilitas: ["Shelter", "Kursi Tunggu", "CCTV"]
  },
  {
    nama: "Halte Pandanaran",
    targetLat: -6.985, targetLng: 110.415,
    koridorId: [1, 2],
    alamat: "Jl. Pandanaran",
    fasilitas: ["Shelter", "Kursi Tunggu"]
  },
  {
    nama: "Halte Simpang Lima",
    targetLat: -6.985, targetLng: 110.420,
    koridorId: [1, 2, 5, 6, 7],
    alamat: "Simpang Lima, Semarang",
    fasilitas: ["Shelter", "Kursi Tunggu", "CCTV", "Toilet"]
  },
  {
    nama: "Halte Dr. Cipto",
    targetLat: -6.980, targetLng: 110.435,
    koridorId: [1],
    alamat: "Jl. Dr. Cipto",
    fasilitas: ["Shelter", "Kursi Tunggu"]
  },
  {
    nama: "Halte Majapahit",
    targetLat: -6.978, targetLng: 110.455,
    koridorId: [1],
    alamat: "Jl. Majapahit",
    fasilitas: ["Shelter", "Kursi Tunggu"]
  },
  {
    nama: "Terminal Penggaron",
    targetLat: -6.975, targetLng: 110.492,
    koridorId: [1],
    alamat: "Terminal Penggaron, Pedurungan",
    fasilitas: ["Shelter", "Kursi Tunggu", "Toilet", "Mushola"]
  },
  
  // KORIDOR 2: Terminal Terboyo - Sisemut Ungaran (Utara ke Selatan)
  {
    nama: "Terminal Terboyo",
    targetLat: -6.944, targetLng: 110.454,
    koridorId: [2],
    alamat: "Terminal Terboyo, Genuk",
    fasilitas: ["Shelter", "Kursi Tunggu", "Toilet", "Mushola"]
  },
  {
    nama: "Halte Kaligawe",
    targetLat: -6.955, targetLng: 110.442,
    koridorId: [2],
    alamat: "Jl. Kaligawe, Genuk",
    fasilitas: ["Shelter", "Kursi Tunggu"]
  },
  {
    nama: "Halte Johar",
    targetLat: -6.970, targetLng: 110.423,
    koridorId: [2],
    alamat: "Pasar Johar, Semarang Tengah",
    fasilitas: ["Shelter", "Kursi Tunggu"]
  },
  {
    nama: "Halte Bergota",
    targetLat: -7.003, targetLng: 110.401,
    koridorId: [2],
    alamat: "Jl. Sultan Agung, Bergota",
    fasilitas: ["Shelter", "Kursi Tunggu"]
  },
  {
    nama: "Halte Banyumanik",
    targetLat: -7.045, targetLng: 110.416,
    koridorId: [2, 6],
    alamat: "Jl. Setiabudi, Banyumanik",
    fasilitas: ["Shelter", "Kursi Tunggu"]
  },
  {
    nama: "Halte Sisemut",
    targetLat: -7.080, targetLng: 110.403,
    koridorId: [2],
    alamat: "Sisemut, Ungaran",
    fasilitas: ["Shelter", "Kursi Tunggu", "Toilet"]
  },
  
  // KORIDOR 3: Pelabuhan Tanjung Emas - Elizabeth (Utara ke Selatan)
  {
    nama: "Halte Pelabuhan Tanjung Emas",
    targetLat: -6.940, targetLng: 110.407,
    koridorId: [3],
    alamat: "Pelabuhan Tanjung Emas",
    fasilitas: ["Shelter", "Kursi Tunggu"]
  },
  {
    nama: "Halte Kota Lama",
    targetLat: -6.968, targetLng: 110.428,
    koridorId: [3],
    alamat: "Kawasan Kota Lama",
    fasilitas: ["Shelter", "Kursi Tunggu", "CCTV"]
  },
  {
    nama: "Halte Pemuda",
    targetLat: -6.982, targetLng: 110.415,
    koridorId: [3, 5],
    alamat: "Jl. Pemuda",
    fasilitas: ["Shelter", "Kursi Tunggu"]
  },
  {
    nama: "Halte Balai Kota",
    targetLat: -6.982, targetLng: 110.420,
    koridorId: [3],
    alamat: "Depan Balai Kota Semarang",
    fasilitas: ["Shelter", "Kursi Tunggu", "CCTV"]
  },
  {
    nama: "RS Elizabeth",
    targetLat: -6.995, targetLng: 110.414,
    koridorId: [3],
    alamat: "Jl. Kawi, RS Elizabeth",
    fasilitas: ["Shelter", "Kursi Tunggu"]
  },
  
  // KORIDOR 4: Cangkiran - Bandara Ahmad Yani
  {
    nama: "Halte Cangkiran",
    targetLat: -7.072, targetLng: 110.327,
    koridorId: [4],
    alamat: "Cangkiran, Mijen",
    fasilitas: ["Shelter", "Kursi Tunggu"]
  },
  {
    nama: "Halte Jrakah",
    targetLat: -7.028, targetLng: 110.345,
    koridorId: [4],
    alamat: "Jl. Jrakah",
    fasilitas: ["Shelter", "Kursi Tunggu"]
  },
  {
    nama: "Halte Ngaliyan",
    targetLat: -7.013, targetLng: 110.355,
    koridorId: [4],
    alamat: "Jl. Prof. Hamka, Ngaliyan",
    fasilitas: ["Shelter", "Kursi Tunggu"]
  },
  {
    nama: "Bandara Ahmad Yani",
    targetLat: -6.974, targetLng: 110.376,
    koridorId: [4],
    alamat: "Bandara Internasional Ahmad Yani",
    fasilitas: ["Shelter", "Kursi Tunggu", "CCTV"]
  },
  
  // KORIDOR 5: Marina - UNDIP Tembalang
  {
    nama: "Halte Marina",
    targetLat: -6.962, targetLng: 110.362,
    koridorId: [5],
    alamat: "Pantai Marina",
    fasilitas: ["Shelter", "Kursi Tunggu"]
  },
  {
    nama: "Halte Puri Anjasmoro",
    targetLat: -6.967, targetLng: 110.381,
    koridorId: [5],
    alamat: "Puri Anjasmoro",
    fasilitas: ["Shelter", "Kursi Tunggu"]
  },
  {
    nama: "Halte Tembalang",
    targetLat: -7.045, targetLng: 110.435,
    koridorId: [5],
    alamat: "Tembalang",
    fasilitas: ["Shelter", "Kursi Tunggu"]
  },
  {
    nama: "UNDIP Tembalang",
    targetLat: -7.052, targetLng: 110.440,
    koridorId: [5],
    alamat: "Kampus UNDIP Tembalang",
    fasilitas: ["Shelter", "Kursi Tunggu"]
  },
  
  // KORIDOR 6: UNNES - Simpang Lima
  {
    nama: "UNNES Sekaran",
    targetLat: -7.055, targetLng: 110.385,
    koridorId: [6],
    alamat: "Kampus UNNES Sekaran",
    fasilitas: ["Shelter", "Kursi Tunggu"]
  },
  {
    nama: "Halte Jatingaleh",
    targetLat: -7.018, targetLng: 110.408,
    koridorId: [6],
    alamat: "Jl. Setiabudi, Jatingaleh",
    fasilitas: ["Shelter", "Kursi Tunggu"]
  },
  {
    nama: "Halte Kagok",
    targetLat: -7.000, targetLng: 110.420,
    koridorId: [6],
    alamat: "Kagok, Candisari",
    fasilitas: ["Shelter", "Kursi Tunggu"]
  },
  
  // KORIDOR 7: Stasiun Tawang - Terminal Cangkiran
  {
    nama: "Stasiun Tawang",
    targetLat: -6.964, targetLng: 110.428,
    koridorId: [7],
    alamat: "Stasiun Semarang Tawang",
    fasilitas: ["Shelter", "Kursi Tunggu", "Toilet", "CCTV"]
  },
  {
    nama: "Halte Poncol",
    targetLat: -6.968, targetLng: 110.417,
    koridorId: [7],
    alamat: "Stasiun Poncol",
    fasilitas: ["Shelter", "Kursi Tunggu"]
  },
  
  // KORIDOR 8: Mangkang - Mijen  
  {
    nama: "Halte Mijen",
    targetLat: -7.065, targetLng: 110.311,
    koridorId: [8],
    alamat: "Jl. Raya Mijen",
    fasilitas: ["Shelter", "Kursi Tunggu"]
  },
  {
    nama: "Halte Kedungpane",
    targetLat: -7.030, targetLng: 110.310,
    koridorId: [8],
    alamat: "Kedungpane, Mijen",
    fasilitas: ["Shelter", "Kursi Tunggu"]
  }
];

// Generate halte dengan koordinat yang sudah diperbaiki
const halteFixed = halteData.map((h, index) => {
  // Cari titik terdekat di rute koridor
  const nearestPoint = findNearestPoint(h.targetLat, h.targetLng, h.koridorId);
  
  // Kalau ketemu, pakai koordinat dari rute. Kalau tidak, pakai koordinat target
  const finalLat = nearestPoint ? nearestPoint.lat : h.targetLat;
  const finalLng = nearestPoint ? nearestPoint.lng : h.targetLng;
  
  console.log(`${h.nama}: [${finalLat.toFixed(6)}, ${finalLng.toFixed(6)}]`);
  
  return {
    id: index + 1,
    nama: h.nama,
    lat: finalLat,
    lng: finalLng,
    alamat: h.alamat,
    koridorId: h.koridorId,
    koridorNama: h.koridorId.map(id => {
      if (id <= 6) return `BRT Koridor ${id}`;
      if (id === 7) return "Feeder 1";
      return "Feeder 2";
    }),
    fasilitas: h.fasilitas
  };
});

// Simpan ke file
const outputPath = path.join(__dirname, '../data/halte.json');
fs.writeFileSync(outputPath, JSON.stringify(halteFixed, null, 2));

console.log(`\n✅ Berhasil membuat ${halteFixed.length} halte dengan koordinat yang tepat di jalur rute!`);
