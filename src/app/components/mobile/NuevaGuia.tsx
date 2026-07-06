import { useState } from "react";
import {
  Building2, Truck, Package, Tag, Settings2, MapPin, Navigation,
  ChevronDown, Send, Container
} from "lucide-react";
import type { GuiaData } from "./MobileApp";

interface NuevaGuiaProps {
  onEnviar: (guia: GuiaData) => void;
}

const TIPOS_SERVICIO = ["Lleno", "Vacío", "Devolución", "Retiro"];
const CONFIGURACIONES = [
  "20' Standard",
  "40' Standard",
  "40' High Cube",
  "20' Reefer",
  "40' Reefer",
  "20' Open Top",
  "45' High Cube",
];

function generateCode() {
  const n = Math.floor(Math.random() * 90) + 10;
  return `GR-2026-00${n}`;
}

interface FieldProps {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

function Field({ label, icon, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-1.5" style={{ color: "#94a3b8", fontSize: 11, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>
        <span style={{ color: "#3b82f6" }}>{icon}</span>
        {label}
      </div>
      {children}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "#1e2a45",
  border: "1px solid rgba(59,130,246,0.18)",
  borderRadius: 12,
  color: "#e2e8f0",
  fontSize: 14,
  padding: "10px 14px",
  outline: "none",
  fontFamily: "inherit",
};

export function NuevaGuia({ onEnviar }: NuevaGuiaProps) {
  const [empresa, setEmpresa] = useState("Perene Transport");
  const [placa, setPlaca] = useState("");
  const [tipoServicio, setTipoServicio] = useState("");
  const [contenedor, setContenedor] = useState("");
  const [precinto, setPrecinto] = useState("");
  const [configuracion, setConfiguracion] = useState("");
  const [origen, setOrigen] = useState("");
  const [destino, setDestino] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const handleEnviar = () => {
    const newErrors: Record<string, boolean> = {};
    if (!empresa.trim()) newErrors.empresa = true;
    if (!placa.trim()) newErrors.placa = true;
    if (!tipoServicio) newErrors.tipoServicio = true;
    if (!contenedor.trim()) newErrors.contenedor = true;
    if (!precinto.trim()) newErrors.precinto = true;
    if (!configuracion) newErrors.configuracion = true;
    if (!origen.trim()) newErrors.origen = true;
    if (!destino.trim()) newErrors.destino = true;
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    setTimeout(() => {
      const now = new Date();
      onEnviar({
        codigo: generateCode(),
        empresa,
        placa: placa.toUpperCase(),
        tipoServicio,
        contenedor: contenedor.toUpperCase(),
        precinto: precinto.toUpperCase(),
        configuracion,
        origen,
        destino,
        fecha: now.toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" }),
        hora: now.toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" }),
        estado: "pendiente",
      });
      setLoading(false);
    }, 1200);
  };

  const borderError = (field: string) =>
    errors[field] ? "1px solid #ef4444" : "1px solid rgba(59,130,246,0.18)";

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div
        className="flex-shrink-0 px-5 pt-4 pb-4"
        style={{ background: "linear-gradient(180deg, #0d1220 0%, #111827 100%)" }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #1d4ed8, #3b82f6)" }}
          >
            <Container size={18} color="white" />
          </div>
          <div>
            <p style={{ color: "#60a5fa", fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase" }}>
              Perene Transport
            </p>
            <h1 style={{ color: "#f1f5f9", fontSize: 17, fontWeight: 700, lineHeight: 1.2 }}>
              Nueva Guía de Remisión
            </h1>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(59,130,246,0.3), transparent)" }} />

      {/* Form scroll area */}
      <div
        className="flex-1 overflow-y-auto px-5 py-4"
        style={{ scrollbarWidth: "none" }}
      >
        <style>{`.mobile-scroll::-webkit-scrollbar{display:none}`}</style>

        <div className="flex flex-col gap-4">
          {/* Empresa */}
          <Field label="Empresa" icon={<Building2 size={11} />}>
            <input
              style={{ ...inputStyle, border: borderError("empresa") }}
              value={empresa}
              onChange={(e) => { setEmpresa(e.target.value); setErrors((p) => ({ ...p, empresa: false })); }}
              placeholder="Nombre de la empresa"
            />
          </Field>

          {/* Placa */}
          <Field label="Placa del vehículo" icon={<Truck size={11} />}>
            <input
              style={{ ...inputStyle, border: borderError("placa"), textTransform: "uppercase", letterSpacing: "0.08em" }}
              value={placa}
              onChange={(e) => { setPlaca(e.target.value); setErrors((p) => ({ ...p, placa: false })); }}
              placeholder="Ej: ABC-123"
            />
          </Field>

          {/* Tipo de servicio */}
          <Field label="Tipo de servicio" icon={<Settings2 size={11} />}>
            <div className="grid grid-cols-2 gap-2">
              {TIPOS_SERVICIO.map((tipo) => (
                <button
                  key={tipo}
                  type="button"
                  onClick={() => { setTipoServicio(tipo); setErrors((p) => ({ ...p, tipoServicio: false })); }}
                  className="py-2.5 rounded-xl transition-all"
                  style={{
                    background: tipoServicio === tipo
                      ? "linear-gradient(135deg, #1d4ed8, #3b82f6)"
                      : "#1e2a45",
                    border: tipoServicio === tipo
                      ? "1px solid #3b82f6"
                      : errors.tipoServicio
                        ? "1px solid #ef4444"
                        : "1px solid rgba(59,130,246,0.18)",
                    color: tipoServicio === tipo ? "#fff" : "#94a3b8",
                    fontWeight: tipoServicio === tipo ? 700 : 500,
                    fontSize: 13,
                    cursor: "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  {tipo}
                </button>
              ))}
            </div>
          </Field>

          {/* Número de contenedor */}
          <Field label="N° de contenedor" icon={<Container size={11} />}>
            <input
              style={{ ...inputStyle, border: borderError("contenedor"), textTransform: "uppercase", letterSpacing: "0.05em" }}
              value={contenedor}
              onChange={(e) => { setContenedor(e.target.value); setErrors((p) => ({ ...p, contenedor: false })); }}
              placeholder="Ej: MSCU7541230"
            />
          </Field>

          {/* Precinto */}
          <Field label="Precinto" icon={<Tag size={11} />}>
            <input
              style={{ ...inputStyle, border: borderError("precinto"), textTransform: "uppercase", letterSpacing: "0.05em" }}
              value={precinto}
              onChange={(e) => { setPrecinto(e.target.value); setErrors((p) => ({ ...p, precinto: false })); }}
              placeholder="Ej: PT-884421"
            />
          </Field>

          {/* Configuración */}
          <Field label="Configuración del contenedor" icon={<Package size={11} />}>
            <div className="relative">
              <select
                style={{
                  ...inputStyle,
                  border: borderError("configuracion"),
                  appearance: "none",
                  paddingRight: 36,
                  cursor: "pointer",
                }}
                value={configuracion}
                onChange={(e) => { setConfiguracion(e.target.value); setErrors((p) => ({ ...p, configuracion: false })); }}
              >
                <option value="" style={{ background: "#1e2a45" }}>Selecciona configuración</option>
                {CONFIGURACIONES.map((c) => (
                  <option key={c} value={c} style={{ background: "#1e2a45" }}>{c}</option>
                ))}
              </select>
              <ChevronDown
                size={16}
                color="#3b82f6"
                style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}
              />
            </div>
          </Field>

          {/* Origen */}
          <Field label="Origen" icon={<MapPin size={11} />}>
            <input
              style={{ ...inputStyle, border: borderError("origen") }}
              value={origen}
              onChange={(e) => { setOrigen(e.target.value); setErrors((p) => ({ ...p, origen: false })); }}
              placeholder="Lugar de origen"
            />
          </Field>

          {/* Destino */}
          <Field label="Destino" icon={<Navigation size={11} />}>
            <input
              style={{ ...inputStyle, border: borderError("destino") }}
              value={destino}
              onChange={(e) => { setDestino(e.target.value); setErrors((p) => ({ ...p, destino: false })); }}
              placeholder="Lugar de destino"
            />
          </Field>

          {/* Error summary */}
          {Object.values(errors).some(Boolean) && (
            <div
              className="rounded-xl px-4 py-3 text-xs"
              style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "#fca5a5" }}
            >
              Completa todos los campos requeridos antes de enviar.
            </div>
          )}

          {/* Spacer for button */}
          <div style={{ height: 8 }} />
        </div>
      </div>

      {/* Submit button */}
      <div
        className="flex-shrink-0 px-5 py-4"
        style={{ background: "#111827", borderTop: "1px solid rgba(255,255,255,0.05)" }}
      >
        <button
          type="button"
          onClick={handleEnviar}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 rounded-2xl transition-all"
          style={{
            height: 52,
            background: loading
              ? "rgba(59,130,246,0.4)"
              : "linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)",
            color: "#fff",
            fontWeight: 700,
            fontSize: 16,
            border: "none",
            cursor: loading ? "not-allowed" : "pointer",
            fontFamily: "inherit",
            boxShadow: loading ? "none" : "0 4px 20px rgba(59,130,246,0.4)",
          }}
        >
          {loading ? (
            <>
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Enviando guía...
            </>
          ) : (
            <>
              <Send size={18} />
              Enviar Guía
            </>
          )}
        </button>
      </div>
    </div>
  );
}
