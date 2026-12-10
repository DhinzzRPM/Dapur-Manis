import { useState } from "react";
import { supabase } from "../lib/supabase.js";

export default function Auth({ onSuccess }) {
  const [mode, setMode] = useState("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState(null);
  const [msg, setMsg] = useState(null);

  async function submit(e) {
    e.preventDefault();
    setErr(null); setMsg(null);
    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return setErr(error.message);
      onSuccess();
    } else {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) return setErr(error.message);
      if (data.session) return onSuccess();
      setMsg("Cek email untuk konfirmasi, lalu masuk di sini.");
    }
  }

  return (
    <div className="max-w-sm mx-auto px-6 py-20">
      <div className="bg-white rounded-2xl p-8 border border-stone-200">
        <div className="flex rounded-full bg-cream p-1 mb-6">
          {["signin", "signup"].map((m) => (
            <button key={m} onClick={() => { setMode(m); setErr(null); setMsg(null); }}
              className={`flex-1 py-2 rounded-full text-sm font-semibold transition-colors ${
                mode === m ? "bg-cocoa text-white" : "text-neutral-600"
              }`}>
              {m === "signin" ? "Masuk" : "Daftar"}
            </button>
          ))}
        </div>
        <form onSubmit={submit} className="space-y-4">
          <input className="w-full border rounded-xl px-4 py-3" type="email" required
            placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="w-full border rounded-xl px-4 py-3" type="password" required minLength={6}
            placeholder="Password (min. 6)" value={password} onChange={(e) => setPassword(e.target.value)} />
          {err && <p className="text-red-600 text-sm">{err}</p>}
          {msg && <p className="text-leaf text-sm">{msg}</p>}
          <button className="w-full bg-cocoa text-white font-semibold py-3 rounded-full">
            {mode === "signin" ? "Masuk" : "Buat Akun"}
          </button>
        </form>
      </div>
    </div>
  );
}