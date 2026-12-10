import { WA_NUMBER } from "../lib/supabase.js";

export default function Footer() {
  return (
    <footer className="bg-cocoa text-cream py-12 mt-16">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-2xl font-bold">Dapur Manis</p>
        <p className="mt-4">Jl. Melati No. 12, Yogyakarta</p>
        <a
          href={`https://wa.me/${WA_NUMBER}`}
          target="_blank"
          rel="noreferrer"
          className="inline-block mt-2 underline hover:text-amber"
        >
          +62 812-3456-7890
        </a>
        <p className="mt-8 text-sm text-cream/70">© 2026 Dapur Manis. All rights reserved.</p>
      </div>
    </footer>
  );
}
