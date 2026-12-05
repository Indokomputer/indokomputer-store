# INDOKOMPUTER Store

Template awal website katalog INDOKOMPUTER (HTML, CSS, JavaScript) yang dapat di-deploy ke Vercel.

## Isi
- Katalog responsif dengan kategori dan pencarian
- Keranjang belanja tersimpan di browser
- Tombol checkout WhatsApp (aktif setelah nomor toko diatur)
- Informasi toko dan kontak

## Cara pakai
1. Unggah seluruh isi folder ini ke repository GitHub `indokomputer-store`.
2. Di Vercel, import repository tersebut.
3. Framework Preset: **Other**.
4. Build Command: kosongkan / nonaktifkan jika tersedia.
5. Output Directory: `.` (root folder).
6. Deploy.

## Penyesuaian penting sebelum digunakan
- Buka `app.js`, isi `WHATSAPP_NUMBER` dengan nomor toko format internasional, tanpa tanda `+`.
- Data produk di array `products` masih contoh. Ganti dengan katalog asli, harga, deskripsi, dan stok.
- Foto produk, tautan Shopee, akun admin, pengelolaan produk dari dashboard, database pesanan, dan pembayaran online belum diaktifkan pada template awal ini. Itu memerlukan tahap backend/database dan konfigurasi lanjutan.
