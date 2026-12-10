# Dapur Manis

Website UMKM bakery fullstack: katalog, keranjang, checkout, dashboard admin.

## Stack
- Vite + React + Tailwind CSS v4
- Supabase (Postgres, RLS, Auth)

## Fitur
- Katalog produk live dari Supabase
- Keranjang + checkout → pesanan masuk database
- Konfirmasi via WhatsApp
- Auth email/password (Masuk / Daftar)
- Dashboard admin: kelola produk, status pesanan
- RLS: publik hanya baca katalog & buat pesanan; kelola produk khusus pemilik

## Setup lokal
```sh
npm install
cp .env.example .env   # isi kredensial Supabase
npm run dev
```

`.env`:
```env
VITE_SUPABASE_URL=https://<ref>.supabase.co
VITE_SUPABASE_ANON_KEY=<anon key>
```

## Deploy (Vercel)
Framework Vite, build `npm run build`, output `dist`.
Set `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` di Environment Variables.
Tambahkan domain Vercel ke Supabase Auth → URL Configuration.

## Kustomisasi
- Nomor WhatsApp & email admin: `src/lib/supabase.js`
- Warna tema: `src/index.css` (`@theme`)