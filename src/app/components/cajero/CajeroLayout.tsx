import { useState } from "react";
import { DollarSign, Users, FileText, LogOut, ChevronRight, Truck } from "lucide-react";
import { CajeroLiquidacion } from "./CajeroLiquidacion";
import { CLR } from "../../data/constants";

type Tab = "liquidacion" | "conductores" | "reportes";
const NAV: { id: Tab; label: string; icon: React.ReactNode; impl: boolean }[] = [
  { id: "liquidacion",  label: "Liquidaciones",  icon: <DollarSign size={16} />, impl: true  },
  { id: "conductores",  label: "Conductores",    icon: <Users size={16} />,      impl: false },
  { id: "reportes",     label: "Reportes",       icon: <FileText size={16} />,   impl: false },
];

export function CajeroLayout({ onExit }: { onExit: () => void }) {
  const [tab, setTab] = useState<Tab>("liquidacion");

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: CLR.bg, fontFamily: "'Nunito', sans-serif" }}>
      {/* Sidebar */}
      <aside className="flex flex-col flex-shrink-0" style={{ width: 210, background: "#fff", borderRight: `1px solid ${CLR.border}` }}>
        <div className="flex items-center gap-2.5 px-4 py-4" style={{ borderBottom: `1px solid ${CLR.border}` }}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#7C3AED" }}>
            <Truck size={16} color="white" />
          </div>
          <div>
            <p style={{ color: CLR.muted, fontSize: 9, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em" }}>Perene Transport</p>
            <p style={{ color: CLR.text, fontSize: 12, fontWeight: 800 }}>Cajero</p>
          </div>
        </div>
        <nav className="flex-1 px-2 py-3">
          {NAV.map((item) => {
            const active = tab === item.id;
            return (
              <button key={item.id} onClick={() => { if (item.impl) setTab(item.id); }}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg mb-0.5"
                style={{ background: active ? CLR.primaryLt : "transparent", border: active ? `1px solid ${CLR.border}` : "1px solid transparent", color: active ? CLR.primary : item.impl ? CLR.textSub : "#C8D8E8", fontWeight: active ? 700 : 500, fontSize: 13, textAlign: "left", cursor: item.impl ? "pointer" : "default", fontFamily: "inherit" }}
              >
                <span style={{ color: active ? CLR.primary : item.impl ? "#9AB3CC" : "#C8D8E8" }}>{item.icon}</span>
                <span className="flex-1">{item.label}</span>
                {!item.impl && <span style={{ color: "#C8D8E8", fontSize: 10 }}>Pronto</span>}
                {active && <ChevronRight size={13} color={CLR.primary} />}
              </button>
            );
          })}
        </nav>
        <div className="px-2 py-3" style={{ borderTop: `1px solid ${CLR.border}` }}>
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: CLR.bg }}>
            <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#7C3AED" }}>
              <span style={{ color: "#fff", fontSize: 10, fontWeight: 800 }}>CA</span>
            </div>
            <div className="flex-1 min-w-0">
              <p style={{ color: CLR.text, fontSize: 11, fontWeight: 700 }}>Cajero Principal</p>
              <p style={{ color: CLR.muted, fontSize: 10 }}>caja@perene.pe</p>
            </div>
            <button onClick={onExit} style={{ background: "none", border: "none", cursor: "pointer", color: CLR.muted }}>
              <LogOut size={13} />
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="flex-shrink-0 flex items-center gap-3 px-6 py-3" style={{ background: "#fff", borderBottom: `1px solid ${CLR.border}`, height: 52 }}>
          <span style={{ color: "#B0C4D8", fontSize: 12 }}>Cajero</span>
          <ChevronRight size={13} color="#B0C4D8" />
          <span style={{ color: CLR.primary, fontSize: 13, fontWeight: 700 }}>{NAV.find((n) => n.id === tab)?.label}</span>
          <div className="ml-auto">
            <span style={{ color: CLR.muted, fontSize: 12 }}>{new Date().toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" })}</span>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "thin", scrollbarColor: `${CLR.border} ${CLR.bg}` }}>
          {tab === "liquidacion" && <CajeroLiquidacion />}
        </main>
      </div>
    </div>
  );
}
