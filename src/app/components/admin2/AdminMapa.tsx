import { useState } from "react";
import { Search, ChevronDown, X, Truck, MapPin, Clock, Package, Navigation, RefreshCw, ZoomIn, ZoomOut, Layers } from "lucide-react";
import { CLR, EMPRESAS } from "../../data/constants";

type EstadoMapa = "En ruta" | "Detenido" | "Cargando" | "Descargando" | "Mantenimiento";

interface Camion {
  id: string;
  placa: string;
  conductor: string;
  empresa: string;
  estado: EstadoMapa;
  velocidad: number;
  ultimaAct: string;
  ruta: string;
  origen: string;
  destino: string;
  contenedor: string;
  tipoServicio: string;
  horaSalida: string;
  horaLlegada: string;
  // position on the simulated map (percentage)
  x: number;
  y: number;
}

const ESTADO_CLR: Record<EstadoMapa, { text: string; bg: string; dot: string }> = {
  "En ruta":      { text: CLR.primary,  bg: CLR.primaryLt,  dot: CLR.primary  },
  "Detenido":     { text: CLR.danger,   bg: CLR.dangerLt,   dot: CLR.danger   },
  "Cargando":     { text: "#5B21B6",    bg: "#EDE9FE",       dot: "#7C3AED"    },
  "Descargando":  { text: CLR.warning,  bg: CLR.warningLt,  dot: CLR.warning  },
  "Mantenimiento":{ text: "#374151",    bg: "#F3F4F6",       dot: "#6B7280"    },
};

const CAMIONES: Camion[] = [
  { id:"C1", placa:"ABC-123", conductor:"R. Huanca",  empresa:"Perene",    estado:"En ruta",      velocidad:62, ultimaAct:"hace 2 min",  ruta:"Gambetta → APM",       origen:"Almacén Gambetta",  destino:"APM Terminals",  contenedor:"TCKU3456789", tipoServicio:"Lleno",      horaSalida:"07:00", horaLlegada:"09:30", x:28, y:42 },
  { id:"C2", placa:"DEF-456", conductor:"J. Quispe",  empresa:"GKO",       estado:"En ruta",      velocidad:55, ultimaAct:"hace 1 min",  ruta:"DP World → Lurín",     origen:"DP World",          destino:"Almacén Lurín",  contenedor:"MSDU9871234", tipoServicio:"Vacío",      horaSalida:"07:15", horaLlegada:"10:00", x:52, y:30 },
  { id:"C3", placa:"GHI-789", conductor:"L. Mamani",  empresa:"Grelan",    estado:"Cargando",     velocidad:0,  ultimaAct:"hace 8 min",  ruta:"Callao → DP World",    origen:"Almacén Callao",    destino:"DP World",       contenedor:"HLXU4521098", tipoServicio:"Devolución", horaSalida:"09:00", horaLlegada:"11:30", x:18, y:58 },
  { id:"C4", placa:"JKL-012", conductor:"P. Ccopa",   empresa:"Perene",    estado:"Detenido",     velocidad:0,  ultimaAct:"hace 22 min", ruta:"Lurín → APM",          origen:"Almacén Lurín",     destino:"APM Terminals",  contenedor:"CMAU6634512", tipoServicio:"Lleno",      horaSalida:"06:45", horaLlegada:"09:15", x:62, y:55 },
  { id:"C5", placa:"MNO-345", conductor:"E. Solano",  empresa:"GKO",       estado:"En ruta",      velocidad:48, ultimaAct:"hace 3 min",  ruta:"APM → Ate",            origen:"APM Terminals",     destino:"Almacén Ate",    contenedor:"TCKU3456789", tipoServicio:"Retiro",     horaSalida:"08:30", horaLlegada:"10:45", x:75, y:38 },
  { id:"C6", placa:"PQR-678", conductor:"D. Canales", empresa:"Pao Cargo", estado:"Descargando",  velocidad:0,  ultimaAct:"hace 5 min",  ruta:"APM → Callao",         origen:"APM Terminals",     destino:"Almacén Callao", contenedor:"MSDU9871234", tipoServicio:"Vacío",      horaSalida:"07:30", horaLlegada:"09:00", x:35, y:68 },
  { id:"C7", placa:"STU-901", conductor:"M. Torres",  empresa:"Elam",      estado:"Mantenimiento",velocidad:0,  ultimaAct:"hace 1 h",    ruta:"—",                    origen:"Taller Callao",     destino:"—",              contenedor:"—",           tipoServicio:"—",          horaSalida:"—",     horaLlegada:"—",    x:80, y:62 },
  { id:"C8", placa:"VWX-234", conductor:"C. Flores",  empresa:"Pao Cargo", estado:"En ruta",      velocidad:70, ultimaAct:"hace 1 min",  ruta:"Gambetta → DPW",       origen:"Almacén Gambetta",  destino:"DP World",       contenedor:"HLXU4521098", tipoServicio:"Lleno",      horaSalida:"08:00", horaLlegada:"10:00", x:44, y:22 },
];

