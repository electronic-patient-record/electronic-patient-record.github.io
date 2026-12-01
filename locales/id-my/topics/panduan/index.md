# Panduan

Cara memuat turun kode dan menjalankan pencocokan pasien.

Langkah-langkahnya memakai data contoh. Jangan gunakan data pasien yang sebenarnya. Anda memerlukan [Git](https://git-scm.com/) dan [Rust](https://rustup.rs/); repositori mengunci versi Rust, dan versi yang tepat terpasang sendiri.

## Langkah 1: ambil kode

```sh
git clone https://github.com/electronic-patient-record/electronic-patient-record.git
cd electronic-patient-record/electronic-patient-record-matcher-with-rust
```

## Langkah 2: buat dua rekam

Pencocokan pasien menilai apakah dua rekam merujuk pada orang yang sama. Buat berkas bernama `a.json`:

```json
{"names":[{"family":"Rivers","given":["Morgan"]}],"birth_date":"1980-02-14"}
```

Buat berkas bernama `b.json` dengan salah ketik pada nama depan:

```json
{"names":[{"family":"Rivers","given":["Morgen"]}],"birth_date":"1980-02-14"}
```

## Langkah 3: jalankan pencocok

```sh
cargo run -- a.json b.json
```

Keluarannya berisi keputusan dan hasil untuk setiap bidang:

```json
{ "score": 0.98, "decision": "auto_link", "fields": [
  { "field": "family_name", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "given_name", "similarity": 0.93, "note": "similarity 0.93" },
  { "field": "birth_date", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "sex", "similarity": null, "note": "sex unknown on one or both records" }
] }
```

Keluaran di atas dipersingkat. `sex` hilang, sehingga kemiripannya `null` dan dikecualikan dari skor.

## Langkah 4: hapus satu bidang

Hapus bidang `"birth_date"` dari `b.json`, dengan menjaga JSON tetap valid, lalu jalankan lagi. Nama masih cocok dan skor tetap tinggi, tetapi keputusannya berubah menjadi `review`, yang memerlukan pemeriksaan oleh manusia. `conflicts` memberi alasannya: `birth date not available to confirm the link`.

Ambang batas ini belum divalidasi.

## Langkah 5: jalankan pengujian

```sh
cargo test
```

## Langkah 6: langkah berikutnya

- **Antarmuka klinisi:** di `electronic-patient-record-ui-with-svelte`, jalankan `pnpm install` lalu `pnpm dev`. Memerlukan Node 26 dan pnpm, serta API untuk data langsung.
- **API:** mewajibkan login, jadi memerlukan penyedia identitas. [README](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/README.md) berisi perintahnya, dan [Keycloak untuk pengembangan](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/operations/keycloak/README.md) berisi sisanya.
- **Spesifikasi:** mulai dari [indeks](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/index.md).
- **Berkontribusi:** lihat [tentang](@/tentang/).
