# Undangan Pernikahan Rizki & Rizky

Template undangan digital responsif dengan nuansa burgundy/maroon, champagne gold, dan ivory yang terinspirasi dari gambar referensi.

## Fitur
- Cover amplop dengan animasi buka dan kartu undangan terangkat.
- Animasi masuk, partikel cahaya, konfeti saat undangan dibuka, dan reveal saat scroll.
- Countdown menuju tanggal acara.
- Bagian mempelai, akad, resepsi, kisah, galeri, RSVP WhatsApp, wedding gift.
- Nama tamu personal melalui parameter URL, misalnya `?to=Bapak%20Andi`.
- Tombol musik latar opsional.
- Responsive untuk ponsel dan desktop.

## Menjalankan
Tidak memerlukan build tools atau database.
1. Ekstrak ZIP.
2. Buka `index.html` di browser, atau jalankan local server (disarankan): `python -m http.server 8000`.
3. Buka `http://localhost:8000`.

## Data yang wajib diganti
Buka `script.js`, lalu sesuaikan:
- `dateISO`, `dateText`, `akadDate`, `resepsiDate`
- `akadMap`, `resepsiMap`
- `whatsappNumber` (format 62..., tanpa tanda +)
- `accountNumber`

Buka `index.html`, lalu ganti:
- Nama orang tua pada bagian mempelai.
- Nama gedung, alamat, jam acara, dan detail rekening.
- Isi cerita perjalanan jika ingin memakai cerita pribadi.

## Foto prewedding
Simpan foto ke folder `assets/`. Pada `index.html`, bagian `.gallery-grid`, ganti elemen kotak foto menjadi:
`<img class="gallery-image" src="assets/foto-1.jpg" alt="Foto Rizki dan Rizky">`
Tambahkan CSS:
`.gallery-image{width:100%;height:100%;object-fit:cover;display:block}`

## Musik
Letakkan file audio yang Anda punya hak untuk gunakan di `assets/music.mp3`. Tombol musik akan memutarnya setelah pengunjung menekan tombol (sesuai kebijakan autoplay browser).

## Deploy gratis ke Vercel
1. Upload isi folder ini ke repository GitHub.
2. Di Vercel pilih **Add New → Project**, impor repository.
3. Framework Preset: **Other**; Build Command dan Output Directory kosong/default.
4. Klik Deploy.

## Catatan
RSVP saat ini membuka WhatsApp dengan pesan yang sudah diisi. Untuk menyimpan RSVP otomatis ke database/Google Sheets diperlukan integrasi backend tambahan.
