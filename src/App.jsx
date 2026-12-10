import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Checkout from "./pages/Checkout.jsx";
import Auth from "./pages/Auth.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import { supabase, ADMIN_EMAIL } from "./lib/supabase.js";

export default function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const go = (p) => { setPage(p); window.scrollTo(0, 0); };

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null)).catch(() => {});
    let sub;
    try {
      const { data } = supabase.auth.onAuthStateChange((_e, s) => setUser(s?.user ?? null));
      sub = data?.subscription;
    } catch {}
    return () => sub?.unsubscribe();
  }, []);

  async function logout() {
    await supabase.auth.signOut();
    setUser(null);
    go("home");
  }

  const isOwner = user?.email === ADMIN_EMAIL;

  return (
    <div className="min-h-screen bg-cream">
      <Navbar cartCount={cart.reduce((a, x) => a + x.qty, 0)} go={go} user={user} onLogout={logout} />
      {page === "home" && <Home cart={cart} setCart={setCart} />}
      {page === "checkout" && <Checkout cart={cart} setCart={setCart} />}
      {page === "auth" && <Auth onSuccess={() => go(isOwner ? "dashboard" : "home")} />}
      {page === "dashboard" && (
        user && isOwner ? <Dashboard user={user} onLogout={logout} />
          : user ? <p className="p-16 text-center">Akun ini bukan admin toko.</p>
          : <Auth onSuccess={() => go("dashboard")} />
      )}
    </div>
  );
}