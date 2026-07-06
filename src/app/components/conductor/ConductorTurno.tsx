import { useState } from "react";
import { ArrowLeft, Play, Square, Map, AlertTriangle, Package, MapPin, Clock, Navigation, Truck, CheckCircle, ChevronRight, X } from "lucide-react";
import { CLR } from "../../data/constants";

type TurnoEstado = "Pendiente" | "En curso" | "Finalizado";

interface Incidencia { tipo: string; descripcion: string; hora: string }

const TURNO = {
  id: "TRN-2026-0312",
  empresa: "Perene",
  vehiculo: "ABC-123",
  contenedor: "TCKU3456789",
  tipoServicio: "Lleno",
  ruta: "Almacén Gambetta → APM Terminals",
  origen: "Almacén Gambetta",
  destino: "APM Terminals",
  horaInicio: "07:00",
  horaFin: "17:00",
  km: 28,
};

const HISTORIAL_TURNOS = [
  { id: "TRN-2026-0311", fecha: "05 Jul 2026", ruta: "DP World → Lurín",     horas: "9h 30m", estado: "Finalizado" as TurnoEstado, km: 22 },
  { id: "TRN-2026-0310", fecha: "04 Jul 2026", ruta: "APM → Gambetta",       horas: "8h 45m", estado: "Finalizado" as TurnoEstado, km: 30 },
  { id: "TRN-2026-0309", fecha: "02 Jul 2026", ruta: "Callao → APM",         horas: "10h 10m",estado: "Finalizado" as TurnoEstado, km: 18 },
  { id: "TRN-2026-0308", fecha: "01 Jul 2026", ruta: "Gambetta → DP World",  horas: "9h 00m", estado: "Finalizado" as TurnoEstado, km: 25 },
];

const TIPOS_INCIDENCIA = ["Accidente de tránsito", "Falla mecánica", "Pinchazo", "Demora en terminal", "Documentación incompleta", "Otro"];

