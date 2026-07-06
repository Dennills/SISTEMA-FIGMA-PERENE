import { Download, Plus, FileText, Users, DollarSign, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { CLR, TIPO_CLR, ESTADO_CLR, GUIAS_MASTER } from "../../data/constants";

const BAR_DATA = [
  { empresa: "Perene",    guias: 142 },
  { empresa: "GKO",       guias: 98  },
  { empresa: "Pao Cargo", guias: 76  },
  { empresa: "Elam",      guias: 54  },
  { empresa: "Grelan",    guias: 42  },
];

const PIE_DATA = [
  { name: "Lleno",      value: 214, color: CLR.success    },
  { name: "Vacío",      value: 138, color: CLR.primary    },
  { name: "Devolución", value: 82,  color: CLR.warning    },
  { name: "Retiro",     value: 36,  color: "#7C3AED"      },
];

const KPIS = [
  { label: "Guías de hoy",       value: "38",        sub: "+12% vs ayer",           icon: <FileText size={18} />,     color: CLR.primary,  bg: CLR.primaryLt },
  { label: "Guías en quincena",  value: "412",        sub: "1–15 Jun 2026",          icon: <TrendingUp size={18} />,   color: CLR.success,  bg: CLR.successLt },
  { label: "Conductores activos",value: "4",          sub: "R. Huanca en ruta",      icon: <Users size={18} />,        color: "#7C3AED",    bg: "#EDE9FE"     },
  { label: "Pendientes de pago", value: "S/ 84 500", sub: "18 liquidaciones",        icon: <DollarSign size={18} />,   color: CLR.warning,  bg: CLR.warningLt },
];

const ttStyle = { background: "#fff", border: `1px solid ${CLR.border}`, borderRadius: 8, color: CLR.text, fontSize: 12, fontFamily: "'Nunito', sans-serif" };

export function AdminDashboard() {
  const recent = GUIAS_MASTER.slice(0, 6);

  return (
    <div className="p-6 flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 style={{ color: CLR.text, fontSize: 20, fontWeight: 800, marginBottom: 2 }}>Panel de control</h2>
          <p style={{ color: CLR.muted, fontSize: 13 }}>Quincena del 1 al 15 de junio 2026</p>
        </div>
        <div className="flex gap-2">
          <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", borderRadius: 8, background: "#fff", border: `1px solid ${CLR.border}`, color: CLR.textSub, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
            <Download size={14} /> Exportar
          </button>
          <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", borderRadius: 8, background: CLR.primary, border: "none", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
            <Plus size={14} /> Nueva guía
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {KPIS.map((k) => (
          <div key={k.label} className="rounded-xl p-4" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
            <div className="flex items-start justify-between mb-3">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: k.bg, color: k.color }}>{k.icon}</div>
              <TrendingUp size={14} color={CLR.success} />
            </div>
            <p style={{ color: CLR.text, fontSize: 22, fontWeight: 900, lineHeight: 1 }}>{k.value}</p>
            <p style={{ color: CLR.textSub, fontSize: 12, fontWeight: 600, marginTop: 3 }}>{k.label}</p>
            <p style={{ color: k.color, fontSize: 11, marginTop: 2 }}>{k.sub}</p>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Bar */}
        <div className="xl:col-span-2 rounded-xl p-5" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 style={{ color: CLR.text, fontSize: 14, fontWeight: 700 }}>Guías por empresa</h3>
              <p style={{ color: CLR.muted, fontSize: 12 }}>Quincena actual — acumulado</p>
            </div>
            <span className="px-2.5 py-1 rounded-full" style={{ background: CLR.primaryLt, color: CLR.primary, fontSize: 11, fontWeight: 700 }}>412 total</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={BAR_DATA} barSize={32} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={CLR.border} vertical={false} />
              <XAxis dataKey="empresa" tick={{ fill: CLR.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: CLR.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={ttStyle} cursor={{ fill: `${CLR.primaryLt}` }} />
              <Bar dataKey="guias" fill={CLR.primary} radius={[5, 5, 0, 0]} name="Guías" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie */}
        <div className="rounded-xl p-5" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
          <h3 style={{ color: CLR.text, fontSize: 14, fontWeight: 700, marginBottom: 2 }}>Tipo de servicio</h3>
          <p style={{ color: CLR.muted, fontSize: 12, marginBottom: 12 }}>Distribución quincenal</p>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie data={PIE_DATA} cx="50%" cy="50%" innerRadius={40} outerRadius={64} paddingAngle={2} dataKey="value">
                {PIE_DATA.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip contentStyle={ttStyle} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-1.5 mt-2">
            {PIE_DATA.map((d) => (
              <div key={d.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                  <span style={{ color: CLR.textSub, fontSize: 12 }}>{d.name}</span>
                </div>
                <span style={{ color: CLR.text, fontSize: 12, fontWeight: 700 }}>{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent table */}
      <div className="rounded-xl overflow-hidden" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
        <div className="flex items-center justify-between px-5 py-3.5" style={{ borderBottom: `1px solid ${CLR.border}` }}>
          <h3 style={{ color: CLR.text, fontSize: 14, fontWeight: 700 }}>Guías recientes</h3>
          <span style={{ color: CLR.primary, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Ver todas →</span>
        </div>
        <div className="overflow-x-auto">
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr style={{ background: CLR.bg }}>
              {["ID Guía", "Hora", "Conductor", "Contenedor", "Ruta", "Empresa", "Tipo", "Estado"].map((h) => (
                <th key={h} style={{ color: CLR.muted, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", padding: "9px 14px", textAlign: "left", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {recent.map((r, i) => {
                const tc = TIPO_CLR[r.tipo] ?? TIPO_CLR["Lleno"];
                const ec = ESTADO_CLR[r.estado] ?? ESTADO_CLR["pendiente"];
                return (
                  <tr key={r.id} style={{ borderTop: `1px solid ${CLR.border}`, background: i % 2 === 0 ? "#fff" : CLR.bg }}>
                    <td style={{ padding: "10px 14px", color: CLR.primary, fontSize: 12, fontWeight: 700, fontFamily: "monospace" }}>{r.id}</td>
                    <td style={{ padding: "10px 14px", color: CLR.muted, fontSize: 12 }}>{r.hora}</td>
                    <td style={{ padding: "10px 14px", color: CLR.text, fontSize: 13 }}>{r.conductor}</td>
                    <td style={{ padding: "10px 14px", color: CLR.textSub, fontSize: 12, fontFamily: "monospace" }}>{r.contenedor}</td>
                    <td style={{ padding: "10px 14px", color: CLR.textSub, fontSize: 12, maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.ruta}</td>
                    <td style={{ padding: "10px 14px", color: CLR.textSub, fontSize: 13 }}>{r.empresa}</td>
                    <td style={{ padding: "10px 14px" }}><span className="px-2 py-0.5 rounded-full" style={{ background: tc.bg, color: tc.text, fontSize: 10, fontWeight: 700 }}>{r.tipo}</span></td>
                    <td style={{ padding: "10px 14px" }}><span className="px-2 py-0.5 rounded-full" style={{ background: ec.bg, color: ec.text, fontSize: 10, fontWeight: 700 }}>{ec.label}</span></td>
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
