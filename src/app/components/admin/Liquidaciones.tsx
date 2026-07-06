import { useState, useMemo } from "react";
import { FileDown, CheckCircle2, Clock, DollarSign, FileText, ChevronDown, TrendingUp, AlertTriangle, Eye } from "lucide-react";

interface LiquidacionRow {
  id: string;
  conductor: string;
  empresa: string;
  guias: number;
  tarifa: number;
  adicionales: number;
  descuentos: number;
  total: number;
  estado: "validado" | "pendiente" | "observado";
  periodo: string;
}

const DATA: LiquidacionRow[] = [
  { id: "LIQ-001", conductor: "Jorge Quispe",      empresa: "Alicorp",       guias: 28, tarifa: 320, adicionales:  480, descuentos: 120, total:  9320, estado: "validado",   periodo: "1–15 Jun 2026" },
  { id: "LIQ-002", conductor: "Luis Mamani",        empresa: "TASA",          guias: 21, tarifa: 310, adicionales:  210, descuentos:   0, total:  6720, estado: "validado",   periodo: "1–15 Jun 2026" },
  { id: "LIQ-003", conductor: "Carlos Huanca",      empresa: "Backus",        guias: 19, tarifa: 300, adicionales:  150, descuentos:  50, total:  5800, estado: "pendiente",  periodo: "1–15 Jun 2026" },
  { id: "LIQ-004", conductor: "Raúl Tapia",         empresa: "Gloria",        guias: 24, tarifa: 315, adicionales:  320, descuentos:   0, total:  7880, estado: "validado",   periodo: "1–15 Jun 2026" },
  { id: "LIQ-005", conductor: "Erick Villanueva",   empresa: "Lindley",       guias: 16, tarifa: 295, adicionales:   80, descuentos:  40, total:  4760, estado: "observado",  periodo: "1–15 Jun 2026" },
  { id: "LIQ-006", conductor: "Pedro Condori",      empresa: "Cencosud",      guias: 22, tarifa: 310, adicionales:  240, descuentos:   0, total:  7060, estado: "validado",   periodo: "1–15 Jun 2026" },
  { id: "LIQ-007", conductor: "José Flores",        empresa: "Saga Falabella",guias: 14, tarifa: 290, adicionales:   60, descuentos:  30, total:  4090, estado: "pendiente",  periodo: "1–15 Jun 2026" },
  { id: "LIQ-008", conductor: "Miguel Ramos",       empresa: "Backus",        guias: 18, tarifa: 300, adicionales:  120, descuentos:   0, total:  5520, estado: "validado",   periodo: "1–15 Jun 2026" },
  { id: "LIQ-009", conductor: "Héctor Sánchez",     empresa: "Alicorp",       guias: 25, tarifa: 320, adicionales:  400, descuentos:  80, total:  8320, estado: "pendiente",  periodo: "1–15 Jun 2026" },
  { id: "LIQ-010", conductor: "Walter Cárdenas",    empresa: "Gloria",        guias: 20, tarifa: 315, adicionales:  180, descuentos:   0, total:  6480, estado: "validado",   periodo: "1–15 Jun 2026" },
  { id: "LIQ-011", conductor: "Roberto Lazo",       empresa: "TASA",          guias: 17, tarifa: 310, adicionales:  100, descuentos:  20, total:  5350, estado: "observado",  periodo: "1–15 Jun 2026" },
  { id: "LIQ-012", conductor: "Felipe Ccama",       empresa: "Lindley",       guias: 12, tarifa: 295, adicionales:   40, descuentos:   0, total:  3580, estado: "pendiente",  periodo: "1–15 Jun 2026" },
];

const ESTADO_CONFIG: Record<string, { label: string; color: string; bg: string; icon: React.ReactNode }> = {
  validado:  { label: "Validado",   color: "#10b981", bg: "rgba(16,185,129,0.12)",  icon: <CheckCircle2 size={12} /> },
  pendiente: { label: "Pendiente",  color: "#f59e0b", bg: "rgba(245,158,11,0.12)",  icon: <Clock size={12} /> },
  observado: { label: "Observado",  color: "#ef4444", bg: "rgba(239,68,68,0.12)",   icon: <AlertTriangle size={12} /> },
};

