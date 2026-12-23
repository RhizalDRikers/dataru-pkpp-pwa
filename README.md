# DATARU PKPP PWA

PWA launcher full-screen untuk aplikasi DATARU PKPP. GitHub Pages hanya menyediakan shell PWA, manifest, ikon, dan service worker. Aplikasi utama serta backend tetap berada di Google Apps Script.

## Struktur

- `index.html` — iframe full-viewport ke Google Apps Script; tidak memiliki header, tombol install, atau tombol Browser.
- `manifest.webmanifest` — meminta display mode `fullscreen`, dengan fallback `standalone`.
- `sw.js` — cache shell dan aset lokal GitHub Pages saja.
- `offline.html` — tampilan offline untuk launcher.
- `config.js` — URL deployment GAS Google Workspace PKPP.
- `assets/icons/` — ikon 192×192, 512×512, dan Apple Touch Icon 180×180.
- `assets/images/logo-pkpp.png` — logo PKPP.
- `assets/styles/pwa.css` — layout full-viewport.

## URL GAS aktif

`https://script.google.com/a/macros/pkpp.ac.id/s/AKfycbxhSQYQyooAu4L04za5qeM1cMsbGqjEUQHz01Qp39Of-VWO1_aw1ZGTV9iIQigFoZmPMg/exec`

URL Workspace `/a/macros/pkpp.ac.id/` digunakan karena pada pengujian perangkat pengguna, jalur tersebut dapat dibuka sedangkan URL generik `/macros/s/` gagal di HP.

## Upload / update GitHub

Unggah seluruh isi folder ini ke root repository `RhizalDRikers/dataru-pkpp-pwa`, setujui penggantian file yang sudah ada, lalu Commit changes ke branch `main`. GitHub Pages tetap menggunakan `main` dan `/(root)`.

## Instalasi

- Android Chrome: buka URL GitHub Pages → menu tiga titik → `Install app` atau `Tambahkan ke layar utama` (nama menu dapat berbeda menurut versi Chrome).
- iPhone/iPad: buka melalui Safari → Bagikan → Tambahkan ke Layar Utama.
- Launcher tidak menampilkan tombol install atau tombol Browser. Instalasi sepenuhnya melalui menu browser.

## Full-screen

Manifest meminta `fullscreen` melalui `display_override`, dengan fallback `standalone`. CSS juga membuat iframe memenuhi viewport. Display mode manifest berlaku ketika PWA diluncurkan sebagai aplikasi terpasang; jika URL dibuka pada tab browser biasa, browser tetap menampilkan bilah browser. Dukungan fullscreen dapat berbeda antar-browser dan platform. iOS umumnya menggunakan pengalaman standalone saat ditambahkan ke layar utama.

## Offline dan batasan keamanan

Service worker hanya menyimpan shell PWA serta aset dengan origin GitHub Pages. Konten iframe GAS, login, Google Sheets, Google Drive, upload, download, dan transaksi tidak dicache dan tetap memerlukan internet. Tidak ada password, token, atau data taruna di repository.

## Versi

Launcher `1.0.4`, cache service worker `dataru-pkpp-shell-v1.0.4`. Ikon PWA 192×192, 512×512, dan Apple Touch Icon 180×180 telah diperbarui menggunakan logo berlatar putih tanpa bingkai luar.


## Alur instalasi Android dan iPhone (v1.0.4)

- Modal `Install Aplikasi` di Web App GAS menyediakan dua pilihan: Android dan iPhone.
- Tombol Android membuka launcher dengan parameter `?install=android`. Jika browser mengirim `beforeinstallprompt`, pengguna menekan tombol **Pasang DATARU PKPP** untuk membuka dialog instalasi native Chrome/Chromium.
- Tombol iPhone membuka launcher dengan parameter `?install=ios`. Di Safari, halaman menampilkan petunjuk **Bagikan → Tambahkan ke Layar Utama → Tambah** (aktifkan **Open as Web App** jika opsinya muncul).
- Jika prompt instalasi Android tidak tersedia, launcher menampilkan penjelasan fallback; aplikasi tetap dapat dipakai melalui halaman yang sama.
- Setelah instalasi, `start_url` manifest membuka launcher tanpa parameter instalasi sehingga panduan tidak muncul berulang.

Service worker hanya menyimpan shell dan aset GitHub Pages. Konten iframe GAS serta seluruh transaksi Google Sheets/Drive tetap online dan tidak dicache.
