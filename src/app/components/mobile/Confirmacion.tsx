import { CheckCircle2, Copy, FilePlus2, ListChecks, MapPin, Navigation, Truck, Clock } from "lucide-react";
import type { GuiaData } from "./MobileApp";
import { useState } from "react";

interface ConfirmacionProps {
  guia: GuiaData;
  onNuevaGuia: () => void;
  onVerGuias: () => void;
}

const TIPO_COLORS: Record<string, string> = {
  Lleno: "#10b981",
  Vacío: "#f59e0b",
  Devolución: "#a78bfa",
  Retiro: "#38bdf8",
};

export function Confirmacion({ guia, onNuevaGuia, onVerGuias }: ConfirmacionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(guia.codigo).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{ scrollbarWidth: "none" }}>
      {/* Top success zone */}
      <div
        className="flex-shrink-0 flex flex-col items-center pt-8 pb-6 px-5"
        style={{
          background: "linear-gradient(180deg, #0d1220 0%, #111827 100%)",
        }}
      >
        {/* Animated check ring */}
        <div className="relative flex items-center justify-center mb-4">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center"
            style={{
              background: "radial-gradient(circle, rgba(16,185,129,0.15) 0%, rgba(16,185,129,0.05) 100%)",
              border: "2px solid rgba(16,185,129,0.3)",
              boxShadow: "0 0 30px rgba(16,185,129,0.2)",
            }}
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #059669, #10b981)",
                boxShadow: "0 4px 16px rgba(16,185,129,0.5)",
              }}
            >
              <CheckCircle2 size={32} color="white" />
            </div>
          </div>
          {/* Pulse ring */}
          <div
            className="absolute inset-0 rounded-full animate-ping"
            style={{
              border: "1px solid rgba(16,185,129,0.3)",
              animationDuration: "2s",
            }}
          />
        </div>

        <h1 style={{ color: "#f1f5f9", fontSize: 20, fontWeight: 800, textAlign: "center", marginBottom: 4 }}>
          ¡Guía enviada exitosamente!
        </h1>
        <p style={{ color: "#64748b", fontSize: 13, textAlign: "center", lineHeight: 1.5 }}>
          Tu guía de remisión fue registrada y enviada al sistema.
        </p>
      </div>

      {/* Code card */}
      <div className="px-5 pb-4">
        <div
          className="rounded-2xl p-4"
          style={{
            background: "linear-gradient(135deg, #1e2a45, #1a2438)",
            border: "1px solid rgba(59,130,246,0.2)",
            boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
          }}
        >
          <p style={{ color: "#64748b", fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>
            Código de guía
          </p>
          <div className="flex items-center justify-between">
            <span
              style={{
                color: "#60a5fa",
                fontSize: 22,
                fontWeight: 800,
                fontFamily: "'DM Mono', 'Courier New', monospace",
                letterSpacing: "0.05em",
              }}
            >
              {guia.codigo}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all"
              style={{
                background: copied ? "rgba(16,185,129,0.15)" : "rgba(59,130,246,0.12)",
                border: copied ? "1px solid rgba(16,185,129,0.3)" : "1px solid rgba(59,130,246,0.25)",
                color: copied ? "#10b981" : "#60a5fa",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              <Copy size={13} />
              {copied ? "¡Copiado!" : "Copiar"}
            </button>
          </div>

          {/* Tipo badge */}
          <div className="mt-3 flex items-center gap-2">
            <span
              className="px-2.5 py-1 rounded-full"
              style={{
                background: `${TIPO_COLORS[guia.tipoServicio]}20`,
                border: `1px solid ${TIPO_COLORS[guia.tipoServicio]}40`,
                color: TIPO_COLORS[guia.tipoServicio],
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              {guia.tipoServicio}
            </span>
            <span style={{ color: "#475569", fontSize: 11 }}>•</span>
            <span style={{ color: "#64748b", fontSize: 11 }}>{guia.configuracion}</span>
          </div>
        </div>
      </div>

      {/* Detail rows */}
      <div className="px-5 flex flex-col gap-2 pb-4">
        {[
          { icon: <Truck size={14} color="#3b82f6" />, label: "Placa", value: guia.placa },
          { icon: <MapPin size={14} color="#f59e0b" />, label: "Origen", value: guia.origen },
          { icon: <Navigation size={14} color="#10b981" />, label: "Destino", value: guia.destino },
          { icon: <Clock size={14} color="#a78bfa" />, label: "Fecha y hora", value: `${guia.fecha} – ${guia.hora}` },
        ].map(({ icon, label, value }) => (
          <div
            key={label}
            className="flex items-start gap-3 rounded-xl px-3 py-2.5"
            style={{ background: "#161e30", border: "1px solid rgba(255,255,255,0.04)" }}
          >
            <div className="mt-0.5 flex-shrink-0">{icon}</div>
            <div className="min-w-0">
              <p style={{ color: "#475569", fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</p>
              <p style={{ color: "#cbd5e1", fontSize: 13, fontWeight: 500, lineHeight: 1.3 }} className="truncate">{value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="px-5 pb-6 flex flex-col gap-3 mt-auto">
        <button
          type="button"
          onClick={onNuevaGuia}
          className="w-full flex items-center justify-center gap-2 rounded-2xl transition-all"
          style={{
            height: 50,
            background: "linear-gradient(135deg, #1d4ed8, #3b82f6)",
            color: "#fff",
            fontWeight: 700,
            fontSize: 15,
            border: "none",
            cursor: "pointer",
            fontFamily: "inherit",
            boxShadow: "0 4px 16px rgba(59,130,246,0.4)",
          }}
        >
          <FilePlus2 size={18} />
          Crear nueva guía
        </button>
        <button
          type="button"
          onClick={onVerGuias}
          className="w-full flex items-center justify-center gap-2 rounded-2xl transition-all"
          style={{
            height: 50,
            background: "rgba(255,255,255,0.05)",
            color: "#94a3b8",
            fontWeight: 600,
            fontSize: 15,
            border: "1px solid rgba(255,255,255,0.08)",
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          <ListChecks size={18} />
          Ver mis guías
        </button>
      </div>
    </div>
  );
}
