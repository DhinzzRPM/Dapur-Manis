import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const anon = import.meta.env.VITE_SUPABASE_ANON_KEY;

const configured = Boolean(url && anon && !url.includes("your-project"));
if (!configured) {
  console.error("Supabase env missing. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in Vercel/env.");
}

// fallback URL: mencegah crash layar putih saat env belum di-set; error tampil di UI, bukan blank
export const supabase = createClient(
  url || "https://placeholder.supabase.co",
  anon || "placeholder",
  { auth: { persistSession: true, autoRefreshToken: true } },
);
export const supabaseReady = configured;

// ponytail: WA admin number lives here; move to env/DB when multi-tenant.
export const WA_NUMBER = "6281234567890"; // format: 62...
export const ADMIN_EMAIL = "dhinaropm@gmail.com"; // akun pemilik yang boleh kelola
export const rupiah = (n) => "Rp " + (n ?? 0).toLocaleString("id-ID");
