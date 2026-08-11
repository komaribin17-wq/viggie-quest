/*
  KONFIGURASI FIREBASE - VEGGIE QUEST v3
  =======================================
  File ini membuat leaderboard TERGABUNG untuk semua siswa,
  walaupun mereka bermain dari HP masing-masing.

  CARA MENDAPATKAN KONFIGURASI (gratis, ±5 menit):
  1. Buka https://console.firebase.google.com lalu login akun Google.
  2. Klik "Add project" / "Tambahkan project" -> beri nama bebas,
     misalnya "veggie-quest" -> ikuti langkah sampai selesai.
  3. Di dashboard project, klik ikon "</>" (Web app) untuk mendaftarkan
     aplikasi web -> beri nama -> klik "Register app".
  4. Firebase akan menampilkan kode berisi objek "firebaseConfig".
     Salin nilai-nilainya ke bawah ini (GANTI semua "GANTI_...").
  5. Di menu sebelah kiri, buka "Build" -> "Firestore Database" ->
     "Create database" -> pilih lokasi -> mode "Start in test mode"
     (untuk prototype lomba/uji coba sekolah, ini sudah cukup).
  6. (Opsional tapi disarankan) Buka tab "Rules" di Firestore, lalu
     pastikan isinya seperti ini supaya aplikasi bisa membaca/menulis
     data leaderboard:

     rules_version = '2';
     service cloud.firestore {
       match /databases/{database}/documents {
         match /vq3_students/{doc} {
           allow read, write: if true;
         }
       }
     }

     Catatan: rule "if true" berarti siapa pun bisa membaca/menulis
     data ini. Ini wajar untuk prototype/lomba sekolah yang tidak
     menyimpan data sensitif, tapi jangan dipakai untuk data pribadi
     penting tanpa keamanan tambahan.
  7. Simpan file ini, lalu upload ulang ke hosting Anda (GitHub Pages/
     Netlify/Firebase Hosting/dll) bersama file index.html, app.js,
     style.css yang lain.

  Jika Anda TIDAK mengisi bagian di bawah ini (dibiarkan "GANTI_..."),
  aplikasi akan otomatis berjalan seperti biasa memakai penyimpanan
  lokal per-HP (localStorage), tanpa leaderboard gabungan.
*/
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBodQlXGfSZzuS9zU15XZI-IEcacqBRnn0",
  authDomain: "viggie-quest.firebaseapp.com",
  projectId: "viggie-quest",
  storageBucket: "viggie-quest.firebasestorage.app",
  messagingSenderId: "41098534493",
  appId: "1:41098534493:web:0c9c79756b4d509c8877b4",
  measurementId: "G-KW7V2CNFMZ"
};
