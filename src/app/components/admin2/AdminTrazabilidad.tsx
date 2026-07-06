import { useState } from "react";
import { Search, Download, Package, Truck, CheckCircle2, Clock, MapPin, User, Info, AlertCircle, Container } from "lucide-react";
import { CLR, TIPO_CLR, CONTENEDORES_EXAMPLE } from "../../data/constants";

interface TEvent { id: string; tipo: string; titulo: string; desc: string; lugar: string; fecha: string; hora: string; ok: boolean; actual: boolean; }
interface TrackData {
  contenedor: string; precinto: string; config: string; tipo: string;
  conductor: string; placa: string; empresa: string;
  origen: string; destino: string; eta: string; guia: string; nave: string;
  timeline: TEvent[];
}

const DB: Record<string, TrackData> = {
  "TCKU3456789": {
    contenedor: "TCKU3456789", precinto: "PT-22841", config: "1x40", tipo: "Lleno",
    conductor: "R. Huanca", placa: "ABC-123", empresa: "Perene",
    origen: "Almacén Gambetta", destino: "APM Terminals", eta: "13 Jun 2026, 16:00", guia: "#GR-2026-0847", nave: "MSC ADRIANA",
    timeline: [
      { id: "1", tipo: "recogida",  titulo: "Recogida en almacén",      desc: "Contenedor retirado del Almacén Gambetta. Precinto PT-22841 verificado.",     lugar: "Almacén Gambetta, Callao",      fecha: "13 Jun 2026", hora: "07:20", ok: true,  actual: false },
      { id: "2", tipo: "aduana",   titulo: "Control aduanero",          desc: "DUA Nº 2026-40-18291 aprobada. Documentación en regla.",                        lugar: "Aduana Callao",                 fecha: "13 Jun 2026", hora: "08:45", ok: true,  actual: false },
      { id: "3", tipo: "transito", titulo: "En tránsito hacia terminal", desc: "Unidad circulando por Av. Gambetta. Última posición: Km 4.2.",                  lugar: "Av. Gambetta, Callao",          fecha: "13 Jun 2026", hora: "09:14", ok: true,  actual: true  },
      { id: "4", tipo: "transito", titulo: "Ingreso a terminal",         desc: "Pesaje y verificación de precinto en playa de APM Terminals.",                  lugar: "APM Terminals – Gate 3",        fecha: "13 Jun 2026", hora: "16:00", ok: false, actual: false },
      { id: "5", tipo: "entrega",  titulo: "Entrega en terminal",        desc: "Descarga y devolución de unidad completadas.",                                   lugar: "APM Terminals, Callao",         fecha: "13 Jun 2026", hora: "18:00", ok: false, actual: false },
    ],
  },
  "MSDU9871234": {
    contenedor: "MSDU9871234", precinto: "PT-22840", config: "1x20", tipo: "Vacío",
    conductor: "J. Quispe", placa: "DEF-456", empresa: "GKO",
    origen: "DP World", destino: "Almacén Lurín", eta: "13 Jun 2026, 14:30", guia: "#GR-2026-0846", nave: "EVER GIVEN",
    timeline: [
      { id: "1", tipo: "recogida",  titulo: "Recogida en DP World",     desc: "Contenedor vacío retirado de terminal DP World. Gate pass Nº 8821.",            lugar: "DP World, Callao",              fecha: "13 Jun 2026", hora: "06:00", ok: true,  actual: false },
      { id: "2", tipo: "transito", titulo: "En ruta hacia Lurín",        desc: "Unidad transitando por Panamericana Sur. Km 28.",                               lugar: "Panamericana Sur, Lima",        fecha: "13 Jun 2026", hora: "09:30", ok: true,  actual: true  },
      { id: "3", tipo: "entrega",  titulo: "Entrega en almacén",         desc: "Descarga pendiente en Almacén Lurín.",                                           lugar: "Almacén Lurín, Lima Sur",       fecha: "13 Jun 2026", hora: "14:30", ok: false, actual: false },
    ],
  },
  "HLXU4521098": {
    contenedor: "HLXU4521098", precinto: "PT-22839", config: "2x20", tipo: "Devolución",
    conductor: "C. Flores", placa: "ABC-123", empresa: "Pao Cargo",
    origen: "APM Terminals", destino: "Almacén Ate", eta: "12 Jun 2026, 15:50", guia: "#GR-2026-0845", nave: "COSCO SHIPPING",
    timeline: [
      { id: "1", tipo: "recogida",  titulo: "Recogida en APM Terminals", desc: "Contenedor en devolución. Gate pass Nº 4412.",                                  lugar: "APM Terminals, Callao",         fecha: "12 Jun 2026", hora: "10:00", ok: true,  actual: false },
      { id: "2", tipo: "transito", titulo: "En ruta hacia Ate",           desc: "Unidad circulando por Vía Expresa.",                                             lugar: "Vía Expresa, Lima",             fecha: "12 Jun 2026", hora: "12:20", ok: true,  actual: false },
      { id: "3", tipo: "entrega",  titulo: "Entrega en Almacén Ate",      desc: "Descarga completada. Operación finalizada.",                                    lugar: "Almacén Ate, Lima Este",        fecha: "12 Jun 2026", hora: "15:50", ok: true,  actual: true  },
    ],
  },
};

