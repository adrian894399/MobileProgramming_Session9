# Aplikasi Laporan Kondisi Lapangan

Aplikasi mobile pencatatan **Laporan Kondisi Lapangan** berbasis **React Native (Expo)**, **TypeScript**, dan **SQLite lokal (`expo-sqlite`)** yang mendukung operasi **CRUD (Create, Read, Update, Delete)** secara **offline**.

- **Nama:** Adrian Akbar Firdaus
- **NIM:** 41155050240017

---

## Hasil Screenshot Aplikasi

Berikut dokumentasi hasil pengujian langsung aplikasi menggunakan contoh data kondisi lapangan di sekitar **Kampus Universitas Langlangbuana (Jl. Karapitan / Lengkong, Bandung)**:

| 1. Tampilan Awal (Kosong) | 2. Daftar Laporan (Create & Read) |
| :---: | :---: |
| <img src="./screenshots/01-tampilan-awal.png" alt="Tampilan Awal Aplikasi" width="260" /> | <img src="./screenshots/02-daftar-laporan.png" alt="Daftar Laporan 3 Status" width="260" /> |
| *Tampilan awal form input & daftar kosong saat database baru diinisialisasi.* | *Daftar 3 laporan lengkap dengan badge **Bahaya**, **Perlu Perbaikan**, dan **Aman**.* |

| 3. Mode Edit Laporan | 4. Hasil Setelah Update |
| :---: | :---: |
| <img src="./screenshots/03-mode-edit.png" alt="Mode Edit Laporan" width="260" /> | <img src="./screenshots/04-setelah-update.png" alt="Hasil Setelah Update" width="260" /> |
| *Data laporan otomatis dimuat ke form dengan tombol **Update Laporan** & **Batal**.* | *Status drainase Depan Halte Cikawao berhasil diperbarui menjadi **Aman**.* |

---

## 1. Cara Menjalankan Aplikasi

### Prasyarat
Pastikan perangkat sudah terpasang:
- **Node.js** (disarankan versi LTS terbaru) & **npm / npx**
- Salah satu perangkat uji berikut:
  - **HP Android / iOS** dengan aplikasi **Expo Go** (dari Play Store / App Store), atau
  - **Android Emulator** (melalui Android Studio), atau
  - **Browser Web** (Chrome / Edge / Firefox)

### Instalasi Proyek
1. Clone repository ini lalu masuk ke folder proyek:
   ```bash
   git clone https://github.com/adrian894399/MobileProgramming_Session9.git
   cd MobileProgramming_Session9
   ```
2. Install seluruh dependensi:
   ```bash
   npm install
   ```

### Menjalankan Aplikasi
Pilih salah satu metode berikut sesuai perangkat yang digunakan:

#### A. Menjalankan di HP (Android / iOS) dengan Expo Go
1. Pastikan HP dan komputer terhubung ke **jaringan Wi-Fi yang sama**.
2. Jalankan perintah:
   ```bash
   npx expo start
   ```
3. Pindai **QR Code** yang muncul di terminal:
   - **Android:** buka aplikasi **Expo Go** → pilih **Scan QR code** → arahkan ke QR Code.
   - **iOS:** buka kamera bawaan iPhone → arahkan ke QR Code → ketuk notifikasi untuk membuka di **Expo Go**.

#### B. Menjalankan di Android Emulator (Android Studio)
1. Buka **Android Studio → Device Manager**, lalu jalankan salah satu Android Virtual Device (AVD).
2. Jalankan perintah:
   ```bash
   npm run android
   ```
   *(Atau jalankan `npx expo start`, lalu tekan tombol `a` pada keyboard).*

#### C. Menjalankan di Browser (Web)
1. Jalankan perintah:
   ```bash
   npm run web
   ```
2. Buka alamat `http://localhost:8081` (atau URL yang ditampilkan Metro di terminal).

> **Catatan untuk Windows PowerShell:** Jika muncul error Execution Policy terkait `npm.ps1` atau `npx.ps1`, gunakan `npm.cmd` / `npx.cmd` (contoh: `npm.cmd install`, `npx.cmd expo start`) atau jalankan perintah melalui **Command Prompt (CMD)**.

---

## 2. Cara Memakai Aplikasi

### 1) Menambah Laporan Baru (Create)
1. Isi kolom **Lokasi / Titik Pantau** *(wajib diisi)*, contoh: `Gudang Sektor B - Panel Listrik #04`.
2. Pilih salah satu **Status Kondisi**:
   - **Aman** *(badge hijau)* — kondisi normal, tidak ada kerusakan.
   - **Perlu Perbaikan** *(badge oranye)* — ditemukan kerusakan ringan/sedang yang perlu dijadwalkan perbaikan.
   - **Bahaya** *(badge merah)* — berisiko tinggi dan membutuhkan penanganan segera.
