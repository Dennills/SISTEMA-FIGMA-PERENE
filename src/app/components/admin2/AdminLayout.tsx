import { useState } from "react";
import { LayoutDashboard, FileText, MapPin, Users, Building2, Settings, ChevronRight, LogOut, Truck, Car, DollarSign, BarChart2, Bell, ClipboardList } from "lucide-react";
import { AdminDashboard } from "./AdminDashboard";
import { AdminGuias } from "./AdminGuias";
import { AdminTrazabilidad } from "./AdminTrazabilidad";
import { AdminConductores } from "./AdminConductores";
import { AdminAlertas } from "./AdminAlertas";
import { AdminAsistencia } from "./AdminAsistencia";
import { AdminVehiculos } from "./AdminVehiculos";
import { AdminMapa } from "./AdminMapa";
import { CLR } from "../../data/constants";

type Tab = "dashboard" | "guias" | "trazabilidad" | "conductores" | "asistencia" | "vehiculos" | "mapa" | "empresas" | "liquidaciones" | "reportes" | "alertas" | "config";

const NAV: { id: Tab; label: string; icon: React.ReactNode; badge?: number; impl: boolean; group?: string }[] = [
  { id: "dashboard",    label: "Dashboard",        icon: <LayoutDashboard size={16} />, impl: true,  group: "Principal" },
  { id: "guias",        label: "Guías",            icon: <FileText size={16} />,        badge: 12,   impl: true,  group: "Principal" },
  { id: "trazabilidad", label: "Seguimiento",      icon: <MapPin size={16} />,          impl: true,  group: "Principal" },
  { id: "mapa",         label: "Mapa en vivo",     icon: <Truck size={16} />,           impl: true,  group: "Principal" },
  { id: "conductores",  label: "Conductores",      icon: <Users size={16} />,           impl: true,  group: "Gestión" },
  { id: "asistencia",   label: "Asistencia",       icon: <ClipboardList size={16} />,   impl: true,  group: "Gestión" },
  { id: "vehiculos",    label: "Vehículos",        icon: <Car size={16} />,             impl: true,  group: "Gestión" },
  { id: "empresas",     label: "Empresas",         icon: <Building2 size={16} />,       impl: false, group: "Gestión" },
  { id: "liquidaciones",label: "Liquidaciones",    icon: <DollarSign size={16} />,      impl: false, group: "Finanzas" },
  { id: "reportes",     label: "Reportes",         icon: <BarChart2 size={16} />,       impl: false, group: "Finanzas" },
  { id: "alertas",      label: "Alertas",          icon: <Bell size={16} />,            badge: 4,    impl: true,  group: "Sistema" },
  { id: "config",       label: "Configuración",    icon: <Settings size={16} />,        impl: false, group: "Sistema" },
];

export function AdminLayout({ onExit }: { onExit: () => void }) {
  const [tab, setTab] = useState<Tab>("dashboard");

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: CLR.bg, fontFamily: "'Nunito', sans-serif" }}>
      {/* Sidebar */}
      <aside className="flex flex-col flex-shrink-0" style={{ width: 220, background: "#fff", borderRight: `1px solid ${CLR.border}` }}>
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-4 py-4" style={{ borderBottom: `1px solid ${CLR.border}` }}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: CLR.primary }}>
            <Truck size={16} color="white" />
          </div>
          <div>
            <p style={{ color: CLR.muted, fontSize: 9, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em" }}>Perene Transport</p>
            <p style={{ color: CLR.text, fontSize: 12, fontWeight: 800 }}>Administrador</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-2 py-3 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
          {(["Principal", "Gestión", "Finanzas", "Sistema"] as const).map((group) => {
            const items = NAV.filter((n) => n.group === group);
            return (
              <div key={group} className="mb-3">
                <p style={{ color: "#B0C4D8", fontSize: 9, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "0 10px 5px" }}>{group}</p>
                {items.map((item) => {
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => { if (item.impl) setTab(item.id); }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg mb-0.5 transition-all"
                      style={{
                        background: active ? CLR.primaryLt : "transparent",
                        border: active ? `1px solid ${CLR.border}` : "1px solid transparent",
                        color: active ? CLR.primary : item.impl ? CLR.textSub : "#B0C4D8",
                        fontWeight: active ? 700 : 500,
                        fontSize: 13,
                        textAlign: "left",
                        cursor: item.impl ? "pointer" : "default",
                        fontFamily: "inherit",
                      }}
                    >
                      <span style={{ color: active ? CLR.primary : item.impl ? "#9AB3CC" : "#C8D8E8" }}>{item.icon}</span>
                      <span className="flex-1">{item.label}</span>
                      {item.badge && <span className="px-1.5 py-0.5 rounded-full" style={{ background: item.id === "alertas" ? CLR.danger : CLR.primary, color: "#fff", fontSize: 9, fontWeight: 700 }}>{item.badge}</span>}
                      {active && <ChevronRight size={13} color={CLR.primary} />}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </nav>

        {/* User */}
        <div className="px-2 py-3" style={{ borderTop: `1px solid ${CLR.border}` }}>
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: CLR.bg }}>
            <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: CLR.primary }}>
              <span style={{ color: "#fff", fontSize: 10, fontWeight: 800 }}>AD</span>
            </div>
            <div className="flex-1 min-w-0">
              <p style={{ color: CLR.text, fontSize: 11, fontWeight: 700 }}>Admin General</p>
              <p style={{ color: CLR.muted, fontSize: 10 }}>admin@perene.pe</p>
            </div>
            <button onClick={onExit} style={{ background: "none", border: "none", cursor: "pointer", color: CLR.muted }}>
              <LogOut size={13} />
            </button>
          </div>
        </div>
      </aside>

      {/* Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="flex-shrink-0 flex items-center gap-3 px-6 py-3" style={{ background: "#fff", borderBottom: `1px solid ${CLR.border}`, height: 52 }}>
          <span style={{ color: "#B0C4D8", fontSize: 12 }}>Admin</span>
          <ChevronRight size={13} color="#B0C4D8" />
          <span style={{ color: CLR.primary, fontSize: 13, fontWeight: 700 }}>
            {tab === "asistencia" ? "Asistencia de Conductores" : tab === "alertas" ? "Sistema de Alertas" : tab === "vehiculos" ? "Documentos de Vehículos" : tab === "mapa" ? "Mapa en Vivo" : NAV.find((n) => n.id === tab)?.label}
          </span>
          <div className="ml-auto flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{ background: CLR.successLt, border: `1px solid ${CLR.success}20` }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: CLR.success }} />
              <span style={{ color: CLR.success, fontSize: 11, fontWeight: 700 }}>Sistema activo</span>
            </div>
            <span style={{ color: CLR.muted, fontSize: 12 }}>{new Date().toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" })}</span>
          </div>
        </header>

        <main className="flex-1 overflow-hidden" style={{ overflowY: tab === "mapa" ? "hidden" : "auto", scrollbarWidth: "thin", scrollbarColor: `${CLR.border} ${CLR.bg}` }}>
          {tab === "dashboard"    && <AdminDashboard />}
          {tab === "guias"        && <AdminGuias />}
          {tab === "trazabilidad" && <AdminTrazabilidad />}
          {tab === "conductores"  && <AdminConductores />}
          {tab === "asistencia"   && <AdminAsistencia />}
          {tab === "vehiculos"    && <AdminVehiculos />}
          {tab === "mapa"         && <AdminMapa />}
          {tab === "alertas"      && <AdminAlertas />}
        </main>
      </div>
    </div>
  );
}
