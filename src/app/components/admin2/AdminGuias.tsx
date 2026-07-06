import { useState, useMemo } from "react";
import { Search, Download, Plus, Filter, Eye, Pencil, Trash2 } from "lucide-react";
import { CLR, TIPO_CLR, ESTADO_CLR, GUIAS_MASTER, EMPRESAS, CONDUCTORES_LIST, TIPOS_SERVICIO } from "../../data/constants";

const CONDUCTORES_OPTS = ["Todos", ...CONDUCTORES_LIST.map((c) => c.nombre)];
const EMPRESAS_OPTS    = ["Todos", ...EMPRESAS];
const TIPOS_OPTS       = ["Todos", ...TIPOS_SERVICIO];
const ESTADOS_OPTS     = ["Todos", "en-tránsito", "entregado", "pendiente", "observado"];

function Sel({ label, opts, value, onChange }: { label: string; opts: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{ appearance: "none", background: "#fff", border: `1px solid ${CLR.border}`, borderRadius: 8, color: value === "Todos" ? CLR.muted : CLR.text, fontSize: 13, padding: "7px 28px 7px 11px", outline: "none", cursor: "pointer", fontFamily: "inherit", fontWeight: value === "Todos" ? 400 : 600, backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%235A7FA8' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 9px center" }}
    >
      <option value="Todos">{label}</option>
      {opts.filter((o) => o !== "Todos").map((o) => <option key={o} value={o} style={{ color: CLR.text }}>{o === "en-tránsito" ? "En tránsito" : o === "entregado" ? "Entregado" : o === "pendiente" ? "Pendiente" : o === "observado" ? "Observado" : o}</option>)}
    </select>
  );
}

export function AdminGuias() {
  const [q, setQ]             = useState("");
  const [conductor, setCond]  = useState("Todos");
  const [empresa, setEmp]     = useState("Todos");
  const [tipo, setTipo]       = useState("Todos");
  const [estado, setEstado]   = useState("Todos");
  const [page, setPage]       = useState(1);
  const PER = 8;

  const filtered = useMemo(() => {
    const sq = q.toLowerCase();
    return GUIAS_MASTER.filter((g) =>
      (!sq || g.id.toLowerCase().includes(sq) || g.contenedor.toLowerCase().includes(sq) || g.ruta.toLowerCase().includes(sq)) &&
      (conductor === "Todos" || g.conductor === conductor) &&
      (empresa   === "Todos" || g.empresa   === empresa) &&
      (tipo      === "Todos" || g.tipo      === tipo) &&
      (estado    === "Todos" || g.estado    === estado)
    );
  }, [q, conductor, empresa, tipo, estado]);

  const pages    = Math.max(1, Math.ceil(filtered.length / PER));
  const paginated = filtered.slice((page - 1) * PER, page * PER);
  const activeFilters = [conductor, empresa, tipo, estado].filter((v) => v !== "Todos").length;

  return (
    <div className="p-6 flex flex-col gap-4">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 style={{ color: CLR.text, fontSize: 20, fontWeight: 800, marginBottom: 2 }}>Gestión de guías</h2>
          <p style={{ color: CLR.muted, fontSize: 13 }}>{filtered.length} guías encontradas</p>
        </div>
        <div className="flex gap-2">
          <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: 8, background: "#fff", border: `1px solid ${CLR.border}`, color: CLR.textSub, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
            <Download size={14} /> Exportar Excel
          </button>
          <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: 8, background: CLR.primary, border: "none", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
            <Plus size={14} /> Nueva guía
          </button>
        </div>
      </div>

      {/* Filters bar */}
      <div className="flex flex-wrap items-center gap-3 p-4 rounded-xl" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
        <div className="flex items-center gap-1.5" style={{ color: CLR.muted }}>
          <Filter size={14} />
          <span style={{ fontSize: 12, fontWeight: 700 }}>Filtros</span>
          {activeFilters > 0 && <span className="px-1.5 py-0.5 rounded-full" style={{ background: CLR.primaryLt, color: CLR.primary, fontSize: 10, fontWeight: 700 }}>{activeFilters}</span>}
        </div>
        <div className="relative flex-1" style={{ minWidth: 200 }}>
          <Search size={13} color={CLR.muted} style={{ position: "absolute", left: 9, top: "50%", transform: "translateY(-50%)" }} />
          <input
            value={q}
            onChange={(e) => { setQ(e.target.value); setPage(1); }}
            placeholder="Buscar por ID, contenedor o ruta..."
            style={{ width: "100%", boxSizing: "border-box", background: CLR.bg, border: `1px solid ${CLR.border}`, borderRadius: 8, color: CLR.text, fontSize: 13, padding: "7px 10px 7px 30px", outline: "none", fontFamily: "inherit" }}
          />
        </div>
        <Sel label="Conductor"     opts={CONDUCTORES_OPTS} value={conductor} onChange={(v) => { setCond(v); setPage(1); }} />
        <Sel label="Empresa"       opts={EMPRESAS_OPTS}    value={empresa}   onChange={(v) => { setEmp(v); setPage(1); }} />
        <Sel label="Tipo servicio" opts={TIPOS_OPTS}        value={tipo}      onChange={(v) => { setTipo(v); setPage(1); }} />
        <Sel label="Estado"        opts={ESTADOS_OPTS}      value={estado}    onChange={(v) => { setEstado(v); setPage(1); }} />
        {activeFilters > 0 && <button onClick={() => { setCond("Todos"); setEmp("Todos"); setTipo("Todos"); setEstado("Todos"); setQ(""); }} style={{ background: "none", border: "none", color: CLR.danger, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>Limpiar</button>}
      </div>

      {/* Table */}
      <div className="rounded-xl overflow-hidden" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
        <div className="overflow-x-auto">
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 920 }}>
            <thead><tr style={{ background: CLR.bg }}>
              {["ID Guía", "Fecha", "Conductor / Placa", "Contenedor", "Ruta", "Empresa", "Tipo", "Estado", ""].map((h) => (
                <th key={h} style={{ color: CLR.muted, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", padding: "10px 13px", textAlign: "left", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr><td colSpan={9} style={{ padding: "36px 16px", textAlign: "center", color: CLR.muted, fontSize: 13 }}>No se encontraron guías con los filtros aplicados.</td></tr>
              ) : paginated.map((r, i) => {
                const tc = TIPO_CLR[r.tipo] ?? TIPO_CLR["Lleno"];
                const ec = ESTADO_CLR[r.estado] ?? ESTADO_CLR["pendiente"];
                return (
                  <tr
                    key={r.id}
                    style={{ borderTop: `1px solid ${CLR.border}`, background: i % 2 === 0 ? "#fff" : CLR.bg, cursor: "pointer" }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = CLR.primaryLt)}
                    onMouseLeave={(e) => (e.currentTarget.style.background = i % 2 === 0 ? "#fff" : CLR.bg)}
                  >
                    <td style={{ padding: "11px 13px", color: CLR.primary, fontSize: 12, fontWeight: 700, fontFamily: "monospace" }}>{r.id}</td>
                    <td style={{ padding: "11px 13px", color: CLR.muted, fontSize: 12, whiteSpace: "nowrap" }}>{r.fecha}</td>
                    <td style={{ padding: "11px 13px" }}>
                      <p style={{ color: CLR.text, fontSize: 13, fontWeight: 600 }}>{r.conductor}</p>
                      <p style={{ color: CLR.muted, fontSize: 11 }}>{r.placa}</p>
                    </td>
                    <td style={{ padding: "11px 13px", color: CLR.textSub, fontSize: 12, fontFamily: "monospace" }}>{r.contenedor}</td>
                    <td style={{ padding: "11px 13px", maxWidth: 180 }}>
                      <p style={{ color: CLR.textSub, fontSize: 11, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.origen}</p>
                      <p style={{ color: CLR.primary, fontSize: 11, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>→ {r.destino}</p>
                    </td>
                    <td style={{ padding: "11px 13px", color: CLR.textSub, fontSize: 13 }}>{r.empresa}</td>
                    <td style={{ padding: "11px 13px" }}><span className="px-2 py-0.5 rounded-full" style={{ background: tc.bg, color: tc.text, fontSize: 10, fontWeight: 700 }}>{r.tipo}</span></td>
                    <td style={{ padding: "11px 13px" }}><span className="px-2 py-0.5 rounded-full" style={{ background: ec.bg, color: ec.text, fontSize: 10, fontWeight: 700 }}>{ec.label}</span></td>
                    <td style={{ padding: "11px 13px" }}>
                      <div className="flex gap-1">
                        {[<Eye size={13} />, <Pencil size={13} />, <Trash2 size={13} />].map((icon, idx) => (
                          <button key={idx} style={{ background: "none", border: "none", cursor: "pointer", color: CLR.muted, padding: 4, borderRadius: 4 }}>{icon}</button>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-5 py-3" style={{ borderTop: `1px solid ${CLR.border}` }}>
          <span style={{ color: CLR.muted, fontSize: 12 }}>
            {filtered.length === 0 ? "0 resultados" : `${Math.min((page - 1) * PER + 1, filtered.length)}–${Math.min(page * PER, filtered.length)} de ${filtered.length}`}
          </span>
          <div className="flex gap-1.5">
            {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
              <button key={p} onClick={() => setPage(p)} style={{ width: 28, height: 28, borderRadius: 6, background: p === page ? CLR.primary : "#fff", border: `1px solid ${p === page ? CLR.primary : CLR.border}`, color: p === page ? "#fff" : CLR.textSub, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
