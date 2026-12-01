# InterSystems TrakCare

Sistem informasi rumah sakit yang digunakan di banyak negara.

Catatan berdasarkan sumber publik, dibaca pada 4 November 2026. Tidak ada yang tertulis di sini yang diverifikasi dengan memakai produknya. Klaim vendor hanyalah klaim. Ini bukan ulasan produk, dan "tidak ditemukan" hanya berarti sumber yang dibaca tidak menyebutkannya.

## Apa itu

TrakCare dibuat oleh InterSystems, perusahaan swasta yang berbasis di Boston, dan dibangun di atas platform IRIS for Health mereka. Vendor menyatakan produk ini digunakan di lebih dari 600 rumah sakit di 29 negara, yang tidak dihitung secara independen. Bukti publik mencakup Skotlandia, Inggris, Irlandia, Australia, dan Asia.

## Lingkungan layanan

Perawatan akut dan rawat jalan adalah inti. Penggunaan di kesehatan jiwa dilaporkan di Skotlandia dan Irlandia. Layanan komunitas dan primer tidak ditemukan.

## Perbandingan

| Bidang | InterSystems TrakCare | Proyek ini saat ini |
|---|---|---|
| Cakupan | Sistem rumah sakit, dengan penjadwalan, order, dan administrasi kesehatan jiwa | Kerangka: identitas, persetujuan, alergi, observasi, rujukan, audit |
| Interoperabilitas | FHIR, SMART on FHIR, dan profil NHS (vendor) | Pembacaan FHIR R4 dan R5 untuk tiga sumber daya; HL7 v2 ADT masuk |
| Mudah alih dan akses pasien | Klaim mobile-first (vendor) | Tata letak mudah alih dan portal pasien belum dibuat |

## Implikasi bagi proyek ini

Kesulitan yang dilaporkan saat mulai beroperasi berpusat pada kualitas data dan pelaporan waktu tunggu, sehingga data migrasi perlu diuji sejak awal. Peluncuran dewan demi dewan di Skotlandia adalah satu model untuk penahapan menurut lingkungan.

[Baca catatan lengkap, dengan sumber (dalam bahasa Inggris)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/intersystems-trakcare/index.md) · [Semua perbandingan](@/bandingkan/)
