# Kopi Senja — Landing Page Kedai Kopi

Landing page utuh untuk kedai kopi fiktif "Kopi Senja" di Malang, dibangun
dengan HTML, CSS, dan JavaScript murni (tanpa framework/library).
Proyek portofolio front-end oleh Fajar Faturrahman.

## Fitur

- Navbar fixed yang berubah warna saat halaman di-scroll
- Menu hamburger untuk layar HP
- Animasi angka statistik (count-up) saat masuk layar
- Daftar menu di-render dari data JavaScript + filter kategori
  (Semua / Kopi / Non-Kopi / Makanan)
- Slider testimoni otomatis dan manual (tombol + titik indikator)
- FAQ accordion (hanya satu jawaban terbuka dalam satu waktu)
- Form reservasi dengan validasi JavaScript:
  nama, nomor WhatsApp Indonesia, tanggal (tidak bisa tanggal lampau),
  jumlah tamu, pesan error per field, dan pesan sukses
- Tombol kembali ke atas, tahun footer otomatis
- Responsif: desktop, tablet, dan HP

## Struktur file

| File | Isi |
|---|---|
| `index.html` | Struktur halaman: hero, tentang, menu, testimoni, FAQ, reservasi, footer |
| `style.css` | Variabel warna, komponen, animasi, dan aturan responsif |
| `script.js` | Semua interaksi, diberi komentar per bagian untuk bahan belajar |

## Cara menjalankan

Buka `index.html` langsung di browser, atau jalankan server lokal:

```bash
python3 -m http.server 8000
# lalu buka http://localhost:8000
```

## Catatan belajar

Kode ditulis agar mudah dibaca ulang: setiap bagian `script.js` diberi
komentar yang menjelaskan konsepnya (event listener, classList.toggle,
IntersectionObserver, render dari data dengan `map`/`filter`, validasi
form dengan `preventDefault`, dan lain-lain).
