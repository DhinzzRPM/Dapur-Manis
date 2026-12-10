import { useState } from "react";
import { supabase, rupiah, WA_NUMBER } from "../lib/supabase.js";

export default function Checkout({ cart, setCart }) {
  const [form, setForm] = useState({ customer_name: "", phone: "", address: "", note: "" });
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(null);
  const [err, setErr] = useState(null);

  const total = cart.reduce((a, x) => a + x.qty * x.price, 0);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    if (cart.length === 0) return setErr("Keranjang masih kosong.");
    if (!form.customer_name.trim() || !form.phone.trim()) return setErr("Nama dan nomor WA wajib diisi.");
    setSending(true);
    setErr(null);
    const orderId = crypto.randomUUID();
    const { error: e1 } = await supabase
      .from("orders")
      .insert({ id: orderId, ...form, total });
    if (e1) { setSending(false); return setErr("Gagal simpan pesanan: " + e1.message); }
    const { error: e2 } = await supabase.from("order_items").insert(
      cart.map((x) => ({ order_id: orderId, product_id: x.id, name: x.name, qty: x.qty, price: x.price }))
    );
    setSending(false);
    if (e2) return setErr("Pesanan tersimpan tapi item gagal: " + e2.message);
    setDone({ id: orderId, total, customer_name: form.customer_name });
    setCart([]);
  }

  if (done) {
    const waText = encodeURIComponent(
      `Halo Dapur Manis, saya ${done.customer_name} baru saja order (ID ${done.id.slice(0, 8)}) total ${rupiah(done.total)}.`
    );
    return (
      <div className="max-w-xl mx-auto px-6 py-24 text-center">
        <h1 className="text-3xl font-bold text-cocoa">Pesanan Diterima!</h1>
        <p className="mt-4">Total: <b>{rupiah(done.total)}</b></p>
        <p className="mt-2 text-neutral-600">Kami akan menghubungi via WhatsApp untuk konfirmasi.</p>
        <a
          href={`https://wa.me/${WA_NUMBER}?text=${waText}`}
          target="_blank"
          rel="noreferrer"
          className="inline-block mt-6 bg-caramel text-white font-semibold px-8 py-3 rounded-full"
        >
          Konfirmasi via WhatsApp
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
      <div>
        <h1 className="text-3xl font-bold text-cocoa">Checkout</h1>
        {cart.length === 0 ? (
          <p className="mt-6 text-neutral-600">Keranjang kosong.</p>
        ) : (
          <ul className="mt-6 divide-y divide-stone-200">
            {cart.map((x) => (
              <li key={x.id} className="py-4 flex justify-between gap-4">
                <span>{x.name} × {x.qty}</span>
                <span className="font-semibold">{rupiah(x.qty * x.price)}</span>
              </li>
            ))}
            <li className="py-4 flex justify-between text-lg font-bold text-cocoa">
              <span>Total</span>
              <span>{rupiah(total)}</span>
            </li>
          </ul>
        )}
      </div>

      <form onSubmit={submit} className="space-y-4">
        <input required className="w-full border rounded-xl px-4 py-3" placeholder="Nama"
          value={form.customer_name} onChange={set("customer_name")} />
        <input required className="w-full border rounded-xl px-4 py-3" placeholder="Nomor WhatsApp (62…)"
          value={form.phone} onChange={set("phone")} />
        <textarea className="w-full border rounded-xl px-4 py-3" rows={2} placeholder="Alamat"
          value={form.address} onChange={set("address")} />
        <textarea className="w-full border rounded-xl px-4 py-3" rows={2} placeholder="Catatan (opsional)"
          value={form.note} onChange={set("note")} />
        {err && <p className="text-red-600 text-sm">{err}</p>}
        <button disabled={sending}
          className="w-full bg-caramel text-white font-semibold py-3 rounded-full disabled:opacity-60">
          {sending ? "Memproses…" : `Pesan Sekarang · ${rupiah(total)}`}
        </button>
      </form>
    </div>
  );
}
