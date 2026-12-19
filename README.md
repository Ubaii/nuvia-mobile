# DANA Clone — Demo Dompet Digital

Aplikasi mobile demo dompet digital bergaya DANA yang dibuat dengan **Expo SDK 58**, **React Native**, **TypeScript**, **Expo Router**, dan **NativeWind**. Seluruh alur — saldo, transfer, QRIS, tagihan, notifikasi, dan PIN — berjalan **sepenuhnya secara lokal** dan tersimpan di perangkat lewat AsyncStorage.

> **Disclaimer**
> Proyek ini adalah karya pembelajaran yang tidak resmi. **Bukan produk DANA**, tidak terafiliasi dengan PT Espay Debit Indonesia Koe, dan tidak menggunakan logo atau aset resmi DANA. Nama "dana" dan seluruh ikon di dalamnya dibuat ulang secara orisinal.
>
> Tidak ada uang sungguhan, server, rekening bank, atau kamera yang terlibat. Semua saldo, transaksi, merchant, promo, dan nomor referensi adalah simulasi. Jangan gunakan aplikasi ini untuk menyamar sebagai layanan keuangan.

## Fitur

- **Beranda** — sapaan pengguna, pencarian layanan, kartu saldo dengan sembunyikan/tampilkan saldo, poin, aksi cepat (Isi Saldo, Kirim, Minta, Tarik), grid layanan, karusel promo, dan transaksi terakhir.
- **Scan QRIS (simulasi)** — bingkai scan beranimasi, tombol flash, "QR dari galeri", dan daftar merchant demo untuk memicu alur pembayaran.
- **Bayar QRIS** — nominal bebas (min. Rp1.000), catatan, validasi saldo, dan konfirmasi PIN.
- **Isi Saldo** — nominal manual atau pilihan cepat Rp50.000–Rp1.000.000, empat metode Virtual Account, dan ringkasan biaya.
- **Kirim Uang** — pilih dari kontak atau ketik nomor HP baru, validasi format nomor, nominal + catatan, sheet konfirmasi, lalu PIN.
- **Minta Uang** — buat kode permintaan dengan nominal dan catatan, tampilkan QR, salin tautan, atau bagikan lewat dialog berbagi sistem.
- **Tarik Saldo** — pilih rekening bank tersimpan, nominal, sheet konfirmasi, dan PIN.
- **Layanan** — 8 layanan berbasis konfigurasi: Pulsa & Data, Paket Data, Listrik PLN, Tagihan, Voucher Game, Air PDAM, TV & Internet, dan Asuransi. Pencarian layanan, validasi nomor, deteksi operator seluler, produk, dan biaya admin.
- **Riwayat Transaksi** — ringkasan pemasukan/pengeluaran bulan ini, pencarian, filter Semua/Pemasukan/Pengeluaran, dan daftar dikelompokkan per hari.
- **Detail Transaksi** — tanda terima lengkap, status, rincian biaya, nomor referensi (salin), dan bagikan bukti transaksi. Transaksi baru menampilkan layar sukses beranimasi.
- **Notifikasi** — daftar notifikasi transaksi dan keamanan, badge belum dibaca, tandai satu/semua dibaca, dan tap untuk membuka detail transaksi.
- **Profil (Saya)** — ringkasan saldo & poin, Ubah PIN (3 langkah), Kode Saya, Riwayat, Semua Layanan, Tentang Aplikasi, Bantuan, dan Reset Data Demo.
- **Ubah PIN** — verifikasi PIN saat ini, buat PIN baru 6 digit, ulangi, dan validasi PIN baru tidak sama dengan PIN lama.
- **Persistensi** — saldo, riwayat, notifikasi, PIN, dan preferensi sembunyikan saldo otomatis tersimpan di perangkat.

## PIN Demo

```text
123456
```

PIN dipakai untuk mengonfirmasi setiap transaksi dan bisa diganti lewat **Saya → Ubah PIN**. Untuk mengembalikan saldo, riwayat, notifikasi, dan PIN ke kondisi awal, buka **Saya → Reset Data Demo**.

## Menjalankan

Prasyarat: Node.js LTS, npm, dan aplikasi **Expo Go** (SDK 58) di perangkat, atau emulator Android/iOS.

```bash
npm install
npx expo start        # lalu scan QR dengan Expo Go / pilih emulator
npx expo start --web  # pratinjau di browser (mode single-page)
```

Setelah mengubah konfigurasi Metro, Tailwind, atau Babel, jalankan ulang dengan cache bersih:

```bash
npx expo start --clear
```

> Proyek ini memakai `package-lock.json` (npm), jadi gunakan `npx`/`npm`, bukan `bun`.

## Struktur Proyek

