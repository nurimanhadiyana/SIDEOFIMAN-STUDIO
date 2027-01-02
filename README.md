# SIDEOFIMAN Studio v7.0

Editor foto berbasis browser untuk fotografer jalanan. Tambahkan watermark pada satu seri foto, susun kolase, atau tampilkan karya dalam bingkai galeri. **Foto diproses langsung di perangkatmu** dan file HTML bisa digunakan tanpa internet.

[Mulai menggunakan Studio](#mulai-menggunakan-studio) · [Perubahan dari v6.3](#perubahan-dari-v63) · [GitHub Pages](#github-pages)

## Mulai menggunakan Studio

1. Unduh [index.html](./index.html) lewat tombol **Download raw file** di GitHub, lalu buka file yang tersimpan di browser modern.
2. Pilih **Watermark**, **Kolase**, atau **Showcase**. Klik **Tambah foto**, seret foto ke editor, atau tempel gambar dari papan klip.
3. Sesuaikan komposisi dan periksa pratinjau. Pilih JPG (kualitas 92%) atau PNG, lalu unduh hasilnya.

**Untuk membuat carousel Instagram**, buka Watermark, masukkan seluruh seri, lalu pilih **Carousel 4:5**. Periksa potongan tiap foto, pilih skala **1x**, lalu klik **Unduh semua (ZIP)**. Setiap foto menjadi satu file berukuran 1080 × 1350 piksel. Untuk menggabungkan beberapa foto dalam satu gambar, gunakan Kolase.

## Perubahan dari v6.3

Pembaruan v7.0 berfokus pada tab **Watermark**, yang sebelumnya bernama **Watermarker**. Kolase dan Showcase tetap tersedia.

| Bagian | v6.3 | v7.0 |
| --- | --- | --- |
| Akses offline | Memuat tampilan, ikon, font, dan pustaka ZIP dari CDN | File HTML mandiri dengan aset dan fungsi ZIP tertanam |
| Panel editor | Pengaturan tampil bersamaan | **Simple** meringkas panel Watermark dan Bingkai. **Pro** membuka keduanya |
| Watermark | Teks dan logo kustom tersimpan di browser | Simpan beberapa konfigurasi dengan nama, pilih kembali, atau hapus |
| Rasio | Delapan rasio tegak dan mendatar | Tambahan kotak 1:1 serta tombol cepat Story, Feed, Kotak, dan Carousel |
| Pratinjau | Menampilkan hasil edit | Bandingkan **Asli** dan **Hasil**, gunakan **Perbesar**, atau geser foto langsung di kanvas |
| Riwayat | Reset pengaturan | **Urungkan** dan **Ulangi** hingga 40 langkah |
| Ekspor | Skala 1x, 2x, 3x dan ZIP | Tambahan ukuran **Asli** dan indikator progres ZIP |

## Panduan editor

### Watermark

Atur rotasi otomatis atau manual, zoom, posisi, warna bingkai, serta watermark teks atau logo. Centang **Semua foto** pada bagian yang ingin disamakan. Misalnya, samakan watermark untuk seluruh seri sambil mempertahankan komposisi tiap foto.

Untuk membuat preset, buka panel **Watermark**, atur tampilan, klik **Simpan**, lalu beri nama seperti *Street — Putih Vertikal*. Pilih nama itu dari daftar untuk memakainya kembali.

| Pilihan | Rasio | Ukuran ekspor 1x |
| --- | --- | --- |
| Story | 9:16 | 1080 × 1920 px |
| Feed | 4:5 | 1080 × 1350 px |
| Kotak | 1:1 | 1080 × 1080 px |
| Carousel | 4:5 untuk seluruh antrean | 1080 × 1350 px per foto |

> **Asli** di atas pratinjau memperlihatkan foto sebelum diedit. **Asli** di menu ekspor memakai dimensi piksel sumber setelah rotasi dan mengabaikan rasio kanvas. Watermark, zoom, posisi, dan bingkai tetap diterapkan. Rotasi 90° atau 270° menukar lebar dan tinggi.

### Kolase

Gabungkan hingga 10 foto dalam satu kanvas. Pilih pola baris, kolom, atau grid. Klik salah satu slot untuk mengubah rotasi, zoom, posisi, atau urutan foto. Sesuaikan jarak antarfoto dan bingkai luar sebelum mengekspor.

### Showcase

Tampilkan 1–10 foto dengan latar warna solid atau gambar sendiri. Pilih tata letak otomatis atau grid, lalu atur rasio kanvas dan rasio bingkai foto secara terpisah. Tambahkan watermark teks atau logo pada komposisi akhir.

## Pintasan Watermark

| Pintasan | Fungsi |
| --- | --- |
| ← atau → | Beralih ke foto sebelumnya atau berikutnya |
| Ctrl + Z atau ⌘ + Z | Urungkan perubahan |
| Ctrl + Shift + Z atau ⌘ + Shift + Z | Ulangi perubahan |
| Esc | Tutup pratinjau yang diperbesar |

Riwayat edit direset saat isi antrean berubah. Unduh hasil sebelum memuat ulang atau menutup halaman. Preset dan pilihan Simple/Pro tersimpan di `localStorage` browser. Jika berpindah perangkat, profil browser, atau dari file lokal ke GitHub Pages, kamu mungkin perlu membuat ulang preset.

## GitHub Pages

Untuk memperbarui v6.3, simpan salinan versi lama atau buat tag Git terlebih dahulu. Pilih salah satu cara publikasi berikut.

- **HTML mandiri** — Ganti `index.html` di root repositori dengan versi v7.0 dan perbarui `README.md`. Pengguna dapat mengunduh HTML untuk bekerja offline.
- **Aplikasi yang bisa dipasang (PWA)** — Ekstrak `SIDEOFIMAN-V7-PWA.zip`. Unggah kelima file hasil ekstraksi ke root repositori bersama README. Gunakan `index.html` dari ZIP karena file tersebut mendaftarkan service worker.

```text
SIDEOFIMAN-STUDIO/
├── README.md
├── index.html
├── manifest.webmanifest
├── sw.js
├── 192.png
└── 512.png
```

Di **Settings → Pages**, pilih **Deploy from a branch**, lalu pilih cabang yang memuat file tersebut dan folder **/(root)**. Simpan pengaturan dan tunggu proses publikasi selesai.

Alamat bawaan GitHub Pages untuk repositori ini adalah `https://nurimanhadiyana.github.io/SIDEOFIMAN-STUDIO/`. Untuk PWA, buka situs sekali saat terhubung ke internet agar browser menyimpan aset. Pilih **Instal aplikasi** atau **Tambahkan ke Layar Utama** jika tersedia. Uji dengan membuka kembali aplikasi tanpa jaringan.

## Teknologi

HTML, CSS, JavaScript, dan Canvas 2D API menangani antarmuka dan pemrosesan foto. Versi HTML mandiri dapat dijalankan tanpa proses build, server aplikasi, atau CDN. Paket PWA menambahkan manifest, ikon, dan service worker untuk menyimpan aset aplikasi secara lokal.

---

Dibuat oleh [@sideofiman](https://github.com/nurimanhadiyana) · [Laporkan masalah](https://github.com/nurimanhadiyana/SIDEOFIMAN-STUDIO/issues)
