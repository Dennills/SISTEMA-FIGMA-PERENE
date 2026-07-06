import { useState } from "react";
import { Eye, EyeOff, Truck } from "lucide-react";

export function ConductorLogin({ onLogin }: { onLogin: () => void }) {
  const [user, setUser]     = useState("r.huanca");
  const [pass, setPass]     = useState("••••••••");
  const [showP, setShowP]   = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 900);
  };

  const inp: React.CSSProperties = {
    width: "100%", boxSizing: "border-box",
    background: "#F5F9FD", border: "1px solid #D0DFF0", borderRadius: 8,
    color: "#0C2D54", fontSize: 14, padding: "11px 14px", outline: "none", fontFamily: "inherit",
  };

  return (
    <div className="flex flex-col h-full" style={{ background: "#185FA5" }}>
      {/* Hero */}
      <div className="flex flex-col items-center justify-center flex-1 px-8 pt-4 pb-6" style={{ maxHeight: 220 }}>
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-3" style={{ background: "rgba(255,255,255,0.15)", border: "1.5px solid rgba(255,255,255,0.3)" }}>
          <Truck size={30} color="white" />
        </div>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 600 }}>Perene Transport</p>
        <h1 style={{ color: "#fff", fontSize: 18, fontWeight: 800, textAlign: "center", lineHeight: 1.3, marginTop: 4 }}>
          Sistema de Guías<br />de Remisión
        </h1>
      </div>

      {/* Card */}
      <div className="flex-1 flex flex-col rounded-t-3xl px-7 pt-7 pb-4 overflow-y-auto" style={{ background: "#F0F5FA" }}>
        <p style={{ color: "#0C447C", fontSize: 16, fontWeight: 800, marginBottom: 4 }}>Iniciar sesión</p>
        <p style={{ color: "#5A7FA8", fontSize: 13, marginBottom: 22 }}>Accede con tus credenciales de conductor</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label style={{ color: "#0C447C", fontSize: 12, fontWeight: 700, display: "block", marginBottom: 5 }}>Usuario *</label>
            <input value={user} onChange={(e) => setUser(e.target.value)} style={inp} placeholder="usuario" />
          </div>
          <div>
            <label style={{ color: "#0C447C", fontSize: 12, fontWeight: 700, display: "block", marginBottom: 5 }}>Contraseña *</label>
            <div className="relative">
              <input
                type={showP ? "text" : "password"}
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                style={{ ...inp, paddingRight: 42 }}
                placeholder="contraseña"
              />
              <button type="button" onClick={() => setShowP(!showP)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#9AB3CC" }}>
                {showP ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%", height: 46, borderRadius: 8, background: loading ? "#9AB3CC" : "#185FA5",
              color: "#fff", fontWeight: 700, fontSize: 15, border: "none", cursor: loading ? "not-allowed" : "pointer",
              fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 4,
            }}
          >
            {loading && <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />}
            {loading ? "Ingresando..." : "Iniciar sesión"}
          </button>

          <button type="button" style={{ background: "none", border: "none", cursor: "pointer", color: "#185FA5", fontSize: 13, fontWeight: 700, fontFamily: "inherit", marginTop: 4 }}>
            ¿Olvidaste tu contraseña?
          </button>
        </form>
      </div>
    </div>
  );
}
