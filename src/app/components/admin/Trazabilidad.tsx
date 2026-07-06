import { useState } from "react";
import {
  Search, Download, Package, Truck, MapPin, CheckCircle2,
  Clock, Container, Navigation, User, Building2, AlertCircle, Info
} from "lucide-react";

interface TimelineEvent {
  id: string;
  tipo: "recogida" | "tránsito" | "aduana" | "entrega" | "pendiente";
  titulo: string;
  descripcion: string;
  lugar: string;
  fecha: string;
  hora: string;
  completado: boolean;
  actual: boolean;
}

interface ContenedorData {
  numero: string;
  precinto: string;
  configuracion: string;
  tipoServicio: string;
  conductor: string;
  placa: string;
  empresa: string;
  origen: string;
  destino: string;
  terminal: string;
  estadoActual: string;
  fechaEstimada: string;
  guia: string;
  timeline: TimelineEvent[];
}

const MOCK_DATA: Record<string, ContenedorData> = {
  "MSCU7541230": {
    numero: "MSCU7541230",
    precinto: "PT-884421",
    configuracion: "20' Standard",
    tipoServicio: "Lleno",
    conductor: "Jorge Quispe",
    placa: "ABC-123",
    empresa: "Alicorp S.A.",
    origen: "Terminal Callao – Muelle 5",
    destino: "Planta San Martín, Satipo",
    terminal: "Terminal Callao",
    estadoActual: "En tránsito",
    fechaEstimada: "14 Jun 2026, 16:00",
    guia: "GR-2026-0058",
    timeline: [
      { id: "1", tipo: "recogida",  titulo: "Recogida en almacén",          descripcion: "Contenedor retirado del depósito fiscal. Precinto verificado.",               lugar: "Depósito Fiscal Callao",      fecha: "13 Jun 2026", hora: "07:20", completado: true,  actual: false },
      { id: "2", tipo: "aduana",   titulo: "Control aduanero",              descripcion: "Documentación revisada. DUA N° 2024-40-12345 aprobada.",                       lugar: "Aduana Callao",               fecha: "13 Jun 2026", hora: "08:45", completado: true,  actual: false },
      { id: "3", tipo: "tránsito", titulo: "Salida de terminal",            descripcion: "Unidad en ruta hacia Satipo. Última posición: Km 34 Carretera Central.",       lugar: "Terminal Callao – Muelle 5",  fecha: "13 Jun 2026", hora: "09:41", completado: true,  actual: true  },
      { id: "4", tipo: "tránsito", titulo: "Punto de control La Oroya",     descripcion: "Pesaje y verificación de precinto. Seguir ruta.",                              lugar: "Peaje La Oroya, km 178",      fecha: "13 Jun 2026", hora: "14:30", completado: false, actual: false },
      { id: "5", tipo: "entrega",  titulo: "Entrega en destino",            descripcion: "Descarga programada en planta.",                                                lugar: "Planta San Martín, Satipo",   fecha: "14 Jun 2026", hora: "08:00", completado: false, actual: false },
    ],
  },
  "TCKU3892017": {
    numero: "TCKU3892017",
    precinto: "PT-773310",
    configuracion: "40' High Cube",
    tipoServicio: "Vacío",
    conductor: "Luis Mamani",
    placa: "XYZ-789",
    empresa: "TASA",
    origen: "Depósito Lurín",
    destino: "Puerto Matarani",
    terminal: "Terminal Matarani",
    estadoActual: "Entregado",
    fechaEstimada: "11 Jun 2026, 14:30",
    guia: "GR-2026-0057",
    timeline: [
      { id: "1", tipo: "recogida",  titulo: "Recogida en depósito",         descripcion: "Contenedor vacío retirado para devolución.",                                    lugar: "Depósito Lurín",              fecha: "11 Jun 2026", hora: "06:00", completado: true, actual: false },
      { id: "2", tipo: "tránsito", titulo: "En ruta hacia Ica",             descripcion: "Unidad transitando por Panamericana Sur.",                                      lugar: "Panamericana Sur, km 250",   fecha: "11 Jun 2026", hora: "09:20", completado: true, actual: false },
      { id: "3", tipo: "entrega",  titulo: "Entrega en terminal Matarani",  descripcion: "Contenedor recibido y registrado. Operación completada exitosamente.",          lugar: "Puerto Matarani, Arequipa",  fecha: "11 Jun 2026", hora: "14:30", completado: true, actual: true  },
    ],
  },
};

