import { useState } from "react";
import Footer from "../components/Footer.jsx";
import ProdList from "../components/ProdList.jsx";

export default function Home({ cart, setCart }) {
  const add = (p) => setCart((c) => {
    const i = c.findIndex((x) => x.id === p.id);
    if (i >= 0) return c.map((x, j) => (j === i ? { ...x, qty: x.qty + 1 } : x));
    return [...c, { id: p.id, name: p.name, price: p.price, qty: 1 }];
  });

  return (
    <>
      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-cocoa leading-tight">
            Kue &amp; Roti Rumahan,<br />Fresh Setiap Pagi
          </h1>
          <p className="mt-6 text-lg text-neutral-700 leading-relaxed">
            Dibuat dari bahan alami, tanpa pengawet. Pesan sekarang, ambil atau
            antar sampai rumah Anda.
          </p>
          <a
            href="#katalog"
            className="inline-block mt-8 bg-caramel text-white font-semibold px-8 py-3 rounded-full hover:brightness-105"
          >
            Lihat Katalog
          </a>
        </div>
        <div className="aspect-[4/3] rounded-3xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1200&q=80&auto=format&fit=crop"
            alt="Roti dan kue rumahan fresh"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* KATALOG */}
      <section id="katalog" className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-cocoa">Katalog Pilihan</h2>
          <p className="mt-2 text-neutral-600">Best seller minggu ini</p>
          <ProdList add={add} />
        </div>
      </section>

      {/* TENTANG */}
      <section id="tentang" className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="aspect-[4/3] rounded-3xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1200&q=80&auto=format&fit=crop"
            alt="Dapur pembuatan kue rumahan"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-cocoa">Tentang Dapur Manis</h2>
          <p className="mt-6 text-neutral-700 leading-relaxed">
            Berawal dari dapur rumah tahun 2019, Dapur Manis tumbuh dari pesanan
            tetangga menjadi langganan keluarga di seluruh kota. Setiap kue dibuat
            fresh setiap pagi — tanpa pengawet, tanpa pewarna berlebih.
          </p>
          <ul className="mt-6 space-y-2 text-neutral-700">
            <li>✓ Bahan alami, dipilih sendiri setiap hari</li>
            <li>✓ Dipanggil fresh setiap pagi</li>
            <li>✓ Bisa ambil di toko atau diantar</li>
          </ul>
        </div>
      </section>

      {/* TESTIMONI */}
      <section id="testimoni" className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-cocoa">Kata Mereka</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-8">
            {[
              ["Ibu Sari", "Brownies-nya lembut banget, anak-anak suka. Sudah langganan tiap minggu."],
              ["Pak Budi", "Pesan untuk arisan, datang tepat waktu dan kuenya cantik."],
              ["Rina", "Roti sobek kejunya melimpah. Delivery-nya cepat."],
            ].map(([n, t]) => (
              <figure key={n} className="bg-cream rounded-2xl p-6">
                <blockquote className="text-neutral-700">“{t}”</blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-cocoa">— {n}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}