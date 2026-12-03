# Ruang Lestari — Dashboard Keberlanjutan

Starter website dashboard yang terinspirasi dari pola umum workspace keberlanjutan. Nama, desain, dan implementasinya dibuat mandiri; bukan salinan kode atau aset TRISAKU.

## Fitur
- Dashboard ringkasan proyek dan aktivitas
- Tambah, filter, dan hapus proyek
- Catat dan hapus aktivitas
- Laporan ringkas dan ekspor CSV
- Pengaturan nama administrator/workspace
- Data disimpan pada `localStorage` browser
- Desain responsif untuk desktop dan ponsel

## Menjalankan di komputer
1. Install Node.js versi LTS.
2. Ekstrak ZIP ini.
3. Buka terminal pada folder proyek.
4. Jalankan:
   ```bash
   npm install
   npm run dev
   ```
5. Buka alamat lokal yang ditampilkan Vite.

## Deploy ke Vercel
1. Upload folder proyek ke repository GitHub.
2. Masuk ke https://vercel.com dan pilih **Add New → Project**.
3. Import repository tersebut.
4. Framework: Vite. Build command: `npm run build`. Output directory: `dist`.
5. Klik **Deploy**.

## Catatan penting sebelum dipakai sungguhan
Versi ini adalah prototipe front-end yang langsung bisa dijalankan. Data disimpan di browser masing-masing melalui `localStorage`; belum ada login aman, database online, sinkronisasi multi-user, kontrol akses, atau backup server. Untuk penggunaan organisasi/komersial, sambungkan backend seperti Supabase atau Firebase, siapkan autentikasi dan aturan akses, lalu uji keamanan dan alur datanya.

Jangan gunakan nama/logo TRISAKU atau menyalin kode, gambar, maupun konten pihak lain tanpa izin. Tentukan nama dan aset orisinal sebelum pengajuan HKI.
