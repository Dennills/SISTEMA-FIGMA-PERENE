import { useState } from "react";
import { ArrowLeft, Send } from "lucide-react";
import { EMPRESAS, ALMACENES, TERMINALES, TIPOS_SERVICIO, CONFIGURACIONES, NAVES, generateGuiaId } from "../../data/constants";
import type { Guia } from "../../data/constants";

interface Props { onEnviada: (g: Guia) => void; onBack: () => void; }

type Fields = { empresa: string; placa: string; tipo: string; contenedor: string; precinto: string; config: string; origen: string; destino: string; peso: string; nave: string };
const EMPTY: Fields = { empresa: "", placa: "", tipo: "", contenedor: "", precinto: "", config: "", origen: "", destino: "", peso: "", nave: "" };

const inp: React.CSSProperties = { width: "100%", boxSizing: "border-box", background: "#F5F9FD", border: "1px solid #D0DFF0", borderRadius: 8, color: "#0C2D54", fontSize: 13, padding: "9px 12px", outline: "none", fontFamily: "inherit" };
const inpErr: React.CSSProperties = { ...inp, border: "1px solid #A32D2D", background: "#FCEBEB" };
const lbl: React.CSSProperties = { color: "#0C447C", fontSize: 11, fontWeight: 700, display: "block", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.05em" };

function Lbl({ text, err }: { text: string; err?: boolean }) {
  return <label style={{ ...lbl, color: err ? "#A32D2D" : "#0C447C" }}>{text} <span style={{ color: "#A32D2D" }}>*</span></label>;
}

function ChipGroup({ options, value, onChange, err }: { options: readonly string[]; value: string; onChange: (v: string) => void; err?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button key={o} type="button" onClick={() => onChange(o)}
          style={{
            padding: "6px 14px", borderRadius: 20, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
            background: value === o ? "#185FA5" : err ? "#FCEBEB" : "#E6F1FB",
            color: value === o ? "#fff" : err ? "#A32D2D" : "#185FA5",
            border: value === o ? "1px solid #185FA5" : err ? "1px solid #A32D2D" : "1px solid #D0DFF0",
          }}
        >{o}</button>
      ))}
    </div>
  );
}

