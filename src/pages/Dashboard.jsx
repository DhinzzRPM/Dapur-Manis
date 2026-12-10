import { useEffect, useState } from "react";
import { supabase, rupiah } from "../lib/supabase.js";

export default function Dashboard({ user, onLogout }) {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [err, setErr] = useState(null);

  async function load() {
    const [p, o] = await Promise.all([
      supabase.from("products").select("*").order("created_at"),
      supabase.from("orders").select("*").order("created_at", { ascending: false }),
    ]);
    if (p.error || o.error) return setErr((p.error ?? o.error).message);
    setProducts(p.data ?? []);
    setOrders(o.data ?? []);
  }

  useEffect(() => { load(); }, []);

  async function addProduct(e) {
    e.preventDefault();
    setErr(null);
    const { error } = await supabase.from("products")
      .insert({ name, price: Number(price) || 0 });
    if (error) return setErr(error.message);
    setName(""); setPrice(""); load();
  }

  async function toggle(p) {
    await supabase.from("products").update({ available: !p.available }).eq("id", p.id);
    load();
  }

  async function setStatus(o, status) {
    await supabase.from("orders").update({ status }).eq("id", o.id);
    load();
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-cocoa">Dashboard</h1>
        <div className="flex items-center gap-4 text-sm">
          <span className="text-neutral-600">{user.email}</span>
          <button onClick={onLogout} className="underline text-caramel">Keluar</button>
        </div>
      </div>
      {err && <p className="text-red-600 mt-4">{err}</p>}

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-cocoa">Tambah Produk</h2>
        <form onSubmit={addProduct} className="mt-4 flex flex-wrap gap-3">
          <input required className="border rounded-xl px-4 py-2 flex-1 min-w-48" placeholder="Nama produk"
            value={name} onChange={(e) => setName(e.target.value)} />
          <input required type="number" min="0" className="border rounded-xl px-4 py-2 w-40" placeholder="Harga (Rp)"
            value={price} onChange={(e) => setPrice(e.target.value)} />
          <button className="bg-caramel text-white font-semibold px-6 py-2 rounded-full">Tambah</button>
        </form>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-cocoa">Produk</h2>
        <ul className="mt-4 divide-y divide-stone-200">
          {products.map((p) => (
            <li key={p.id} className="py-3 flex items-center justify-between gap-4">
              <span>{p.name} — <b>{rupiah(p.price)}</b></span>
              <button onClick={() => toggle(p)} className="text-sm underline">
                {p.available ? "Sembunyikan" : "Tampilkan"}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-cocoa">Pesanan</h2>
        <ul className="mt-4 divide-y divide-stone-200">
          {orders.map((o) => (
            <li key={o.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
              <span>
                <b>{o.customer_name}</b> · {o.phone} · {rupiah(o.total)} · {o.status}
              </span>
              <select value={o.status} onChange={(e) => setStatus(o, e.target.value)}
                className="border rounded-lg px-2 py-1 text-sm">
                {["baru", "diproses", "dikirim", "selesai"].map((s) => <option key={s}>{s}</option>)}
              </select>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}