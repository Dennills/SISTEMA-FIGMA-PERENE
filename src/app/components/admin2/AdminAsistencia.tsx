import { useState } from "react";
import { Search, ChevronDown, ChevronLeft, ChevronRight, UserCheck, UserX, Truck, Coffee, Clock, Edit2, Eye, PlusCircle, X } from "lucide-react";
import { CLR, EMPRESAS, CONDUCTORES_LIST } from "../../data/constants";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

type EstadoAsistencia = "Presente" | "Ausente" | "En ruta" | "Descanso";

interface Conductor {
  id: string;
  nombre: string;
  dni: string;
  empresa: string;
  vehiculo: string;
  horaIngreso: string;
  horaSalida: string;
  estado: EstadoAsistencia;
  observaciones: string;
  iniciales: string;
  colorAvatar: string;
}

const ESTADO_CLR: Record<EstadoAsistencia, { text: string; bg: string; icon: React.ReactNode; dot: string }> = {
  Presente:  { text: CLR.success,  bg: CLR.successLt,  icon: <UserCheck size={13} />, dot: CLR.success  },
  Ausente:   { text: CLR.danger,   bg: CLR.dangerLt,   icon: <UserX size={13} />,    dot: CLR.danger   },
  "En ruta": { text: CLR.primary,  bg: CLR.primaryLt,  icon: <Truck size={13} />,    dot: CLR.primary  },
  Descanso:  { text: CLR.warning,  bg: CLR.warningLt,  icon: <Coffee size={13} />,   dot: CLR.warning  },
};

const CONDUCTORES_DATA: Conductor[] = [
  { id: "C01", nombre: "Raúl Huanca",     dni: "42581930", empresa: "Perene",   vehiculo: "ABC-123", horaIngreso: "07:00", horaSalida: "—",    estado: "En ruta",  observaciones: "Ruta Gambetta → APM. Viaje en curso.",       iniciales: "RH", colorAvatar: CLR.primary  },
  { id: "C02", nombre: "Jorge Quispe",    dni: "38294015", empresa: "GKO",      vehiculo: "DEF-456", horaIngreso: "07:15", horaSalida: "—",    estado: "En ruta",  observaciones: "Ruta DP World → Lurín. Sin novedad.",        iniciales: "JQ", colorAvatar: "#5B21B6"    },
  { id: "C03", nombre: "Carlos Flores",   dni: "47102938", empresa: "Pao Cargo",vehiculo: "ABC-123", horaIngreso: "08:00", horaSalida: "17:30",estado: "Presente", observaciones: "Turno completado. Pendiente documentación.", iniciales: "CF", colorAvatar: CLR.warning  },
  { id: "C04", nombre: "Miguel Torres",   dni: "35871204", empresa: "Elam",     vehiculo: "DEF-456", horaIngreso: "—",    horaSalida: "—",    estado: "Ausente",  observaciones: "Sin justificación al momento.",              iniciales: "MT", colorAvatar: CLR.danger   },
  { id: "C05", nombre: "Luis Mamani",     dni: "43920184", empresa: "Grelan",   vehiculo: "GHI-789", horaIngreso: "07:30", horaSalida: "—",    estado: "En ruta",  observaciones: "Ruta Callao → DP World.",                    iniciales: "LM", colorAvatar: CLR.success  },
  { id: "C06", nombre: "Pedro Ccopa",     dni: "40291845", empresa: "Perene",   vehiculo: "JKL-012", horaIngreso: "06:45", horaSalida: "14:45",estado: "Descanso", observaciones: "Descanso médico autorizado.",                iniciales: "PC", colorAvatar: CLR.primaryDk},
  { id: "C07", nombre: "Erick Solano",    dni: "46381920", empresa: "GKO",      vehiculo: "MNO-345", horaIngreso: "09:00", horaSalida: "18:00",estado: "Presente", observaciones: "Turno tarde. Documentación al día.",         iniciales: "ES", colorAvatar: "#0C447C"    },
  { id: "C08", nombre: "David Canales",   dni: "39182047", empresa: "Pao Cargo",vehiculo: "PQR-678", horaIngreso: "—",    horaSalida: "—",    estado: "Ausente",  observaciones: "Vacaciones programadas hasta 10 Jul.",       iniciales: "DC", colorAvatar: "#854F0B"    },
];

