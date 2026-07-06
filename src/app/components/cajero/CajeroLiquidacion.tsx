import { useState, useMemo } from "react";
import { FileDown, DollarSign, FileText, Clock, CheckCircle2, AlertTriangle, ChevronDown, X, Eye } from "lucide-react";
import { CLR, CONDUCTORES_LIST, EMPRESAS, TIPO_CLR, GUIAS_MASTER } from "../../data/constants";

interface Liq { id: string; conductor: string; empresa: string; guias: number; tarifa: number; adicionales: number; descuentos: number; total: number; estado: "validado" | "pendiente" | "observado"; }

const DATA: Liq[] = [
  { id: "L-001", conductor: "R. Huanca", empresa: "Perene",    guias: 28, tarifa: 320, adicionales: 480, descuentos: 120, total: 9320,  estado: "validado"  },
  { id: "L-002", conductor: "J. Quispe", empresa: "GKO",        guias: 21, tarifa: 310, adicionales: 210, descuentos:   0, total: 6720,  estado: "validado"  },
  { id: "L-003", conductor: "C. Flores", empresa: "Pao Cargo",  guias: 19, tarifa: 300, adicionales: 150, descuentos:  50, total: 5800,  estado: "pendiente" },
  { id: "L-004", conductor: "M. Torres", empresa: "Elam",       guias: 24, tarifa: 315, adicionales: 320, descuentos:   0, total: 7880,  estado: "observado" },
  { id: "L-005", conductor: "R. Huanca", empresa: "Grelan",     guias: 16, tarifa: 295, adicionales:  80, descuentos:  40, total: 4760,  estado: "validado"  },
];

const PERIODOS = ["1 al 15 de junio 2026", "16 al 30 de mayo 2026", "1 al 15 de mayo 2026"];

const ESTADO_CFG: Record<string, { label: string; text: string; bg: string; icon: React.ReactNode }> = {
  validado:  { label: "Validado",   text: CLR.success, bg: CLR.successLt, icon: <CheckCircle2 size={12} /> },
  pendiente: { label: "Pendiente",  text: CLR.warning, bg: CLR.warningLt, icon: <Clock size={12} /> },
  observado: { label: "Observado",  text: CLR.danger,  bg: CLR.dangerLt,  icon: <AlertTriangle size={12} /> },
};

function fmt(n: number) { return `S/ ${n.toLocaleString("es-PE", { minimumFractionDigits: 2 })}`; }

