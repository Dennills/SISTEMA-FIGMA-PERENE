import { useState, useMemo } from "react";
import { Download, Plus, Search, ChevronDown, Eye, Pencil, Trash2, Filter } from "lucide-react";

interface Guia {
  id: string;
  conductor: string;
  contenedor: string;
  origen: string;
  destino: string;
  empresa: string;
  tipo: string;
  estado: string;
  placa: string;
  fecha: string;
}

const ALL_GUIAS: Guia[] = [
  { id: "GR-2026-0058", conductor: "Jorge Quispe",      contenedor: "MSCU7541230", origen: "Terminal Callao", destino: "Planta San Martín",   empresa: "Alicorp",     tipo: "Lleno",      estado: "en-tránsito", placa: "ABC-123", fecha: "13 Jun 2026" },
  { id: "GR-2026-0057", conductor: "Luis Mamani",        contenedor: "TCKU3892017", origen: "Depósito Lurín",  destino: "Puerto Matarani",      empresa: "TASA",        tipo: "Vacío",      estado: "entregado",   placa: "XYZ-789", fecha: "13 Jun 2026" },
  { id: "GR-2026-0056", conductor: "Carlos Huanca",      contenedor: "CMAU4410882", origen: "Frigo Lima Norte",destino: "Terminal Callao",       empresa: "Backus",      tipo: "Devolución", estado: "pendiente",   placa: "DEF-456", fecha: "12 Jun 2026" },
  { id: "GR-2026-0055", conductor: "Raúl Tapia",         contenedor: "GESU6230541", origen: "Terminal Paita",  destino: "Almacén Ate",          empresa: "Gloria",      tipo: "Retiro",     estado: "entregado",   placa: "GHI-321", fecha: "12 Jun 2026" },
  { id: "GR-2026-0054", conductor: "Erick Villanueva",   contenedor: "MSCU1122334", origen: "Callao Muelle 5", destino: "CD Lindley Ñaña",      empresa: "Lindley",     tipo: "Lleno",      estado: "en-tránsito", placa: "JKL-654", fecha: "12 Jun 2026" },
  { id: "GR-2026-0053", conductor: "Pedro Condori",      contenedor: "TGBU5500112", origen: "Terminal Ilo",    destino: "CD Cencosud Villa El", empresa: "Cencosud",    tipo: "Lleno",      estado: "entregado",   placa: "MNO-987", fecha: "11 Jun 2026" },
  { id: "GR-2026-0052", conductor: "José Flores",        contenedor: "HLXU3344556", origen: "Callao Muelle 7", destino: "Falabella Ate",        empresa: "Saga Falabella", tipo: "Devolución", estado: "pendiente",  placa: "PQR-111", fecha: "11 Jun 2026" },
  { id: "GR-2026-0051", conductor: "Miguel Ramos",       contenedor: "APHU2233445", origen: "Depósito Callao", destino: "Planta Backus",        empresa: "Backus",      tipo: "Vacío",      estado: "entregado",   placa: "STU-222", fecha: "11 Jun 2026" },
  { id: "GR-2026-0050", conductor: "Héctor Sánchez",     contenedor: "NYKU7788990", origen: "Terminal Callao", destino: "CD Alicorp Lurín",     empresa: "Alicorp",     tipo: "Lleno",      estado: "entregado",   placa: "VWX-333", fecha: "10 Jun 2026" },
  { id: "GR-2026-0049", conductor: "Walter Cárdenas",    contenedor: "DRYU5566778", origen: "Terminal Paita",  destino: "Planta Gloria Trujillo",empresa: "Gloria",     tipo: "Retiro",     estado: "en-tránsito", placa: "YZA-444", fecha: "10 Jun 2026" },
  { id: "GR-2026-0048", conductor: "Roberto Lazo",       contenedor: "SUDU4455667", origen: "Callao Muelle 3", destino: "Almacén TASA Lima",    empresa: "TASA",        tipo: "Lleno",      estado: "entregado",   placa: "BCD-555", fecha: "09 Jun 2026" },
  { id: "GR-2026-0047", conductor: "Felipe Ccama",       contenedor: "UACU3344221", origen: "Depósito Ica",    destino: "Terminal Callao",       empresa: "Lindley",    tipo: "Vacío",      estado: "pendiente",   placa: "EFG-666", fecha: "09 Jun 2026" },
];

const CONDUCTORES = ["Todos", ...Array.from(new Set(ALL_GUIAS.map((g) => g.conductor))).sort()];
const EMPRESAS    = ["Todos", ...Array.from(new Set(ALL_GUIAS.map((g) => g.empresa))).sort()];
const TIPOS       = ["Todos", "Lleno", "Vacío", "Devolución", "Retiro"];
const ESTADOS     = ["Todos", "pendiente", "en-tránsito", "entregado"];

