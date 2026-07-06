import { Download, Plus, TrendingUp, TrendingDown, FileText, DollarSign, Users, Package } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";

const KPI_DATA = [
  {
    label: "Guías de hoy",
    value: "38",
    sub: "+12% vs ayer",
    up: true,
    icon: <FileText size={20} color="#3b82f6" />,
    color: "#3b82f6",
    bg: "rgba(59,130,246,0.1)",
    border: "rgba(59,130,246,0.2)",
  },
  {
    label: "Volumen quincenal",
    value: "412",
    sub: "+8% vs quincena anterior",
    up: true,
    icon: <Package size={20} color="#10b981" />,
    color: "#10b981",
    bg: "rgba(16,185,129,0.1)",
    border: "rgba(16,185,129,0.2)",
  },
  {
    label: "Pagos pendientes",
    value: "S/ 84,500",
    sub: "18 liquidaciones",
    up: false,
    icon: <DollarSign size={20} color="#f59e0b" />,
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.1)",
    border: "rgba(245,158,11,0.2)",
  },
  {
    label: "Conductores activos",
    value: "24",
    sub: "3 en ruta ahora",
    up: true,
    icon: <Users size={20} color="#a78bfa" />,
    color: "#a78bfa",
    bg: "rgba(167,139,250,0.1)",
    border: "rgba(167,139,250,0.2)",
  },
];

const BAR_DATA = [
  { empresa: "Alicorp",       guias: 87 },
  { empresa: "Backus",        guias: 64 },
  { empresa: "TASA",          guias: 52 },
  { empresa: "Gloria",        guias: 78 },
  { empresa: "Lindley",       guias: 43 },
  { empresa: "Cencosud",      guias: 38 },
  { empresa: "Saga Falabella",guias: 29 },
];

const PIE_DATA = [
  { name: "Lleno",      value: 198, color: "#10b981" },
  { name: "Vacío",      value: 112, color: "#f59e0b" },
  { name: "Devolución", value:  67, color: "#a78bfa" },
  { name: "Retiro",     value:  35, color: "#38bdf8" },
];

const RECENT = [
  { id: "GR-2026-0058", conductor: "Jorge Quispe",     empresa: "Alicorp",    tipo: "Lleno",      estado: "en-tránsito", hora: "09:41" },
  { id: "GR-2026-0057", conductor: "Luis Mamani",      empresa: "TASA",       tipo: "Vacío",      estado: "entregado",   hora: "08:15" },
  { id: "GR-2026-0056", conductor: "Carlos Huanca",    empresa: "Backus",     tipo: "Devolución", estado: "pendiente",   hora: "07:50" },
  { id: "GR-2026-0055", conductor: "Raúl Tapia",       empresa: "Gloria",     tipo: "Retiro",     estado: "entregado",   hora: "07:22" },
  { id: "GR-2026-0054", conductor: "Erick Villanueva", empresa: "Lindley",    tipo: "Lleno",      estado: "en-tránsito", hora: "06:58" },
];

const ESTADO_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  "pendiente":   { label: "Pendiente",    color: "#f59e0b", bg: "rgba(245,158,11,0.12)" },
  "en-tránsito": { label: "En tránsito", color: "#38bdf8", bg: "rgba(56,189,248,0.12)" },
  "entregado":   { label: "Entregado",   color: "#10b981", bg: "rgba(16,185,129,0.12)" },
};

const TIPO_COLOR: Record<string, string> = {
  Lleno: "#10b981", Vacío: "#f59e0b", Devolución: "#a78bfa", Retiro: "#38bdf8",
};

const customTooltipStyle = {
  background: "#1e2a45",
  border: "1px solid rgba(59,130,246,0.2)",
  borderRadius: 10,
  color: "#e2e8f0",
  fontSize: 12,
  fontFamily: "'Nunito', sans-serif",
};

