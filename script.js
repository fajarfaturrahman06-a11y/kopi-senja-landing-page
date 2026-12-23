/* ============================================================
   Kopi Senja — script.js
   Isi file ini:
   1. Navbar berubah saat scroll + menu hamburger (mobile)
   2. Animasi angka statistik (count-up)
   3. Data menu + render kartu + filter kategori
   4. Slider testimoni (otomatis & manual)
   5. FAQ accordion
   6. Validasi form reservasi
   7. Tombol kembali ke atas + tahun otomatis di footer
   ============================================================ */

"use strict";

/* ---------- 1. Navbar & hamburger ---------- */
const header = document.getElementById("header");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

// Tambah kelas "scrolled" kalau halaman sudah digeser > 40px,
// supaya navbar berubah dari transparan menjadi putih.
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
  backToTop.classList.toggle("show", window.scrollY > 600);
});

// Klik hamburger = buka/tutup menu di layar kecil.
hamburger.addEventListener("click", () => {
  const terbuka = navLinks.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", terbuka);
});

// Klik salah satu link menu = menu mobile otomatis tertutup lagi.
navLinks.addEventListener("click", (event) => {
  if (event.target.tagName === "A") navLinks.classList.remove("open");
});

/* ---------- 2. Animasi count-up statistik ---------- */
// Setiap elemen <strong data-count="..."> di hero dianimasikan
// dari 0 sampai angka tujuannya saat pertama kali terlihat.
const counters = document.querySelectorAll("[data-count]");

function animasikanAngka(el) {
  const target = Number(el.dataset.count);
  const desimal = Number(el.dataset.decimal || 0); // mis. rating 49 -> 4,9
  const durasi = 1400; // milidetik
  const mulai = performance.now();

  function langkah(sekarang) {
    const progres = Math.min((sekarang - mulai) / durasi, 1);
    const nilai = target * progres;
    el.textContent = desimal
      ? (nilai / 10).toFixed(desimal).replace(".", ",")
      : Math.round(nilai).toLocaleString("id-ID");
    if (progres < 1) requestAnimationFrame(langkah);
  }
  requestAnimationFrame(langkah);
}

// IntersectionObserver: jalankan animasi hanya saat elemen masuk layar,
// dan cukup sekali saja (unobserve setelah jalan).
const pengamat = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animasikanAngka(entry.target);
      pengamat.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
counters.forEach((el) => pengamat.observe(el));

/* ---------- 3. Data menu, render, dan filter ---------- */
// Menu disimpan sebagai data (array of object), bukan ditulis satu-satu
// di HTML. Jadi menambah menu cukup menambah satu baris di sini.
const MENU = [
  { nama: "Es Kopi Senja", kategori: "kopi", emoji: "🧊", harga: 22000,
    deskripsi: "Signature kami: espresso, susu segar, dan gula aren asli Dampit." },
  { nama: "V60 Arabika Arjuno", kategori: "kopi", emoji: "☕", harga: 28000,
    deskripsi: "Seduh manual single origin, notes cokelat dan jeruk manis." },
  { nama: "Cappuccino", kategori: "kopi", emoji: "🥛", harga: 25000,
    deskripsi: "Espresso double shot dengan busa susu lembut dan taburan kakao." },
  { nama: "Matcha Latte", kategori: "nonkopi", emoji: "🍵", harga: 26000,
    deskripsi: "Matcha premium Uji, susu segar, tingkat manis bisa diatur." },
  { nama: "Cokelat Klasik", kategori: "nonkopi", emoji: "🍫", harga: 24000,
    deskripsi: "Cokelat pekat 70% dengan susu hangat, tidak terlalu manis." },
  { nama: "Red Velvet Latte", kategori: "nonkopi", emoji: "🍓", harga: 26000,
    deskripsi: "Manis lembut dengan aroma vanila, favorit untuk yang tidak minum kopi." },
  { nama: "Croissant Mentega", kategori: "makanan", emoji: "🥐", harga: 20000,
    deskripsi: "Renyah di luar, lembut di dalam. Dipanggang segar tiap pagi." },
  { nama: "Nasi Ayam Sambal Matah", kategori: "makanan", emoji: "🍛", harga: 32000,
    deskripsi: "Ayam goreng rempah, sambal matah segar, nasi pulen, lalapan." },
  { nama: "Pisang Goreng Madu", kategori: "makanan", emoji: "🍌", harga: 18000,
    deskripsi: "Pisang raja goreng dengan siraman madu dan wijen sangrai." },
];

const menuGrid = document.getElementById("menuGrid");
const labelKategori = { kopi: "Kopi", nonkopi: "Non-Kopi", makanan: "Makanan" };

// Format angka jadi Rupiah: 22000 -> "Rp22.000"
const formatRupiah = (angka) => "Rp" + angka.toLocaleString("id-ID");

// Render kartu menu sesuai kategori terpilih ("semua" = tampilkan semua).
function tampilkanMenu(kategori) {
  const terpilih = kategori === "semua"
    ? MENU
    : MENU.filter((item) => item.kategori === kategori);

  menuGrid.innerHTML = terpilih.map((item) => `
    <article class="menu-card">
      <div class="menu-emoji">${item.emoji}</div>
      <h3>${item.nama}</h3>
      <p>${item.deskripsi}</p>
      <div class="menu-foot">
        <span class="menu-price">${formatRupiah(item.harga)}</span>
        <span class="menu-badge">${labelKategori[item.kategori]}</span>
      </div>
    </article>
  `).join("");
}
tampilkanMenu("semua");

// Klik tombol filter: pindahkan kelas "active", lalu render ulang.
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    tampilkanMenu(btn.dataset.filter);
  });
});

