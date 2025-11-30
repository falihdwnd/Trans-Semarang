# 🚌 Trans Semarang - Website Informasi Transportasi

Website informasi rute, jadwal, dan tarif Trans Semarang (BRT Semarang) dengan peta interaktif.

![Trans Semarang](https://img.shields.io/badge/Trans-Semarang-blue)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC)
![Leaflet](https://img.shields.io/badge/Leaflet-Maps-199900)

## ✨ Fitur

- 🗺️ **Peta Interaktif** - Visualisasi rute dengan warna berbeda per koridor
- 🔍 **Filter Koridor** - Pilih dan tampilkan koridor tertentu
- 🚏 **Info Halte** - Lihat detail halte dengan klik marker
- ⏰ **Jadwal Operasional** - Informasi jam operasi setiap koridor
- 💰 **Info Tarif** - Harga tiket untuk berbagai kategori penumpang
- 📱 **Responsive Design** - Tampilan optimal di desktop & mobile

## 🛠️ Tech Stack

- **Framework:** Next.js 14
- **Styling:** Tailwind CSS
- **Peta:** Leaflet + OpenStreetMap
- **Data:** JSON (tanpa database)

## 🚀 Cara Menjalankan

### Prerequisites

- Node.js 18+ 
- npm atau yarn

### Instalasi

1. **Clone atau masuk ke folder project**
   ```bash
   cd trans-semarang
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Jalankan development server**
   ```bash
   npm run dev
   ```

4. **Buka browser**
   ```
   http://localhost:3000
   ```

## 📁 Struktur Project

```
trans-semarang/
├── app/
│   ├── layout.jsx          # Layout utama
│   ├── page.jsx             # Homepage (Peta)
│   ├── globals.css          # Global styles
│   ├── koridor/
│   │   └── page.jsx         # Halaman daftar koridor
│   ├── jadwal/
│   │   └── page.jsx         # Halaman jadwal
│   └── tarif/
│       └── page.jsx         # Halaman tarif
├── components/
│   ├── Map.jsx              # Komponen peta Leaflet
│   ├── Navbar.jsx           # Navigasi
│   └── Sidebar.jsx          # Sidebar filter koridor
├── data/
│   ├── koridor.json         # Data koridor & koordinat rute
│   ├── halte.json           # Data halte & lokasi
│   └── tarif.json           # Data tarif
└── public/
    └── images/              # Gambar & icon
```

## 📊 Data

Data koridor dan halte saat ini menggunakan sample data. Untuk data yang lebih akurat, Anda bisa:

1. **Mengupdate `data/koridor.json`** - Tambah koordinat rute yang lebih detail
2. **Mengupdate `data/halte.json`** - Tambah halte dengan koordinat yang akurat
3. **Mengupdate `data/tarif.json`** - Sesuaikan dengan tarif terbaru

## 🎨 Kustomisasi

### Mengubah Warna Koridor
Edit file `data/koridor.json` dan ubah properti `warna` dengan kode hex yang diinginkan.

### Menambah Halte
Tambahkan object baru di `data/halte.json` dengan format:
```json
{
  "id": 21,
  "nama": "Nama Halte",
  "lat": -6.9xxx,
  "lng": 110.4xxx,
  "alamat": "Alamat lengkap",
  "koridorId": [1, 2],
  "koridorNama": ["BRT Koridor 1", "BRT Koridor 2"],
  "fasilitas": ["Shelter", "Kursi Tunggu"]
}
```

## 🚀 Deployment

### Deploy ke Vercel (Gratis)

1. Push project ke GitHub
2. Buka [vercel.com](https://vercel.com)
3. Import repository
4. Deploy otomatis!

## 📝 To-Do / Pengembangan Selanjutnya

- [ ] Fitur pencarian rute dari halte A ke halte B
- [ ] Estimasi waktu kedatangan bus
- [ ] Mode gelap (dark mode)
- [ ] PWA (Progressive Web App)
- [ ] Integrasi API real-time (jika tersedia)

## 📄 Lisensi

Project ini dibuat untuk keperluan pembelajaran dan portfolio.

---

Dibuat dengan ❤️ untuk Kota Semarang
