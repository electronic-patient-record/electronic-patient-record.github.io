# Status

Status build, status tinjauan, dan angka proyek.

Cuplikan pada 27 Desember 2026. Versi terbarunya adalah [status implementasi](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/14-implementation-status.md) yang dihasilkan, dan [log perubahan](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/CHANGELOG.md) menyatakan apa yang tidak dilakukan atau tidak diverifikasi oleh setiap perubahan.

## Ringkasan

Proyek ini adalah kerangka. Kode ada untuk butir-butir di bawah "Sudah dibuat" pada [halaman fitur](@/fitur/). Sebagian besar rekam klinis belum dibuat.

## Keselamatan dan tinjauan

- Belum ada Petugas Keselamatan Klinis yang ditunjuk, sehingga **tidak ada bahaya yang diterima atau ditutup**.
- Tabel peran dan izin adalah draf pertama dan belum ditinjau secara klinis.
- Tidak ada klinisi, pengacara, maupun petugas pelindungan data yang telah meninjau spesifikasinya.
- Terjemahan ditulis oleh mesin sampai ditinjau oleh penutur.
- [Log bahaya](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/governance/clinical-safety/hazard-log.csv) bersifat publik.

## Angka

Dihitung dari pohon kode sumber. Angka pengujian menghitung pengujian yang ditulis, bukan pengujian yang lulus pada satu kali jalan tertentu.

| Fakta | Nilai |
|---|---|
| Versi layanan | 0.9.0 |
| Versi pencocok | 0.13.0 |
| Versi antarmuka pengguna | 0.9.0 |
| Migrasi pangkalan data | 64 |
| Pendaftaran rute | 174 |
| Pengujian layanan | 1443, ditambah 394 yang memerlukan pangkalan data |
| Pengujian pencocok | 168 |
| Pengujian unit antarmuka pengguna | 718 |
| Pengujian end-to-end antarmuka pengguna | 228 |
| Tugas selesai | 395 |
| Tugas terbuka | 530 |
