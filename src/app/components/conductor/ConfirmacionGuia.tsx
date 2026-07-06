import { CheckCircle2, FilePlus2, ListChecks, Copy } from "lucide-react";
import type { Guia } from "../../data/constants";
import { TIPO_CLR, CLR } from "../../data/constants";
import { useState } from "react";

export function ConfirmacionGuia({ guia, onNueva, onVerGuias }: { guia: Guia; onNueva: () => void; onVerGuias: () => void }) {
  const [copied, setCopied] = useState(false);
  const tc = TIPO_CLR[guia.tipo] ?? TIPO_CLR["Lleno"];

  const copy = () => { navigator.clipboard.writeText(guia.id).catch(() => {}); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{ background: "#fff", scrollbarWidth: "none" }}>
      {/* Success band */}
      <div className="flex flex-col items-center px-6 pt-10 pb-6" style={{ background: "#F0F5FA", borderBottom: "1px solid #E6F1FB" }}>
        <div className="w-20 h-20 rounded-full flex items-center justify-center mb-4" style={{ background: CLR.successLt, border: `2px solid ${CLR.success}` }}>
          <CheckCircle2 size={40} color={CLR.success} />
        </div>
        <h2 style={{ color: "#0C2D54", fontSize: 19, fontWeight: 800, textAlign: "center", marginBottom: 4 }}>Guía enviada exitosamente</h2>
        <p style={{ color: "#5A7FA8", fontSize: 13, textAlign: "center" }}>Tu guía ha sido registrada en el sistema.</p>
      </div>

      {/* ID card */}
      <div className="mx-5 mt-5 rounded-xl p-4" style={{ background: CLR.primaryLt, border: `1px solid ${CLR.border}` }}>
        <p style={{ color: CLR.muted, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 }}>Número de guía asignado</p>
        <div className="flex items-center justify-between">
          <span style={{ color: CLR.primary, fontSize: 22, fontWeight: 900, fontFamily: "monospace", letterSpacing: "0.04em" }}>{guia.id}</span>
          <button onClick={copy} style={{ background: copied ? CLR.successLt : "#fff", border: `1px solid ${copied ? CLR.success : CLR.border}`, borderRadius: 6, color: copied ? CLR.success : CLR.primary, fontSize: 11, fontWeight: 700, padding: "5px 10px", cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 4 }}>
            <Copy size={12} />
            {copied ? "Copiado" : "Copiar"}
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-col gap-2 mx-5 mt-4">
        {[
          { l: "Empresa",      v: guia.empresa },
          { l: "Conductor",    v: `${guia.conductor} · ${guia.placa}` },
          { l: "Contenedor",   v: guia.contenedor },
          { l: "Ruta",         v: guia.ruta },
          { l: "Configuración",v: guia.config },
          { l: "Nave",         v: guia.nave },
          { l: "Fecha/hora",   v: `${guia.fecha} · ${guia.hora}` },
        ].map(({ l, v }) => (
          <div key={l} className="flex items-start justify-between py-2" style={{ borderBottom: "1px solid #F0F5FA" }}>
            <span style={{ color: CLR.muted, fontSize: 12 }}>{l}</span>
            <span style={{ color: CLR.text, fontSize: 12, fontWeight: 600, textAlign: "right", maxWidth: 180 }}>{v}</span>
          </div>
        ))}
        <div className="flex items-center justify-between py-2">
          <span style={{ color: CLR.muted, fontSize: 12 }}>Tipo</span>
          <span className="px-2.5 py-0.5 rounded-full" style={{ background: tc.bg, color: tc.text, fontSize: 11, fontWeight: 700 }}>{guia.tipo}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3 mx-5 mt-6 mb-6">
        <button onClick={onNueva} style={{ height: 46, borderRadius: 8, background: CLR.primary, color: "#fff", fontWeight: 700, fontSize: 14, border: "none", cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          <FilePlus2 size={17} /> Crear nueva guía
        </button>
        <button onClick={onVerGuias} style={{ height: 46, borderRadius: 8, background: CLR.primaryLt, color: CLR.primary, fontWeight: 700, fontSize: 14, border: `1px solid ${CLR.border}`, cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          <ListChecks size={17} /> Ver mis guías
        </button>
      </div>
    </div>
  );
}