export function ConductorTurno({ onBack }: { onBack: () => void }) {
  const [estado, setEstado]             = useState<TurnoEstado>("Pendiente");
  const [horaReal, setHoraReal]         = useState<string | null>(null);
  const [horaFinalReal, setHoraFinalReal] = useState<string | null>(null);
  const [incidencias, setIncidencias]   = useState<Incidencia[]>([]);
  const [showIncForm, setShowIncForm]   = useState(false);
  const [incTipo, setIncTipo]           = useState(TIPOS_INCIDENCIA[0]);
  const [incDesc, setIncDesc]           = useState("");
  const [showFinish, setShowFinish]     = useState(false);
  const [loadingStart, setLoadingStart] = useState(false);
  const [activeSection, setActiveSection] = useState<"turno" | "historial">("turno");

  function handleIniciar() {
    setLoadingStart(true);
    setTimeout(() => { setEstado("En curso"); setHoraReal("07:14"); setLoadingStart(false); }, 1200);
  }

  function handleFinalizar() {
    setEstado("Finalizado");
    setHoraFinalReal("17:38");
    setShowFinish(false);
  }

  function handleAgregarIncidencia() {
    if (!incDesc.trim()) return;
    setIncidencias((prev) => [{ tipo: incTipo, descripcion: incDesc, hora: "10:23" }, ...prev]);
    setIncDesc("");
    setShowIncForm(false);
  }

  const PRIMARY = "#185FA5";

  const estadoClr: Record<TurnoEstado, { text: string; bg: string; dot: string }> = {
    Pendiente:  { text: CLR.warning,  bg: CLR.warningLt,  dot: CLR.warning  },
    "En curso": { text: CLR.primary,  bg: CLR.primaryLt,  dot: CLR.primary  },
    Finalizado: { text: CLR.success,  bg: CLR.successLt,  dot: CLR.success  },
  };
  const ec = estadoClr[estado];

  return (
    <div className="flex flex-col h-full" style={{ background: "#F0F5FA", fontFamily: "'Nunito', sans-serif" }}>
      {/* Header */}
      <div className="flex-shrink-0 flex items-center gap-3 px-4 py-3" style={{ background: PRIMARY }}>
        <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", color: "#fff", display: "flex", padding: 4 }}>
          <ArrowLeft size={20} />
        </button>
        <p style={{ color: "#fff", fontSize: 16, fontWeight: 800, flex: 1 }}>Mi Turno</p>
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{ background: "rgba(255,255,255,0.15)" }}>
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: ec.dot === CLR.primary ? "#fff" : ec.dot }} />
          <span style={{ color: "#fff", fontSize: 11, fontWeight: 700 }}>{estado}</span>
        </span>
      </div>

      {/* Section tabs */}
      <div className="flex-shrink-0 flex" style={{ background: "#fff", borderBottom: `1px solid ${CLR.border}` }}>
        {([["turno", "Turno actual"], ["historial", "Historial"]] as const).map(([id, label]) => (
          <button key={id} onClick={() => setActiveSection(id)}
            className="flex-1 py-3 text-center"
            style={{ background: "none", border: "none", borderBottom: activeSection === id ? `2px solid ${PRIMARY}` : "2px solid transparent", color: activeSection === id ? PRIMARY : CLR.muted, fontSize: 13, fontWeight: activeSection === id ? 700 : 500, cursor: "pointer", fontFamily: "inherit" }}>
            {label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
        {activeSection === "turno" && (
          <div className="space-y-4 p-4 pb-6">
            {/* Turn ID + status */}
            <div className="p-4 rounded-2xl" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <p style={{ color: CLR.muted, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>{TURNO.id}</p>
                  <p style={{ color: CLR.text, fontSize: 16, fontWeight: 800, marginTop: 2 }}>Turno del día</p>
                  <p style={{ color: CLR.muted, fontSize: 12, marginTop: 1 }}>06 Jul 2026 · {TURNO.empresa}</p>
                </div>
                <span className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full flex-shrink-0" style={{ background: ec.bg, color: ec.text, fontSize: 11, fontWeight: 700 }}>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: ec.dot }} />{estado}
                </span>
              </div>

              {/* Time row */}
              <div className="grid grid-cols-2 gap-2">
                <div className="p-3 rounded-xl text-center" style={{ background: estado === "En curso" || estado === "Finalizado" ? CLR.successLt : CLR.bg }}>
                  <p style={{ color: CLR.muted, fontSize: 10, fontWeight: 700, textTransform: "uppercase", marginBottom: 4 }}>Inicio</p>
                  <p style={{ color: CLR.text, fontSize: 20, fontWeight: 900, fontFamily: "monospace" }}>{horaReal ?? TURNO.horaInicio}</p>
                  {horaReal && <p style={{ color: CLR.success, fontSize: 10, marginTop: 2 }}>Real</p>}
                </div>
                <div className="p-3 rounded-xl text-center" style={{ background: estado === "Finalizado" ? CLR.dangerLt : CLR.bg }}>
                  <p style={{ color: CLR.muted, fontSize: 10, fontWeight: 700, textTransform: "uppercase", marginBottom: 4 }}>Fin</p>
                  <p style={{ color: CLR.text, fontSize: 20, fontWeight: 900, fontFamily: "monospace" }}>{horaFinalReal ?? TURNO.horaFin}</p>
                  {horaFinalReal && <p style={{ color: CLR.danger, fontSize: 10, marginTop: 2 }}>Real</p>}
                </div>
              </div>
            </div>

            {/* Route + cargo info */}
            <div className="p-4 rounded-2xl space-y-2" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
              <p style={{ color: CLR.muted, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>Viaje asignado</p>
              {[
                { icon: <MapPin size={13} />,    label: "Origen",         value: TURNO.origen        },
                { icon: <MapPin size={13} />,    label: "Destino",        value: TURNO.destino       },
                { icon: <Navigation size={13} />,label: "Ruta",           value: TURNO.ruta          },
                { icon: <Package size={13} />,   label: "Contenedor",     value: TURNO.contenedor    },
                { icon: <Truck size={13} />,     label: "Tipo servicio",  value: TURNO.tipoServicio  },
                { icon: <Truck size={13} />,     label: "Vehículo",       value: TURNO.vehiculo      },
              ].map((r) => (
                <div key={r.label} className="flex items-center gap-3 px-3 py-2.5 rounded-xl" style={{ background: CLR.bg }}>
                  <span style={{ color: PRIMARY, flexShrink: 0 }}>{r.icon}</span>
                  <span style={{ color: CLR.muted, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", minWidth: 90 }}>{r.label}</span>
                  <span style={{ color: CLR.text, fontSize: 12, fontWeight: 600 }}>{r.value}</span>
                </div>
              ))}
            </div>

            {/* Action buttons */}
            <div className="grid grid-cols-2 gap-3">
              {estado === "Pendiente" && (
                <button onClick={handleIniciar} disabled={loadingStart}
                  className="col-span-2 flex items-center justify-center gap-2 py-4 rounded-2xl"
                  style={{ background: loadingStart ? CLR.muted : PRIMARY, border: "none", cursor: "pointer", fontFamily: "inherit" }}>
                  <Play size={18} color="#fff" fill="#fff" />
                  <span style={{ color: "#fff", fontSize: 15, fontWeight: 800 }}>{loadingStart ? "Iniciando…" : "Iniciar turno"}</span>
                </button>
              )}
              {estado === "En curso" && (
                <>
                  <button onClick={() => setShowFinish(true)}
                    className="flex items-center justify-center gap-2 py-4 rounded-2xl"
                    style={{ background: CLR.danger, border: "none", cursor: "pointer", fontFamily: "inherit" }}>
                    <Square size={16} color="#fff" fill="#fff" />
                    <span style={{ color: "#fff", fontSize: 14, fontWeight: 800 }}>Finalizar</span>
                  </button>
                  <button onClick={() => {}}
                    className="flex items-center justify-center gap-2 py-4 rounded-2xl"
                    style={{ background: CLR.primaryLt, border: `1px solid ${CLR.primary}30`, cursor: "pointer", fontFamily: "inherit" }}>
                    <Map size={16} color={PRIMARY} />
                    <span style={{ color: PRIMARY, fontSize: 14, fontWeight: 800 }}>Ver ruta</span>
                  </button>
                  <button onClick={() => setShowIncForm(true)}
                    className="col-span-2 flex items-center justify-center gap-2 py-3.5 rounded-2xl"
                    style={{ background: CLR.warningLt, border: `1px solid ${CLR.warning}30`, cursor: "pointer", fontFamily: "inherit" }}>
                    <AlertTriangle size={16} color={CLR.warning} />
                    <span style={{ color: CLR.warning, fontSize: 14, fontWeight: 700 }}>Registrar incidencia</span>
                  </button>
                </>
              )}
              {estado === "Finalizado" && (
                <div className="col-span-2 flex items-center justify-center gap-2 py-4 rounded-2xl" style={{ background: CLR.successLt, border: `1px solid ${CLR.success}40` }}>
                  <CheckCircle size={18} color={CLR.success} />
                  <span style={{ color: CLR.success, fontSize: 14, fontWeight: 700 }}>Turno finalizado</span>
                </div>
              )}
            </div>

            {/* Summary */}
            {estado !== "Pendiente" && (
              <div className="p-4 rounded-2xl" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
                <p style={{ color: CLR.muted, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10 }}>Resumen del día</p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Guías registradas", value: "2" },
                    { label: "Tiempo trabajado",   value: estado === "Finalizado" ? "10h 24m" : "3h 12m" },
                    { label: "Km recorridos",      value: estado === "Finalizado" ? `${TURNO.km} km` : "12 km" },
                    { label: "Incidencias",        value: incidencias.length.toString() },
                  ].map((s) => (
                    <div key={s.label} className="p-3 rounded-xl" style={{ background: CLR.bg }}>
                      <p style={{ color: CLR.muted, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 3 }}>{s.label}</p>
                      <p style={{ color: CLR.text, fontSize: 18, fontWeight: 900 }}>{s.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Incidencias list */}
            {incidencias.length > 0 && (
              <div className="rounded-2xl overflow-hidden" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
                <div className="px-4 py-3" style={{ borderBottom: `1px solid ${CLR.border}` }}>
                  <p style={{ color: CLR.text, fontSize: 13, fontWeight: 700 }}>Incidencias registradas</p>
                </div>
                {incidencias.map((inc, i) => (
                  <div key={i} className="flex items-start gap-3 px-4 py-3" style={{ borderBottom: i < incidencias.length - 1 ? `1px solid ${CLR.border}` : "none" }}>
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: CLR.warningLt }}>
                      <AlertTriangle size={13} color={CLR.warning} />
                    </div>
                    <div className="flex-1">
                      <p style={{ color: CLR.text, fontSize: 12, fontWeight: 700 }}>{inc.tipo}</p>
                      <p style={{ color: CLR.muted, fontSize: 11, marginTop: 2 }}>{inc.descripcion}</p>
                      <p style={{ color: CLR.muted, fontSize: 10, marginTop: 2, fontFamily: "monospace" }}>{inc.hora}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeSection === "historial" && (
          <div className="p-4 pb-6 space-y-3">
            <p style={{ color: CLR.muted, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>Turnos anteriores</p>
            {HISTORIAL_TURNOS.map((t) => (
              <button key={t.id} className="w-full flex items-center gap-3 p-4 rounded-2xl text-left"
                style={{ background: "#fff", border: `1px solid ${CLR.border}`, cursor: "pointer", fontFamily: "inherit" }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: CLR.successLt }}>
                  <CheckCircle size={18} color={CLR.success} />
                </div>
                <div className="flex-1 min-w-0">
                  <p style={{ color: CLR.muted, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}>{t.id}</p>
                  <p style={{ color: CLR.text, fontSize: 13, fontWeight: 700, marginTop: 1 }}>{t.fecha}</p>
                  <p style={{ color: CLR.muted, fontSize: 11, marginTop: 1 }}>{t.ruta}</p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span style={{ color: CLR.primary, fontSize: 11, fontWeight: 700 }}>{t.horas}</span>
                    <span style={{ color: CLR.muted, fontSize: 11 }}>{t.km} km</span>
                  </div>
                </div>
                <ChevronRight size={16} color={CLR.muted} />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Finalizar confirm */}
      {showFinish && (
        <div className="absolute inset-0 z-50 flex items-end" style={{ background: "rgba(12,45,84,0.5)" }}>
          <div className="w-full rounded-t-3xl p-6" style={{ background: "#fff" }}>
            <div className="w-10 h-1 rounded-full mx-auto mb-5" style={{ background: CLR.border }} />
            <p style={{ color: CLR.text, fontSize: 18, fontWeight: 800, marginBottom: 4 }}>¿Finalizar turno?</p>
            <p style={{ color: CLR.muted, fontSize: 13, marginBottom: 20 }}>Hora actual: 17:38 · El turno quedará cerrado.</p>
            <button onClick={handleFinalizar} className="w-full py-4 rounded-2xl mb-3"
              style={{ background: CLR.danger, border: "none", color: "#fff", fontSize: 15, fontWeight: 800, cursor: "pointer", fontFamily: "inherit" }}>
              Confirmar finalización
            </button>
            <button onClick={() => setShowFinish(false)} className="w-full py-3 rounded-2xl"
              style={{ background: CLR.bg, border: `1px solid ${CLR.border}`, color: CLR.textSub, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Incidencia form */}
      {showIncForm && (
        <div className="absolute inset-0 z-50 flex items-end" style={{ background: "rgba(12,45,84,0.5)" }}>
          <div className="w-full rounded-t-3xl p-6" style={{ background: "#fff" }}>
            <div className="flex items-center justify-between mb-5">
              <p style={{ color: CLR.text, fontSize: 16, fontWeight: 800 }}>Registrar incidencia</p>
              <button onClick={() => setShowIncForm(false)} style={{ background: "none", border: "none", cursor: "pointer", color: CLR.muted, display: "flex" }}><X size={20} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label style={{ color: CLR.muted, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 6 }}>Tipo</label>
                <select value={incTipo} onChange={(e) => setIncTipo(e.target.value)}
                  style={{ width: "100%", border: `1px solid ${CLR.border}`, borderRadius: 10, padding: "10px 12px", fontSize: 13, fontFamily: "inherit", color: CLR.text, background: CLR.bg, outline: "none", appearance: "none" }}>
                  {TIPOS_INCIDENCIA.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label style={{ color: CLR.muted, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 6 }}>Descripción</label>
                <textarea value={incDesc} onChange={(e) => setIncDesc(e.target.value)} placeholder="Describe la incidencia…" rows={3}
                  style={{ width: "100%", border: `1px solid ${CLR.border}`, borderRadius: 10, padding: "10px 12px", fontSize: 13, fontFamily: "inherit", color: CLR.text, background: CLR.bg, resize: "none", outline: "none" }} />
              </div>
              <button onClick={handleAgregarIncidencia} className="w-full py-4 rounded-2xl"
                style={{ background: CLR.warning, border: "none", color: "#fff", fontSize: 15, fontWeight: 800, cursor: "pointer", fontFamily: "inherit" }}>
                Registrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
