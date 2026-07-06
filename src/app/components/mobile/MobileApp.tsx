import { useState } from "react";
import { NuevaGuia } from "./NuevaGuia";
import { Confirmacion } from "./Confirmacion";
import { MisGuias } from "./MisGuias";
import { FilePlus2, ListChecks } from "lucide-react";

export type MobileScreen = "nueva" | "confirmacion" | "mis-guias";

export interface GuiaData {
  codigo: string;
  empresa: string;
  placa: string;
  tipoServicio: string;
  contenedor: string;
  precinto: string;
  configuracion: string;
  origen: string;
  destino: string;
  fecha: string;
  hora: string;
  estado: "pendiente" | "en-tránsito" | "entregado";
}

const MOCK_GUIAS: GuiaData[] = [
  {
    codigo: "GR-2024-0041",
    empresa: "Perene Transport",
    placa: "ABC-123",
    tipoServicio: "Lleno",
    contenedor: "MSCU7541230",
    precinto: "PT-884421",
    configuracion: "20' Standard",
    origen: "Terminal Callao – Muelle 5",
    destino: "Planta San Martín, Satipo",
    fecha: "12 Jun 2026",
    hora: "09:14",
    estado: "entregado",
  },
  {
    codigo: "GR-2024-0040",
    empresa: "Perene Transport",
    placa: "XYZ-789",
    tipoServicio: "Vacío",
    contenedor: "TCKU3892017",
    precinto: "PT-773310",
    configuracion: "40' High Cube",
    origen: "Depósito Lurín",
    destino: "Puerto Matarani",
    fecha: "11 Jun 2026",
    hora: "14:30",
    estado: "en-tránsito",
  },
  {
    codigo: "GR-2024-0039",
    empresa: "Perene Transport",
    placa: "DEF-456",
    tipoServicio: "Devolución",
    contenedor: "CMAU4410882",
    precinto: "PT-661029",
    configuracion: "20' Reefer",
    origen: "Frigorífico Lima Norte",
    destino: "Terminal Callao – Muelle 7",
    fecha: "10 Jun 2026",
    hora: "07:55",
    estado: "entregado",
  },
  {
    codigo: "GR-2024-0038",
    empresa: "Perene Transport",
    placa: "GHI-321",
    tipoServicio: "Retiro",
    contenedor: "GESU6230541",
    precinto: "PT-550817",
    configuracion: "40' Standard",
    origen: "Terminal Paita",
    destino: "Almacén Industrial Ate",
    fecha: "09 Jun 2026",
    hora: "11:20",
    estado: "entregado",
  },
];

