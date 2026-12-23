# DATARU PKPP PWA Launcher

Paket PWA hybrid untuk menampilkan Web App Google Apps Script DATARU PKPP melalui iframe. Google Apps Script tetap menjadi aplikasi utama dan backend; GitHub Pages hanya menyediakan launcher, manifest, ikon, serta cache shell statis.

## Isi paket

- `index.html` — launcher dan iframe ke Web App GAS.
- `manifest.webmanifest` — identitas dan konfigurasi instalasi PWA.
- `sw.js` — service worker untuk cache shell/aset GitHub Pages.
- `offline.html` — halaman fallback ketika launcher dibuka tanpa internet.
- `config.js` — URL deployment GAS.
- `assets/icons/` — ikon Android/PWA 192 px, 512 px, dan Apple Touch Icon 180 px.
- `assets/images/logo-pkpp.png` — logo sumber dengan transparansi.
- `assets/styles/pwa.css` — gaya launcher responsif.

## Deploy ke GitHub Pages

1. Buat repository GitHub bernama `dataru-pkpp-pwa`.
2. Unggah seluruh isi folder ini ke root repository (jangan unggah folder luarnya sebagai satu subfolder).
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu simpan.
6. Tunggu sampai GitHub Pages menampilkan URL publik repository.
7. Buka URL tersebut melalui HTTPS di Android Chrome atau Safari iOS.

URL PWA umumnya berbentuk `https://USERNAME.github.io/dataru-pkpp-pwa/`. Ganti `USERNAME` dengan nama akun GitHub pemilik repository.

## URL deployment GAS

URL GAS yang sudah dimasukkan ke `config.js`:

`https://script.google.com/macros/s/AKfycbxhSQYQyooAu4L04za5qeM1cMsbGqjEUQHz01Qp39Of-VWO1_aw1ZGTV9iIQigFoZmPMg/exec`

Untuk mengganti deployment di kemudian hari, ubah nilai `gasDeploymentUrl` pada `config.js`.

## Instalasi

- **Android:** buka URL GitHub Pages di Chrome, kemudian pilih Install app / Tambahkan ke layar utama dari menu browser. Pada browser yang mendukung prompt instalasi, tombol Pasang juga akan muncul.
- **iPhone/iPad:** buka URL GitHub Pages di Safari → Bagikan → Tambahkan ke Layar Utama → Tambahkan.

## Perilaku offline dan batasan penting

- Service worker hanya mencache file launcher dan aset yang berada di origin GitHub Pages.
- Konten iframe Google Apps Script tidak dicache dan tetap memerlukan internet.
- Login, pembacaan/penulisan Google Sheets, upload/download Drive, pengajuan surat, dan transaksi lain tetap online-only.
- Ketika koneksi terputus, launcher menampilkan pemberitahuan offline untuk mencegah pengguna mengira transaksi masih dapat dilakukan.
- URL deployment GAS `/exec` tetap dapat dibuka langsung di browser sebagai jalur akses terpisah.

## Setelah mengubah file PWA

Jika mengubah aset yang dicache, naikkan versi `CACHE_VERSION` pada `sw.js`, misalnya dari `dataru-pkpp-shell-v1.0.0` menjadi `dataru-pkpp-shell-v1.0.1`, lalu commit perubahan. Ini memicu cache baru dan pembersihan cache versi sebelumnya saat service worker aktif.

## Pemeriksaan sebelum digunakan

- Pastikan URL GitHub Pages menggunakan HTTPS.
- Uji login admin dan taruna dari PWA.
- Uji apakah sesi tetap bertahan setelah PWA ditutup dan dibuka lagi. Browser dapat membatasi penyimpanan/cookie pihak ketiga pada iframe lintas situs.
- Uji fitur upload dokumen, preview file, kalender, pengumuman, dan fungsi utama lain.
- Jika sesi iframe tidak bertahan pada browser tertentu, gunakan tombol Browser untuk membuka URL GAS langsung. Jangan memindahkan token ke launcher atau repository.

Paket ini tidak mengubah proyek Apps Script, Spreadsheet, Drive, atau deployment GAS yang sudah ada.