const TIPO_ICON: Record<string, React.ReactNode> = {
  recogida: <Package  size={16} />,
  tránsito: <Truck    size={16} />,
  aduana:   <AlertCircle size={16} />,
  entrega:  <CheckCircle2 size={16} />,
  pendiente:<Clock    size={16} />,
};

const TIPO_COLOR: Record<string, string> = {
  recogida: "#a78bfa",
  tránsito: "#3b82f6",
  aduana:   "#f59e0b",
  entrega:  "#10b981",
  pendiente:"#334155",
};

const SERVICIO_COLOR: Record<string, string> = {
  Lleno: "#10b981", Vacío: "#f59e0b", Devolución: "#a78bfa", Retiro: "#38bdf8",
};

export function Trazabilidad() {
  const [query, setQuery]       = useState("");
  const [result, setResult]     = useState<ContenedorData | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading]   = useState(false);

  const handleSearch = () => {
    const key = query.toUpperCase().trim();
    if (!key) return;
    setLoading(true);
    setNotFound(false);
    setResult(null);
    setTimeout(() => {
      const found = MOCK_DATA[key];
      if (found) { setResult(found); } else { setNotFound(true); }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="p-6 flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 style={{ color: "#f1f5f9", fontSize: 22, fontWeight: 800, marginBottom: 2 }}>Trazabilidad de Contenedores</h2>
          <p style={{ color: "#475569", fontSize: 13 }}>Seguimiento en tiempo real de operaciones logísticas</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#94a3b8", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
          <Download size={15} />
          Exportar seguimiento
        </button>
      </div>

      {/* Search */}
      <div className="rounded-2xl p-6" style={{ background: "linear-gradient(135deg, #111827, #0f1628)", border: "1px solid rgba(59,130,246,0.15)" }}>
        <p style={{ color: "#94a3b8", fontSize: 13, fontWeight: 600, marginBottom: 12 }}>
          Ingresa el número de contenedor para rastrear su ubicación y estado
        </p>
        <div className="flex gap-3 flex-wrap">
          <div className="relative flex-1" style={{ minWidth: 260 }}>
            <Container size={16} color="#3b82f6" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
            <input
              type="text"
              placeholder="Ej: MSCU7541230 o TCKU3892017"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              style={{
                width: "100%",
                background: "#1e2a45",
                border: "1px solid rgba(59,130,246,0.25)",
                borderRadius: 12,
                color: "#e2e8f0",
                fontSize: 15,
                padding: "13px 14px 13px 44px",
                outline: "none",
                fontFamily: "monospace",
                letterSpacing: "0.05em",
                boxSizing: "border-box",
              }}
            />
          </div>
          <button
            onClick={handleSearch}
            disabled={loading}
            style={{
              display: "flex", alignItems: "center", gap: 8,
              background: "linear-gradient(135deg, #1d4ed8, #3b82f6)",
              border: "none", borderRadius: 12, color: "#fff",
              fontWeight: 700, fontSize: 15, padding: "13px 24px",
              cursor: loading ? "not-allowed" : "pointer",
              fontFamily: "inherit",
              boxShadow: "0 4px 16px rgba(59,130,246,0.4)",
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Search size={16} />}
            {loading ? "Buscando..." : "Rastrear"}
          </button>
        </div>

        {/* Hints */}
        <div className="flex items-center gap-2 mt-3">
          <Info size={12} color="#334155" />
          <span style={{ color: "#334155", fontSize: 11 }}>Prueba con: MSCU7541230 · TCKU3892017</span>
        </div>
      </div>

      {/* Not found */}
      {notFound && (
        <div className="rounded-2xl p-6 flex items-center gap-4" style={{ background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.2)" }}>
          <AlertCircle size={24} color="#ef4444" />
          <div>
            <p style={{ color: "#fca5a5", fontWeight: 700, fontSize: 14 }}>Contenedor no encontrado</p>
            <p style={{ color: "#7f1d1d", fontSize: 12 }}>No existe registro para el número ingresado. Verifica el código e intenta de nuevo.</p>
          </div>
        </div>
      )}

      {/* Result */}
      {result && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
          {/* Timeline */}
          <div className="xl:col-span-2 rounded-2xl p-5" style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.05)" }}>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 style={{ color: "#f1f5f9", fontSize: 15, fontWeight: 700 }}>Línea de tiempo operativa</h3>
                <p style={{ color: "#475569", fontSize: 12 }}>Guía {result.guia} · {result.numero}</p>
              </div>
              <span
                className="px-3 py-1.5 rounded-full"
                style={{
                  background: result.estadoActual === "Entregado" ? "rgba(16,185,129,0.12)" : "rgba(56,189,248,0.12)",
                  border: `1px solid ${result.estadoActual === "Entregado" ? "rgba(16,185,129,0.3)" : "rgba(56,189,248,0.3)"}`,
                  color: result.estadoActual === "Entregado" ? "#10b981" : "#38bdf8",
                  fontSize: 12, fontWeight: 700,
                }}
              >
                {result.estadoActual}
              </span>
            </div>

            <div className="flex flex-col gap-0">
              {result.timeline.map((ev, i) => {
                const isLast = i === result.timeline.length - 1;
                const color = ev.completado ? TIPO_COLOR[ev.tipo] : "#1e293b";
                return (
                  <div key={ev.id} className="flex gap-4">
                    {/* Line + dot */}
                    <div className="flex flex-col items-center" style={{ width: 32, flexShrink: 0 }}>
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{
                          background: ev.actual
                            ? `radial-gradient(circle, ${TIPO_COLOR[ev.tipo]}30, ${TIPO_COLOR[ev.tipo]}10)`
                            : ev.completado ? `${TIPO_COLOR[ev.tipo]}15` : "rgba(255,255,255,0.03)",
                          border: ev.actual ? `2px solid ${TIPO_COLOR[ev.tipo]}` : ev.completado ? `1px solid ${TIPO_COLOR[ev.tipo]}50` : "1px solid rgba(255,255,255,0.06)",
                          color,
                          boxShadow: ev.actual ? `0 0 12px ${TIPO_COLOR[ev.tipo]}40` : "none",
                        }}
                      >
                        {TIPO_ICON[ev.tipo]}
                      </div>
                      {!isLast && (
                        <div style={{ width: 2, flex: 1, minHeight: 20, background: ev.completado ? `${TIPO_COLOR[ev.tipo]}30` : "rgba(255,255,255,0.04)", margin: "3px 0" }} />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 pb-5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p style={{ color: ev.completado ? "#e2e8f0" : "#334155", fontSize: 14, fontWeight: ev.actual ? 800 : 600, display: "flex", alignItems: "center", gap: 6 }}>
                            {ev.titulo}
                            {ev.actual && (
                              <span className="px-2 py-0.5 rounded-full" style={{ background: "rgba(56,189,248,0.15)", color: "#38bdf8", fontSize: 10, fontWeight: 700 }}>AHORA</span>
                            )}
                          </p>
                          <p style={{ color: "#475569", fontSize: 12, marginTop: 2 }}>{ev.descripcion}</p>
                          <div className="flex items-center gap-1.5 mt-1.5">
                            <MapPin size={11} color="#475569" />
                            <span style={{ color: "#475569", fontSize: 11 }}>{ev.lugar}</span>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p style={{ color: ev.completado ? "#64748b" : "#1e293b", fontSize: 12, fontWeight: 600 }}>{ev.hora}</p>
                          <p style={{ color: "#334155", fontSize: 11 }}>{ev.fecha}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Info panel */}
          <div className="flex flex-col gap-4">
            {/* Container info */}
            <div className="rounded-2xl p-5" style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.05)" }}>
              <h3 style={{ color: "#f1f5f9", fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Información del contenedor</h3>
              <div className="flex flex-col gap-3">
                {[
                  { icon: <Container size={14} color="#3b82f6" />, label: "N° Contenedor", value: result.numero, mono: true },
                  { icon: <Package size={14} color="#a78bfa" />,   label: "Configuración", value: result.configuracion },
                  { icon: <AlertCircle size={14} color="#f59e0b" />, label: "Tipo servicio", value: result.tipoServicio, color: SERVICIO_COLOR[result.tipoServicio] },
                ].map(({ icon, label, value, mono, color: vc }) => (
                  <div key={label} className="flex items-start gap-3 p-3 rounded-xl" style={{ background: "#161e30" }}>
                    <div className="mt-0.5">{icon}</div>
                    <div>
                      <p style={{ color: "#475569", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</p>
                      <p style={{ color: vc ?? "#cbd5e1", fontSize: 13, fontWeight: 600, fontFamily: mono ? "monospace" : "inherit" }}>{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Conductor */}
            <div className="rounded-2xl p-5" style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.05)" }}>
              <h3 style={{ color: "#f1f5f9", fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Conductor asignado</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "linear-gradient(135deg, #1d4ed8, #3b82f6)" }}>
                  <User size={18} color="white" />
                </div>
                <div>
                  <p style={{ color: "#e2e8f0", fontSize: 14, fontWeight: 700 }}>{result.conductor}</p>
                  <p style={{ color: "#475569", fontSize: 12 }}>Placa: {result.placa}</p>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                {[
                  { icon: <Building2 size={13} color="#64748b" />, label: "Empresa", value: result.empresa },
                  { icon: <MapPin size={13} color="#f59e0b" />,   label: "Origen",  value: result.origen },
                  { icon: <Navigation size={13} color="#10b981" />, label: "Destino", value: result.destino },
                  { icon: <Clock size={13} color="#a78bfa" />,    label: "ETA",     value: result.fechaEstimada },
                ].map(({ icon, label, value }) => (
                  <div key={label} className="flex items-start gap-2">
                    <div className="mt-0.5 flex-shrink-0">{icon}</div>
                    <div className="min-w-0">
                      <span style={{ color: "#475569", fontSize: 11 }}>{label}: </span>
                      <span style={{ color: "#94a3b8", fontSize: 12 }}>{value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Terminal */}
            <div className="rounded-2xl p-5" style={{ background: "linear-gradient(135deg, rgba(29,78,216,0.15), rgba(59,130,246,0.08))", border: "1px solid rgba(59,130,246,0.2)" }}>
              <div className="flex items-center gap-2 mb-2">
                <MapPin size={16} color="#3b82f6" />
                <h3 style={{ color: "#60a5fa", fontSize: 14, fontWeight: 700 }}>Terminal de destino</h3>
              </div>
              <p style={{ color: "#e2e8f0", fontSize: 15, fontWeight: 700 }}>{result.terminal}</p>
              <p style={{ color: "#475569", fontSize: 12, marginTop: 2 }}>Entrega estimada: {result.fechaEstimada}</p>
            </div>
          </div>
        </div>
      )}

      {/* Empty state */}
      {!result && !notFound && !loading && (
        <div className="flex flex-col items-center justify-center py-16 gap-4">
          <div className="w-20 h-20 rounded-2xl flex items-center justify-center" style={{ background: "rgba(59,130,246,0.06)", border: "1px solid rgba(59,130,246,0.12)" }}>
            <Container size={36} color="#1d4ed8" opacity={0.5} />
          </div>
          <div className="text-center">
            <p style={{ color: "#334155", fontSize: 15, fontWeight: 700 }}>Ingresa un número de contenedor</p>
            <p style={{ color: "#1e293b", fontSize: 13, marginTop: 4 }}>El sistema mostrará el historial completo de la operación</p>
          </div>
        </div>
      )}
    </div>
  );
}
