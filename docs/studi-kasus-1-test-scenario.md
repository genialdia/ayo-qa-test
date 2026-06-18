# Dokumen Test Scenario

# Studi Kasus 1 — Validasi Harga Booking & Deteksi Double Booking

## Permasalahan
Ditemukan bahwa harga yang tersimpan di table `booking` tidak selalu sesuai
dengan harga master di table `jadwal`dan terjadi double booking (dua booking berbeda
dengan kombinasi venue/tanggal/jam yang sama).

## Tujuan
Memastikan setiap booking yang masuk:
1. Memiliki `price` yang konsisten dengan price master pada jadwal terkait.
2. Tidak double booking dengan booking lain pada
   venue, tanggal, dan jam yang sama.

## Daftar Test Case

ID - TEST 1
SKENARIO - Setiap booking harus memiliki price yang sama dengan price master schedule-nya
LANGKAH - Untuk setiap booking, cari schedule yang match (venue_id+date+start_time+end_time), lalu bandingkan price booking dengan price schedule. Rule terpenuhi jika tidak ada satupun booking yang price-nya berbeda
EXPECTED RESULT - Seluruh booking memiliki price yang sama dengan price master schedule-nya

ID- TEST 2
SKENARIO - Tidak boleh ada double booking pada kombinasi venue_id+date+start_time+end_time yang sama
LANGKAH - Group seluruh booking berdasarkan venue_id+date+start_time+end_time. Rule terpenuhi jika tidak ada satupun group yang berisi lebih dari 1 booking
EXPECTED RESULT - Tidak ada double booking pada kombinasi venue_id+date+start_time+end_time yang sama

ID- TEST 3
SKENARIO - Setiap booking harus punya jadwal master yang valid
LANGKAH - Untuk setiap booking, pastikan ada schedule yang match (venue_id+date+start_time+end_time). Rule terpenuhi jika tidak ada booking yang gagal menemukan schedule pasangannya
EXPECTED RESULT - Setiap booking match dengan jadwal master

ID- TEST 4
SKENARIO - Seluruh booking harus lolos validasi price & double booking secara bersamaan
LANGKAH - Jalankan TEST 1 dan TEST 2 sekaligus, akumulasikan total violation. Rule terpenuhi jika total violation = 0
EXPECTED RESULT - Price sesuai dengan master dan tidak ada double booking