interface DetalleProps { liq: Liq; onClose: () => void; }
function Detalle({ liq, onClose }: DetalleProps) {
  const guias = GUIAS_MASTER.filter((g) => g.conductor === liq.conductor).slice(0, 6);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(12,44,84,0.35)" }} onClick={onClose}>
      <div className="rounded-2xl shadow-2xl overflow-hidden" style={{ background: "#fff", width: "min(96vw, 560px)", maxHeight: "90vh", display: "flex", flexDirection: "column" }} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: `1px solid ${CLR.border}` }}>
          <div>
            <p style={{ color: CLR.muted, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>Detalle de liquidación</p>
            <h3 style={{ color: CLR.text, fontSize: 16, fontWeight: 800 }}>{liq.conductor} · {liq.empresa}</h3>
          </div>
          <button onClick={onClose} style={{ background: CLR.bg, border: `1px solid ${CLR.border}`, borderRadius: 8, color: CLR.muted, padding: 6, cursor: "pointer", display: "flex" }}>
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5" style={{ scrollbarWidth: "none" }}>
          {/* Summary cards */}
          <div className="grid grid-cols-3 gap-3 mb-5">
            {[
              { l: "Guías",       v: String(liq.guias), color: CLR.primary,  bg: CLR.primaryLt },
              { l: "Adicionales", v: fmt(liq.adicionales), color: CLR.success, bg: CLR.successLt },
              { l: "Descuentos",  v: fmt(liq.descuentos),  color: CLR.danger,  bg: CLR.dangerLt  },
            ].map(({ l, v, color, bg }) => (
              <div key={l} className="rounded-xl p-3 text-center" style={{ background: bg }}>
                <p style={{ color, fontSize: 16, fontWeight: 800 }}>{v}</p>
                <p style={{ color, fontSize: 10, fontWeight: 700, marginTop: 2 }}>{l}</p>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="rounded-xl px-5 py-4 mb-5 flex items-center justify-between" style={{ background: CLR.primaryLt, border: `1px solid ${CLR.border}` }}>
            <span style={{ color: CLR.primaryDk, fontSize: 13, fontWeight: 600 }}>Total a pagar</span>
            <span style={{ color: CLR.primary, fontSize: 22, fontWeight: 900 }}>{fmt(liq.total)}</span>
          </div>

          {/* Breakdown by tipo */}
          <h4 style={{ color: CLR.text, fontSize: 13, fontWeight: 700, marginBottom: 10 }}>Desglose por tipo de guía</h4>
          {["Lleno", "Vacío", "Devolución", "Retiro"].map((tipo) => {
            const count = GUIAS_MASTER.filter((g) => g.conductor === liq.conductor && g.tipo === tipo).length;
            const tc = TIPO_CLR[tipo];
            if (!count) return null;
            return (
              <div key={tipo} className="flex items-center justify-between py-2.5" style={{ borderBottom: `1px solid ${CLR.bg}` }}>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full" style={{ background: tc.bg, color: tc.text, fontSize: 10, fontWeight: 700 }}>{tipo}</span>
                  <span style={{ color: CLR.textSub, fontSize: 13 }}>{count} guía{count !== 1 ? "s" : ""}</span>
                </div>
                <span style={{ color: CLR.text, fontSize: 13, fontWeight: 700 }}>{fmt(count * liq.tarifa)}</span>
              </div>
            );
          })}

          {/* Guía list sample */}
          <h4 style={{ color: CLR.text, fontSize: 13, fontWeight: 700, marginTop: 16, marginBottom: 10 }}>Últimas guías del período</h4>
          {guias.map((g) => {
            const tc = TIPO_CLR[g.tipo];
            return (
              <div key={g.id} className="flex items-center justify-between py-2" style={{ borderBottom: `1px solid ${CLR.bg}` }}>
                <div>
                  <p style={{ color: CLR.primary, fontSize: 12, fontWeight: 700, fontFamily: "monospace" }}>{g.id}</p>
                  <p style={{ color: CLR.muted, fontSize: 11 }}>{g.ruta}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full" style={{ background: tc.bg, color: tc.text, fontSize: 9, fontWeight: 700 }}>{g.tipo}</span>
                  <span style={{ color: CLR.text, fontSize: 12, fontWeight: 700 }}>{fmt(liq.tarifa)}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="flex gap-3 px-6 py-4" style={{ borderTop: `1px solid ${CLR.border}` }}>
          <button style={{ flex: 1, height: 44, borderRadius: 8, background: CLR.primary, border: "none", color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            <FileDown size={16} /> Exportar comprobante PDF
          </button>
          <button onClick={onClose} style={{ height: 44, borderRadius: 8, background: CLR.bg, border: `1px solid ${CLR.border}`, color: CLR.textSub, fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: "inherit", padding: "0 16px" }}>
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}

export function CajeroLiquidacion() {
  const [periodo, setPeriodo]     = useState(PERIODOS[0]);
  const [filtroEst, setFiltroEst] = useState("Todos");
  const [selected, setSelected]   = useState<Set<string>>(new Set());
  const [detalle, setDetalle]     = useState<Liq | null>(null);

  const filtered = useMemo(() => filtroEst === "Todos" ? DATA : DATA.filter((r) => r.estado === filtroEst), [filtroEst]);

  const totales = useMemo(() => ({
    guias: filtered.reduce((a, r) => a + r.guias, 0),
    monto: filtered.reduce((a, r) => a + r.total, 0),
    pendientes: DATA.filter((r) => r.estado === "pendiente").length,
    observados: DATA.filter((r) => r.estado === "observado").length,
  }), [filtered]);

  const toggleAll = () => selected.size === filtered.length ? setSelected(new Set()) : setSelected(new Set(filtered.map((r) => r.id)));
  const toggleRow = (id: string) => setSelected((p) => { const s = new Set(p); s.has(id) ? s.delete(id) : s.add(id); return s; });

  return (
    <div className="p-6 flex flex-col gap-5">
      {detalle && <Detalle liq={detalle} onClose={() => setDetalle(null)} />}

      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 style={{ color: CLR.text, fontSize: 20, fontWeight: 800, marginBottom: 2 }}>Liquidación quincenal</h2>
          <p style={{ color: CLR.muted, fontSize: 13 }}>Período: {periodo}</p>
        </div>
        <div className="flex gap-2 items-center">
          <div className="relative">
            <select value={periodo} onChange={(e) => setPeriodo(e.target.value)} style={{ appearance: "none", background: "#fff", border: `1px solid ${CLR.border}`, borderRadius: 8, color: CLR.text, fontSize: 13, padding: "8px 32px 8px 12px", outline: "none", cursor: "pointer", fontFamily: "inherit", fontWeight: 600, backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%235A7FA8' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 9px center" }}>
              {PERIODOS.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
          <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", borderRadius: 8, background: CLR.primary, border: "none", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
            <FileDown size={14} /> Exportar PDF
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { l: "Total albaranes",       v: String(totales.guias),  sub: "guías procesadas",     icon: <FileText size={18} />,     color: CLR.primary, bg: CLR.primaryLt },
          { l: "Importe total",         v: fmt(totales.monto),     sub: `${filtered.length} conductores`, icon: <DollarSign size={18} />,   color: CLR.success, bg: CLR.successLt },
          { l: "Validaciones pendientes",v: String(totales.pendientes), sub: "requieren revisión", icon: <Clock size={18} />,        color: CLR.warning, bg: CLR.warningLt },
          { l: "Con observaciones",     v: String(totales.observados), sub: "a corregir",        icon: <AlertTriangle size={18} />, color: CLR.danger,  bg: CLR.dangerLt  },
        ].map((k) => (
          <div key={k.l} className="rounded-xl p-4" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
            <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-3" style={{ background: k.bg, color: k.color }}>{k.icon}</div>
            <p style={{ color: CLR.text, fontSize: 22, fontWeight: 900, lineHeight: 1 }}>{k.v}</p>
            <p style={{ color: CLR.textSub, fontSize: 12, fontWeight: 600, marginTop: 3 }}>{k.l}</p>
            <p style={{ color: k.color, fontSize: 11, marginTop: 2 }}>{k.sub}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-xl overflow-hidden" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
        <div className="flex items-center gap-3 px-5 py-3.5" style={{ borderBottom: `1px solid ${CLR.border}` }}>
          <h3 style={{ color: CLR.text, fontSize: 14, fontWeight: 700, flex: 1 }}>
            Detalle de conductores
            {selected.size > 0 && <span style={{ color: CLR.primary, marginLeft: 8, fontSize: 12 }}>({selected.size} seleccionados)</span>}
          </h3>
          <select value={filtroEst} onChange={(e) => setFiltroEst(e.target.value)} style={{ appearance: "none", background: CLR.bg, border: `1px solid ${CLR.border}`, borderRadius: 8, color: CLR.textSub, fontSize: 12, padding: "6px 28px 6px 10px", outline: "none", cursor: "pointer", fontFamily: "inherit", backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='%235A7FA8' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 8px center" }}>
            {["Todos", "validado", "pendiente", "observado"].map((e) => <option key={e} value={e}>{e === "Todos" ? "Todos los estados" : ESTADO_CFG[e].label}</option>)}
          </select>
          {selected.size > 0 && (
            <button style={{ display: "flex", alignItems: "center", gap: 5, padding: "6px 12px", borderRadius: 8, background: CLR.successLt, border: `1px solid ${CLR.success}30`, color: CLR.success, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
              <CheckCircle2 size={13} /> Validar selección
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 820 }}>
            <thead><tr style={{ background: CLR.bg }}>
              <th style={{ width: 40, padding: "10px 14px", textAlign: "center" }}>
                <input type="checkbox" checked={selected.size === filtered.length && filtered.length > 0} onChange={toggleAll} style={{ accentColor: CLR.primary, cursor: "pointer" }} />
              </th>
              {["ID", "Conductor", "Empresa", "N° Guías", "Tarifa", "Adicionales", "Descuentos", "Total a pagar", "Estado", ""].map((h) => (
                <th key={h} style={{ color: CLR.muted, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", padding: "10px 13px", textAlign: h === "Total a pagar" ? "right" : "left", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {filtered.map((r, i) => {
                const ec = ESTADO_CFG[r.estado];
                const isSel = selected.has(r.id);
                return (
                  <tr key={r.id} style={{ borderTop: `1px solid ${CLR.border}`, background: isSel ? CLR.primaryLt : i % 2 === 0 ? "#fff" : CLR.bg, cursor: "pointer" }}
                    onMouseEnter={(e) => { if (!isSel) e.currentTarget.style.background = CLR.primaryLt; }}
                    onMouseLeave={(e) => { if (!isSel) e.currentTarget.style.background = i % 2 === 0 ? "#fff" : CLR.bg; }}
                  >
                    <td style={{ padding: "11px 14px", textAlign: "center" }}>
                      <input type="checkbox" checked={isSel} onChange={() => toggleRow(r.id)} style={{ accentColor: CLR.primary, cursor: "pointer" }} />
                    </td>
                    <td style={{ padding: "11px 13px", color: CLR.primary, fontSize: 12, fontWeight: 700, fontFamily: "monospace" }}>{r.id}</td>
                    <td style={{ padding: "11px 13px", color: CLR.text, fontSize: 13, fontWeight: 600 }}>{r.conductor}</td>
                    <td style={{ padding: "11px 13px", color: CLR.textSub, fontSize: 13 }}>{r.empresa}</td>
                    <td style={{ padding: "11px 13px", textAlign: "center" }}>
                      <span className="px-2 py-0.5 rounded-full" style={{ background: CLR.primaryLt, color: CLR.primary, fontSize: 12, fontWeight: 700 }}>{r.guias}</span>
                    </td>
                    <td style={{ padding: "11px 13px", color: CLR.textSub, fontSize: 13 }}>{fmt(r.tarifa)}</td>
                    <td style={{ padding: "11px 13px", color: CLR.success, fontSize: 13, fontWeight: 600 }}>+{fmt(r.adicionales)}</td>
                    <td style={{ padding: "11px 13px", color: CLR.danger, fontSize: 13 }}>-{fmt(r.descuentos)}</td>
                    <td style={{ padding: "11px 13px", textAlign: "right" }}>
                      <span style={{ color: CLR.text, fontSize: 14, fontWeight: 800 }}>{fmt(r.total)}</span>
                    </td>
                    <td style={{ padding: "11px 13px" }}>
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded-full w-fit" style={{ background: ec.bg, color: ec.text, fontSize: 10, fontWeight: 700 }}>
                        {ec.icon}{ec.label}
                      </span>
                    </td>
                    <td style={{ padding: "11px 13px" }}>
                      <button onClick={() => setDetalle(r)} style={{ background: CLR.bg, border: `1px solid ${CLR.border}`, borderRadius: 6, color: CLR.textSub, padding: "4px 8px", cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontSize: 11, fontFamily: "inherit" }}>
                        <Eye size={12} /> Ver
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr style={{ borderTop: `2px solid ${CLR.border}`, background: CLR.primaryLt }}>
                <td colSpan={3} />
                <td style={{ padding: "11px 13px", color: CLR.primary, fontSize: 12, fontWeight: 800 }}>TOTALES</td>
                <td style={{ padding: "11px 13px", textAlign: "center" }}><span style={{ color: CLR.primary, fontSize: 13, fontWeight: 800 }}>{totales.guias}</span></td>
                <td /><td style={{ color: CLR.success, fontSize: 13, fontWeight: 700, padding: "11px 13px" }}>+{fmt(filtered.reduce((a, r) => a + r.adicionales, 0))}</td>
                <td style={{ color: CLR.danger, fontSize: 13, fontWeight: 700, padding: "11px 13px" }}>-{fmt(filtered.reduce((a, r) => a + r.descuentos, 0))}</td>
                <td style={{ padding: "11px 13px", textAlign: "right" }}><span style={{ color: CLR.primary, fontSize: 16, fontWeight: 900 }}>{fmt(totales.monto)}</span></td>
                <td colSpan={2} />
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