export function Dashboard() {
  return (
    <div className="p-6 flex flex-col gap-6" style={{ minHeight: "100%" }}>
      {/* Page header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 style={{ color: "#f1f5f9", fontSize: 22, fontWeight: 800, marginBottom: 2 }}>Panel de Control</h2>
          <p style={{ color: "#475569", fontSize: 13 }}>Resumen operativo — 1 al 15 de junio 2026</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            className="flex items-center gap-2 px-4 py-2 rounded-xl transition-all"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#94a3b8", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}
          >
            <Download size={15} />
            Exportar
          </button>
          <button
            className="flex items-center gap-2 px-4 py-2 rounded-xl transition-all"
            style={{ background: "linear-gradient(135deg, #1d4ed8, #3b82f6)", border: "none", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", boxShadow: "0 4px 14px rgba(59,130,246,0.35)" }}
          >
            <Plus size={15} />
            Nueva guía
          </button>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {KPI_DATA.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl p-5"
            style={{ background: "#111827", border: `1px solid ${kpi.border}` }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: kpi.bg }}>
                {kpi.icon}
              </div>
              <div className="flex items-center gap-1" style={{ color: kpi.up ? "#10b981" : "#f59e0b", fontSize: 11, fontWeight: 700 }}>
                {kpi.up ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
              </div>
            </div>
            <p style={{ color: "#f1f5f9", fontSize: 26, fontWeight: 800, lineHeight: 1 }}>{kpi.value}</p>
            <p style={{ color: "#64748b", fontSize: 12, fontWeight: 600, marginTop: 4 }}>{kpi.label}</p>
            <p style={{ color: kpi.up ? "#10b981" : "#f59e0b", fontSize: 11, marginTop: 3 }}>{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Bar chart */}
        <div className="xl:col-span-2 rounded-2xl p-5" style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 style={{ color: "#f1f5f9", fontSize: 15, fontWeight: 700 }}>Guías por empresa</h3>
              <p style={{ color: "#475569", fontSize: 12 }}>Quincena actual — total acumulado</p>
            </div>
            <span style={{ color: "#3b82f6", fontSize: 11, fontWeight: 700, background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)", padding: "3px 10px", borderRadius: 20 }}>412 guías</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={BAR_DATA} barSize={28} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="empresa" tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={customTooltipStyle} cursor={{ fill: "rgba(59,130,246,0.06)" }} />
              <Bar dataKey="guias" fill="url(#blueGrad)" radius={[6, 6, 0, 0]} name="Guías" />
              <defs>
                <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#1d4ed8" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div className="rounded-2xl p-5" style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="mb-4">
            <h3 style={{ color: "#f1f5f9", fontSize: 15, fontWeight: 700 }}>Tipos de servicio</h3>
            <p style={{ color: "#475569", fontSize: 12 }}>Distribución quincenal</p>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={PIE_DATA} cx="50%" cy="50%" innerRadius={45} outerRadius={72} paddingAngle={3} dataKey="value">
                {PIE_DATA.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={customTooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-2 mt-2">
            {PIE_DATA.map((d) => (
              <div key={d.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                  <span style={{ color: "#94a3b8", fontSize: 12 }}>{d.name}</span>
                </div>
                <span style={{ color: "#e2e8f0", fontSize: 12, fontWeight: 700 }}>{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent guides */}
      <div className="rounded-2xl overflow-hidden" style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
          <h3 style={{ color: "#f1f5f9", fontSize: 15, fontWeight: 700 }}>Guías recientes</h3>
          <span style={{ color: "#3b82f6", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Ver todas →</span>
        </div>
        <div className="overflow-x-auto">
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "rgba(255,255,255,0.02)" }}>
                {["ID Guía", "Hora", "Conductor", "Empresa", "Tipo", "Estado"].map((h) => (
                  <th key={h} style={{ color: "#334155", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", padding: "10px 16px", textAlign: "left" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {RECENT.map((row, i) => {
                const estado = ESTADO_CONFIG[row.estado];
                return (
                  <tr
                    key={row.id}
                    style={{ borderTop: "1px solid rgba(255,255,255,0.03)", background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)" }}
                  >
                    <td style={{ padding: "11px 16px", color: "#60a5fa", fontSize: 13, fontWeight: 700, fontFamily: "monospace" }}>{row.id}</td>
                    <td style={{ padding: "11px 16px", color: "#64748b", fontSize: 12 }}>{row.hora}</td>
                    <td style={{ padding: "11px 16px", color: "#cbd5e1", fontSize: 13 }}>{row.conductor}</td>
                    <td style={{ padding: "11px 16px", color: "#94a3b8", fontSize: 13 }}>{row.empresa}</td>
                    <td style={{ padding: "11px 16px" }}>
                      <span style={{ color: TIPO_COLOR[row.tipo], fontSize: 12, fontWeight: 700 }}>{row.tipo}</span>
                    </td>
                    <td style={{ padding: "11px 16px" }}>
                      <span className="px-2.5 py-1 rounded-full" style={{ background: estado.bg, color: estado.color, fontSize: 11, fontWeight: 700 }}>
                        {estado.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