const TIPO_ICON: Record<string, React.ReactNode> = {
  recogida: <Package size={15} />,
  transito: <Truck size={15} />,
  aduana:   <AlertCircle size={15} />,
  entrega:  <CheckCircle2 size={15} />,
};

const TIPO_COLOR: Record<string, string> = {
  recogida: "#7C3AED",
  transito: CLR.primary,
  aduana:   CLR.warning,
  entrega:  CLR.success,
};

export function AdminTrazabilidad() {
  const [q, setQ]         = useState("");
  const [data, setData]   = useState<TrackData | null>(null);
  const [notFound, setNF] = useState(false);
  const [loading, setLd]  = useState(false);

  const search = () => {
    const key = q.trim().toUpperCase();
    if (!key) return;
    setLd(true); setNF(false); setData(null);
    setTimeout(() => { setLd(false); DB[key] ? setData(DB[key]) : setNF(true); }, 700);
  };

  const tc = data ? (TIPO_CLR[data.tipo] ?? TIPO_CLR["Lleno"]) : null;

  return (
    <div className="p-6 flex flex-col gap-5">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 style={{ color: CLR.text, fontSize: 20, fontWeight: 800, marginBottom: 2 }}>Trazabilidad de contenedores</h2>
          <p style={{ color: CLR.muted, fontSize: 13 }}>Seguimiento en tiempo real de operaciones</p>
        </div>
        <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: 8, background: "#fff", border: `1px solid ${CLR.border}`, color: CLR.textSub, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
          <Download size={14} /> Exportar seguimiento
        </button>
      </div>

      {/* Search bar */}
      <div className="rounded-xl p-5" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
        <p style={{ color: CLR.text, fontSize: 13, fontWeight: 600, marginBottom: 10 }}>Ingresa el número de contenedor (formato ISO)</p>
        <div className="flex gap-3 flex-wrap">
          <div className="relative flex-1" style={{ minWidth: 260 }}>
            <Container size={15} color={CLR.primary} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && search()}
              placeholder="Ej: TCKU3456789"
              style={{ width: "100%", boxSizing: "border-box", background: CLR.bg, border: `1px solid ${CLR.border}`, borderRadius: 8, color: CLR.text, fontSize: 14, padding: "11px 12px 11px 38px", outline: "none", fontFamily: "monospace", letterSpacing: "0.04em" }}
            />
          </div>
          <button onClick={search} disabled={loading} style={{ display: "flex", alignItems: "center", gap: 7, padding: "11px 22px", borderRadius: 8, background: loading ? "#9AB3CC" : CLR.primary, border: "none", color: "#fff", fontWeight: 700, fontSize: 14, cursor: loading ? "not-allowed" : "pointer", fontFamily: "inherit" }}>
            {loading ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Search size={15} />}
            {loading ? "Buscando..." : "Rastrear"}
          </button>
        </div>
        <div className="flex items-center gap-1.5 mt-3">
          <Info size={12} color={CLR.muted} />
          <span style={{ color: CLR.muted, fontSize: 11 }}>Prueba: {CONTENEDORES_EXAMPLE.join(" · ")}</span>
        </div>
      </div>

      {notFound && (
        <div className="flex items-center gap-3 p-4 rounded-xl" style={{ background: "#FCEBEB", border: `1px solid ${CLR.danger}30` }}>
          <AlertCircle size={20} color={CLR.danger} />
          <div>
            <p style={{ color: CLR.danger, fontWeight: 700, fontSize: 13 }}>Contenedor no encontrado</p>
            <p style={{ color: "#7A2222", fontSize: 12 }}>Verifica el número e intenta de nuevo.</p>
          </div>
        </div>
      )}

      {data && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
          {/* Timeline */}
          <div className="xl:col-span-2 rounded-xl p-5" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 style={{ color: CLR.text, fontSize: 14, fontWeight: 700 }}>Línea de tiempo operativa</h3>
                <p style={{ color: CLR.muted, fontSize: 12 }}>Guía {data.guia} · {data.contenedor} · {data.nave}</p>
              </div>
            </div>
            {data.timeline.map((ev, i) => {
              const isLast = i === data.timeline.length - 1;
              const clr = ev.ok ? TIPO_COLOR[ev.tipo] : CLR.border;
              return (
                <div key={ev.id} className="flex gap-4">
                  <div className="flex flex-col items-center" style={{ width: 36, flexShrink: 0 }}>
                    <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: ev.actual ? `${TIPO_COLOR[ev.tipo]}15` : ev.ok ? `${TIPO_COLOR[ev.tipo]}10` : CLR.bg, border: ev.actual ? `2px solid ${TIPO_COLOR[ev.tipo]}` : `1px solid ${ev.ok ? TIPO_COLOR[ev.tipo] + "40" : CLR.border}`, color: ev.ok ? TIPO_COLOR[ev.tipo] : CLR.border, boxShadow: ev.actual ? `0 0 0 4px ${TIPO_COLOR[ev.tipo]}15` : "none" }}>
                      {TIPO_ICON[ev.tipo] ?? <Clock size={15} />}
                    </div>
                    {!isLast && <div style={{ width: 1.5, flex: 1, minHeight: 18, background: ev.ok ? `${TIPO_COLOR[ev.tipo]}25` : CLR.border, margin: "4px 0" }} />}
                  </div>
                  <div className="flex-1 pb-5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <p style={{ color: ev.ok ? CLR.text : CLR.muted, fontSize: 13, fontWeight: ev.actual ? 800 : 600 }}>{ev.titulo}</p>
                          {ev.actual && <span className="px-1.5 py-0.5 rounded-full" style={{ background: CLR.primaryLt, color: CLR.primary, fontSize: 9, fontWeight: 700 }}>EN CURSO</span>}
                        </div>
                        <p style={{ color: CLR.muted, fontSize: 12 }}>{ev.desc}</p>
                        <div className="flex items-center gap-1 mt-1.5">
                          <MapPin size={11} color={CLR.muted} />
                          <span style={{ color: CLR.muted, fontSize: 11 }}>{ev.lugar}</span>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p style={{ color: ev.ok ? CLR.textSub : CLR.border, fontSize: 12, fontWeight: 600 }}>{ev.hora}</p>
                        <p style={{ color: CLR.muted, fontSize: 11 }}>{ev.fecha}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Info panel */}
          <div className="flex flex-col gap-3">
            <div className="rounded-xl p-4" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
              <h3 style={{ color: CLR.text, fontSize: 13, fontWeight: 700, marginBottom: 12 }}>Información del contenedor</h3>
              {[
                { l: "N° Contenedor", v: data.contenedor, mono: true },
                { l: "Precinto",      v: data.precinto,   mono: true },
                { l: "Configuración", v: data.config },
                { l: "Tipo servicio", v: data.tipo, badge: true },
                { l: "Nave",          v: data.nave },
              ].map(({ l, v, mono, badge }) => (
                <div key={l} className="flex items-center justify-between py-2" style={{ borderBottom: `1px solid ${CLR.bg}` }}>
                  <span style={{ color: CLR.muted, fontSize: 12 }}>{l}</span>
                  {badge ? (
                    <span className="px-2 py-0.5 rounded-full" style={{ background: tc!.bg, color: tc!.text, fontSize: 10, fontWeight: 700 }}>{v}</span>
                  ) : (
                    <span style={{ color: CLR.text, fontSize: 12, fontWeight: 600, fontFamily: mono ? "monospace" : "inherit" }}>{v}</span>
                  )}
                </div>
              ))}
            </div>

            <div className="rounded-xl p-4" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
              <h3 style={{ color: CLR.text, fontSize: 13, fontWeight: 700, marginBottom: 12 }}>Conductor asignado</h3>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: CLR.primary }}>
                  <User size={16} color="white" />
                </div>
                <div>
                  <p style={{ color: CLR.text, fontSize: 13, fontWeight: 700 }}>{data.conductor}</p>
                  <p style={{ color: CLR.muted, fontSize: 11 }}>Placa: {data.placa}</p>
                </div>
              </div>
              {[
                { l: "Empresa", v: data.empresa },
                { l: "Origen",  v: data.origen  },
                { l: "Destino", v: data.destino },
                { l: "ETA",     v: data.eta     },
              ].map(({ l, v }) => (
                <div key={l} className="flex items-start justify-between py-1.5">
                  <span style={{ color: CLR.muted, fontSize: 12 }}>{l}</span>
                  <span style={{ color: CLR.text, fontSize: 12, fontWeight: 600, textAlign: "right", maxWidth: 140 }}>{v}</span>
                </div>
              ))}
            </div>

            <div className="rounded-xl p-4" style={{ background: CLR.primaryLt, border: `1px solid ${CLR.border}` }}>
              <div className="flex items-center gap-2 mb-1">
                <MapPin size={15} color={CLR.primary} />
                <p style={{ color: CLR.primaryDk, fontSize: 12, fontWeight: 700 }}>Terminal de destino</p>
              </div>
              <p style={{ color: CLR.primary, fontSize: 15, fontWeight: 800 }}>{data.destino}</p>
              <p style={{ color: CLR.muted, fontSize: 12, marginTop: 2 }}>ETA: {data.eta}</p>
            </div>
          </div>
        </div>
      )}

      {!data && !notFound && !loading && (
        <div className="flex flex-col items-center justify-center py-16 gap-3">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: CLR.primaryLt, border: `1px solid ${CLR.border}` }}>
            <Container size={30} color={CLR.primary} opacity={0.5} />
          </div>
          <p style={{ color: CLR.muted, fontSize: 14, fontWeight: 600 }}>Ingresa un número de contenedor para rastrear la operación</p>
        </div>
      )}
    </div>
  );
}
