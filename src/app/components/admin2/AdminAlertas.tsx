import { useState } from "react";
import { AlertTriangle, CheckCircle, Clock, RefreshCw, Download, Eye, Filter, Search, X, ChevronDown } from "lucide-react";
import { CLR, EMPRESAS, CONDUCTORES_LIST } from "../../data/constants";

type Prioridad = "Crítica" | "Alta" | "Media" | "Baja";
type EstadoAlerta = "Pendiente" | "En revisión" | "Resuelta";

interface Alerta {
  id: string;
  fecha: string;
  hora: string;
  tipo: string;
  conductor: string;
  vehiculo: string;
  empresa: string;
  prioridad: Prioridad;
  estado: EstadoAlerta;
  detalle: string;
}

const TIPOS_ALERTA = [
  "Documento próximo a vencer",
  "SOAT vencido",
  "Revisión técnica próxima",
  "Vehículo inactivo",
  "Guía con datos incompletos",
  "Contenedor sin registrar",
  "Conductor sin asistencia",
  "Liquidación pendiente",
];

const PRIORIDAD_CLR: Record<Prioridad, { text: string; bg: string; dot: string }> = {
  Crítica: { text: CLR.danger,   bg: CLR.dangerLt,  dot: CLR.danger   },
  Alta:    { text: CLR.warning,  bg: CLR.warningLt, dot: CLR.warning  },
  Media:   { text: CLR.primary,  bg: CLR.primaryLt, dot: CLR.primary  },
  Baja:    { text: CLR.success,  bg: CLR.successLt, dot: CLR.success  },
};

const ESTADO_CLR: Record<EstadoAlerta, { text: string; bg: string }> = {
  Pendiente:    { text: CLR.warning,  bg: CLR.warningLt },
  "En revisión":{ text: CLR.primary,  bg: CLR.primaryLt },
  Resuelta:     { text: CLR.success,  bg: CLR.successLt },
};

const ALERTAS_SEED: Alerta[] = [
  { id: "ALT-001", fecha: "06 Jul 2026", hora: "08:15", tipo: "SOAT vencido",               conductor: "R. Huanca", vehiculo: "ABC-123", empresa: "Perene",    prioridad: "Crítica", estado: "Pendiente",   detalle: "SOAT venció el 01 Jul 2026. Vehículo no debe operar." },
  { id: "ALT-002", fecha: "06 Jul 2026", hora: "08:30", tipo: "Conductor sin asistencia",   conductor: "J. Quispe", vehiculo: "DEF-456", empresa: "GKO",        prioridad: "Crítica", estado: "En revisión", detalle: "Sin registro de ingreso desde el 05 Jul 2026." },
  { id: "ALT-003", fecha: "06 Jul 2026", hora: "09:05", tipo: "Guía con datos incompletos", conductor: "C. Flores", vehiculo: "ABC-123", empresa: "Pao Cargo",  prioridad: "Alta",    estado: "Pendiente",   detalle: "Guía #GR-2026-0848 sin número de contenedor." },
  { id: "ALT-004", fecha: "06 Jul 2026", hora: "09:40", tipo: "Liquidación pendiente",      conductor: "M. Torres", vehiculo: "DEF-456", empresa: "Elam",       prioridad: "Alta",    estado: "Pendiente",   detalle: "Liquidación quincenal Jun-2 sin cerrar." },
  { id: "ALT-005", fecha: "05 Jul 2026", hora: "15:20", tipo: "Documento próximo a vencer", conductor: "R. Huanca", vehiculo: "ABC-123", empresa: "Perene",    prioridad: "Media",   estado: "En revisión", detalle: "Revisión técnica vence en 10 días: 16 Jul 2026." },
  { id: "ALT-006", fecha: "05 Jul 2026", hora: "14:10", tipo: "Revisión técnica próxima",   conductor: "J. Quispe", vehiculo: "DEF-456", empresa: "GKO",        prioridad: "Media",   estado: "Pendiente",   detalle: "Revisión técnica vence el 20 Jul 2026." },
  { id: "ALT-007", fecha: "05 Jul 2026", hora: "11:00", tipo: "Contenedor sin registrar",   conductor: "C. Flores", vehiculo: "ABC-123", empresa: "Pao Cargo",  prioridad: "Media",   estado: "Resuelta",    detalle: "Contenedor TCKU3456789 fue registrado a las 11:45." },
  { id: "ALT-008", fecha: "04 Jul 2026", hora: "16:50", tipo: "Vehículo inactivo",          conductor: "M. Torres", vehiculo: "DEF-456", empresa: "Elam",       prioridad: "Baja",    estado: "Resuelta",    detalle: "Vehículo retomó operaciones el 05 Jul 2026." },
  { id: "ALT-009", fecha: "04 Jul 2026", hora: "10:30", tipo: "SOAT vencido",               conductor: "R. Huanca", vehiculo: "ABC-123", empresa: "Grelan",    prioridad: "Crítica", estado: "Resuelta",    detalle: "SOAT renovado el 04 Jul 2026. Vigente hasta Jul 2027." },
  { id: "ALT-010", fecha: "03 Jul 2026", hora: "09:15", tipo: "Conductor sin asistencia",   conductor: "J. Quispe", vehiculo: "DEF-456", empresa: "Perene",    prioridad: "Crítica", estado: "Resuelta",    detalle: "Conductor justificó ausencia con constancia médica." },
  { id: "ALT-011", fecha: "03 Jul 2026", hora: "08:00", tipo: "Liquidación pendiente",      conductor: "C. Flores", vehiculo: "ABC-123", empresa: "GKO",        prioridad: "Alta",    estado: "Resuelta",    detalle: "Liquidación cerrada y aprobada." },
  { id: "ALT-012", fecha: "02 Jul 2026", hora: "17:30", tipo: "Guía con datos incompletos", conductor: "M. Torres", vehiculo: "DEF-456", empresa: "Pao Cargo",  prioridad: "Alta",    estado: "Resuelta",    detalle: "Datos completados por el conductor en portal." },
];

