# Fitur

Fungsi yang telah dibuat sejauh ini, dan fungsi yang dirancang tetapi belum dibuat.

Semua yang ada di bawah "Sudah dibuat" memiliki kode dan pengujian di repositori. Tidak satu pun yang telah ditinjau secara klinis atau divalidasi untuk perawatan.

## Sudah dibuat

### Identitas pasien

Pendaftaran dan pencarian, dengan pemeriksaan duplikat. Penggabungan dan pembatalan penggabungan sama-sama didukung.

### Pencocokan yang dapat dijelaskan

Pencocok Rust murni dengan alasan untuk setiap bidang. Ia tidak pernah menautkan anak kembar secara otomatis dan menolak ketika bukti kurang.

### Kontrol akses

Peran, hubungan perawatan, persetujuan, tujuan penggunaan, dan break-the-glass, diputuskan di dalam layanan.

### Audit yang dirantai dengan hash

Setiap pembacaan dan penulisan, dalam jejak yang dilindungi oleh trigger pangkalan data dan dapat diverifikasi melalui sebuah rute.

### Data klinis awal

Alergi, observasi, foto pasien, dan permintaan perubahan. Tanda vital menunjukkan kapan masing-masing diukur dan kapan ditulis. Juga daftar masalah, implan, hasil pemeriksaan dengan tanda tangan klinisi, dan label keamanan yang menyamarkan sebagian entri.

### Laporan kematian

Kematian disimpan sebagai laporan dengan sumber dan alasan, dan hanya manusia yang dapat mengonfirmasi atau menariknya. Selama laporan berlaku, ia menahan peristiwa keluar, dan kematian yang dikonfirmasi menghentikan akses perwakilan dan login pasien itu sendiri. Tidak ada klinisi maupun keluarga yang berduka yang telah meninjau hal ini.

### Kebutuhan dan penyesuaian yang wajar

Apa yang dibutuhkan seseorang untuk dapat menggunakan layanan perawatan, seperti juru bahasa, cetakan huruf besar, atau akses tanpa tangga, dari daftar tetap dan dengan tanggal untuk memeriksanya lagi. Ini tampil di spanduk, staf mencatatnya, pasien melihat dan mengoreksi miliknya sendiri, dan tersedia sebagai FHIR Flag. Ini memberi tahu staf dan tidak mengubah apa pun dengan sendirinya. Tidak ada klinisi maupun penyandang disabilitas yang telah meninjau hal ini.

### Rujukan lingkaran tertutup

Rujukan dengan daftar kerja. Rujukan tanpa balasan ditandai.

### Interoperabilitas

Pembacaan FHIR R4 dan R5 untuk Patient, AllergyIntolerance, dan Observation. Umpan HL7 v2 ADT masuk, dengan antrean tinjauan untuk pesan yang ditolak.

### Antarmuka klinisi

SvelteKit dengan backend-for-frontend: browser tidak menyimpan token apa pun. 52 lokal yang ditulis oleh mesin.

## Dirancang, belum dibuat

Masing-masing dari ini memiliki spesifikasi atau halaman riset, dan belum ada kode.

- Sebagian besar rekam klinis: kunjungan, order, catatan, dan peresepan
- Alur perawatan yang dirancang dan dirancang ulang oleh klinisi
- Profil lingkungan untuk perawatan akut, komunitas, dan kesehatan jiwa, serta tampilan menurut spesialisasi
- Tata letak mudah alih untuk rekam medis
- Lingkungan pelatihan dan [lapisan pelatihan](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/training-overlay/index.md)
- Impor massal dan ekspor massal FHIR
- Pencadangan dan pemulihan

Lihat [riset](@/riset/) di baliknya.
