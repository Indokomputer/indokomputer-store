# INDOKOMPUTER Store

Website katalog statis (HTML/CSS/JavaScript) yang memakai Supabase untuk login admin dan penyimpanan produk.

## Isi paket
- `index.html`, `style.css`, `app.js`: katalog publik dan keranjang.
- `admin.html`, `admin.js`: login admin serta tambah, edit, hapus, dan pengaturan tampil/sembunyi produk.
- `supabase-config.js`: Project URL dan Publishable Key Supabase.
- `supabase-setup.sql`: tabel, Row Level Security (RLS), dan kebijakan akses.

## Setup Supabase (wajib satu kali)
1. Buka project Supabase yang sudah dibuat.
2. Buka **SQL Editor** > **New query**.
3. Buka `supabase-setup.sql`, salin seluruh isinya, tempel di SQL Editor, lalu klik **Run**.
4. Buka **Authentication** > **Users** > **Add user**. Buat email dan password admin.
5. Setelah user dibuat, salin UUID user tersebut.
6. Kembali ke SQL Editor, jalankan perintah berikut dengan UUID asli (ganti teks contoh):
   ```sql
   insert into public.admin_users (user_id) values ('GANTI-DENGAN-UUID-USER-ADMIN');
   ```
7. Jangan aktifkan pendaftaran publik untuk pengunjung. Buat akun admin secara manual dari dashboard Supabase.

## Cara deploy
Paket ini berupa HTML/CSS/JS biasa, bukan Next.js. Deploy di Vercel dengan Framework Preset **Other**, Output Directory `.` dan tanpa build command. Pastikan semua file di folder ini berada di root repository.

## Menggunakan website
- Pengunjung membuka alamat website untuk melihat produk aktif.
- Admin membuka `https://ALAMAT-WEBSITE/admin.html`, lalu login memakai email/password yang dibuat di Supabase.
- Admin dapat menambah, mengubah, menghapus, serta menyembunyikan produk.

## Catatan keamanan dan konfigurasi
- `supabase-config.js` menggunakan **Publishable Key**, yang memang boleh berada di browser. Jangan pernah memasukkan `service_role` atau secret key ke file website.
- Hak admin dibatasi melalui tabel `admin_users` dan kebijakan RLS. Hanya UUID yang didaftarkan di tabel itu yang dapat mengelola produk.
- Isi `WHATSAPP_NUMBER` di bagian atas `app.js` jika checkout WhatsApp ingin diaktifkan.
- Foto produk dan pembayaran online belum disiapkan pada versi ini.
