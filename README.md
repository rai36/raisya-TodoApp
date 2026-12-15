# TodoApp

Aplikasi daftar tugas sederhana untuk membantu mencatat aktivitas harian. Dibangun menggunakan **React Native** dan **Expo**, dengan penyimpanan lokal agar daftar tetap tersedia saat aplikasi dibuka kembali.

## Tampilan aplikasi

Berikut screenshot aplikasi TodoApp:

![Screenshot aplikasi TodoApp](assets/screenshot-todoapp.jpeg)

## Fitur

- **Tambah tugas** melalui kolom input.
- **Tandai tugas selesai** atau kembalikan ke status belum selesai dengan mengetuk tugas.
- **Hapus tugas** yang tidak lagi diperlukan.
- **Pantau progres** melalui jumlah tugas yang sudah selesai dan yang masih tersisa.
- **Penyimpanan lokal otomatis** menggunakan AsyncStorage.

## Teknologi

- [Expo SDK 58](https://expo.dev/)
- [React 19](https://react.dev/)
- [React Native 0.88](https://reactnative.dev/)
- [`@react-native-async-storage/async-storage`](https://react-native-async-storage.github.io/async-storage/)
- [`expo-status-bar`](https://docs.expo.dev/versions/latest/sdk/status-bar/)

## Persyaratan

- Node.js dan npm
- Expo Go pada perangkat Android/iOS, atau emulator yang telah disiapkan

## Instalasi dan menjalankan aplikasi

1. Clone repository dan masuk ke folder proyek:

	```powershell
	git clone https://github.com/rai36/raisya-TodoApp.git
	Set-Location raisya-TodoApp
	```

2. Pasang dependensi dan jalankan Expo:

	```powershell
	npm.cmd install
	npm.cmd run start
	```

3. Buka aplikasi melalui Expo Go dengan memindai QR code yang ditampilkan di terminal. Alternatifnya, tekan `a` untuk Android, `i` untuk simulator iOS (memerlukan macOS), atau `w` untuk web jika tersedia.

> **Catatan PowerShell:** Jika `npm` atau `npx` gagal karena PowerShell memblokir skrip `.ps1`, gunakan launcher `.cmd` (`npm.cmd` atau `npx.cmd`). Cara ini tidak memerlukan perubahan Execution Policy.

## Perintah yang tersedia

| Perintah | Kegunaan |
| --- | --- |
| `npm.cmd run start` | Menjalankan Expo development server |
| `npm.cmd run android` | Membuka aplikasi di Android |
| `npm.cmd run ios` | Membuka aplikasi di iOS (macOS) |
| `npm.cmd run web` | Menjalankan aplikasi di browser |

## Struktur proyek

```text
TodoApp/
├── App.js                         # Antarmuka dan logika daftar tugas
├── app.json                       # Konfigurasi Expo
├── index.js                       # Titik masuk aplikasi
├── package.json                   # Dependensi dan perintah proyek
└── assets/
	 ├── screenshot-todoapp.jpeg    # Screenshot aplikasi
	 └── ...                        # Ikon dan aset Expo
```

## Penyimpanan data

Data tugas disimpan di perangkat menggunakan AsyncStorage dengan kunci `daftar-tugas`. Setiap tugas memiliki ID, judul, dan status selesai. Data tidak disinkronkan ke cloud; menghapus data aplikasi atau memasang ulang aplikasi dapat menghapus daftar yang tersimpan.
