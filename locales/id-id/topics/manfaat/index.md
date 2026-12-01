# Manfaat

Manfaat yang dituju menurut kelompok pengguna.

Ini adalah sasaran desain, bukan hasil yang terukur. Perangkat lunak ini belum pernah digunakan secara klinis. Lihat [halaman status](@/status/) untuk apa yang ada saat ini.

## Pasien

### Log akses

Desainnya mencakup log yang menunjukkan peran dan organisasi mana yang telah membuka rekam medis.

### Penegakan persetujuan

Layanan memeriksa persetujuan pada setiap pembacaan, bukan mengandalkan antarmuka pengguna.

### Permintaan perubahan

Pasien dapat meminta perubahan. Entri aslinya tetap disimpan di sampingnya.

## Klinisi

### Rekam berbasis alur perawatan

Rekam diorganisasi menurut alur perawatan, sehingga pemulangan dari satu tim tidak mengakhiri perawatan pasien.

### Akses darurat

Break-the-glass memberi klinisi yang merawat empat jam akses baca. Alasan wajib diisi, dan aksesnya ditinjau sesudahnya.

### Visibilitas data yang hilang

Data yang hilang ditampilkan sebagai tidak diketahui, dengan alasan, dan bukan sebagai "tidak ada" atau "normal".

## Organisasi

### Lisensi dan portabilitas

Tersedia lima lisensi terbuka. FHIR R4 digunakan sebagai model data sekaligus API.

### Log bahaya yang dipublikasikan

Log bahaya bersifat publik. Hanya Petugas Keselamatan Klinis yang dapat menutup suatu bahaya.

### Riwayat perubahan yang dipublikasikan

Setiap entri dalam log perubahan publik menyatakan apa yang tidak dilakukan atau tidak diverifikasi.

## Pengembang

### Pengembangan yang dipandu spesifikasi

Satu perubahan perilaku adalah satu commit, yang berisi satu edit spesifikasi, satu edit kode, dan satu edit pengujian.

### Pengujian sensus

Pengujian otomatis gagal ketika sebuah rute, kolom, atau izin ditambahkan tanpa dicatat.

### Tumpukan teknologi

Rust dan loco.rs, PostgreSQL 18, SvelteKit dan Svelte 5, Lily Design System.

## Penggunaan internasional

Aturan nasional disimpan dalam paket, bukan di inti. Antarmuka klinisi memiliki 10 lokal, yang ditulis oleh mesin sampai ditinjau oleh penutur.
