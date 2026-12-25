# Status

Status build, status tinjauan, dan angka proyek.

Cuplikan pada 25 Desember 2026. Versi terbarunya adalah [status implementasi](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/14-implementation-status.md) yang dihasilkan, dan [log perubahan](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/CHANGELOG.md) menyatakan apa yang tidak dilakukan atau tidak diverifikasi oleh setiap perubahan.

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
| Versi layanan | 0.6.0 |
| Versi pencocok | 0.11.0 |
| Versi antarmuka pengguna | 0.6.0 |
| Migrasi pangkalan data | 63 |
| Pendaftaran rute | 174 |
| Pengujian layanan | 1424, ditambah 384 yang memerlukan pangkalan data |
| Pengujian pencocok | 160 |
| Pengujian unit antarmuka pengguna | 711 |
| Pengujian end-to-end antarmuka pengguna | 227 |
| Tugas selesai | 372 |
| Tugas terbuka | 518 |
