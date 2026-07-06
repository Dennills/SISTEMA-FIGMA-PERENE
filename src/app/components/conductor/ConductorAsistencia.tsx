import { useState } from "react";
import { ArrowLeft, MapPin, Clock, CheckCircle, Calendar, ChevronLeft, ChevronRight, UserCheck } from "lucide-react";
import { CLR } from "../../data/constants";

const CONDUCTOR = { nombre: "Raúl Huanca", empresa: "Perene", vehiculo: "ABC-123", dni: "42581930", iniciales: "RH" };

type EstadoCond = "Sin registrar" | "Presente" | "En ruta";

interface HistorialItem {
  fecha: string;
  diaSemana: string;
  ingreso: string;
  salida: string;
  estado: EstadoCond;
  horas: string;
}

const HISTORIAL: HistorialItem[] = [
  { fecha: "05 Jul 2026", diaSemana: "Dom", ingreso: "07:05", salida: "17:40", estado: "Presente",    horas: "10h 35m" },
  { fecha: "04 Jul 2026", diaSemana: "Sáb", ingreso: "07:00", salida: "16:30", estado: "Presente",    horas: "9h 30m"  },
  { fecha: "03 Jul 2026", diaSemana: "Vie", ingreso: "—",    salida: "—",    estado: "Sin registrar", horas: "—"       },
  { fecha: "02 Jul 2026", diaSemana: "Jue", ingreso: "06:55", salida: "17:10", estado: "Presente",    horas: "10h 15m" },
  { fecha: "01 Jul 2026", diaSemana: "Mié", ingreso: "07:15", salida: "17:00", estado: "Presente",    horas: "9h 45m"  },
  { fecha: "30 Jun 2026", diaSemana: "Mar", ingreso: "07:00", salida: "17:30", estado: "Presente",    horas: "10h 30m" },
  { fecha: "29 Jun 2026", diaSemana: "Lun", ingreso: "—",    salida: "—",    estado: "Sin registrar", horas: "—"       },
];

const DAYS = ["L", "M", "M", "J", "V", "S", "D"];