```text
.
├── assets/
│   ├── brand/                    # Sumber SVG ikon, adaptive icon, dan splash
│   └── images/                   # Hasil generate PNG (icon, splash, favicon)
├── scripts/generate-assets.mjs   # Generator aset PNG dari SVG (sharp)
├── src/
│   ├── app/                      # Route Expo Router (hanya layar)
│   │   ├── _layout.tsx           # Root: font, splash, SafeAreaProvider, WalletProvider, Stack
│   │   ├── (tabs)/
│   │   │   ├── _layout.tsx       # Tab bar kustom (Beranda, Promo, Scan, Riwayat, Saya)
│   │   │   ├── index.tsx         # Beranda
│   │   │   ├── promo.tsx         # Daftar & detail promo
│   │   │   ├── riwayat.tsx       # Riwayat transaksi
│   │   │   └── saya.tsx          # Profil & pengaturan
│   │   ├── scan.tsx              # Scan QRIS simulasi
│   │   ├── bayar-qris.tsx        # Konfirmasi pembayaran QRIS
│   │   ├── top-up.tsx            # Isi saldo
│   │   ├── transfer.tsx          # Kirim uang
│   │   ├── minta.tsx             # Minta uang (QR + tautan)
│   │   ├── tarik.tsx             # Tarik saldo
│   │   ├── layanan/index.tsx     # Semua layanan + pencarian
│   │   ├── layanan/[slug].tsx    # Form layanan dinamis
│   │   ├── transaksi/[id].tsx    # Detail / bukti transaksi
│   │   ├── notifikasi.tsx        # Pusat notifikasi
│   │   └── ubah-pin.tsx          # Ubah PIN 3 langkah
│   ├── components/
│   │   ├── ui/                   # Komponen dasar: AppText, Button, Sheet, PinSheet, Keypad, QrCode, dll.
│   │   └── wallet/               # Komponen domain: TransactionRow, PromoCarousel, AmountSummary
│   ├── constants/theme.ts        # Palet warna, tone, font family, gradien
│   ├── data/catalog.ts           # Layanan, produk, kontak, bank, merchant, promo
│   ├── features/wallet/          # types, seed, reducer, storage, provider, selectors
│   ├── lib/                      # format, id, haptics, cx, layout, animation
│   └── global.css                # Direktif Tailwind/NativeWind
├── app.json                      # Identitas & konfigurasi Expo
├── eas.json                      # Profil build EAS (preview APK, production AAB)
├── tailwind.config.js            # Token desain NativeWind
└── ...
```

## Arsitektur & Keputusan Desain

- **State** — `WalletProvider` (`useReducer` + Context) memuat dan menyimpan `WalletState` ke AsyncStorage dengan kunci `@dana-clone/wallet`. Setiap aksi transaksi di reducer memperbarui saldo, poin, riwayat, dan membuat notifikasi dengan id `ntf_${transaction.id}`.
- **ID & waktu** — layar membuat `id` dan `createdAt` lebih dulu, lalu mengirim aksinya ke reducer. Dengan begitu layar bisa langsung `router.replace('/transaksi/[id]?baru=1')` ke struk sukses.
- **Layanan berbasis konfigurasi** — menambah layanan baru cukup menambah entri di `src/data/catalog.ts` (`SERVICES`); form, validasi, produk, dan biaya ditangani `src/app/layanan/[slug].tsx`.
- **Tipografi** — Plus Jakarta Sans dimuat lewat `useFonts`. Semua teks memakai `AppText` dengan prop `weight` (`regular`–`extrabold`) yang dipetakan langsung ke keluarga font, bukan `fontWeight`.
- **NativeWind** — token warna dan radius ada di `tailwind.config.js`; warna dinamis (tone ikon, gradien) memakai `src/constants/theme.ts`. `Animated.View`, `LinearGradient`, dan `SafeAreaView` tidak menerima `className` (gunakan `style` atau pembungkus `View`).
- **Animasi** — memakai `Animated` bawaan React Native (`useNativeDriver` hanya aktif di native): garis scan, transisi sheet, getar PIN salah, dan badge sukses.
- **Tab bar** — tab kustom memakai `expo-router/ui` (`Tabs`, `TabSlot`, `TabList`, `TabTrigger`) dengan tombol Scan di tengah yang membuka route `/scan`.
- **Aset merek** — `scripts/generate-assets.mjs` menghasilkan ikon, adaptive icon, splash, dan favicon dari SVG di `assets/brand/`. Jalankan `npm run assets` setelah mengubah SVG.

## Pemeriksaan

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # expo lint
npx expo-doctor     # pemeriksaan dependensi & konfigurasi
```

## Membuat APK Android (EAS Build)

Build dilakukan di cloud lewat EAS, jadi tidak perlu Android Studio/Xcode. Pastikan sudah punya akun Expo:

```bash
npx eas-cli@latest login
npx eas-cli@latest build --platform android --profile preview
```

Profil `preview` di `eas.json` menghasilkan **APK** yang bisa langsung dipasang. Setelah build selesai, unduh APK dari tautan EAS lalu pasang di perangkat Android (izinkan pemasangan dari sumber tidak dikenal bila diminta).

Untuk rilis Play Store, gunakan profil `production` yang menghasilkan **AAB**:

```bash
npx eas-cli@latest build --platform android --profile production
```

Build memerlukan koneksi internet, akun Expo, dan kredensial signing Android (EAS dapat mengelolanya secara otomatis).

## Batasan

- Hanya mendukung **mode terang** (`userInterfaceStyle: "light"`).
- Tidak ada koneksi backend, autentikasi nyata, kamera nyata, atau pembayaran sungguhan.
- Scan QR hanya simulasi: hasil scan dipilih dari daftar merchant demo atau QR di galeri.
- Berbagi tautan/bukti memakai dialog berbagi sistem; di browser web perilakunya mengikuti dukungan `navigator.share`.
- Nominal isi saldo dibatasi Rp10.000–Rp10.000.000; transfer dan QRIS minimal Rp1.000; tarik saldo minimal Rp10.000.