/* ---------- 4. Slider testimoni ---------- */
const TESTIMONI = [
  { teks: "Es Kopi Senjanya juara, gula arennya berasa asli. Tempatnya juga enak buat nugas berjam-jam.",
    nama: "Rania P.", peran: "Mahasiswa, pelanggan tetap" },
  { teks: "Kami reservasi untuk 20 orang acara kantor, pelayanannya rapi dan kopinya konsisten enak.",
    nama: "Bimo A.", peran: "Staf HR, klien korporat" },
  { teks: "Biji V60 Arjunonya segar, baru disangrai. Sudah langganan beli retail tiap dua minggu.",
    nama: "Sari W.", peran: "Home brewer" },
];

const sliderTrack = document.getElementById("sliderTrack");
const sliderDots = document.getElementById("sliderDots");

// Bangun slide dan titik indikator dari data TESTIMONI.
sliderTrack.innerHTML = TESTIMONI.map((t) => `
  <div class="slide">
    <div class="stars">★★★★★</div>
    <blockquote>"${t.teks}"</blockquote>
    <cite>${t.nama}</cite>
    <small>${t.peran}</small>
  </div>
`).join("");
sliderDots.innerHTML = TESTIMONI.map((_, i) =>
  `<button aria-label="Ke testimoni ${i + 1}"></button>`).join("");

let slideAktif = 0;
const dots = sliderDots.querySelectorAll("button");

// Geser track sejauh index * 100% dan tandai titik yang aktif.
function keSlide(index) {
  slideAktif = (index + TESTIMONI.length) % TESTIMONI.length; // melingkar
  sliderTrack.style.transform = `translateX(-${slideAktif * 100}%)`;
  dots.forEach((dot, i) => dot.classList.toggle("active", i === slideAktif));
}
document.getElementById("nextSlide").addEventListener("click", () => keSlide(slideAktif + 1));
document.getElementById("prevSlide").addEventListener("click", () => keSlide(slideAktif - 1));
dots.forEach((dot, i) => dot.addEventListener("click", () => keSlide(i)));
keSlide(0);

// Geser otomatis tiap 5 detik; berhenti sementara saat kursor di atas slider.
let timerSlider = setInterval(() => keSlide(slideAktif + 1), 5000);
const sliderEl = document.querySelector(".slider");
sliderEl.addEventListener("mouseenter", () => clearInterval(timerSlider));
sliderEl.addEventListener("mouseleave", () => {
  timerSlider = setInterval(() => keSlide(slideAktif + 1), 5000);
});

/* ---------- 5. FAQ accordion ---------- */
// Klik pertanyaan: tutup yang lain, buka/tutup yang diklik.
// Tinggi animasi mengikuti scrollHeight isi jawaban.
document.querySelectorAll(".faq-item").forEach((item) => {
  const tombol = item.querySelector(".faq-q");
  const jawaban = item.querySelector(".faq-a");

  tombol.addEventListener("click", () => {
    const sedangTerbuka = item.classList.contains("open");

    document.querySelectorAll(".faq-item.open").forEach((lain) => {
      lain.classList.remove("open");
      lain.querySelector(".faq-a").style.maxHeight = null;
      lain.querySelector(".faq-q").setAttribute("aria-expanded", "false");
    });

    if (!sedangTerbuka) {
      item.classList.add("open");
      jawaban.style.maxHeight = jawaban.scrollHeight + "px";
      tombol.setAttribute("aria-expanded", "true");
    }
  });
});

/* ---------- 6. Validasi form reservasi ---------- */
const form = document.getElementById("bookingForm");
const formSuccess = document.getElementById("formSuccess");

// Tanggal minimum = hari ini, supaya tidak bisa reservasi tanggal lampau.
const inputTanggal = document.getElementById("tanggal");
inputTanggal.min = new Date().toISOString().split("T")[0];

// Tampilkan / bersihkan pesan error di bawah field.
function setError(idField, pesan) {
  const field = document.getElementById(idField);
  document.getElementById("error-" + idField).textContent = pesan;
  field.classList.toggle("invalid", Boolean(pesan));
  return !pesan; // true kalau valid
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // cegah halaman reload
  formSuccess.textContent = "";

  const nama = document.getElementById("nama").value.trim();
  const telepon = document.getElementById("telepon").value.trim();
  const tanggal = inputTanggal.value;
  const tamu = document.getElementById("tamu").value;

  // Validasi satu per satu; semua tetap dicek agar error tampil sekaligus.
  const validNama = setError("nama",
    nama.length >= 3 ? "" : "Nama minimal 3 karakter.");
  const validTelepon = setError("telepon",
    /^(\+62|62|0)8\d{8,12}$/.test(telepon.replace(/[\s-]/g, ""))
      ? "" : "Masukkan nomor WhatsApp yang valid, cth. 081234567890.");
  const validTanggal = setError("tanggal",
    tanggal ? "" : "Pilih tanggal reservasi.");
  const validTamu = setError("tamu",
    tamu ? "" : "Pilih jumlah tamu.");

  if (!(validNama && validTelepon && validTanggal && validTamu)) return;

  // Di aplikasi nyata, data ini dikirim ke server / WhatsApp admin.
  const tanggalCantik = new Date(tanggal + "T00:00:00")
    .toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  formSuccess.textContent =
    `Terima kasih, ${nama}! Reservasi untuk ${tamu} tamu pada ${tanggalCantik} kami terima. ` +
    `Konfirmasi akan dikirim ke ${telepon}.`;
  form.reset();
});

/* ---------- 7. Kembali ke atas & tahun footer ---------- */
const backToTop = document.getElementById("backToTop");
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
document.getElementById("year").textContent = new Date().getFullYear();