// Simulated road grid paths as SVG
function MapBackground() {
  return (
    <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#e2ecf6" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
      {/* Simulated main roads */}
      <line x1="0"   y1="45%" x2="100%" y2="45%" stroke="#c8d8e8" strokeWidth="6" strokeLinecap="round" />
      <line x1="35%" y1="0"   x2="35%"  y2="100%" stroke="#c8d8e8" strokeWidth="6" strokeLinecap="round" />
      <line x1="65%" y1="0"   x2="65%"  y2="100%" stroke="#c8d8e8" strokeWidth="4" strokeLinecap="round" />
      <line x1="0"   y1="25%" x2="100%" y2="25%" stroke="#c8d8e8" strokeWidth="3" strokeLinecap="round" />
      <line x1="0"   y1="70%" x2="100%" y2="70%" stroke="#c8d8e8" strokeWidth="3" strokeLinecap="round" />
      <line x1="55%" y1="0"   x2="55%"  y2="100%" stroke="#d4e4f0" strokeWidth="2" strokeLinecap="round" />
      <line x1="20%" y1="0"   x2="20%"  y2="100%" stroke="#d4e4f0" strokeWidth="2" strokeLinecap="round" />
      {/* District labels */}
      <text x="8%"  y="15%" fill="#b0c4d8" fontSize="11" fontWeight="600" fontFamily="Nunito,sans-serif">Callao</text>
      <text x="45%" y="15%" fill="#b0c4d8" fontSize="11" fontWeight="600" fontFamily="Nunito,sans-serif">La Victoria</text>
      <text x="72%" y="15%" fill="#b0c4d8" fontSize="11" fontWeight="600" fontFamily="Nunito,sans-serif">Ate</text>
      <text x="8%"  y="50%" fill="#b0c4d8" fontSize="11" fontWeight="600" fontFamily="Nunito,sans-serif">Bellavista</text>
      <text x="45%" y="50%" fill="#b0c4d8" fontSize="11" fontWeight="600" fontFamily="Nunito,sans-serif">Surquillo</text>
      <text x="72%" y="50%" fill="#b0c4d8" fontSize="11" fontWeight="600" fontFamily="Nunito,sans-serif">San Borja</text>
      <text x="8%"  y="80%" fill="#b0c4d8" fontSize="11" fontWeight="600" fontFamily="Nunito,sans-serif">Lurín</text>
      <text x="45%" y="80%" fill="#b0c4d8" fontSize="11" fontWeight="600" fontFamily="Nunito,sans-serif">Chorrillos</text>
      {/* Port icon areas */}
      <rect x="2%"  y="28%" width="80" height="30" rx="6" fill="#e6f1fb" stroke="#c0d8ef" strokeWidth="1" />
      <text x="3.5%" y="47%" fill={CLR.primary} fontSize="9" fontWeight="700" fontFamily="Nunito,sans-serif">APM TERMINALS</text>
      <rect x="55%" y="28%" width="70" height="30" rx="6" fill="#e6f1fb" stroke="#c0d8ef" strokeWidth="1" />
      <text x="56%" y="47%" fill={CLR.primary} fontSize="9" fontWeight="700" fontFamily="Nunito,sans-serif">DP WORLD</text>
    </svg>
  );
}

