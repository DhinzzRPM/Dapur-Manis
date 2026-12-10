import { useState } from "react";

export default function Navbar({ cartCount = 0, go, user, onLogout }) {
  const [open, setOpen] = useState(false);
  const isOwner = user?.email === "dhinaropm@gmail.com";
  const nav = (p) => { setOpen(false); go(p); };
  const link = "block w-full text-left py-2 text-neutral-800 hover:text-caramel transition-colors";

  return (
    <>
      <header className="sticky top-0 z-10 bg-cream/90 backdrop-blur border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setOpen(true)}
              aria-label="Menu"
              className="flex flex-col gap-1.5 p-2 -ml-2"
            >
              <span className="w-6 h-0.5 bg-cocoa rounded" />
              <span className="w-6 h-0.5 bg-cocoa rounded" />
              <span className="w-6 h-0.5 bg-cocoa rounded" />
            </button>
            <button onClick={() => nav("home")} className="text-2xl font-bold text-cocoa">
              Dapur Manis
            </button>
          </div>

          <button
            onClick={() => nav("checkout")}
            className="relative bg-caramel text-white font-semibold px-5 py-2 rounded-full"
          >
            Pesan
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-cocoa text-white text-xs w-6 h-6 rounded-full grid place-items-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 z-20 transition-opacity ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={() => setOpen(false)}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 left-0 h-full w-2/3 max-w-xs bg-white z-30 shadow-xl transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center gap-3 pb-6 border-b border-stone-200">
            <div className="w-12 h-12 rounded-full bg-caramel text-white grid place-items-center font-bold text-lg">
              {(user?.email ?? "D")[0].toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-cocoa truncate">
                {user?.email ?? "Tamu"}
              </p>
              {user && <button onClick={() => { setOpen(false); onLogout(); }} className="text-xs text-caramel underline">Keluar</button>}
            </div>
          </div>

          <nav className="flex-1 py-6 space-y-1">
            <button className={link} onClick={() => nav("home")}>Beranda</button>
            <button className={link} onClick={() => nav("home")}>Katalog</button>
            <button className={link} onClick={() => nav("home")}>Tentang</button>
            {isOwner && (
              <button className={link} onClick={() => nav("dashboard")}>Dashboard</button>
            )}
          </nav>

          <div className="pt-6 border-t border-stone-200 space-y-2">
            {user ? (
              <p className="text-xs text-neutral-500">
                Masuk sebagai <b>{user.email}</b>
              </p>
            ) : (
              <>
                <button onClick={() => nav("auth")} className="w-full bg-cocoa text-white font-semibold py-2.5 rounded-full">
                  Masuk
                </button>
                <button onClick={() => nav("auth")} className="w-full border border-cocoa text-cocoa font-semibold py-2.5 rounded-full">
                  Daftar
                </button>
              </>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}