export function ConductorAsistencia({ onBack }: { onBack: () => void }) {
  const [estado, setEstado]           = useState<EstadoCond>("Sin registrar");
  const [horaIngreso, setHoraIngreso] = useState<string | null>(null);
  const [horaSalida, setHoraSalida]   = useState<string | null>(null);
  const [calMonth, setCalMonth]       = useState(6);
  const [showSalidaConfirm, setShowSalidaConfirm] = useState(false);
  const [loadingIngreso, setLoadingIngreso]       = useState(false);

  const calYear  = 2026;
  const first = new Date(calYear, calMonth, 1).getDay();
  const offset = (first + 6) % 7;
  const days   = new Date(calYear, calMonth + 1, 0).getDate();
  const monthName = new Date(calYear, calMonth, 1).toLocaleDateString("es-PE", { month: "long", year: "numeric" });

  const markedDays = [1, 2, 4, 5, 6, 8, 9, 11, 12, 14, 15, 16, 18, 19, 22, 23, 25, 26, 29, 30];
  const absentDays = [3, 7, 17, 24];
  const TODAY_DAY  = 6;

  function handleRegistrarIngreso() {
    setLoadingIngreso(true);
    setTimeout(() => {
      const now = "07:12";
      setHoraIngreso(now);
      setEstado("Presente");
      setLoadingIngreso(false);
    }, 1400);
  }

  function handleRegistrarSalida() {
    setHoraSalida("17:35");
    setShowSalidaConfirm(false);
  }

  const PRIMARY = "#185FA5";

  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ background: "#F0F5FA" }}>
      {/* Header */}
      <div className="flex-shrink-0 flex items-center gap-3 px-4 py-3" style={{ background: PRIMARY }}>
        <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", color: "#fff", display: "flex", padding: 4 }}>
          <ArrowLeft size={20} />
        </button>
        <p style={{ color: "#fff", fontSize: 16, fontWeight: 800, flex: 1 }}>Mi Asistencia</p>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}>06 Jul 2026</p>
      </div>

      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
        {/* Profile card */}
        <div className="mx-4 mt-4 p-4 rounded-2xl" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: PRIMARY + "15" }}>
              <span style={{ color: PRIMARY, fontSize: 20, fontWeight: 900 }}>{CONDUCTOR.iniciales}</span>
            </div>
            <div className="flex-1">
              <p style={{ color: CLR.text, fontSize: 16, fontWeight: 800 }}>{CONDUCTOR.nombre}</p>
              <p style={{ color: CLR.muted, fontSize: 12, marginTop: 2 }}>{CONDUCTOR.empresa} · {CONDUCTOR.vehiculo}</p>
              <p style={{ color: CLR.muted, fontSize: 11, marginTop: 1 }}>DNI {CONDUCTOR.dni}</p>
            </div>
          </div>

          {/* Status badge */}
          <div className="mt-3 p-3 rounded-xl flex items-center gap-2" style={{
            background: estado === "Presente" ? CLR.successLt : estado === "En ruta" ? CLR.primaryLt : CLR.bg,
            border: `1px solid ${estado === "Presente" ? CLR.success + "40" : estado === "En ruta" ? CLR.primary + "40" : CLR.border}`
          }}>
            <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: estado === "Presente" ? CLR.success : estado === "En ruta" ? CLR.primary : "#B0C4D8" }} />
            <p style={{ color: estado === "Presente" ? CLR.success : estado === "En ruta" ? CLR.primary : CLR.muted, fontSize: 13, fontWeight: 700 }}>
              {estado === "Sin registrar" ? "Sin registrar hoy" : `Estado: ${estado}`}
            </p>
          </div>
        </div>

        {/* Time info (after registration) */}
        {horaIngreso && (
          <div className="mx-4 mt-3 p-4 rounded-2xl" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
            <p style={{ color: CLR.muted, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10 }}>Registro de hoy</p>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl" style={{ background: CLR.successLt }}>
                <div className="flex items-center gap-1.5 mb-1">
                  <CheckCircle size={12} color={CLR.success} />
                  <p style={{ color: CLR.success, fontSize: 10, fontWeight: 700, textTransform: "uppercase" }}>Ingreso</p>
                </div>
                <p style={{ color: CLR.text, fontSize: 22, fontWeight: 900, fontFamily: "monospace" }}>{horaIngreso}</p>
                <p style={{ color: CLR.muted, fontSize: 10, marginTop: 2 }}>06 Jul 2026</p>
              </div>
              <div className="p-3 rounded-xl" style={{ background: horaSalida ? CLR.dangerLt : CLR.bg, border: `1px solid ${CLR.border}` }}>
                <div className="flex items-center gap-1.5 mb-1">
                  <Clock size={12} color={horaSalida ? CLR.danger : CLR.muted} />
                  <p style={{ color: horaSalida ? CLR.danger : CLR.muted, fontSize: 10, fontWeight: 700, textTransform: "uppercase" }}>Salida</p>
                </div>
                <p style={{ color: horaSalida ? CLR.text : CLR.muted, fontSize: 22, fontWeight: 900, fontFamily: "monospace" }}>{horaSalida ?? "—"}</p>
                <p style={{ color: CLR.muted, fontSize: 10, marginTop: 2 }}>{horaSalida ? "Registrado" : "Pendiente"}</p>
              </div>
            </div>
            <div className="mt-3 p-3 rounded-xl flex items-center gap-2" style={{ background: CLR.bg }}>
              <MapPin size={13} color={CLR.primary} />
              <p style={{ color: CLR.text, fontSize: 12, fontWeight: 600 }}>Av. Néstor Gambetta 4311, Callao</p>
            </div>
          </div>
        )}

        {/* Action buttons */}
        <div className="mx-4 mt-3 space-y-3">
          {estado === "Sin registrar" && (
            <button onClick={handleRegistrarIngreso} disabled={loadingIngreso}
              className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl transition-all"
              style={{ background: loadingIngreso ? CLR.muted : PRIMARY, border: "none", cursor: "pointer", fontFamily: "inherit" }}>
              {loadingIngreso ? (
                <span style={{ color: "#fff", fontSize: 15, fontWeight: 700 }}>Registrando…</span>
              ) : (
                <>
                  <UserCheck size={20} color="#fff" />
                  <span style={{ color: "#fff", fontSize: 15, fontWeight: 800 }}>Registrar ingreso</span>
                </>
              )}
            </button>
          )}
          {estado === "Presente" && !horaSalida && (
            <button onClick={() => setShowSalidaConfirm(true)}
              className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl"
              style={{ background: CLR.danger, border: "none", cursor: "pointer", fontFamily: "inherit" }}>
              <Clock size={20} color="#fff" />
              <span style={{ color: "#fff", fontSize: 15, fontWeight: 800 }}>Registrar salida</span>
            </button>
          )}
          {horaSalida && (
            <div className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl" style={{ background: CLR.successLt, border: `1px solid ${CLR.success}40` }}>
              <CheckCircle size={18} color={CLR.success} />
              <span style={{ color: CLR.success, fontSize: 14, fontWeight: 700 }}>Jornada registrada completa</span>
            </div>
          )}
        </div>

        {/* Calendar */}
        <div className="mx-4 mt-4 p-4 rounded-2xl" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
          <div className="flex items-center justify-between mb-3">
            <button onClick={() => setCalMonth((m) => m === 0 ? 11 : m - 1)}
              style={{ background: "none", border: "none", cursor: "pointer", color: CLR.muted, display: "flex" }}>
              <ChevronLeft size={18} />
            </button>
            <p style={{ color: CLR.text, fontSize: 13, fontWeight: 700, textTransform: "capitalize" }}>{monthName}</p>
            <button onClick={() => setCalMonth((m) => m === 11 ? 0 : m + 1)}
              style={{ background: "none", border: "none", cursor: "pointer", color: CLR.muted, display: "flex" }}>
              <ChevronRight size={18} />
            </button>
          </div>
          <div className="grid grid-cols-7 gap-0.5 mb-1">
            {DAYS.map((d, i) => <div key={i} style={{ textAlign: "center", color: CLR.muted, fontSize: 10, fontWeight: 700 }}>{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-0.5">
            {Array.from({ length: offset }).map((_, i) => <div key={`e${i}`} />)}
            {Array.from({ length: days }).map((_, i) => {
              const day = i + 1;
              const isToday  = calMonth === 6 && day === TODAY_DAY;
              const present  = markedDays.includes(day);
              const absent   = absentDays.includes(day);
              return (
                <div key={day} style={{
                  textAlign: "center", fontSize: 12, fontWeight: isToday ? 800 : 400,
                  padding: "5px 2px", borderRadius: 6,
                  background: isToday ? PRIMARY : "transparent",
                  color: isToday ? "#fff" : absent ? CLR.danger : CLR.text,
                  position: "relative",
                }}>
                  {day}
                  {(present || absent) && !isToday && (
                    <span style={{ position: "absolute", bottom: 1, left: "50%", transform: "translateX(-50%)", width: 4, height: 4, borderRadius: "50%", background: absent ? CLR.danger : CLR.success, display: "block" }} />
                  )}
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-center gap-4 mt-3">
            <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full" style={{ background: CLR.success }} /><span style={{ color: CLR.muted, fontSize: 10 }}>Presente</span></div>
            <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full" style={{ background: CLR.danger }} /><span style={{ color: CLR.muted, fontSize: 10 }}>Ausente</span></div>
            <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm" style={{ background: PRIMARY }} /><span style={{ color: CLR.muted, fontSize: 10 }}>Hoy</span></div>
          </div>
        </div>

        {/* History */}
        <div className="mx-4 mt-4 mb-6 rounded-2xl overflow-hidden" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
          <div className="px-4 py-3" style={{ borderBottom: `1px solid ${CLR.border}` }}>
            <p style={{ color: CLR.text, fontSize: 14, fontWeight: 700 }}>Historial reciente</p>
          </div>
          {HISTORIAL.map((h, i) => (
            <div key={i} className="flex items-center gap-3 px-4 py-3" style={{ borderBottom: i < HISTORIAL.length - 1 ? `1px solid ${CLR.border}` : "none" }}>
              <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: h.estado === "Presente" ? CLR.successLt : CLR.dangerLt }}>
                <span style={{ color: h.estado === "Presente" ? CLR.success : CLR.danger, fontSize: 9, fontWeight: 800 }}>{h.diaSemana.toUpperCase()}</span>
              </div>
              <div className="flex-1">
                <p style={{ color: CLR.text, fontSize: 13, fontWeight: 600 }}>{h.fecha}</p>
                <p style={{ color: CLR.muted, fontSize: 11, marginTop: 1, fontFamily: "monospace" }}>
                  {h.ingreso} → {h.salida}
                  {h.horas !== "—" && <span style={{ color: CLR.primary, marginLeft: 8 }}>{h.horas}</span>}
                </p>
              </div>
              <span className="px-2 py-0.5 rounded-full" style={{ background: h.estado === "Presente" ? CLR.successLt : CLR.dangerLt, color: h.estado === "Presente" ? CLR.success : CLR.danger, fontSize: 10, fontWeight: 700 }}>
                {h.estado === "Sin registrar" ? "Ausente" : h.estado}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Salida confirm */}
      {showSalidaConfirm && (
        <div className="absolute inset-0 z-50 flex items-end" style={{ background: "rgba(12,45,84,0.5)" }}>
          <div className="w-full rounded-t-3xl p-6" style={{ background: "#fff" }}>
            <div className="w-10 h-1 rounded-full mx-auto mb-5" style={{ background: CLR.border }} />
            <p style={{ color: CLR.text, fontSize: 18, fontWeight: 800, marginBottom: 4 }}>¿Registrar salida?</p>
            <p style={{ color: CLR.muted, fontSize: 13, marginBottom: 20 }}>Hora actual: 17:35 · 06 Jul 2026</p>
            <button onClick={handleRegistrarSalida} className="w-full py-4 rounded-2xl mb-3"
              style={{ background: CLR.danger, border: "none", color: "#fff", fontSize: 15, fontWeight: 800, cursor: "pointer", fontFamily: "inherit" }}>
              Confirmar salida
            </button>
            <button onClick={() => setShowSalidaConfirm(false)} className="w-full py-3 rounded-2xl"
              style={{ background: CLR.bg, border: `1px solid ${CLR.border}`, color: CLR.textSub, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
