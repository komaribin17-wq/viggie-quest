VEGGIE QUEST v3 — LOMBA INOVASI
================================
Identitas:
MI Nurul Ulum Gumeng
Kelas VI — Bahasa Inggris
Topik: Healthy Vegetables
TP: memahami manfaat kesehatan dan mengonsumsi berbagai macam sayuran.
DPL: berpikir kritis, kolaborasi, kreatif.
Tambahan: vocabulary dipahami secara mandiri.

ISI PROTOTYPE
1. Alur game (v3 update):
   - Pre-test: 10 soal Pilihan Ganda
   - Mission 1: 10 soal Pilihan Ganda
   - Mission 2: 5 soal Benar-Salah
   - Mission 3: 10 soal Menjodohkan (vocabulary sayuran EN-ID)
   - Healthy Plate (proyek akhir)
   - Post-test: 10 soal yang sama dengan Pre-test (blueprint kompetensi sama)
   Di layar "Quest Complete" tersedia tombol 🏁 Finish yang langsung
   membawa siswa ke Leaderboard kelas.
2. HOTS/MOTS: vocabulary in context, decision making, evidence, reasoning, problem solving, creative task.
3. Healthy Plate final project.
4. Leaderboard kelas berdasarkan game score, dengan tombol hapus per siswa
   (🗑️ pada tiap baris) dan tombol "Hapus Semua Data" untuk mengosongkan
   data uji coba admin sebelum aplikasi diterapkan ke siswa sungguhan.
   Leaderboard mendukung 2 mode:
   - Mode Lokal (default): data tersimpan di HP/browser itu sendiri saja.
   - Mode Online (opsional): jika firebase-config.js diisi, semua HP siswa
     akan mengirim skor ke satu leaderboard bersama secara real-time.
5. Dashboard guru: statistik, tabel, grafik pre/post.
6. Laporan otomatis per siswa.
7. Rubrik DPL 1–4.
8. Validasi ahli/media 15 indikator.
9. Instrumen persepsi siswa 10 item skala 1–4.
10. QR generator berbasis URL.
11. Pronunciation via Web Speech API.
12. Timer per soal.
13. Responsive HP/laptop.
14. LocalStorage untuk prototype offline.

CATATAN PENTING
- File index.html dapat dibuka lokal, tapi untuk QR/HP siswa harus di-hosting online (lihat panduan di bawah).
- QR membutuhkan URL publik aplikasi. Prototype tidak otomatis meng-host file.
- Library QR memakai CDN; bila offline, fitur QR tidak aktif sampai koneksi tersedia.
- Data penelitian/validasi harus diisi oleh validator/siswa nyata. Jangan mengklaim efektivitas atau persentase peningkatan sebelum uji coba.
- TANPA konfigurasi Firebase: leaderboard hanya berisi data dari HP/browser
  yang sama (setiap siswa yang main di HP masing-masing tidak akan saling
  melihat hasil satu sama lain / guru tidak melihat gabungan semuanya).
- DENGAN konfigurasi Firebase (lihat file firebase-config.js): semua siswa
  yang scan QR dan main di HP masing-masing akan otomatis masuk ke SATU
  leaderboard yang sama, bisa dilihat real-time oleh guru.

PANDUAN HOSTING (supaya bisa dibuat QR code dan dimainkan di HP siswa)
1. Pilih salah satu layanan hosting statis gratis, misalnya:
   a. GitHub Pages (https://pages.github.com) — buat repository baru,
      upload index.html, style.css, app.js, firebase-config.js, lalu
      aktifkan GitHub Pages di menu Settings > Pages. URL berbentuk
      https://namauser.github.io/namarepo/
   b. Netlify (https://app.netlify.com/drop) — tinggal drag & drop folder
      berisi ke-4 file di atas, langsung dapat URL publik.
   c. Firebase Hosting (https://firebase.google.com/docs/hosting) — satu
      paket dengan Firestore yang dipakai untuk leaderboard online, jadi
      semuanya bisa dari 1 project Firebase yang sama.
2. Jika ingin leaderboard tergabung dari semua HP siswa, isi terlebih
   dahulu file firebase-config.js sesuai instruksi di dalam file tersebut
   SEBELUM meng-upload ke hosting.
3. Setelah dapat URL hosting, buka aplikasi > menu "QR App" > masukkan URL
   tersebut > klik "Buat QR Code". Tempel/tampilkan QR itu untuk di-scan
   siswa.
4. Sebelum dipakai siswa sungguhan, buka menu Leaderboard > klik
   "Hapus Semua Data" untuk membersihkan hasil uji coba admin.

STRUKTUR
index.html
style.css
app.js
firebase-config.js
README.txt
