import { useEffect, useState } from "react";
import { supabase, rupiah, supabaseReady } from "../lib/supabase.js";

export default function ProdList({ add }) {
  const [items, setItems] = useState([]);
  const [err, setErr] = useState(null);

  useEffect(() => {
    if (!supabaseReady) {
      return setErr("Koneksi database belum dikonfigurasi.");
    }
    supabase
      .from("products")
      .select("*")
      .eq("available", true)
      .order("created_at", { ascending: true })
      .then(({ data, error }) => (error ? setErr(error.message) : setItems(data ?? [])));
  }, []);

  if (err) return <p className="text-red-600 my-8">Gagal memuat produk: {err}</p>;

  return (
    <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {items.map((p) => (
        <div key={p.id} className="bg-cream rounded-2xl overflow-hidden">
          <div className="aspect-[16/10] overflow-hidden">
            {p.image_url ? (
              <img
                src={p.image_url}
                alt={p.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            ) : (
              <div className="w-full h-full" style={{ background: "linear-gradient(135deg,#e8a87c,#c2855b)" }} />
            )}
          </div>
          <div className="p-6">
            <h3 className="text-xl font-semibold text-cocoa">{p.name}</h3>
            <p className="mt-1 text-sm text-neutral-600 line-clamp-2">{p.description}</p>
            <p className="mt-3 text-lg font-bold text-caramel">{rupiah(p.price)}</p>
            <button
              onClick={() => add(p)}
              className="mt-4 bg-caramel text-white font-semibold px-6 py-2 rounded-full hover:brightness-105"
            >
              + Pesan
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}