const ESTADO_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  "pendiente":   { label: "Pendiente",    color: "#f59e0b", bg: "rgba(245,158,11,0.12)" },
  "en-tránsito": { label: "En tránsito", color: "#38bdf8", bg: "rgba(56,189,248,0.12)" },
  "entregado":   { label: "Entregado",   color: "#10b981", bg: "rgba(16,185,129,0.12)" },
};

const TIPO_COLOR: Record<string, string> = {
  Lleno: "#10b981", Vacío: "#f59e0b", Devolución: "#a78bfa", Retiro: "#38bdf8",
};

function Select({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          appearance: "none",
          background: "#1e2a45",
          border: "1px solid rgba(59,130,246,0.18)",
          borderRadius: 10,
          color: value === "Todos" ? "#64748b" : "#e2e8f0",
          fontSize: 13,
          padding: "8px 32px 8px 12px",
          outline: "none",
          cursor: "pointer",
          fontFamily: "inherit",
          fontWeight: value === "Todos" ? 500 : 600,
        }}
      >
        <option value="Todos" style={{ background: "#1e2a45" }}>{label}</option>
        {options.filter((o) => o !== "Todos").map((o) => (
          <option key={o} value={o} style={{ background: "#1e2a45" }}>{o}</option>
        ))}
      </select>
      <ChevronDown size={13} color="#3b82f6" style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
    </div>
  );
}