const PERIODOS = ["1–15 Jun 2026", "16–30 May 2026", "1–15 May 2026"];

function fmt(n: number) { return `S/ ${n.toLocaleString("es-PE", { minimumFractionDigits: 2 })}`; }

export function Liquidaciones() {
  const [periodo, setPeriodo] = useState("1–15 Jun 2026");
  const [filtroEstado, setFiltroEstado] = useState("Todos");
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const filtered = useMemo(() =>
    DATA.filter((r) => filtroEstado === "Todos" || r.estado === filtroEstado),
    [filtroEstado]
  );

  const totales = useMemo(() => ({
    guias:    filtered.reduce((a, r) => a + r.guias, 0),
    monto:    filtered.reduce((a, r) => a + r.total, 0),
    validados: DATA.filter((r) => r.estado === "validado").length,
    pendientes: DATA.filter((r) => r.estado === "pendiente").length,
    observados: DATA.filter((r) => r.estado === "observado").length,
  }), [filtered]);

  const toggleAll = () => {
    if (selected.size === filtered.length) setSelected(new Set());
    else setSelected(new Set(filtered.map((r) => r.id)));
  };

  const toggleRow = (id: string) => {
    setSelected((prev) => { const s = new Set(prev); s.has(id) ? s.delete(id) : s.add(id); return s; });
  };

  return (
    <div className="p-6 flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 style={{ color: "#f1f5f9", fontSize: 22, fontWeight: 800, marginBottom: 2 }}>Liquidación Quincenal</h2>
          <p style={{ color: "#475569", fontSize: 13 }}>Gestión de pagos a conductores — {periodo}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <select
              value={periodo}
              onChange={(e) => setPeriodo(e.target.value)}
              style={{ appearance: "none", background: "#1e2a45", border: "1px solid rgba(59,130,246,0.2)", borderRadius: 10, color: "#e2e8f0", fontSize: 13, padding: "8px 32px 8px 12px", outline: "none", cursor: "pointer", fontFamily: "inherit" }}
            >
              {PERIODOS.map((p) => <option key={p} value={p} style={{ background: "#1e2a45" }}>{p}</option>)}
            </select>
            <ChevronDown size={13} color="#3b82f6" style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
          </div>
          <button
            className="flex items-center gap-2 px-4 py-2 rounded-xl"
            style={{ background: "linear-gradient(135deg, #1d4ed8, #3b82f6)", border: "none", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", boxShadow: "0 4px 14px rgba(59,130,246,0.35)" }}
          >
            <FileDown size={15} />
            Exportar PDF
          </button>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total albaranes",       value: String(totales.guias),     sub: "guías procesadas",          icon: <FileText size={18} color="#3b82f6" />,   bg: "rgba(59,130,246,0.1)",   border: "rgba(59,130,246,0.2)",   color: "#3b82f6" },
          { label: "Importe total a pagar", value: fmt(totales.monto),        sub: `${filtered.length} conductores`,icon: <DollarSign size={18} color="#10b981" />, bg: "rgba(16,185,129,0.1)",   border: "rgba(16,185,129,0.2)",   color: "#10b981" },
          { label: "Validaciones pendientes",value: String(totales.pendientes),sub: "requieren revisión",        icon: <Clock size={18} color="#f59e0b" />,        bg: "rgba(245,158,11,0.1)",   border: "rgba(245,158,11,0.2)",   color: "#f59e0b" },
          { label: "Con observaciones",     value: String(totales.observados), sub: "a corregir",                icon: <AlertTriangle size={18} color="#ef4444" />,bg: "rgba(239,68,68,0.08)",   border: "rgba(239,68,68,0.2)",    color: "#ef4444" },
        ].map((kpi) => (
          <div key={kpi.label} className="rounded-2xl p-5" style={{ background: "#111827", border: `1px solid ${kpi.border}` }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: kpi.bg }}>{kpi.icon}</div>
            <p style={{ color: "#f1f5f9", fontSize: 24, fontWeight: 800, lineHeight: 1 }}>{kpi.value}</p>
            <p style={{ color: "#64748b", fontSize: 12, fontWeight: 600, marginTop: 4 }}>{kpi.label}</p>
            <p style={{ color: kpi.color, fontSize: 11, marginTop: 2 }}>{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* Summary bar */}
      <div className="rounded-2xl p-4 flex items-center gap-6 flex-wrap" style={{ background: "linear-gradient(135deg, rgba(29,78,216,0.12), rgba(59,130,246,0.06))", border: "1px solid rgba(59,130,246,0.15)" }}>
        <TrendingUp size={16} color="#3b82f6" />
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#10b981" }} />
          <span style={{ color: "#94a3b8", fontSize: 12 }}>{totales.validados} validados</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#f59e0b" }} />
          <span style={{ color: "#94a3b8", fontSize: 12 }}>{totales.pendientes} pendientes</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#ef4444" }} />
          <span style={{ color: "#94a3b8", fontSize: 12 }}>{totales.observados} observados</span>
        </div>
        <div className="ml-auto">
          <span style={{ color: "#60a5fa", fontSize: 13, fontWeight: 800 }}>TOTAL: {fmt(totales.monto)}</span>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden" style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.05)" }}>
        {/* Table toolbar */}
        <div className="flex items-center gap-3 px-5 py-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
          <h3 style={{ color: "#f1f5f9", fontSize: 14, fontWeight: 700, flex: 1 }}>
            Detalle de conductores
            {selected.size > 0 && <span style={{ color: "#60a5fa", marginLeft: 8, fontSize: 12 }}>({selected.size} seleccionados)</span>}
          </h3>
          <div className="relative">
            <select
              value={filtroEstado}
              onChange={(e) => setFiltroEstado(e.target.value)}
              style={{ appearance: "none", background: "#1e2a45", border: "1px solid rgba(59,130,246,0.18)", borderRadius: 8, color: "#94a3b8", fontSize: 12, padding: "6px 28px 6px 10px", outline: "none", cursor: "pointer", fontFamily: "inherit" }}
            >
              {["Todos", "validado", "pendiente", "observado"].map((e) => (
                <option key={e} value={e} style={{ background: "#1e2a45" }}>{e === "Todos" ? "Todos los estados" : ESTADO_CONFIG[e].label}</option>
              ))}
            </select>
            <ChevronDown size={11} color="#3b82f6" style={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
          </div>
          {selected.size > 0 && (
            <button
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg"
              style={{ background: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.25)", color: "#10b981", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}
            >
              <CheckCircle2 size={13} />
              Validar selección
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 860 }}>
            <thead>
              <tr style={{ background: "rgba(255,255,255,0.02)" }}>
                <th style={{ width: 40, padding: "12px 14px", textAlign: "center" }}>
                  <input
                    type="checkbox"
                    checked={selected.size === filtered.length && filtered.length > 0}
                    onChange={toggleAll}
                    style={{ accentColor: "#3b82f6", cursor: "pointer" }}
                  />
                </th>
                {["ID Liq.", "Conductor", "Empresa", "N° Guías", "Tarifa base", "Adicionales", "Descuentos", "Total a pagar", "Estado", ""].map((h) => (
                  <th key={h} style={{ color: "#334155", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", padding: "12px 14px", textAlign: h === "Total a pagar" ? "right" : "left", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((row, i) => {
                const est = ESTADO_CONFIG[row.estado];
                const isSelected = selected.has(row.id);
                return (
                  <tr
                    key={row.id}
                    style={{
                      borderTop: "1px solid rgba(255,255,255,0.03)",
                      background: isSelected ? "rgba(59,130,246,0.06)" : i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)",
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={(e) => { if (!isSelected) e.currentTarget.style.background = "rgba(59,130,246,0.03)"; }}
                    onMouseLeave={(e) => { if (!isSelected) e.currentTarget.style.background = i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)"; }}
                  >
                    <td style={{ padding: "12px 14px", textAlign: "center" }}>
                      <input type="checkbox" checked={isSelected} onChange={() => toggleRow(row.id)} style={{ accentColor: "#3b82f6", cursor: "pointer" }} />
                    </td>
                    <td style={{ padding: "12px 14px", color: "#60a5fa", fontSize: 12, fontWeight: 700, fontFamily: "monospace" }}>{row.id}</td>
                    <td style={{ padding: "12px 14px" }}>
                      <p style={{ color: "#e2e8f0", fontSize: 13, fontWeight: 600 }}>{row.conductor}</p>
                    </td>
                    <td style={{ padding: "12px 14px", color: "#94a3b8", fontSize: 13 }}>{row.empresa}</td>
                    <td style={{ padding: "12px 14px", textAlign: "center" }}>
                      <span className="px-2 py-0.5 rounded-full" style={{ background: "rgba(59,130,246,0.1)", color: "#60a5fa", fontSize: 12, fontWeight: 700 }}>{row.guias}</span>
                    </td>
                    <td style={{ padding: "12px 14px", color: "#94a3b8", fontSize: 13 }}>{fmt(row.tarifa)}</td>
                    <td style={{ padding: "12px 14px", color: "#10b981", fontSize: 13, fontWeight: 600 }}>+{fmt(row.adicionales)}</td>
                    <td style={{ padding: "12px 14px", color: "#ef4444", fontSize: 13 }}>-{fmt(row.descuentos)}</td>
                    <td style={{ padding: "12px 14px", textAlign: "right" }}>
                      <span style={{ color: "#f1f5f9", fontSize: 14, fontWeight: 800 }}>{fmt(row.total)}</span>
                    </td>
                    <td style={{ padding: "12px 14px" }}>
                      <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full w-fit" style={{ background: est.bg, color: est.color, fontSize: 11, fontWeight: 700, whiteSpace: "nowrap" }}>
                        {est.icon}
                        {est.label}
                      </span>
                    </td>
                    <td style={{ padding: "12px 14px" }}>
                      <button style={{ background: "none", border: "none", cursor: "pointer", color: "#475569", padding: 4 }} title="Ver detalle">
                        <Eye size={14} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>

            {/* Totals row */}
            <tfoot>
              <tr style={{ borderTop: "2px solid rgba(59,130,246,0.2)", background: "rgba(59,130,246,0.04)" }}>
                <td colSpan={3} />
                <td style={{ padding: "12px 14px", color: "#60a5fa", fontSize: 12, fontWeight: 800 }}>TOTALES</td>
                <td style={{ padding: "12px 14px", textAlign: "center" }}>
                  <span className="px-2 py-0.5 rounded-full" style={{ background: "rgba(59,130,246,0.15)", color: "#60a5fa", fontSize: 13, fontWeight: 800 }}>{totales.guias}</span>
                </td>
                <td />
                <td style={{ padding: "12px 14px", color: "#10b981", fontSize: 13, fontWeight: 700 }}>
                  +{fmt(filtered.reduce((a, r) => a + r.adicionales, 0))}
                </td>
                <td style={{ padding: "12px 14px", color: "#ef4444", fontSize: 13, fontWeight: 700 }}>
                  -{fmt(filtered.reduce((a, r) => a + r.descuentos, 0))}
                </td>
                <td style={{ padding: "12px 14px", textAlign: "right" }}>
                  <span style={{ color: "#60a5fa", fontSize: 16, fontWeight: 900 }}>{fmt(totales.monto)}</span>
                </td>
                <td colSpan={2} />
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