export function MobileApp() {
  const [screen, setScreen] = useState<MobileScreen>("nueva");
  const [lastGuia, setLastGuia] = useState<GuiaData | null>(null);
  const [guias, setGuias] = useState<GuiaData[]>(MOCK_GUIAS);

  const handleGuiaEnviada = (guia: GuiaData) => {
    setLastGuia(guia);
    setGuias((prev) => [guia, ...prev]);
    setScreen("confirmacion");
  };

  const handleNuevaGuia = () => {
    setScreen("nueva");
    setLastGuia(null);
  };

  return (
    <div className="flex flex-col items-center py-8 px-4">
      {/* Label */}
      <p className="text-blue-400/60 text-xs uppercase tracking-widest mb-4" style={{ letterSpacing: "0.2em" }}>
        Prototipo App Conductor
      </p>

      {/* Phone frame */}
      <div
        className="relative flex flex-col overflow-hidden"
        style={{
          width: 390,
          height: 780,
          background: "#0d1220",
          borderRadius: 44,
          boxShadow:
            "0 0 0 10px #1a1f35, 0 0 0 12px #252b4a, 0 40px 80px rgba(0,0,0,0.7), inset 0 0 0 1px rgba(255,255,255,0.06)",
        }}
      >
        {/* Status bar */}
        <div
          className="flex items-center justify-between px-8 pt-3 pb-1 flex-shrink-0"
          style={{ background: "#0d1220" }}
        >
          <span className="text-white text-xs" style={{ fontWeight: 600 }}>9:41</span>
          <div
            className="w-28 h-7 rounded-full"
            style={{ background: "#0d1220", border: "1px solid rgba(255,255,255,0.1)" }}
          />
          <div className="flex items-center gap-1">
            <svg width="16" height="12" viewBox="0 0 16 12" fill="white" opacity="0.8">
              <rect x="0" y="6" width="3" height="6" rx="1" />
              <rect x="4" y="4" width="3" height="8" rx="1" />
              <rect x="8" y="2" width="3" height="10" rx="1" />
              <rect x="12" y="0" width="3" height="12" rx="1" />
            </svg>
            <svg width="16" height="12" viewBox="0 0 16 12" fill="white" opacity="0.8">
              <path d="M8 2C10.5 2 12.7 3.1 14.2 4.8L15.5 3.5C13.6 1.4 11 0 8 0C5 0 2.4 1.4 0.5 3.5L1.8 4.8C3.3 3.1 5.5 2 8 2Z" />
              <path d="M8 6C9.5 6 10.8 6.7 11.8 7.7L13.1 6.4C11.7 5 9.9 4 8 4C6.1 4 4.3 5 2.9 6.4L4.2 7.7C5.2 6.7 6.5 6 8 6Z" />
              <circle cx="8" cy="11" r="1.5" />
            </svg>
            <div className="flex items-center gap-0.5">
              <div className="rounded-sm" style={{ width: 22, height: 11, border: "1px solid rgba(255,255,255,0.5)", padding: 1, display: "flex", alignItems: "center" }}>
                <div className="rounded-sm" style={{ width: "75%", height: "100%", background: "#3b82f6" }} />
              </div>
            </div>
          </div>
        </div>

        {/* Screen content */}
        <div className="flex-1 overflow-hidden flex flex-col" style={{ minHeight: 0 }}>
          {screen === "nueva" && (
            <NuevaGuia onEnviar={handleGuiaEnviada} />
          )}
          {screen === "confirmacion" && lastGuia && (
            <Confirmacion guia={lastGuia} onNuevaGuia={handleNuevaGuia} onVerGuias={() => setScreen("mis-guias")} />
          )}
          {screen === "mis-guias" && (
            <MisGuias guias={guias} />
          )}
        </div>

        {/* Bottom nav */}
        <div
          className="flex-shrink-0 flex items-center justify-around px-6 pt-3 pb-2"
          style={{
            background: "#111827",
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <button
            onClick={() => setScreen("nueva")}
            className="flex flex-col items-center gap-1 transition-all"
            style={{ background: "none", border: "none", cursor: "pointer", minWidth: 64 }}
          >
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center transition-all"
              style={{
                background: screen === "nueva" || screen === "confirmacion"
                  ? "linear-gradient(135deg, #1d4ed8, #3b82f6)"
                  : "rgba(255,255,255,0.05)",
              }}
            >
              <FilePlus2
                size={20}
                color={screen === "nueva" || screen === "confirmacion" ? "#fff" : "#6b7280"}
              />
            </div>
            <span
              style={{
                fontSize: 10,
                fontWeight: 600,
                color: screen === "nueva" || screen === "confirmacion" ? "#60a5fa" : "#6b7280",
              }}
            >
              Nueva Guía
            </span>
          </button>

          <button
            onClick={() => setScreen("mis-guias")}
            className="flex flex-col items-center gap-1 transition-all"
            style={{ background: "none", border: "none", cursor: "pointer", minWidth: 64 }}
          >
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center transition-all"
              style={{
                background: screen === "mis-guias"
                  ? "linear-gradient(135deg, #1d4ed8, #3b82f6)"
                  : "rgba(255,255,255,0.05)",
              }}
            >
              <ListChecks size={20} color={screen === "mis-guias" ? "#fff" : "#6b7280"} />
            </div>
            <span
              style={{
                fontSize: 10,
                fontWeight: 600,
                color: screen === "mis-guias" ? "#60a5fa" : "#6b7280",
              }}
            >
              Mis Guías
            </span>
          </button>
        </div>

        {/* Home indicator */}
        <div className="flex justify-center pb-2" style={{ background: "#111827" }}>
          <div className="w-32 h-1 rounded-full" style={{ background: "rgba(255,255,255,0.2)" }} />
        </div>
      </div>
    </div>
  );
}
