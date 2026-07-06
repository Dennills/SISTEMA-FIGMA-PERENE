import { useState } from "react";
import { ConductorLogin } from "./ConductorLogin";
import { NuevaGuiaForm } from "./NuevaGuiaForm";
import { ConfirmacionGuia } from "./ConfirmacionGuia";
import { MisGuias } from "./MisGuias";
import { ConductorAsistencia } from "./ConductorAsistencia";
import { ConductorTurno } from "./ConductorTurno";
import { FilePlus2, ListChecks, UserCheck, Clock } from "lucide-react";
import type { Guia } from "../../data/constants";
import { GUIAS_MASTER } from "../../data/constants";

type Screen = "login" | "nueva" | "confirmacion" | "mis-guias" | "asistencia" | "turno";

export function ConductorApp() {
  const [screen, setScreen] = useState<Screen>("login");
  const [lastGuia, setLastGuia] = useState<Guia | null>(null);
  const [guias, setGuias]   = useState<Guia[]>(GUIAS_MASTER.filter((g) => g.conductor === "R. Huanca"));

  const handleLogin = () => setScreen("mis-guias");
  const handleEnviada = (g: Guia) => { setGuias((p) => [g, ...p]); setLastGuia(g); setScreen("confirmacion"); };
  const handleNueva = () => setScreen("nueva");

  const isApp = screen !== "login";

  return (
    <div
      className="relative flex flex-col overflow-hidden"
      style={{
        width: 390,
        height: 812,
        background: "#F0F5FA",
        borderRadius: 44,
        boxShadow: "0 0 0 10px #d0d8e8, 0 0 0 12px #b8c4da, 0 40px 80px rgba(12,44,84,0.3)",
        fontFamily: "'Nunito', sans-serif",
      }}
    >
      {/* Status bar */}
      <div className="flex items-center justify-between px-8 py-2 flex-shrink-0" style={{ background: screen === "login" ? "#185FA5" : "#ffffff", borderBottom: screen === "login" ? "none" : "1px solid #E6F1FB" }}>
        <span style={{ color: screen === "login" ? "#fff" : "#0C447C", fontSize: 12, fontWeight: 700 }}>9:41</span>
        <div className="w-24 h-6 rounded-full" style={{ background: screen === "login" ? "rgba(255,255,255,0.15)" : "#F0F5FA" }} />
        <div className="flex items-center gap-1">
          {[3,5,7,9].map((h) => <div key={h} className="rounded-sm" style={{ width: 3, height: h, background: screen === "login" ? "rgba(255,255,255,0.8)" : "#185FA5" }} />)}
          <div style={{ width: 20, height: 10, border: `1.5px solid ${screen === "login" ? "rgba(255,255,255,0.7)" : "#185FA5"}`, borderRadius: 3, marginLeft: 2, padding: 1.5, display: "flex" }}>
            <div style={{ width: "65%", height: "100%", background: screen === "login" ? "rgba(255,255,255,0.8)" : "#185FA5", borderRadius: 1 }} />
          </div>
        </div>
      </div>

      {/* Screen content */}
      <div className="flex-1 overflow-hidden flex flex-col" style={{ minHeight: 0 }}>
        {screen === "login"        && <ConductorLogin onLogin={handleLogin} />}
        {screen === "nueva"        && <NuevaGuiaForm onEnviada={handleEnviada} onBack={() => setScreen("mis-guias")} />}
        {screen === "confirmacion" && lastGuia && <ConfirmacionGuia guia={lastGuia} onNueva={handleNueva} onVerGuias={() => setScreen("mis-guias")} />}
        {screen === "mis-guias"    && <MisGuias guias={guias} onNueva={handleNueva} />}
        {screen === "asistencia"   && <ConductorAsistencia onBack={() => setScreen("mis-guias")} />}
        {screen === "turno"        && <ConductorTurno onBack={() => setScreen("mis-guias")} />}
      </div>

      {/* Bottom nav */}
      {isApp && (
        <div className="flex-shrink-0" style={{ background: "#fff", borderTop: "1px solid #E6F1FB" }}>
          <div className="flex items-center justify-around px-2 pt-2 pb-1">
            {[
              { id: "nueva",       icon: <FilePlus2 size={18} />,   label: "Nueva guía"  },
              { id: "mis-guias",   icon: <ListChecks size={18} />,  label: "Mis guías"   },
              { id: "asistencia",  icon: <UserCheck size={18} />,   label: "Asistencia"  },
              { id: "turno",       icon: <Clock size={18} />,       label: "Mi turno"    },
            ].map((tab) => {
              const active = screen === tab.id || (screen === "confirmacion" && tab.id === "nueva");
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    if (tab.id === "nueva") handleNueva();
                    else setScreen(tab.id as Screen);
                  }}
                  className="flex flex-col items-center gap-1 py-1"
                  style={{ background: "none", border: "none", cursor: "pointer", minWidth: 64 }}
                >
                  <div className="w-9 h-9 rounded-2xl flex items-center justify-center" style={{ background: active ? "#E6F1FB" : "transparent", color: active ? "#185FA5" : "#9AB3CC" }}>
                    {tab.icon}
                  </div>
                  <span style={{ fontSize: 9, fontWeight: active ? 700 : 500, color: active ? "#185FA5" : "#9AB3CC" }}>{tab.label}</span>
                </button>
              );
            })}
          </div>
          <div className="flex justify-center pb-2"><div className="w-32 h-1 rounded-full" style={{ background: "#D0DFF0" }} /></div>
        </div>
      )}
    </div>
  );
}