export function Guias() {
  const [search, setSearch]         = useState("");
  const [conductor, setConductor]   = useState("Todos");
  const [empresa, setEmpresa]       = useState("Todos");
  const [tipo, setTipo]             = useState("Todos");
  const [estado, setEstado]         = useState("Todos");
  const [page, setPage]             = useState(1);
  const PER_PAGE = 8;

  const filtered = useMemo(() => {
    return ALL_GUIAS.filter((g) => {
      const q = search.toLowerCase();
      const matchSearch = !q || g.contenedor.toLowerCase().includes(q) || g.id.toLowerCase().includes(q) || g.conductor.toLowerCase().includes(q);
      const matchConductor = conductor === "Todos" || g.conductor === conductor;
      const matchEmpresa   = empresa   === "Todos" || g.empresa   === empresa;
      const matchTipo      = tipo      === "Todos" || g.tipo      === tipo;
      const matchEstado    = estado    === "Todos" || g.estado    === estado;
      return matchSearch && matchConductor && matchEmpresa && matchTipo && matchEstado;
    });
  }, [search, conductor, empresa, tipo, estado]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated  = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const resetFilters = () => {
    setSearch(""); setConductor("Todos"); setEmpresa("Todos"); setTipo("Todos"); setEstado("Todos"); setPage(1);
  };

  const activeFilters = [conductor, empresa, tipo, estado].filter((v) => v !== "Todos").length;

  return (
    <div className="p-6 flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 style={{ color: "#f1f5f9", fontSize: 22, fontWeight: 800, marginBottom: 2 }}>Gestión de Guías</h2>
          <p style={{ color: "#475569", fontSize: 13 }}>{filtered.length} guías encontradas</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#94a3b8", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
            <Download size={15} />
            Exportar Excel
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl" style={{ background: "linear-gradient(135deg, #1d4ed8, #3b82f6)", border: "none", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", boxShadow: "0 4px 14px rgba(59,130,246,0.35)" }}>
            <Plus size={15} />
            Nueva guía
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 p-4 rounded-2xl" style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="flex items-center gap-2" style={{ color: "#475569", fontSize: 13 }}>
          <Filter size={14} />
          <span style={{ fontWeight: 600 }}>Filtros</span>
          {activeFilters > 0 && (
            <span className="px-2 py-0.5 rounded-full" style={{ background: "rgba(59,130,246,0.2)", color: "#60a5fa", fontSize: 11, fontWeight: 700 }}>{activeFilters}</span>
          )}
        </div>

        {/* Search */}
        <div className="relative flex-1" style={{ minWidth: 200 }}>
          <Search size={14} color="#475569" style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)" }} />
          <input
            type="text"
            placeholder="Buscar por contenedor, guía o conductor..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            style={{
              width: "100%",
              background: "#1e2a45",
              border: "1px solid rgba(59,130,246,0.18)",
              borderRadius: 10,
              color: "#e2e8f0",
              fontSize: 13,
              padding: "8px 12px 8px 32px",
              outline: "none",
              fontFamily: "inherit",
              boxSizing: "border-box",
            }}
          />
        </div>

        <Select label="Conductor"      options={CONDUCTORES} value={conductor} onChange={(v) => { setConductor(v); setPage(1); }} />
        <Select label="Empresa"        options={EMPRESAS}    value={empresa}   onChange={(v) => { setEmpresa(v); setPage(1); }} />
        <Select label="Tipo servicio"  options={TIPOS}       value={tipo}      onChange={(v) => { setTipo(v); setPage(1); }} />
        <Select label="Estado"         options={ESTADOS}     value={estado}    onChange={(v) => { setEstado(v); setPage(1); }} />

        {activeFilters > 0 && (
          <button onClick={resetFilters} style={{ background: "none", border: "none", color: "#ef4444", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
            Limpiar
          </button>
        )}
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden" style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="overflow-x-auto">
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 900 }}>
            <thead>
              <tr style={{ background: "rgba(255,255,255,0.02)" }}>
                {["ID Guía", "Fecha", "Conductor / Placa", "Contenedor", "Ruta", "Empresa", "Tipo", "Estado", "Acciones"].map((h) => (
                  <th key={h} style={{ color: "#334155", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", padding: "12px 14px", textAlign: "left", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={9} style={{ padding: "40px 16px", textAlign: "center", color: "#334155" }}>
                    No se encontraron guías con los filtros aplicados.
                  </td>
                </tr>
              ) : paginated.map((row, i) => {
                const est = ESTADO_CONFIG[row.estado];
                return (
                  <tr
                    key={row.id}
                    style={{ borderTop: "1px solid rgba(255,255,255,0.03)", background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)", transition: "background 0.15s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(59,130,246,0.04)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)")}
                  >
                    <td style={{ padding: "12px 14px", color: "#60a5fa", fontSize: 12, fontWeight: 700, fontFamily: "monospace", whiteSpace: "nowrap" }}>{row.id}</td>
                    <td style={{ padding: "12px 14px", color: "#64748b", fontSize: 12, whiteSpace: "nowrap" }}>{row.fecha}</td>
                    <td style={{ padding: "12px 14px" }}>
                      <p style={{ color: "#cbd5e1", fontSize: 13, fontWeight: 600 }}>{row.conductor}</p>
                      <p style={{ color: "#475569", fontSize: 11 }}>{row.placa}</p>
                    </td>
                    <td style={{ padding: "12px 14px", color: "#94a3b8", fontSize: 12, fontFamily: "monospace" }}>{row.contenedor}</td>
                    <td style={{ padding: "12px 14px", maxWidth: 180 }}>
                      <p style={{ color: "#94a3b8", fontSize: 11, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{row.origen}</p>
                      <p style={{ color: "#60a5fa", fontSize: 11, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>→ {row.destino}</p>
                    </td>
                    <td style={{ padding: "12px 14px", color: "#94a3b8", fontSize: 13 }}>{row.empresa}</td>
                    <td style={{ padding: "12px 14px" }}>
                      <span style={{ color: TIPO_COLOR[row.tipo], fontSize: 12, fontWeight: 700 }}>{row.tipo}</span>
                    </td>
                    <td style={{ padding: "12px 14px" }}>
                      <span className="px-2.5 py-1 rounded-full" style={{ background: est.bg, color: est.color, fontSize: 11, fontWeight: 700, whiteSpace: "nowrap" }}>
                        {est.label}
                      </span>
                    </td>
                    <td style={{ padding: "12px 14px" }}>
                      <div className="flex items-center gap-2">
                        <button style={{ background: "none", border: "none", cursor: "pointer", color: "#475569", padding: 4 }} title="Ver">
                          <Eye size={14} />
                        </button>
                        <button style={{ background: "none", border: "none", cursor: "pointer", color: "#475569", padding: 4 }} title="Editar">
                          <Pencil size={14} />
                        </button>
                        <button style={{ background: "none", border: "none", cursor: "pointer", color: "#475569", padding: 4 }} title="Eliminar">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-5 py-3" style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}>
          <span style={{ color: "#475569", fontSize: 12 }}>
            Mostrando {Math.min((page - 1) * PER_PAGE + 1, filtered.length)}–{Math.min(page * PER_PAGE, filtered.length)} de {filtered.length}
          </span>
          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                style={{
                  width: 30, height: 30, borderRadius: 8,
                  background: p === page ? "linear-gradient(135deg, #1d4ed8, #3b82f6)" : "rgba(255,255,255,0.04)",
                  border: p === page ? "none" : "1px solid rgba(255,255,255,0.06)",
                  color: p === page ? "#fff" : "#64748b",
                  fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
                }}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
