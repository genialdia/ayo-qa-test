# Studi Kasus 2 — Web dan Mobile App

## 1. Web

### 1.1 Autentikasi (Login & Register)
- Register akun menggunakan nomor HP atau email, validasi format
  input (nomor HP tidak valid, email tidak valid, password lemah).
- Login menggunakan nomor HP/email dan password/login via Google.
- Skenario lupa password (forgot password) — pengiriman link/OTP reset,
  masa berlaku token reset.

### 1.2 Pencarian & Filter Venue (Sewa Lapangan)
- Pencarian venue berdasarkan lokasi, jenis olahraga, dan rentang waktu.
- Sorting hasil pencarian (harga terendah/tertinggi, rating, jarak).
- Empty state: pencarian dengan kombinasi filter yang tidak menghasilkan
  venue sama sekali.
- Pagination.

### 1.3 Detail Venue & Jadwal
- Tampilan detail venue: foto, fasilitas, alamat, rating & review,
  kebijakan reschedule/cancel/refund.
- Tampilan jadwal/slot waktu per lapangan: slot yang sudah terisi harus
  tampil disabled/tidak bisa dipilih kembali.
- Perubahan harga otomatis sesuai slot jam yang dipilih, dan harga yang tampil di detail harus
  konsisten dengan harga di tahap pembayaran.

### 1.4 Flow Booking End-to-End
- Memilih jadwal hingga checkout.
- Validasi booking: dua user (atau user yang sama di
  2 tab/device) mencoba booking slot yang sama secara bersamaan —
  hanya satu yang berhasil, yang lain harus mendapat notifikasi slot
  sudah tidak tersedia.
- Booking dibatalkan secara otomatis bila pembayaran tidak diselesaikan
  dalam batas waktu tertentu.

### 1.5 Pembayaran
- Metode pembayaran: pembayaran penuh (lunas) dan uang muka (DP).
- Channel pembayaran: e-wallet/virtual account.
- Validasi nominal yang harus dibayar sesuai metode.
- Skenario pembayaran gagal, status booking harus berubah, slot kembali tersedia
  untuk user lain.
- Notifikasi/konfirmasi setelah pembayaran sukses.

### 1.6 Reschedule, Cancel & Refund
- Reschedule booking.
- Pembatalan booking.
- Histori transaksi/booking.

### 1.7 Lainnya
- Responsiveness, tampilan pada berbagai resolusi (desktop, tablet,
  mobile browser).
- Localization, kebenaran teks pada toggle Bahasa Indonesia dan English.
- Performance — waktu load halaman listing venue.

## 2. Mobile App

### 2.1 Instalasi
- Instalasi gagal/berhasil.
- Permission request, pengujian saat user menolak permission.

### 2.2 Fitur yang sama dengan Web
- Verifikasi flow inti registrasi, login, search venue, booking, pembayaran,
  reschedule/cancel berfungsi sama seperti web,
- Yang ada diproses di web harus terlihat saat login di apps dan juga sebaliknya.
- Data profil web dan app sama.

### 2.3 Spesifik di app
- Leaderboard, memastikan poin terbanyak berada di peringkat atas
- Push notification, pengingat jadwal booking, konfirmasi pembayaran, promo.
- Behavior saat app di tutup paksa saat proses pembayaran.
- Telepon masuk, notifikasi lain, atau koneksi internet putus saat pembayaran.
- Integrasi pembayaran pihak ketiga pastikan kembali ke state yang
  benar setelah app switching.
- Update versi app.
- Pengujian pada beberapa ukuran layar dan versi OS yang berbeda.

## 3. Mekanisme Pengujian
Autentikasi (login/register/forgot password)
>Functional testing (manual & automation regression), boundary dan negative testing untuk validasi input

Pencarian dan filter venue
>Functional dan data driven testing dengan banyak kombinasi filter

Flow booking
>Functional testing untuk happy path, race-condition testing untuk skenario rebutan slot yang sama

Pembayaran
>Functional testing, negative testing gagal bayar dan timeout

Reschedule/cancel/refund
>Functional testing, validation waktu reschedule/cancel

Konsistensi harga
>Data validation testing, membandingkan price yang tampil di UI dengan data API

UI/UX
>Cross-browser dan cross-device testing

Localization
>Functional testing

Performance
>Load testing pada endpoint kritika

Regression keseluruhan
>Automation regression flow kritikal login, search, booking, payment