const SUMMARY = [
  { label: "Alertas críticas",  value: 2,  icon: <AlertTriangle size={18} />, clr: CLR.danger,  bg: CLR.dangerLt  },
  { label: "Alertas pendientes",value: 5,  icon: <Clock size={18} />,         clr: CLR.warning, bg: CLR.warningLt },
  { label: "Alertas resueltas", value: 5,  icon: <CheckCircle size={18} />,   clr: CLR.success, bg: CLR.successLt },
  { label: "Alertas de hoy",    value: 4,  icon: <AlertTriangle size={18} />, clr: CLR.primary, bg: CLR.primaryLt },
];

export function AdminAlertas() {
  const [alertas, setAlertas] = useState<Alerta[]>(ALERTAS_SEED);
  const [filPrioridad, setFilPrioridad] = useState("");
  const [filEstado, setFilEstado]       = useState("");
  const [filEmpresa, setFilEmpresa]     = useState("");
  const [filConductor, setFilConductor] = useState("");
  const [search, setSearch]             = useState("");
  const [selected, setSelected]         = useState<Alerta | null>(null);

  const filtered = alertas.filter((a) => {
    if (filPrioridad && a.prioridad !== filPrioridad) return false;
    if (filEstado    && a.estado    !== filEstado)    return false;
    if (filEmpresa   && a.empresa   !== filEmpresa)   return false;
    if (filConductor && a.conductor !== filConductor) return false;
    if (search) {
      const q = search.toLowerCase();
      if (!a.tipo.toLowerCase().includes(q) && !a.conductor.toLowerCase().includes(q) && !a.empresa.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  function resolverAlerta(id: string) {
    setAlertas((prev) => prev.map((a) => a.id === id ? { ...a, estado: "Resuelta" } : a));
    setSelected(null);
  }

  return (
    <div className="p-6 space-y-5">
      {/* Summary cards */}
      <div className="grid grid-cols-4 gap-4">
        {SUMMARY.map((s) => (
          <div key={s.label} className="rounded-xl p-4 flex items-center gap-4" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
            <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: s.bg, color: s.clr }}>{s.icon}</div>
            <div>
              <p style={{ color: CLR.text, fontSize: 22, fontWeight: 800, lineHeight: 1 }}>{s.value}</p>
              <p style={{ color: CLR.muted, fontSize: 12, marginTop: 2 }}>{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters + actions bar */}
      <div className="rounded-xl p-4 flex flex-wrap items-center gap-3" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
        {/* Search */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg flex-1 min-w-[160px]" style={{ background: CLR.bg, border: `1px solid ${CLR.border}` }}>
          <Search size={14} color={CLR.muted} />
          <input
            placeholder="Buscar por tipo, conductor, empresa…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ border: "none", outline: "none", background: "transparent", fontSize: 13, color: CLR.text, fontFamily: "inherit", width: "100%" }}
          />
        </div>

        <Select value={filPrioridad} onChange={setFilPrioridad} placeholder="Prioridad" options={["Crítica", "Alta", "Media", "Baja"]} />
        <Select value={filEstado}    onChange={setFilEstado}    placeholder="Estado"    options={["Pendiente", "En revisión", "Resuelta"]} />
        <Select value={filEmpresa}   onChange={setFilEmpresa}   placeholder="Empresa"   options={[...EMPRESAS]} />
        <Select value={filConductor} onChange={setFilConductor} placeholder="Conductor" options={CONDUCTORES_LIST.map((c) => c.nombre)} />

        {(filPrioridad || filEstado || filEmpresa || filConductor || search) && (
          <button onClick={() => { setFilPrioridad(""); setFilEstado(""); setFilEmpresa(""); setFilConductor(""); setSearch(""); }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all"
            style={{ background: CLR.dangerLt, color: CLR.danger, fontSize: 12, fontWeight: 700, border: "none", cursor: "pointer", fontFamily: "inherit" }}>
            <X size={13} /> Limpiar
          </button>
        )}

        <div className="ml-auto flex items-center gap-2">
          <ActionBtn icon={<RefreshCw size={14} />} label="Actualizar" color={CLR.muted} bg={CLR.bg} />
          <ActionBtn icon={<Download size={14} />}  label="Exportar"   color={CLR.primary} bg={CLR.primaryLt} />
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl overflow-hidden" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
        <div className="flex items-center justify-between px-5 py-3" style={{ borderBottom: `1px solid ${CLR.border}` }}>
          <p style={{ color: CLR.text, fontSize: 14, fontWeight: 700 }}>Registro de Alertas</p>
          <p style={{ color: CLR.muted, fontSize: 12 }}>{filtered.length} alertas</p>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: CLR.bg }}>
                {["Fecha", "Tipo de alerta", "Conductor", "Vehículo", "Empresa", "Prioridad", "Estado", "Acciones"].map((h) => (
                  <th key={h} style={{ padding: "10px 14px", textAlign: "left", color: CLR.muted, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((a, i) => {
                const pc = PRIORIDAD_CLR[a.prioridad];
                const ec = ESTADO_CLR[a.estado];
                return (
                  <tr key={a.id} style={{ borderTop: `1px solid ${CLR.border}`, background: i % 2 === 0 ? "#fff" : CLR.bg + "60" }}>
                    <td style={{ padding: "11px 14px", whiteSpace: "nowrap" }}>
                      <p style={{ color: CLR.text, fontWeight: 600 }}>{a.fecha}</p>
                      <p style={{ color: CLR.muted, fontSize: 11 }}>{a.hora}</p>
                    </td>
                    <td style={{ padding: "11px 14px", maxWidth: 200 }}>
                      <p style={{ color: CLR.text, fontWeight: 600, lineHeight: 1.3 }}>{a.tipo}</p>
                      <p style={{ color: CLR.muted, fontSize: 11, marginTop: 2 }}>{a.id}</p>
                    </td>
                    <td style={{ padding: "11px 14px", color: CLR.textSub, whiteSpace: "nowrap" }}>{a.conductor}</td>
                    <td style={{ padding: "11px 14px" }}>
                      <span className="px-2 py-0.5 rounded-md" style={{ background: CLR.primaryLt, color: CLR.primary, fontSize: 11, fontWeight: 700 }}>{a.vehiculo}</span>
                    </td>
                    <td style={{ padding: "11px 14px", color: CLR.textSub, whiteSpace: "nowrap" }}>{a.empresa}</td>
                    <td style={{ padding: "11px 14px" }}>
                      <span className="flex items-center gap-1.5 w-fit px-2.5 py-1 rounded-full" style={{ background: pc.bg, color: pc.text, fontSize: 11, fontWeight: 700 }}>
                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: pc.dot }} />
                        {a.prioridad}
                      </span>
                    </td>
                    <td style={{ padding: "11px 14px" }}>
                      <span className="px-2.5 py-1 rounded-full" style={{ background: ec.bg, color: ec.text, fontSize: 11, fontWeight: 700 }}>{a.estado}</span>
                    </td>
                    <td style={{ padding: "11px 14px" }}>
                      <div className="flex items-center gap-1.5">
                        <button onClick={() => setSelected(a)}
                          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg transition-all"
                          style={{ background: CLR.primaryLt, color: CLR.primary, fontSize: 11, fontWeight: 700, border: "none", cursor: "pointer", fontFamily: "inherit" }}>
                          <Eye size={12} /> Ver
                        </button>
                        {a.estado !== "Resuelta" && (
                          <button onClick={() => resolverAlerta(a.id)}
                            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg transition-all"
                            style={{ background: CLR.successLt, color: CLR.success, fontSize: 11, fontWeight: 700, border: "none", cursor: "pointer", fontFamily: "inherit" }}>
                            <CheckCircle size={12} /> Resolver
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={8} style={{ padding: "40px 14px", textAlign: "center", color: CLR.muted, fontSize: 13 }}>No se encontraron alertas con los filtros seleccionados.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(12,45,84,0.4)" }} onClick={() => setSelected(null)}>
          <div className="rounded-2xl w-full max-w-lg mx-4 overflow-hidden" style={{ background: "#fff", border: `1px solid ${CLR.border}`, boxShadow: "0 20px 60px rgba(12,45,84,0.18)" }} onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: `1px solid ${CLR.border}`, background: CLR.bg }}>
              <div>
                <p style={{ color: CLR.muted, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>{selected.id}</p>
                <p style={{ color: CLR.text, fontSize: 16, fontWeight: 800 }}>{selected.tipo}</p>
              </div>
              <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", cursor: "pointer", color: CLR.muted }}><X size={18} /></button>
            </div>

            {/* Body */}
            <div className="px-6 py-5 space-y-4">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1.5 rounded-full flex items-center gap-1.5" style={{ background: PRIORIDAD_CLR[selected.prioridad].bg, color: PRIORIDAD_CLR[selected.prioridad].text, fontSize: 12, fontWeight: 700 }}>
                  <span className="w-2 h-2 rounded-full" style={{ background: PRIORIDAD_CLR[selected.prioridad].dot }} />
                  Prioridad {selected.prioridad}
                </span>
                <span className="px-3 py-1.5 rounded-full" style={{ background: ESTADO_CLR[selected.estado].bg, color: ESTADO_CLR[selected.estado].text, fontSize: 12, fontWeight: 700 }}>{selected.estado}</span>
              </div>

              <div className="p-4 rounded-xl" style={{ background: CLR.bg, border: `1px solid ${CLR.border}` }}>
                <p style={{ color: CLR.text, fontSize: 13, lineHeight: 1.6 }}>{selected.detalle}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Conductor", value: selected.conductor },
                  { label: "Vehículo",  value: selected.vehiculo  },
                  { label: "Empresa",   value: selected.empresa   },
                  { label: "Fecha",     value: `${selected.fecha} ${selected.hora}` },
                ].map((r) => (
                  <div key={r.label} className="p-3 rounded-lg" style={{ background: CLR.bg }}>
                    <p style={{ color: CLR.muted, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 3 }}>{r.label}</p>
                    <p style={{ color: CLR.text, fontSize: 13, fontWeight: 600 }}>{r.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 px-6 py-4" style={{ borderTop: `1px solid ${CLR.border}` }}>
              <button onClick={() => setSelected(null)} style={{ background: CLR.bg, border: `1px solid ${CLR.border}`, borderRadius: 8, padding: "8px 18px", fontSize: 13, fontWeight: 600, color: CLR.textSub, cursor: "pointer", fontFamily: "inherit" }}>Cerrar</button>
              {selected.estado !== "Resuelta" && (
                <button onClick={() => resolverAlerta(selected.id)} style={{ background: CLR.success, border: "none", borderRadius: 8, padding: "8px 18px", fontSize: 13, fontWeight: 700, color: "#fff", cursor: "pointer", fontFamily: "inherit" }}>Marcar como resuelta</button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Select({ value, onChange, placeholder, options }: { value: string; onChange: (v: string) => void; placeholder: string; options: string[] }) {
  return (
    <div className="relative" style={{ minWidth: 130 }}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ appearance: "none", WebkitAppearance: "none", background: CLR.bg, border: `1px solid ${CLR.border}`, borderRadius: 8, padding: "8px 28px 8px 10px", fontSize: 12, color: value ? CLR.text : CLR.muted, fontWeight: value ? 600 : 400, cursor: "pointer", fontFamily: "inherit", width: "100%", outline: "none" }}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      <ChevronDown size={13} color={CLR.muted} style={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
    </div>
  );
}

function ActionBtn({ icon, label, color, bg }: { icon: React.ReactNode; label: string; color: string; bg: string }) {
  return (
    <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all"
      style={{ background: bg, color, border: `1px solid ${color}20`, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
      {icon} {label}
    </button>
  );
}
