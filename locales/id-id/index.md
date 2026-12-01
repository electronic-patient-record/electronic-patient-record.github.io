# Rekam medis elektronik sumber terbuka

Perangkat lunak untuk rekam medis pasien longitudinal, dikembangkan secara terbuka di bawah lisensi terbuka.

Proyek ini mengembangkan rekam medis elektronik (RME) dengan spesifikasi yang dipublikasikan, kode sumber, dan log bahaya klinis. Persyaratan desainnya mencakup rekam klinis yang hanya bisa ditambah, audit atas semua akses, dan pencocokan pasien yang mencatat alasan setiap keputusan. Sebagian besar fungsi yang direncanakan belum dibuat, dan perangkat lunak ini tidak cocok untuk penggunaan klinis.

## Prinsip desain

### Rekam klinis yang hanya bisa ditambah

Koreksi membuat versi baru. Versi aslinya tetap tersedia bagi pembaca yang berwenang.

### Pencocokan pasien yang dapat dijelaskan

Pencocok melaporkan alasannya per bidang. Data yang hilang dicatat sebagai hilang dan tidak dianggap sebagai kecocokan.

### Audit atas semua akses

Pembacaan dan penulisan sama-sama diaudit, dengan pengguna, rekam, dan tujuan. Jejak audit dirantai dengan hash sehingga perubahan dapat terdeteksi.

### Dokumentasi proyek yang terbuka

Kode, spesifikasi, riset, dan log bahaya bersifat publik. Setiap entri dalam log perubahan menyatakan apa yang tidak dilakukan atau tidak diverifikasi.

## Ke mana selanjutnya

### Gambaran umum

Lihat [manfaat](@/manfaat/) dan [perbandingan](@/bandingkan/) dengan sistem lain.

### Evaluasi

[Panduan](@/panduan/) menjalankan pencocokan pasien pada data contoh.

### Kontribusi

Proyek ini membutuhkan klinisi dan seorang Petugas Keselamatan Klinis. Lihat [tentang](@/tentang/).

## Status saat ini

Proyek ini adalah kerangka pra-rilis. Beberapa komponen berjalan dan memiliki pengujian, tetapi belum ada rekam klinis yang berfungsi, dan perangkat lunak ini tidak boleh digunakan untuk perawatan pasien. [Halaman status](@/status/) mencantumkan apa yang sudah dan belum dibuat.
