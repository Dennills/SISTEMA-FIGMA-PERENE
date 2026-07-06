import { useState } from "react";
import { ConductorApp } from "./components/conductor/ConductorApp";
import { AdminLayout } from "./components/admin2/AdminLayout";
import { CajeroLayout } from "./components/cajero/CajeroLayout";
import { Smartphone, LayoutDashboard, DollarSign, Truck } from "lucide-react";
import { CLR } from "./data/constants";

type Role = "conductor" | "admin" | "cajero";

const ROLES: { id: Role; label: string; sub: string; icon: React.ReactNode; color: string }[] = [
  { id: "conductor", label: "Conductor",     sub: "Vista móvil • R. Huanca",    icon: <Truck size={22} />,          color: CLR.primary     },
  { id: "admin",     label: "Administrador", sub: "Panel de control web",        icon: <LayoutDashboard size={22} />, color: "#0C447C"       },
  { id: "cajero",    label: "Cajero",        sub: "Liquidaciones quincenales",   icon: <DollarSign size={22} />,     color: "#7C3AED"       },
];

export default function App() {
  const [role, setRole] = useState<Role | null>(null);

  if (role === "admin")    return <AdminLayout onExit={() => setRole(null)} />;
  if (role === "cajero")   return <CajeroLayout onExit={() => setRole(null)} />;

  return (
    <div className="min-h-screen flex flex-col" style={{ background: CLR.bg, fontFamily: "'Nunito', sans-serif" }}>
      {/* Top header */}
      <header style={{ background: "#fff", borderBottom: `1px solid ${CLR.border}` }}>
        <div className="flex items-center justify-between px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: CLR.primary }}>
              <Truck size={18} color="white" />
            </div>
            <div>
              <p style={{ color: CLR.muted, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.14em" }}>Perene Transport</p>
              <p style={{ color: CLR.text, fontSize: 15, fontWeight: 800, lineHeight: 1 }}>Sistema de Guías de Remisión</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full" style={{ background: CLR.successLt, border: `1px solid ${CLR.success}30` }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: CLR.success }} />
            <span style={{ color: CLR.success, fontSize: 11, fontWeight: 700 }}>Sistema activo</span>
          </div>
        </div>
      </header>

      {/* Role selector */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="text-center mb-10">
          <p style={{ color: CLR.muted, fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 8 }}>Selecciona tu rol para continuar</p>
          <h1 style={{ color: CLR.text, fontSize: 26, fontWeight: 900, lineHeight: 1.2 }}>Elige una vista del sistema</h1>
          <p style={{ color: CLR.muted, fontSize: 14, marginTop: 8 }}>Prototipo de alta fidelidad — Perene, GKO, Pao Cargo, Elam, Grelan</p>
        </div>

        <div className="flex flex-wrap justify-center gap-5 max-w-3xl w-full">
          {ROLES.map((r) => (
            <button
              key={r.id}
              onClick={() => setRole(r.id)}
              className="flex flex-col items-start gap-4 p-6 rounded-2xl transition-all text-left"
              style={{
                background: "#fff",
                border: `1.5px solid ${CLR.border}`,
                cursor: "pointer",
                fontFamily: "inherit",
                width: 220,
                boxShadow: "0 1px 3px rgba(12,44,84,0.06)",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.border = `1.5px solid ${r.color}`; (e.currentTarget as HTMLButtonElement).style.boxShadow = `0 4px 16px rgba(12,44,84,0.12)`; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.border = `1.5px solid ${CLR.border}`; (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 1px 3px rgba(12,44,84,0.06)"; }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${r.color}15`, color: r.color }}>
                {r.icon}
              </div>
              <div>
                <p style={{ color: CLR.text, fontSize: 16, fontWeight: 800, marginBottom: 3 }}>{r.label}</p>
                <p style={{ color: CLR.muted, fontSize: 12 }}>{r.sub}</p>
              </div>
              <div className="flex items-center gap-1.5" style={{ color: r.color, fontSize: 12, fontWeight: 700 }}>
                Ingresar →
              </div>
            </button>
          ))}
        </div>

        {/* Conductor mobile preview embedded */}
        {role === "conductor" && (
          <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(12,44,84,0.5)" }}>
            <div className="flex flex-col items-center gap-5">
              <div className="flex items-center justify-between w-full" style={{ maxWidth: 390 }}>
                <p style={{ color: "#fff", fontSize: 13, fontWeight: 700 }}>Vista Conductor · Móvil</p>
                <button onClick={() => setRole(null)} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 8, color: "#fff", padding: "5px 12px", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>✕ Cerrar</button>
              </div>
              <ConductorApp />
            </div>
          </div>
        )}

        {/* Info section */}
        <div className="mt-14 max-w-2xl w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: "Empresas del grupo", items: ["Perene", "GKO", "Pao Cargo", "Elam", "Grelan"] },
              { title: "Terminales portuarios", items: ["APM Terminals", "DP World (DPW)"] },
              { title: "Almacenes origen", items: ["Almacén Gambetta", "Almacén Lurín", "Almacén Ate", "Almacén Callao"] },
            ].map((block) => (
              <div key={block.title} className="rounded-xl p-4" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
                <p style={{ color: CLR.muted, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>{block.title}</p>
                <div className="flex flex-wrap gap-1.5">
                  {block.items.map((item) => (
                    <span key={item} className="px-2 py-0.5 rounded-full" style={{ background: CLR.primaryLt, color: CLR.primary, fontSize: 11, fontWeight: 600 }}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer style={{ borderTop: `1px solid ${CLR.border}`, background: "#fff" }}>
        <div className="text-center py-4">
          <p style={{ color: CLR.muted, fontSize: 12 }}>© 2026 Perene Transport · Sistema de Guías de Remisión · Lima, Perú</p>
        </div>
      </footer>
    </div>
  );
}
