import { useState } from "react";
import {
  LayoutDashboard, FileText, MapPin, DollarSign, Users, Building2,
  Settings, LogOut, Container, ChevronRight, Menu, X
} from "lucide-react";
import { Dashboard } from "./Dashboard";
import { Guias } from "./Guias";
import { Trazabilidad } from "./Trazabilidad";
import { Liquidaciones } from "./Liquidaciones";

export type AdminTab = "dashboard" | "guias" | "seguimiento" | "liquidaciones" | "conductores" | "empresas" | "configuracion";

interface AdminPanelProps {
  onExit: () => void;
}

const NAV_ITEMS: { id: AdminTab; label: string; icon: React.ReactNode; badge?: number }[] = [
  { id: "dashboard",      label: "Panel de control", icon: <LayoutDashboard size={18} /> },
  { id: "guias",          label: "Guías",            icon: <FileText size={18} />, badge: 12 },
  { id: "seguimiento",    label: "Seguimiento",      icon: <MapPin size={18} /> },
  { id: "liquidaciones",  label: "Liquidaciones",    icon: <DollarSign size={18} />, badge: 3 },
  { id: "conductores",    label: "Conductores",      icon: <Users size={18} /> },
  { id: "empresas",       label: "Empresas",         icon: <Building2 size={18} /> },
  { id: "configuracion",  label: "Configuración",    icon: <Settings size={18} /> },
];

const IMPLEMENTED: AdminTab[] = ["dashboard", "guias", "seguimiento", "liquidaciones"];

export function AdminPanel({ onExit }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "#0b0f1a", fontFamily: "'Nunito', sans-serif" }}>
      {/* Sidebar overlay (mobile) */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className="fixed lg:relative z-40 flex flex-col h-full transition-transform duration-300"
        style={{
          width: 240,
          background: "linear-gradient(180deg, #0d1220 0%, #0f1628 100%)",
          borderRight: "1px solid rgba(59,130,246,0.1)",
          transform: sidebarOpen ? "translateX(0)" : undefined,
          flexShrink: 0,
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-5" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #1d4ed8, #3b82f6)", flexShrink: 0 }}>
            <Container size={18} color="white" />
          </div>
          <div>
            <p style={{ color: "#60a5fa", fontSize: 10, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase" }}>Perene Transport</p>
            <p style={{ color: "#f1f5f9", fontSize: 12, fontWeight: 700, lineHeight: 1.2 }}>Admin Panel</p>
          </div>
          <button className="lg:hidden ml-auto" onClick={() => setSidebarOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "#64748b" }}>
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
          <p style={{ color: "#334155", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "0 10px 8px" }}>Principal</p>
          {NAV_ITEMS.slice(0, 4).map((item) => {
            const isActive = activeTab === item.id;
            const isImpl = IMPLEMENTED.includes(item.id);
            return (
              <button
                key={item.id}
                onClick={() => { if (isImpl) { setActiveTab(item.id); setSidebarOpen(false); } }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1 transition-all"
                style={{
                  background: isActive ? "linear-gradient(135deg, rgba(29,78,216,0.25), rgba(59,130,246,0.15))" : "transparent",
                  border: isActive ? "1px solid rgba(59,130,246,0.25)" : "1px solid transparent",
                  color: isActive ? "#60a5fa" : isImpl ? "#94a3b8" : "#334155",
                  cursor: isImpl ? "pointer" : "not-allowed",
                  fontWeight: isActive ? 700 : 500,
                  fontSize: 14,
                  textAlign: "left",
                  fontFamily: "inherit",
                }}
              >
                <span style={{ color: isActive ? "#3b82f6" : isImpl ? "#475569" : "#1e293b" }}>{item.icon}</span>
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <span className="px-1.5 py-0.5 rounded-full" style={{ background: "#1d4ed8", color: "#fff", fontSize: 10, fontWeight: 700 }}>
                    {item.badge}
                  </span>
                )}
                {isActive && <ChevronRight size={14} />}
              </button>
            );
          })}

          <p style={{ color: "#334155", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "12px 10px 8px" }}>Gestión</p>
          {NAV_ITEMS.slice(4).map((item) => (
            <button
              key={item.id}
              disabled
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1"
              style={{
                background: "transparent",
                border: "1px solid transparent",
                color: "#1e293b",
                cursor: "not-allowed",
                fontWeight: 500,
                fontSize: 14,
                textAlign: "left",
                fontFamily: "inherit",
              }}
            >
              <span style={{ color: "#1e293b" }}>{item.icon}</span>
              <span className="flex-1">{item.label}</span>
              <span style={{ color: "#1e293b", fontSize: 10 }}>Pronto</span>
            </button>
          ))}
        </nav>

        {/* User footer */}
        <div className="px-3 py-3" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl" style={{ background: "rgba(255,255,255,0.03)" }}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "linear-gradient(135deg, #1d4ed8, #3b82f6)" }}>
              <span style={{ color: "white", fontSize: 12, fontWeight: 800 }}>AD</span>
            </div>
            <div className="flex-1 min-w-0">
              <p style={{ color: "#e2e8f0", fontSize: 12, fontWeight: 700 }}>Administrador</p>
              <p style={{ color: "#475569", fontSize: 10 }}>admin@perene.com</p>
            </div>
            <button onClick={onExit} style={{ background: "none", border: "none", cursor: "pointer", color: "#475569" }} title="Cerrar sesión">
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="flex-shrink-0 flex items-center gap-4 px-6 py-3" style={{ background: "#0d1220", borderBottom: "1px solid rgba(59,130,246,0.08)", height: 56 }}>
          <button className="lg:hidden" onClick={() => setSidebarOpen(true)} style={{ background: "none", border: "none", cursor: "pointer", color: "#64748b" }}>
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-2">
            <span style={{ color: "#334155", fontSize: 13 }}>Panel Admin</span>
            <ChevronRight size={14} color="#334155" />
            <span style={{ color: "#60a5fa", fontSize: 13, fontWeight: 700 }}>
              {NAV_ITEMS.find((n) => n.id === activeTab)?.label}
            </span>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <div className="px-3 py-1 rounded-full flex items-center gap-1.5" style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.25)" }}>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#10b981" }} />
              <span style={{ color: "#10b981", fontSize: 11, fontWeight: 700 }}>Sistema activo</span>
            </div>
            <span style={{ color: "#334155", fontSize: 12 }}>Hoy, {new Date().toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" })}</span>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "thin", scrollbarColor: "#1e293b #0b0f1a" }}>
          {activeTab === "dashboard"     && <Dashboard />}
          {activeTab === "guias"         && <Guias />}
          {activeTab === "seguimiento"   && <Trazabilidad />}
          {activeTab === "liquidaciones" && <Liquidaciones />}
        </main>
      </div>
    </div>
  );
}