const SEMANA_DATA = [
  { dia: "Lun", presentes: 6, ausentes: 2 },
  { dia: "Mar", presentes: 7, ausentes: 1 },
  { dia: "Mié", presentes: 5, ausentes: 3 },
  { dia: "Jue", presentes: 7, ausentes: 1 },
  { dia: "Vie", presentes: 6, ausentes: 2 },
  { dia: "Sáb", presentes: 4, ausentes: 4 },
  { dia: "Dom", presentes: 2, ausentes: 6 },
];

const DAYS = ["L", "M", "M", "J", "V", "S", "D"];
const TODAY = 6;

function buildCalendar(year: number, month: number) {
  const first = new Date(year, month, 1).getDay();
  const days  = new Date(year, month + 1, 0).getDate();
  return { offset: (first + 6) % 7, days };
}

export function AdminAsistencia() {
  const [conductores, setConductores] = useState<Conductor[]>(CONDUCTORES_DATA);
  const [filEmpresa, setFilEmpresa]   = useState("");
  const [filEstado, setFilEstado]     = useState<EstadoAsistencia | "">("");
  const [search, setSearch]           = useState("");
  const [calMonth, setCalMonth]       = useState(6);
  const [calYear]                     = useState(2026);
  const [editTarget, setEditTarget]   = useState<Conductor | null>(null);
  const [histTarget, setHistTarget]   = useState<Conductor | null>(null);
  const [regTarget, setRegTarget]     = useState<Conductor | null>(null);
  const [regHora, setRegHora]         = useState("07:00");
  const [regEstado, setRegEstado]     = useState<EstadoAsistencia>("Presente");

  const filtered = conductores.filter((c) => {
    if (filEmpresa && c.empresa !== filEmpresa) return false;
    if (filEstado  && c.estado  !== filEstado)  return false;
    if (search) {
      const q = search.toLowerCase();
      if (!c.nombre.toLowerCase().includes(q) && !c.dni.includes(q)) return false;
    }
    return true;
  });

  const summary = [
    { label: "Presentes",  value: conductores.filter((c) => c.estado === "Presente").length,  icon: <UserCheck size={18} />, ...ESTADO_CLR.Presente  },
    { label: "Ausentes",   value: conductores.filter((c) => c.estado === "Ausente").length,   icon: <UserX size={18} />,    ...ESTADO_CLR.Ausente   },
    { label: "En ruta",    value: conductores.filter((c) => c.estado === "En ruta").length,   icon: <Truck size={18} />,    ...ESTADO_CLR["En ruta"]},
    { label: "Descansando",value: conductores.filter((c) => c.estado === "Descanso").length,  icon: <Coffee size={18} />,   ...ESTADO_CLR.Descanso  },
  ];

  const cal = buildCalendar(calYear, calMonth);
  const monthName = new Date(calYear, calMonth, 1).toLocaleDateString("es-PE", { month: "long", year: "numeric" });

  function registrarAsistencia() {
    if (!regTarget) return;
    setConductores((prev) => prev.map((c) =>
      c.id === regTarget.id ? { ...c, estado: regEstado, horaIngreso: regHora } : c
    ));
    setRegTarget(null);
  }

  return (
    <div className="p-6 space-y-5">
      {/* Summary */}
      <div className="grid grid-cols-4 gap-4">
        {summary.map((s) => (
          <div key={s.label} className="rounded-xl p-4 flex items-center gap-4" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
            <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: s.bg, color: s.text }}>{s.icon}</div>
            <div>
              <p style={{ color: CLR.text, fontSize: 22, fontWeight: 800, lineHeight: 1 }}>{s.value}</p>
              <p style={{ color: CLR.muted, fontSize: 12, marginTop: 2 }}>{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-5" style={{ gridTemplateColumns: "1fr 280px" }}>
        {/* Left: filters + table */}
        <div className="space-y-4">
          {/* Filters */}
          <div className="rounded-xl p-4 flex flex-wrap items-center gap-3" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg flex-1 min-w-[160px]" style={{ background: CLR.bg, border: `1px solid ${CLR.border}` }}>
              <Search size={14} color={CLR.muted} />
              <input
                placeholder="Nombre o DNI…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ border: "none", outline: "none", background: "transparent", fontSize: 13, color: CLR.text, fontFamily: "inherit", width: "100%" }}
              />
            </div>
            <SelectField value={filEmpresa} onChange={setFilEmpresa} placeholder="Empresa" options={[...EMPRESAS]} />
            <SelectField value={filEstado}  onChange={(v) => setFilEstado(v as EstadoAsistencia | "")} placeholder="Estado" options={["Presente", "Ausente", "En ruta", "Descanso"]} />
            {(filEmpresa || filEstado || search) && (
              <button onClick={() => { setFilEmpresa(""); setFilEstado(""); setSearch(""); }}
                style={{ background: CLR.dangerLt, color: CLR.danger, border: "none", borderRadius: 8, padding: "8px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
                <X size={13} />
              </button>
            )}
            <div style={{ marginLeft: "auto" }}>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: CLR.bg, border: `1px solid ${CLR.border}` }}>
                <Clock size={14} color={CLR.muted} />
                <span style={{ color: CLR.muted, fontSize: 12 }}>06 Jul 2026</span>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="rounded-xl overflow-hidden" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
            <div className="flex items-center justify-between px-5 py-3" style={{ borderBottom: `1px solid ${CLR.border}` }}>
              <p style={{ color: CLR.text, fontSize: 14, fontWeight: 700 }}>Asistencia del día — 06 Jul 2026</p>
              <p style={{ color: CLR.muted, fontSize: 12 }}>{filtered.length} conductores</p>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ background: CLR.bg }}>
                    {["Conductor", "DNI", "Empresa", "Vehículo", "Ingreso", "Salida", "Estado", "Observaciones", "Acciones"].map((h) => (
                      <th key={h} style={{ padding: "10px 12px", textAlign: "left", color: CLR.muted, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", whiteSpace: "nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((c, i) => {
                    const ec = ESTADO_CLR[c.estado];
                    return (
                      <tr key={c.id} style={{ borderTop: `1px solid ${CLR.border}`, background: i % 2 === 0 ? "#fff" : CLR.bg + "60" }}>
                        {/* Conductor cell with avatar */}
                        <td style={{ padding: "10px 12px" }}>
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: c.colorAvatar + "22", border: `1.5px solid ${c.colorAvatar}40` }}>
                              <span style={{ color: c.colorAvatar, fontSize: 10, fontWeight: 800 }}>{c.iniciales}</span>
                            </div>
                            <span style={{ color: CLR.text, fontWeight: 600, whiteSpace: "nowrap" }}>{c.nombre}</span>
                          </div>
                        </td>
                        <td style={{ padding: "10px 12px", color: CLR.muted, fontFamily: "monospace", fontSize: 12 }}>{c.dni}</td>
                        <td style={{ padding: "10px 12px", color: CLR.textSub, whiteSpace: "nowrap" }}>{c.empresa}</td>
                        <td style={{ padding: "10px 12px" }}>
                          <span style={{ background: CLR.primaryLt, color: CLR.primary, fontSize: 11, fontWeight: 700, borderRadius: 6, padding: "2px 8px" }}>{c.vehiculo}</span>
                        </td>
                        <td style={{ padding: "10px 12px", whiteSpace: "nowrap" }}>
                          <span style={{ color: c.horaIngreso !== "—" ? CLR.text : CLR.muted, fontWeight: c.horaIngreso !== "—" ? 700 : 400, fontFamily: "monospace", fontSize: 12 }}>{c.horaIngreso}</span>
                        </td>
                        <td style={{ padding: "10px 12px", whiteSpace: "nowrap" }}>
                          <span style={{ color: c.horaSalida !== "—" ? CLR.text : CLR.muted, fontFamily: "monospace", fontSize: 12 }}>{c.horaSalida}</span>
                        </td>
                        <td style={{ padding: "10px 12px" }}>
                          <span className="flex items-center gap-1.5 w-fit px-2.5 py-1 rounded-full" style={{ background: ec.bg, color: ec.text, fontSize: 11, fontWeight: 700, whiteSpace: "nowrap" }}>
                            <span className="w-1.5 h-1.5 rounded-full" style={{ background: ec.dot }} />
                            {c.estado}
                          </span>
                        </td>
                        <td style={{ padding: "10px 12px", maxWidth: 180 }}>
                          <p style={{ color: CLR.muted, fontSize: 11, lineHeight: 1.4 }}>{c.observaciones}</p>
                        </td>
                        <td style={{ padding: "10px 12px" }}>
                          <div className="flex items-center gap-1">
                            <button onClick={() => { setRegTarget(c); setRegEstado(c.estado); setRegHora(c.horaIngreso !== "—" ? c.horaIngreso : "07:00"); }}
                              title="Registrar asistencia"
                              style={{ background: CLR.primaryLt, color: CLR.primary, border: "none", borderRadius: 6, padding: "5px 7px", cursor: "pointer", display: "flex", alignItems: "center" }}>
                              <PlusCircle size={13} />
                            </button>
                            <button onClick={() => setEditTarget(c)}
                              title="Editar"
                              style={{ background: CLR.bg, color: CLR.textSub, border: `1px solid ${CLR.border}`, borderRadius: 6, padding: "5px 7px", cursor: "pointer", display: "flex", alignItems: "center" }}>
                              <Edit2 size={13} />
                            </button>
                            <button onClick={() => setHistTarget(c)}
                              title="Ver historial"
                              style={{ background: CLR.bg, color: CLR.textSub, border: `1px solid ${CLR.border}`, borderRadius: 6, padding: "5px 7px", cursor: "pointer", display: "flex", alignItems: "center" }}>
                              <Eye size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right column: Calendar + Chart */}
        <div className="space-y-4">
          {/* Calendar */}
          <div className="rounded-xl overflow-hidden" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
            <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: `1px solid ${CLR.border}` }}>
              <button onClick={() => setCalMonth((m) => m === 0 ? 11 : m - 1)}
                style={{ background: "none", border: "none", cursor: "pointer", color: CLR.muted, display: "flex" }}>
                <ChevronLeft size={16} />
              </button>
              <p style={{ color: CLR.text, fontSize: 13, fontWeight: 700, textTransform: "capitalize" }}>{monthName}</p>
              <button onClick={() => setCalMonth((m) => m === 11 ? 0 : m + 1)}
                style={{ background: "none", border: "none", cursor: "pointer", color: CLR.muted, display: "flex" }}>
                <ChevronRight size={16} />
              </button>
            </div>
            <div className="px-4 pb-4 pt-3">
              <div className="grid grid-cols-7 gap-0.5 mb-1">
                {DAYS.map((d, i) => (
                  <div key={i} style={{ textAlign: "center", color: CLR.muted, fontSize: 10, fontWeight: 700, padding: "2px 0" }}>{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-0.5">
                {Array.from({ length: cal.offset }).map((_, i) => <div key={`e${i}`} />)}
                {Array.from({ length: cal.days }).map((_, i) => {
                  const day = i + 1;
                  const isToday = calMonth === 6 && day === TODAY;
                  const hasMark = [1, 3, 5, 6, 8, 10, 12, 13, 15].includes(day);
                  return (
                    <button key={day} style={{
                      textAlign: "center", fontSize: 12, fontWeight: isToday ? 800 : 400,
                      padding: "5px 2px", borderRadius: 6, cursor: "pointer", border: "none", fontFamily: "inherit",
                      background: isToday ? CLR.primary : "transparent",
                      color: isToday ? "#fff" : CLR.text,
                      position: "relative",
                    }}>
                      {day}
                      {hasMark && !isToday && (
                        <span style={{ position: "absolute", bottom: 2, left: "50%", transform: "translateX(-50%)", width: 4, height: 4, borderRadius: "50%", background: CLR.success, display: "block" }} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
            {/* Legend */}
            <div className="px-4 pb-3 flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm flex-shrink-0" style={{ background: CLR.primary }} />
                <span style={{ color: CLR.muted, fontSize: 10 }}>Hoy</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: CLR.success }} />
                <span style={{ color: CLR.muted, fontSize: 10 }}>Con registro</span>
              </div>
            </div>
          </div>

          {/* Weekly chart */}
          <div className="rounded-xl p-4" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
            <p style={{ color: CLR.text, fontSize: 13, fontWeight: 700, marginBottom: 12 }}>Asistencia semanal</p>
            <ResponsiveContainer width="100%" height={150}>
              <BarChart data={SEMANA_DATA} barSize={10} barGap={2}>
                <CartesianGrid strokeDasharray="3 3" stroke={CLR.border} vertical={false} />
                <XAxis dataKey="dia" tick={{ fill: CLR.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: CLR.muted, fontSize: 10 }} axisLine={false} tickLine={false} width={20} />
                <Tooltip
                  contentStyle={{ border: `1px solid ${CLR.border}`, borderRadius: 8, fontSize: 12, fontFamily: "Nunito, sans-serif" }}
                  itemStyle={{ color: CLR.text }}
                  cursor={{ fill: CLR.bg }}
                />
                <Bar dataKey="presentes" name="Presentes" fill={CLR.success}  radius={[4, 4, 0, 0]} />
                <Bar dataKey="ausentes"  name="Ausentes"  fill={CLR.dangerLt} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="flex items-center gap-4 mt-2">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-2 rounded-sm" style={{ background: CLR.success }} />
                <span style={{ color: CLR.muted, fontSize: 10 }}>Presentes</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-2 rounded-sm" style={{ background: CLR.dangerLt }} />
                <span style={{ color: CLR.muted, fontSize: 10 }}>Ausentes</span>
              </div>
            </div>
          </div>

          {/* Quick stats */}
          <div className="rounded-xl p-4 space-y-3" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
            <p style={{ color: CLR.text, fontSize: 13, fontWeight: 700 }}>Resumen semanal</p>
            {[
              { label: "Puntualidad",       value: "87%", color: CLR.success },
              { label: "Ausencias justif.", value: "62%", color: CLR.warning },
              { label: "Horas extra prom.", value: "1.4h", color: CLR.primary },
            ].map((s) => (
              <div key={s.label} className="flex items-center justify-between">
                <span style={{ color: CLR.muted, fontSize: 12 }}>{s.label}</span>
                <span style={{ color: s.color, fontSize: 13, fontWeight: 800 }}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Registrar asistencia modal */}
      {regTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(12,45,84,0.4)" }} onClick={() => setRegTarget(null)}>
          <div className="rounded-2xl w-full max-w-sm mx-4" style={{ background: "#fff", border: `1px solid ${CLR.border}`, boxShadow: "0 20px 60px rgba(12,45,84,0.18)" }} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: `1px solid ${CLR.border}`, background: CLR.bg }}>
              <p style={{ color: CLR.text, fontSize: 15, fontWeight: 800 }}>Registrar Asistencia</p>
              <button onClick={() => setRegTarget(null)} style={{ background: "none", border: "none", cursor: "pointer", color: CLR.muted }}><X size={16} /></button>
            </div>
            <div className="px-5 py-5 space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: CLR.bg }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: regTarget.colorAvatar + "22" }}>
                  <span style={{ color: regTarget.colorAvatar, fontSize: 12, fontWeight: 800 }}>{regTarget.iniciales}</span>
                </div>
                <div>
                  <p style={{ color: CLR.text, fontSize: 14, fontWeight: 700 }}>{regTarget.nombre}</p>
                  <p style={{ color: CLR.muted, fontSize: 12 }}>{regTarget.empresa} · {regTarget.vehiculo}</p>
                </div>
              </div>

              <div>
                <label style={{ color: CLR.muted, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 6 }}>Estado</label>
                <div className="grid grid-cols-2 gap-2">
                  {(["Presente", "Ausente", "En ruta", "Descanso"] as EstadoAsistencia[]).map((e) => {
                    const ec = ESTADO_CLR[e];
                    return (
                      <button key={e} onClick={() => setRegEstado(e)}
                        style={{ border: `2px solid ${regEstado === e ? ec.text : CLR.border}`, borderRadius: 8, padding: "8px 10px", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", background: regEstado === e ? ec.bg : "#fff", color: regEstado === e ? ec.text : CLR.muted, display: "flex", alignItems: "center", gap: 6 }}>
                        <span className="w-2 h-2 rounded-full" style={{ background: ec.dot }} />{e}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label style={{ color: CLR.muted, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 6 }}>Hora de ingreso</label>
                <input type="time" value={regHora} onChange={(e) => setRegHora(e.target.value)}
                  style={{ width: "100%", border: `1px solid ${CLR.border}`, borderRadius: 8, padding: "8px 12px", fontSize: 14, fontFamily: "monospace", color: CLR.text, outline: "none", background: CLR.bg }} />
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 px-5 py-4" style={{ borderTop: `1px solid ${CLR.border}` }}>
              <button onClick={() => setRegTarget(null)} style={{ background: CLR.bg, border: `1px solid ${CLR.border}`, borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 600, color: CLR.textSub, cursor: "pointer", fontFamily: "inherit" }}>Cancelar</button>
              <button onClick={registrarAsistencia} style={{ background: CLR.primary, border: "none", borderRadius: 8, padding: "8px 18px", fontSize: 13, fontWeight: 700, color: "#fff", cursor: "pointer", fontFamily: "inherit" }}>Registrar</button>
            </div>
          </div>
        </div>
      )}

      {/* Historial modal */}
      {histTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(12,45,84,0.4)" }} onClick={() => setHistTarget(null)}>
          <div className="rounded-2xl w-full max-w-md mx-4" style={{ background: "#fff", border: `1px solid ${CLR.border}`, boxShadow: "0 20px 60px rgba(12,45,84,0.18)" }} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: `1px solid ${CLR.border}`, background: CLR.bg }}>
              <div>
                <p style={{ color: CLR.muted, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>Historial de asistencia</p>
                <p style={{ color: CLR.text, fontSize: 15, fontWeight: 800 }}>{histTarget.nombre}</p>
              </div>
              <button onClick={() => setHistTarget(null)} style={{ background: "none", border: "none", cursor: "pointer", color: CLR.muted }}><X size={16} /></button>
            </div>
            <div className="px-5 py-4 space-y-2">
              {[
                { fecha: "05 Jul 2026", ingreso: "07:10", salida: "17:45", estado: "Presente"  as EstadoAsistencia },
                { fecha: "04 Jul 2026", ingreso: "—",    salida: "—",    estado: "Ausente"   as EstadoAsistencia },
                { fecha: "03 Jul 2026", ingreso: "06:55", salida: "17:30", estado: "En ruta"   as EstadoAsistencia },
                { fecha: "02 Jul 2026", ingreso: "07:30", salida: "16:30", estado: "Presente"  as EstadoAsistencia },
                { fecha: "01 Jul 2026", ingreso: "07:00", salida: "17:00", estado: "Descanso"  as EstadoAsistencia },
              ].map((r) => {
                const ec = ESTADO_CLR[r.estado];
                return (
                  <div key={r.fecha} className="flex items-center gap-3 px-4 py-3 rounded-xl" style={{ background: CLR.bg, border: `1px solid ${CLR.border}` }}>
                    <span style={{ color: CLR.text, fontSize: 12, fontWeight: 600, minWidth: 90 }}>{r.fecha}</span>
                    <span style={{ color: CLR.muted, fontSize: 11, fontFamily: "monospace", minWidth: 50 }}>{r.ingreso}</span>
                    <span style={{ color: CLR.muted, fontSize: 11 }}>→</span>
                    <span style={{ color: CLR.muted, fontSize: 11, fontFamily: "monospace", minWidth: 50 }}>{r.salida}</span>
                    <span className="ml-auto px-2.5 py-1 rounded-full flex items-center gap-1.5" style={{ background: ec.bg, color: ec.text, fontSize: 11, fontWeight: 700 }}>
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: ec.dot }} />{r.estado}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="flex justify-end px-5 py-4" style={{ borderTop: `1px solid ${CLR.border}` }}>
              <button onClick={() => setHistTarget(null)} style={{ background: CLR.primary, border: "none", borderRadius: 8, padding: "8px 18px", fontSize: 13, fontWeight: 700, color: "#fff", cursor: "pointer", fontFamily: "inherit" }}>Cerrar</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit modal (simplified) */}
      {editTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(12,45,84,0.4)" }} onClick={() => setEditTarget(null)}>
          <div className="rounded-2xl w-full max-w-sm mx-4" style={{ background: "#fff", border: `1px solid ${CLR.border}`, boxShadow: "0 20px 60px rgba(12,45,84,0.18)" }} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: `1px solid ${CLR.border}`, background: CLR.bg }}>
              <p style={{ color: CLR.text, fontSize: 15, fontWeight: 800 }}>Editar registro — {editTarget.nombre}</p>
              <button onClick={() => setEditTarget(null)} style={{ background: "none", border: "none", cursor: "pointer", color: CLR.muted }}><X size={16} /></button>
            </div>
            <div className="px-5 py-5 space-y-4">
              <p style={{ color: CLR.muted, fontSize: 13 }}>Editar observaciones del registro de {editTarget.fecha || "hoy"}.</p>
              <div>
                <label style={{ color: CLR.muted, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 6 }}>Observaciones</label>
                <textarea defaultValue={editTarget.observaciones} rows={3}
                  onChange={(e) => setConductores((prev) => prev.map((c) => c.id === editTarget.id ? { ...c, observaciones: e.target.value } : c))}
                  style={{ width: "100%", border: `1px solid ${CLR.border}`, borderRadius: 8, padding: "10px 12px", fontSize: 13, color: CLR.text, fontFamily: "inherit", resize: "none", outline: "none", background: CLR.bg }} />
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 px-5 py-4" style={{ borderTop: `1px solid ${CLR.border}` }}>
              <button onClick={() => setEditTarget(null)} style={{ background: CLR.bg, border: `1px solid ${CLR.border}`, borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 600, color: CLR.textSub, cursor: "pointer", fontFamily: "inherit" }}>Cancelar</button>
              <button onClick={() => setEditTarget(null)} style={{ background: CLR.primary, border: "none", borderRadius: 8, padding: "8px 18px", fontSize: 13, fontWeight: 700, color: "#fff", cursor: "pointer", fontFamily: "inherit" }}>Guardar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SelectField({ value, onChange, placeholder, options }: { value: string; onChange: (v: string) => void; placeholder: string; options: string[] }) {
  return (
    <div className="relative" style={{ minWidth: 130 }}>
      <select value={value} onChange={(e) => onChange(e.target.value)}
        style={{ appearance: "none", WebkitAppearance: "none", background: CLR.bg, border: `1px solid ${CLR.border}`, borderRadius: 8, padding: "8px 28px 8px 10px", fontSize: 12, color: value ? CLR.text : CLR.muted, fontWeight: value ? 600 : 400, cursor: "pointer", fontFamily: "inherit", width: "100%", outline: "none" }}>
        <option value="">{placeholder}</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      <ChevronDown size={13} color={CLR.muted} style={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
    </div>
  );
}