export function NuevaGuiaForm({ onEnviada, onBack }: Props) {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errs, setErrs]     = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [loading, setLoading] = useState(false);

  const set = (k: keyof Fields) => (v: string) => { setFields((p) => ({ ...p, [k]: v })); setErrs((p) => ({ ...p, [k]: false })); };

  const DESTINOS = [...ALMACENES, ...TERMINALES];

  const handleSubmit = () => {
    const newErrs: typeof errs = {};
    (Object.keys(fields) as (keyof Fields)[]).forEach((k) => { if (!fields[k]) newErrs[k] = true; });
    setErrs(newErrs);
    if (Object.keys(newErrs).length > 0) return;
    setLoading(true);
    setTimeout(() => {
      const now = new Date();
      onEnviada({
        id: generateGuiaId(),
        conductor: "R. Huanca",
        placa: fields.placa,
        contenedor: fields.contenedor.toUpperCase(),
        precinto: fields.precinto.toUpperCase(),
        empresa: fields.empresa,
        tipo: fields.tipo,
        config: fields.config,
        origen: fields.origen,
        destino: fields.destino,
        ruta: `${fields.origen} → ${fields.destino}`,
        peso: fields.peso,
        nave: fields.nave,
        fecha: now.toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" }),
        hora: now.toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" }),
        estado: "pendiente",
      });
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-full" style={{ background: "#fff" }}>
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4" style={{ borderBottom: "1px solid #E6F1FB", flexShrink: 0 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", color: "#185FA5", display: "flex", alignItems: "center" }}>
          <ArrowLeft size={20} />
        </button>
        <div>
          <p style={{ color: "#5A7FA8", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em" }}>Conductor · R. Huanca</p>
          <h2 style={{ color: "#0C2D54", fontSize: 16, fontWeight: 800, lineHeight: 1.2 }}>Nueva guía de remisión</h2>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 overflow-y-auto px-5 py-4" style={{ scrollbarWidth: "none" }}>
        <div className="flex flex-col gap-4">
          {/* Empresa */}
          <div>
            <Lbl text="Empresa" err={errs.empresa} />
            <div className="relative">
              <select value={fields.empresa} onChange={(e) => set("empresa")(e.target.value)} style={{ ...( errs.empresa ? inpErr : inp), appearance: "none", paddingRight: 32, cursor: "pointer" }}>
                <option value="">Selecciona empresa</option>
                {EMPRESAS.map((e) => <option key={e}>{e}</option>)}
              </select>
            </div>
            {errs.empresa && <p style={{ color: "#A32D2D", fontSize: 11, marginTop: 3 }}>Campo requerido</p>}
          </div>

          {/* Placa */}
          <div>
            <Lbl text="Placa" err={errs.placa} />
            <input style={errs.placa ? inpErr : inp} value={fields.placa} onChange={(e) => set("placa")(e.target.value)} placeholder="Ej: ABC-123" />
            {errs.placa && <p style={{ color: "#A32D2D", fontSize: 11, marginTop: 3 }}>Campo requerido</p>}
          </div>

          {/* Tipo de servicio */}
          <div>
            <Lbl text="Tipo de servicio" err={errs.tipo} />
            <ChipGroup options={TIPOS_SERVICIO} value={fields.tipo} onChange={set("tipo")} err={errs.tipo} />
            {errs.tipo && <p style={{ color: "#A32D2D", fontSize: 11, marginTop: 3 }}>Selecciona un tipo</p>}
          </div>

          {/* Contenedor */}
          <div>
            <Lbl text="N° de contenedor" err={errs.contenedor} />
            <input style={errs.contenedor ? inpErr : inp} value={fields.contenedor} onChange={(e) => set("contenedor")(e.target.value)} placeholder="Ej: TCKU3456789" />
            {errs.contenedor && <p style={{ color: "#A32D2D", fontSize: 11, marginTop: 3 }}>Campo requerido</p>}
          </div>

          {/* Precinto */}
          <div>
            <Lbl text="Precinto" err={errs.precinto} />
            <input style={errs.precinto ? inpErr : inp} value={fields.precinto} onChange={(e) => set("precinto")(e.target.value)} placeholder="Ej: PT-22841" />
            {errs.precinto && <p style={{ color: "#A32D2D", fontSize: 11, marginTop: 3 }}>Campo requerido</p>}
          </div>

          {/* Configuración */}
          <div>
            <Lbl text="Configuración" err={errs.config} />
            <ChipGroup options={CONFIGURACIONES} value={fields.config} onChange={set("config")} err={errs.config} />
            {errs.config && <p style={{ color: "#A32D2D", fontSize: 11, marginTop: 3 }}>Selecciona una configuración</p>}
          </div>

          {/* Origen */}
          <div>
            <Lbl text="Origen (almacén / terminal)" err={errs.origen} />
            <div className="relative">
              <select value={fields.origen} onChange={(e) => set("origen")(e.target.value)} style={{ ...(errs.origen ? inpErr : inp), appearance: "none", paddingRight: 32, cursor: "pointer" }}>
                <option value="">Selecciona origen</option>
                {[...ALMACENES, ...TERMINALES].map((o) => <option key={o}>{o}</option>)}
              </select>
            </div>
            {errs.origen && <p style={{ color: "#A32D2D", fontSize: 11, marginTop: 3 }}>Campo requerido</p>}
          </div>

          {/* Destino */}
          <div>
            <Lbl text="Destino" err={errs.destino} />
            <div className="relative">
              <select value={fields.destino} onChange={(e) => set("destino")(e.target.value)} style={{ ...(errs.destino ? inpErr : inp), appearance: "none", paddingRight: 32, cursor: "pointer" }}>
                <option value="">Selecciona destino</option>
                {([...ALMACENES, ...TERMINALES] as string[]).filter((d) => d !== fields.origen).map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>
            {errs.destino && <p style={{ color: "#A32D2D", fontSize: 11, marginTop: 3 }}>Campo requerido</p>}
          </div>

          {/* Peso */}
          <div>
            <Lbl text="Peso (kg)" err={errs.peso} />
            <input type="number" style={errs.peso ? inpErr : inp} value={fields.peso} onChange={(e) => set("peso")(e.target.value)} placeholder="Ej: 22400" />
            {errs.peso && <p style={{ color: "#A32D2D", fontSize: 11, marginTop: 3 }}>Campo requerido</p>}
          </div>

          {/* Nave */}
          <div>
            <Lbl text="Nave" err={errs.nave} />
            <div className="relative">
              <select value={fields.nave} onChange={(e) => set("nave")(e.target.value)} style={{ ...(errs.nave ? inpErr : inp), appearance: "none", paddingRight: 32, cursor: "pointer" }}>
                <option value="">Selecciona nave</option>
                {NAVES.map((n) => <option key={n}>{n}</option>)}
              </select>
            </div>
            {errs.nave && <p style={{ color: "#A32D2D", fontSize: 11, marginTop: 3 }}>Campo requerido</p>}
          </div>

          <div style={{ height: 8 }} />
        </div>
      </div>

      {/* Submit */}
      <div className="flex-shrink-0 px-5 py-4" style={{ borderTop: "1px solid #E6F1FB", background: "#fff" }}>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={loading}
          style={{
            width: "100%", height: 48, borderRadius: 8, background: loading ? "#9AB3CC" : "#185FA5",
            color: "#fff", fontWeight: 700, fontSize: 15, border: "none",
            cursor: loading ? "not-allowed" : "pointer", fontFamily: "inherit",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          }}
        >
          {loading ? <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> : <Send size={16} />}
          {loading ? "Enviando guía..." : "Enviar guía"}
        </button>
      </div>
    </div>
  );
}
