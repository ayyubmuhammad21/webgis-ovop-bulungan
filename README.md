# WebGIS Potensi Desa & UMKM Kabupaten Bulungan

Aplikasi WebGIS interaktif berbasis **React.js + Supabase + Vercel** dengan **Clean Architecture** dan layout responsif **Flexbox**.

## Cara Menjalankan Langsung (Siap Jalan)
1. Jalankan `npm install`
2. Jalankan `npm run dev` (aplikasi otomatis memakai dataset awal Kabupaten Bulungan jika `.env` Supabase belum diisi)
3. Untuk menghubungkan database Supabase & Login Admin:
   - Jalankan `supabase/schema.sql` di SQL Editor Supabase
   - Isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` pada file `.env`
   - Restart `npm run dev`