export function AdminMapa() {
  const [filEmpresa, setFilEmpresa]     = useState("");
  const [filEstado, setFilEstado]       = useState<EstadoMapa | "">("");
  const [search, setSearch]             = useState("");
  const [selected, setSelected]         = useState<Camion | null>(CAMIONES[0]);
  const [hoveredId, setHoveredId]       = useState<string | null>(null);

  const filtered = CAMIONES.filter((c) => {
    if (filEmpresa && c.empresa !== filEmpresa) return false;
    if (filEstado  && c.estado  !== filEstado)  return false;
    if (search) {
      const q = search.toLowerCase();
      if (!c.placa.toLowerCase().includes(q) && !c.conductor.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const counts = {
    activos:   CAMIONES.filter((c) => c.estado === "En ruta").length,
    detenidos: CAMIONES.filter((c) => c.estado === "Detenido").length,
    viajes:    CAMIONES.filter((c) => c.estado !== "Mantenimiento").length,
    contenedores: CAMIONES.filter((c) => c.contenedor !== "—").length,
  };

  return (
    <div className="flex flex-col" style={{ height: "calc(100vh - 52px)", overflow: "hidden" }}>
      {/* Top KPI strip */}
      <div className="flex-shrink-0 flex items-center gap-4 px-5 py-3" style={{ background: "#fff", borderBottom: `1px solid ${CLR.border}` }}>
        {[
          { label: "Vehículos activos",        value: counts.activos,      clr: CLR.primary, bg: CLR.primaryLt },
          { label: "Vehículos detenidos",       value: counts.detenidos,    clr: CLR.danger,  bg: CLR.dangerLt  },
          { label: "Viajes del día",            value: counts.viajes,       clr: CLR.success, bg: CLR.successLt },
          { label: "Contenedores transportados",value: counts.contenedores, clr: CLR.warning, bg: CLR.warningLt },
        ].map((s) => (
          <div key={s.label} className="flex items-center gap-2.5 px-4 py-2 rounded-xl" style={{ background: s.bg, border: `1px solid ${s.clr}20` }}>
            <p style={{ color: s.clr, fontSize: 20, fontWeight: 800, lineHeight: 1 }}>{s.value}</p>
            <p style={{ color: s.clr, fontSize: 11, fontWeight: 600, maxWidth: 90, lineHeight: 1.3 }}>{s.label}</p>
          </div>
        ))}
        <div className="ml-auto flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg" style={{ background: CLR.bg, color: CLR.muted, border: `1px solid ${CLR.border}`, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
            <RefreshCw size={13} /> Actualizar
          </button>
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full" style={{ background: CLR.successLt, border: `1px solid ${CLR.success}30` }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: CLR.success }} />
            <span style={{ color: CLR.success, fontSize: 11, fontWeight: 700 }}>En vivo</span>
          </div>
        </div>
      </div>

      {/* Main layout: sidebar + map + detail */}
      <div className="flex flex-1 min-h-0">
        {/* Left sidebar - vehicle list */}
        <div className="flex-shrink-0 flex flex-col" style={{ width: 260, background: "#fff", borderRight: `1px solid ${CLR.border}` }}>
          {/* Filters */}
          <div className="p-3 space-y-2 flex-shrink-0" style={{ borderBottom: `1px solid ${CLR.border}` }}>
            <div className="flex items-center gap-2 px-2.5 py-2 rounded-lg" style={{ background: CLR.bg, border: `1px solid ${CLR.border}` }}>
              <Search size={13} color={CLR.muted} />
              <input placeholder="Placa o conductor…" value={search} onChange={(e) => setSearch(e.target.value)}
                style={{ border: "none", outline: "none", background: "transparent", fontSize: 12, color: CLR.text, fontFamily: "inherit", width: "100%" }} />
            </div>
            <div className="flex gap-2">
              <MiniSel value={filEmpresa} onChange={setFilEmpresa} placeholder="Empresa" options={[...EMPRESAS]} />
              <MiniSel value={filEstado}  onChange={(v) => setFilEstado(v as EstadoMapa | "")} placeholder="Estado" options={["En ruta","Detenido","Cargando","Descargando","Mantenimiento"]} />
            </div>
          </div>

          {/* Vehicle list */}
          <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "thin", scrollbarColor: `${CLR.border} transparent` }}>
            {filtered.map((c) => {
              const ec = ESTADO_CLR[c.estado];
              const isActive = selected?.id === c.id;
              return (
                <button key={c.id} onClick={() => setSelected(c)}
                  className="w-full flex items-start gap-3 px-3 py-3 text-left transition-all"
                  style={{ background: isActive ? CLR.primaryLt : "transparent", borderBottom: `1px solid ${CLR.border}`, border: "none", borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: CLR.border, cursor: "pointer", fontFamily: "inherit", borderLeft: isActive ? `3px solid ${CLR.primary}` : "3px solid transparent" }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: isActive ? CLR.primary : ec.bg }}>
                    <Truck size={14} color={isActive ? "#fff" : ec.text} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <p style={{ color: CLR.text, fontSize: 13, fontWeight: 700 }}>{c.placa}</p>
                      <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: ec.dot }} />
                    </div>
                    <p style={{ color: CLR.muted, fontSize: 11, marginTop: 1 }}>{c.conductor}</p>
                    <p style={{ color: CLR.textSub, fontSize: 11, marginTop: 1 }}>{c.empresa}</p>
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <span style={{ background: ec.bg, color: ec.text, fontSize: 10, fontWeight: 700, borderRadius: 4, padding: "1px 6px" }}>{c.estado}</span>
                      {c.velocidad > 0 && <span style={{ color: CLR.muted, fontSize: 10 }}>{c.velocidad} km/h</span>}
                    </div>
                  </div>
                </button>
              );
            })}
            {filtered.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 px-4">
                <Truck size={24} color={CLR.border} />
                <p style={{ color: CLR.muted, fontSize: 12, marginTop: 8, textAlign: "center" }}>Sin vehículos con ese filtro</p>
              </div>
            )}
          </div>
        </div>

        {/* Map area */}
        <div className="flex-1 relative overflow-hidden" style={{ background: "#EDF4FA" }}>
          <MapBackground />

          {/* Map controls */}
          <div className="absolute top-4 right-4 flex flex-col gap-1.5 z-10">
            {[
              { icon: <ZoomIn size={16} />,  label: "+" },
              { icon: <ZoomOut size={16} />, label: "-" },
              { icon: <Layers size={16} />,  label: "L" },
            ].map((btn, i) => (
              <button key={i} title={btn.label} style={{ width: 36, height: 36, background: "#fff", border: `1px solid ${CLR.border}`, borderRadius: 8, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: CLR.textSub, boxShadow: "0 2px 8px rgba(12,45,84,0.08)" }}>
                {btn.icon}
              </button>
            ))}
          </div>

          {/* Compass */}
          <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full flex items-center justify-center z-10" style={{ background: "#fff", border: `1px solid ${CLR.border}`, boxShadow: "0 2px 8px rgba(12,45,84,0.08)" }}>
            <Navigation size={16} color={CLR.primary} />
          </div>

          {/* Scale */}
          <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-lg z-10" style={{ background: "rgba(255,255,255,0.9)", border: `1px solid ${CLR.border}` }}>
            <div style={{ width: 40, height: 2, background: CLR.text }} />
            <span style={{ color: CLR.muted, fontSize: 10, fontWeight: 600 }}>2 km</span>
          </div>

          {/* Truck markers */}
          {CAMIONES.map((c) => {
            const ec = ESTADO_CLR[c.estado];
            const isActive = selected?.id === c.id;
            const isHovered = hoveredId === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setSelected(c)}
                onMouseEnter={() => setHoveredId(c.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  position: "absolute",
                  left: `${c.x}%`,
                  top: `${c.y}%`,
                  transform: "translate(-50%, -50%)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  zIndex: isActive ? 20 : isHovered ? 15 : 10,
                  transition: "transform 0.15s",
                }}
              >
                {/* Pulse ring for active/en-ruta */}
                {(isActive || c.estado === "En ruta") && (
                  <span style={{
                    position: "absolute", inset: -6, borderRadius: "50%",
                    background: isActive ? CLR.primary + "30" : ec.dot + "25",
                    animation: "ping 2s cubic-bezier(0,0,0.2,1) infinite",
                  }} />
                )}
                {/* Marker */}
                <div style={{
                  width: isActive ? 40 : 34,
                  height: isActive ? 40 : 34,
                  borderRadius: "50%",
                  background: isActive ? CLR.primary : "#fff",
                  border: `2.5px solid ${isActive ? CLR.primaryDk : ec.dot}`,
                  boxShadow: `0 4px 12px ${ec.dot}50`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all 0.15s",
                }}>
                  <Truck size={isActive ? 18 : 15} color={isActive ? "#fff" : ec.text} />
                </div>

                {/* Tooltip on hover */}
                {(isHovered || isActive) && (
                  <div style={{
                    position: "absolute",
                    bottom: "calc(100% + 8px)",
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "#fff",
                    border: `1px solid ${CLR.border}`,
                    borderRadius: 8,
                    padding: "6px 10px",
                    boxShadow: "0 4px 16px rgba(12,45,84,0.14)",
                    minWidth: 130,
                    pointerEvents: "none",
                    zIndex: 30,
                  }}>
                    <p style={{ color: CLR.text, fontSize: 12, fontWeight: 700, whiteSpace: "nowrap" }}>{c.placa}</p>
                    <p style={{ color: CLR.muted, fontSize: 10, marginTop: 2 }}>{c.conductor}</p>
                    <p style={{ color: CLR.muted, fontSize: 10 }}>{c.empresa}</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: ec.dot }} />
                      <span style={{ color: ec.text, fontSize: 10, fontWeight: 700 }}>{c.estado}</span>
                      {c.velocidad > 0 && <span style={{ color: CLR.muted, fontSize: 10 }}>· {c.velocidad} km/h</span>}
                    </div>
                    <p style={{ color: CLR.muted, fontSize: 9, marginTop: 2 }}>Últ. act.: {c.ultimaAct}</p>
                    {/* Arrow */}
                    <div style={{ position: "absolute", bottom: -5, left: "50%", transform: "translateX(-50%)", width: 8, height: 8, background: "#fff", border: `1px solid ${CLR.border}`, borderTop: "none", borderLeft: "none", rotate: "45deg" }} />
                  </div>
                )}
              </button>
            );
          })}

          <style>{`@keyframes ping { 75%,100% { transform: scale(1.8); opacity: 0; } }`}</style>
        </div>

        {/* Right detail panel */}
        <div className="flex-shrink-0 flex flex-col overflow-hidden" style={{ width: 280, background: "#fff", borderLeft: `1px solid ${CLR.border}` }}>
          {selected ? (
            <>
              {/* Header */}
              <div className="px-4 py-4 flex-shrink-0" style={{ borderBottom: `1px solid ${CLR.border}`, background: CLR.bg }}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: CLR.primary }}>
                      <Truck size={16} color="#fff" />
                    </div>
                    <div>
                      <p style={{ color: CLR.text, fontSize: 16, fontWeight: 800 }}>{selected.placa}</p>
                      <p style={{ color: CLR.muted, fontSize: 11 }}>{selected.conductor}</p>
                    </div>
                  </div>
                  <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", cursor: "pointer", color: CLR.muted }}><X size={16} /></button>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{ background: ESTADO_CLR[selected.estado].bg, color: ESTADO_CLR[selected.estado].text, fontSize: 11, fontWeight: 700 }}>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: ESTADO_CLR[selected.estado].dot }} />
                    {selected.estado}
                  </span>
                  {selected.velocidad > 0 && (
                    <span style={{ color: CLR.muted, fontSize: 11 }}>{selected.velocidad} km/h</span>
                  )}
                  <span style={{ color: CLR.muted, fontSize: 10, marginLeft: "auto" }}>{selected.ultimaAct}</span>
                </div>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4" style={{ scrollbarWidth: "none" }}>
                <Section title="Ruta">
                  <RowItem icon={<MapPin size={13} />} label="Origen"  value={selected.origen}  />
                  <RowItem icon={<MapPin size={13} />} label="Destino" value={selected.destino} />
                  <RowItem icon={<Navigation size={13} />} label="Ruta" value={selected.ruta}   />
                </Section>

                <Section title="Viaje">
                  <RowItem icon={<Package size={13} />} label="Contenedor"   value={selected.contenedor}   />
                  <RowItem icon={<Truck size={13} />}   label="Tipo servicio" value={selected.tipoServicio} />
                  <RowItem icon={<Clock size={13} />}   label="Hora salida"  value={selected.horaSalida}  />
                  <RowItem icon={<Clock size={13} />}   label="ETA"          value={selected.horaLlegada} />
                </Section>

                <Section title="Información">
                  <RowItem icon={<Truck size={13} />} label="Empresa" value={selected.empresa} />
                </Section>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3" style={{ background: CLR.primaryLt }}>
                <Truck size={24} color={CLR.primary} />
              </div>
              <p style={{ color: CLR.text, fontSize: 14, fontWeight: 700, marginBottom: 4 }}>Selecciona un vehículo</p>
              <p style={{ color: CLR.muted, fontSize: 12, lineHeight: 1.5 }}>Haz clic en un marcador o en la lista para ver los detalles.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p style={{ color: CLR.muted, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>{title}</p>
      <div className="space-y-1">{children}</div>
    </div>
  );
}

function RowItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2.5 px-3 py-2.5 rounded-lg" style={{ background: CLR.bg }}>
      <span style={{ color: CLR.muted, flexShrink: 0, marginTop: 1 }}>{icon}</span>
      <div>
        <p style={{ color: CLR.muted, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</p>
        <p style={{ color: CLR.text, fontSize: 12, fontWeight: 600, marginTop: 1 }}>{value}</p>
      </div>
    </div>
  );
}

function MiniSel({ value, onChange, placeholder, options }: { value: string; onChange: (v: string) => void; placeholder: string; options: string[] }) {
  return (
    <div className="relative flex-1">
      <select value={value} onChange={(e) => onChange(e.target.value)}
        style={{ appearance: "none", WebkitAppearance: "none", background: CLR.bg, border: `1px solid ${CLR.border}`, borderRadius: 6, padding: "5px 20px 5px 7px", fontSize: 11, color: value ? CLR.text : CLR.muted, cursor: "pointer", fontFamily: "inherit", width: "100%", outline: "none" }}>
        <option value="">{placeholder}</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      <ChevronDown size={11} color={CLR.muted} style={{ position: "absolute", right: 5, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
    </div>
  );
}
