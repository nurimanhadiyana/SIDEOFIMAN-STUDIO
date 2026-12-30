# @sideofiman Studio

Web app single-page berbasis darkroom untuk memproses foto *street photography* siap upload ke media sosial. Dilengkapi fitur **Watermarker** (auto-rotate 90° CW, rasio lengkap, border, batch ZIP) dan **Kolase** (grid simetris hingga 9 foto dengan pengaturan per slot) yang berjalan 100% di browser tanpa mengirim foto ke server.

## ✨ Fitur Utama

### 1. Tab Watermarker
- **Rasio Kanvas Lengkap:** Pilihan 4 rasio Portrait (`9:16`, `2:3`, `3:4`, `4:5`) dan 4 rasio Landscape (`16:9`, `3:2`, `4:3`, `5:4`).
- **Auto-Rotate 90° CW:** Foto landscape otomatis diputar 90° CW saat masuk ke rasio portrait (dan sebaliknya), lengkap dengan *override* rotasi manual, zoom, serta geser X/Y.
- **Pengaturan Per Gambar:** Setiap foto menyimpan pengaturan rasio, framing, watermark, dan border secara independen. Tersedia checkbox **"Terapkan ke semua gambar"** (default *unchecked*).
- **Watermark Fleksibel:** Mendukung teks default (`COPYRIGHT©SIDEOFIMAN. ALL RIGHTS RESERVED`) atau upload file PNG kustom (tersimpan di `localStorage`).
- **Border / Bingkai:** Atur ukuran (`0–120 px`) dan warna bingkai (preset Putih, Hitam, Krem Film, atau *color picker*).
- **Batch Export & Skala Resolusi:** Download satuan atau semua sekaligus dalam bentuk **ZIP** dengan pilihan skala **`1x`**, **`2x`**, atau **`3x`** (JPG 92% HQ / PNG Lossless).

### 2. Tab Kolase
- **Upload Hingga 9 Foto:** Batas maksimal 9 foto per kolase dengan preview ringan (*proxy* + `URL.createObjectURL`) agar tetap mulus.
- **Pola Simetris:** `2 Kolom`, `2 Baris`, `3 Kolom`, `3 Baris`, `Grid 2×2`, `Grid 2×3`, `Grid 3×2`, dan `Grid 3×3`.
- **Atur Per Slot:** Klik slot langsung di canvas untuk mengatur rotasi, zoom, posisi X/Y, tukar urutan (`←`/`→`), atau hapus slot.
- **Border & Separasi:** Atur jarak *gap* dan *padding* luar (default `0 px`) beserta warnanya.
- **Export Resolusi Tinggi:** Pilihan **`1x`**, **`2x`**, dan **`3x`** dengan format JPG / PNG.

## 🛠️ Tech Stack & Prasyarat
- **HTML5, CSS3, Vanilla JavaScript** (Canvas 2D API)
- **Tailwind CSS** (CDN)
- **JSZip** (CDN — untuk export batch ZIP)
- **Lucide Icons** (CDN)
- **Google Fonts** (`Inter` & `Barlow Condensed`)
- **Prasyarat:** Browser modern (Chrome, Edge, Safari, Firefox) dan koneksi internet saat pertama kali memuat library CDN.

## 🚀 Cara Pakai
1. **Lokal:** Buka file `index.html` langsung di browser.
2. **Online (GitHub Pages):** Aktifkan GitHub Pages pada branch `main` di pengaturan repository untuk mengaksesnya lewat HP maupun laptop.
3. Upload foto (satu atau banyak sekaligus), sesuaikan rasio/watermark/kolase, lalu klik **Download** sesuai skala resolusi yang diinginkan.

---
*Dibuat oleh [@sideofiman](https://github.com/nurimanhadiyana) • Seluruh pemrosesan foto dilakukan secara lokal di perangkat pengguna.*