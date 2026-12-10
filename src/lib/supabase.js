import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const anon = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!url || !anon) {
  console.error("Supabase env missing. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env");
}

export const supabase = createClient(url ?? "", anon ?? "", {
  auth: { persistSession: true, autoRefreshToken: true },
});

// ponytail: WA admin number lives here; move to env/DB when multi-tenant.
export const WA_NUMBER = "6281234567890"; // format: 62...
export const ADMIN_EMAIL = "dhinaropm@gmail.com"; // akun pemilik yang boleh kelola
export const rupiah = (n) => "Rp " + (n ?? 0).toLocaleString("id-ID");
