import { useState, useMemo } from "react";
import { Search, FilePlus2, MapPin, Clock } from "lucide-react";
import type { Guia } from "../../data/constants";
import { TIPO_CLR, ESTADO_CLR, CLR } from "../../data/constants";

interface Props { guias: Guia[]; onNueva: () => void; }

export function MisGuias({ guias, onNueva }: Props) {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const s = q.toLowerCase().trim();
    return s ? guias.filter((g) => g.id.toLowerCase().includes(s) || g.contenedor.toLowerCase().includes(s) || g.ruta.toLowerCase().includes(s)) : guias;
  }, [guias, q]);

  const quincenaCount = guias.filter((g) => {
    const [day] = g.fecha.split(" ");
    return parseInt(day) <= 15;
  }).length;

  return (
    <div className="flex flex-col h-full" style={{ background: "#F0F5FA" }}>
      {/* Header */}
      <div className="flex-shrink-0 px-5 pt-4 pb-3" style={{ background: "#fff", borderBottom: "1px solid #E6F1FB" }}>
        <div className="flex items-center justify-between mb-3">
          <div>
            <p style={{ color: "#5A7FA8", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em" }}>R. Huanca · ABC-123</p>
            <h2 style={{ color: "#0C2D54", fontSize: 16, fontWeight: 800 }}>Mis Guías</h2>
          </div>
          <button onClick={onNueva} style={{ background: CLR.primary, border: "none", borderRadius: 8, color: "#fff", fontSize: 12, fontWeight: 700, padding: "7px 14px", cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 5 }}>
            <FilePlus2 size={14} /> Nueva
          </button>
        </div>

        {/* Quincena badge */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg mb-3" style={{ background: CLR.primaryLt, border: `1px solid ${CLR.border}` }}>
          <span style={{ fontSize: 18, fontWeight: 900, color: CLR.primary }}>{guias.length}</span>
          <div>
            <p style={{ color: CLR.primary, fontSize: 12, fontWeight: 700 }}>Quincena actual: {guias.length} guías</p>
            <p style={{ color: CLR.muted, fontSize: 11 }}>1 al 15 de junio 2026</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search size={14} color={CLR.muted} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)" }} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar por ID, contenedor o ruta..."
            style={{ width: "100%", boxSizing: "border-box", background: "#F5F9FD", border: "1px solid #D0DFF0", borderRadius: 8, color: "#0C2D54", fontSize: 12, padding: "8px 10px 8px 32px", outline: "none", fontFamily: "inherit" }}
          />
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-4 py-3" style={{ scrollbarWidth: "none" }}>
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-3">
            <Search size={28} color={CLR.border} />
            <p style={{ color: CLR.muted, fontSize: 13 }}>Sin resultados para "{q}"</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {filtered.map((g) => {
              const tc = TIPO_CLR[g.tipo] ?? TIPO_CLR["Lleno"];
              const ec = ESTADO_CLR[g.estado] ?? ESTADO_CLR["pendiente"];
              return (
                <div key={g.id} className="rounded-xl p-4" style={{ background: "#fff", border: "1px solid #E6F1FB" }}>
                  {/* Top row */}
                  <div className="flex items-start justify-between mb-2">
                    <span style={{ color: CLR.primary, fontSize: 13, fontWeight: 800, fontFamily: "monospace" }}>{g.id}</span>
                    <span className="px-2 py-0.5 rounded-full" style={{ background: ec.bg, color: ec.text, fontSize: 10, fontWeight: 700 }}>{ec.label}</span>
                  </div>

                  {/* Route */}
                  <div className="flex items-center gap-1.5 mb-2">
                    <MapPin size={12} color={CLR.muted} />
                    <span style={{ color: "#0C2D54", fontSize: 12, fontWeight: 600 }}>{g.ruta}</span>
                  </div>

                  {/* Badges row */}
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded-full" style={{ background: tc.bg, color: tc.text, fontSize: 10, fontWeight: 700 }}>{g.tipo}</span>
                    <span className="px-2 py-0.5 rounded-full" style={{ background: "#F0F5FA", color: CLR.muted, fontSize: 10, fontWeight: 600, border: `1px solid ${CLR.border}` }}>{g.config}</span>
                    <span className="px-2 py-0.5 rounded-full" style={{ background: "#F0F5FA", color: CLR.muted, fontSize: 10, fontWeight: 600, border: `1px solid ${CLR.border}` }}>{g.empresa}</span>
                  </div>

                  {/* Meta */}
                  <div className="flex items-center gap-1" style={{ color: CLR.muted }}>
                    <Clock size={11} />
                    <span style={{ fontSize: 11 }}>{g.fecha} · {g.hora}</span>
                    <span style={{ marginLeft: 6, fontSize: 11 }}>· {g.contenedor}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