3. Isi **Catatan / Deskripsi** *(opsional)* untuk menjelaskan detail temuan di lapangan.
4. Tekan tombol **Simpan Laporan**.
5. Jika kolom lokasi kosong, aplikasi akan menampilkan peringatan validasi (*"Nama lokasi wajib diisi."*). Jika valid, data tersimpan ke SQLite beserta **tanggal dan waktu otomatis**.

### 2) Melihat Daftar Laporan & Penyimpanan Offline (Read)
- Semua laporan yang tersimpan langsung muncul di bagian **Daftar Laporan** dengan urutan **terbaru di paling atas** (`ORDER BY id DESC`).
- Data disimpan secara lokal pada database **`laporan_lapangan.db`**, sehingga tetap aman dan muncul kembali meskipun aplikasi ditutup, halaman di-refresh, atau perangkat tidak terhubung internet.

### 3) Mengubah Laporan (Update)
1. Pada kartu laporan yang ingin diubah, tekan tombol **Edit**.
2. Data laporan otomatis terisi ke dalam formulir dan tombol berubah menjadi **Update Laporan** serta muncul tombol **Batal**.
3. Ubah lokasi, status kondisi, atau catatan sesuai kebutuhan.
4. Tekan **Update Laporan** untuk menyimpan perubahan, atau tekan **Batal** untuk membatalkan pengeditan.

### 4) Menghapus Laporan (Delete)
1. Pada kartu laporan yang ingin dihapus, tekan tombol **Hapus**.
2. Dialog konfirmasi (*"Hapus laporan kondisi ini?"*) akan muncul.
3. Pilih **Hapus** untuk menghapus data secara permanen dari database SQLite, atau **Batal** untuk membatalkan.

---

## 3. Teknologi & Dependensi yang Digunakan

### Stack & Library Utama

| Teknologi / Package | Versi | Kegunaan |
| :--- | :--- | :--- |
| **React Native** | `0.88.1` | Framework pembangunan antarmuka aplikasi mobile lintas platform |
| **Expo** | `~58.1.0` | Toolchain, runtime, dan bundler pengembangan React Native |
| **React** | `19.3.0` | Library UI berbasis komponen dan hooks (`useState`, `useEffect`) |
| **TypeScript** | `~6.0.3` | Static typing untuk menjaga konsistensi tipe data dan struktur kode |
| **expo-sqlite** | `~58.0.18` | Database SQLite lokal offline dengan API asynchronous modern (`openDatabaseAsync`, `execAsync`, `runAsync`, `getAllAsync`) dan mode `WAL` |
| **react-native-safe-area-context** | `~5.11.1` | Menjaga tata letak UI aman dari status bar Android dan notch/area sistem iOS |
| **expo-status-bar** | `~58.0.5` | Pengaturan gaya status bar aplikasi |
| **react-dom** & **react-native-web** | `19.3.0` / `^0.21.4` | Dukungan menjalankan aplikasi React Native pada browser Web |

### Struktur Proyek

```text
MobileProgramming_Session9/
├── App.tsx             # Antarmuka utama (form input, pemilih status, daftar laporan, CRUD UI)
├── database.ts         # Koneksi singleton SQLite, inisialisasi tabel, dan fungsi CRUD async
├── index.ts            # Entry point aplikasi Expo
├── metro.config.js     # Konfigurasi Metro (.wasm & header COOP/COEP untuk expo-sqlite Web)
├── app.json            # Konfigurasi metadata & plugin Expo (expo-sqlite)
├── package.json        # Daftar dependensi dan skrip npm
├── tsconfig.json       # Konfigurasi TypeScript (strict mode)
├── assets/             # Ikon dan aset gambar bawaan aplikasi
├── screenshots/        # Dokumentasi screenshot hasil pengujian aplikasi
└── README.md           # Dokumentasi proyek
```

### Struktur Tabel SQLite (`laporan_lapangan.db`)

Tabel `laporan` dibuat otomatis saat aplikasi pertama kali dijalankan (`PRAGMA journal_mode = WAL`):

| Kolom | Tipe Data | Keterangan |
| :--- | :--- | :--- |
| `id` | `INTEGER PRIMARY KEY AUTOINCREMENT` | ID unik otomatis setiap laporan |
| `lokasi` | `TEXT NOT NULL` | Nama lokasi atau titik pantau lapangan |
| `kondisi` | `TEXT NOT NULL` | Status kondisi (`Aman`, `Perlu Perbaikan`, `Bahaya`) |
| `deskripsi` | `TEXT` | Catatan atau detail temuan lapangan |
| `tanggal` | `TEXT NOT NULL` | Tanggal dan jam laporan dibuat (format lokal `id-ID`) |
