import { useState, useMemo } from "react";
import { Search, MapPin, Navigation, Clock, CheckCircle2, Loader2, CircleDot, TrendingUp, Container } from "lucide-react";
import type { GuiaData } from "./MobileApp";

interface MisGuiasProps {
  guias: GuiaData[];
}

const TIPO_COLORS: Record<string, { bg: string; border: string; text: string }> = {
  Lleno:      { bg: "rgba(16,185,129,0.12)",  border: "rgba(16,185,129,0.3)",  text: "#10b981" },
  Vacío:      { bg: "rgba(245,158,11,0.12)",  border: "rgba(245,158,11,0.3)",  text: "#f59e0b" },
  Devolución: { bg: "rgba(167,139,250,0.12)", border: "rgba(167,139,250,0.3)", text: "#a78bfa" },
  Retiro:     { bg: "rgba(56,189,248,0.12)",  border: "rgba(56,189,248,0.3)",  text: "#38bdf8" },
};

const ESTADO_CONFIG: Record<string, { icon: React.ReactNode; label: string; color: string }> = {
  "pendiente":    { icon: <CircleDot size={12} />,    label: "Pendiente",    color: "#f59e0b" },
  "en-tránsito":  { icon: <Loader2 size={12} className="animate-spin" />, label: "En tránsito", color: "#38bdf8" },
  "entregado":    { icon: <CheckCircle2 size={12} />, label: "Entregado",    color: "#10b981" },
};

function GuiaCard({ guia }: { guia: GuiaData }) {
  const tipo = TIPO_COLORS[guia.tipoServicio] ?? TIPO_COLORS["Lleno"];
  const estado = ESTADO_CONFIG[guia.estado] ?? ESTADO_CONFIG["pendiente"];

  return (
    <div
      className="rounded-2xl p-4 flex flex-col gap-3"
      style={{
        background: "#161e30",
        border: "1px solid rgba(255,255,255,0.05)",
        boxShadow: "0 2px 12px rgba(0,0,0,0.2)",
      }}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)" }}
          >
            <Container size={15} color="#3b82f6" />
          </div>
          <div>
            <p
              style={{
                color: "#60a5fa",
                fontSize: 13,
                fontWeight: 800,
                fontFamily: "'DM Mono', 'Courier New', monospace",
                letterSpacing: "0.04em",
              }}
            >
              {guia.codigo}
            </p>
            <p style={{ color: "#475569", fontSize: 10, fontWeight: 500 }}>{guia.contenedor}</p>
          </div>
        </div>

        {/* Estado */}
        <div
          className="flex items-center gap-1 px-2 py-1 rounded-full flex-shrink-0"
          style={{ background: `${estado.color}18`, border: `1px solid ${estado.color}30`, color: estado.color }}
        >
          {estado.icon}
          <span style={{ fontSize: 10, fontWeight: 700 }}>{estado.label}</span>
        </div>
      </div>

      {/* Route */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-start gap-2">
          <MapPin size={12} color="#f59e0b" className="mt-0.5 flex-shrink-0" />
          <p style={{ color: "#94a3b8", fontSize: 12, lineHeight: 1.3 }} className="truncate">{guia.origen}</p>
        </div>
        <div className="flex items-start gap-2">
          <Navigation size={12} color="#10b981" className="mt-0.5 flex-shrink-0" />
          <p style={{ color: "#94a3b8", fontSize: 12, lineHeight: 1.3 }} className="truncate">{guia.destino}</p>
        </div>
      </div>

      {/* Bottom row */}
      <div className="flex items-center justify-between pt-1" style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div className="flex items-center gap-1.5">
          <Clock size={11} color="#475569" />
          <span style={{ color: "#475569", fontSize: 11 }}>{guia.fecha} · {guia.hora}</span>
        </div>
        <span
          className="px-2 py-0.5 rounded-full"
          style={{
            background: tipo.bg,
            border: `1px solid ${tipo.border}`,
            color: tipo.text,
            fontSize: 10,
            fontWeight: 700,
          }}
        >
          {guia.tipoServicio}
        </span>
      </div>
    </div>
  );
}

export function MisGuias({ guias }: MisGuiasProps) {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return guias;
    return guias.filter(
      (g) =>
        g.codigo.toLowerCase().includes(q) ||
        g.contenedor.toLowerCase().includes(q) ||
        g.origen.toLowerCase().includes(q) ||
        g.destino.toLowerCase().includes(q) ||
        g.tipoServicio.toLowerCase().includes(q) ||
        g.placa.toLowerCase().includes(q),
    );
  }, [guias, search]);

  const stats = useMemo(() => ({
    total: guias.length,
    entregados: guias.filter((g) => g.estado === "entregado").length,
    enTransito: guias.filter((g) => g.estado === "en-tránsito").length,
    pendientes: guias.filter((g) => g.estado === "pendiente").length,
  }), [guias]);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div
        className="flex-shrink-0 px-5 pt-4 pb-4"
        style={{ background: "linear-gradient(180deg, #0d1220 0%, #111827 100%)" }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #1d4ed8, #3b82f6)" }}
          >
            <TrendingUp size={18} color="white" />
          </div>
          <div>
            <p style={{ color: "#60a5fa", fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase" }}>
              Perene Transport
            </p>
            <h1 style={{ color: "#f1f5f9", fontSize: 17, fontWeight: 700 }}>Mis Guías</h1>
          </div>
        </div>

        {/* Weekly summary */}
        <div
          className="rounded-2xl p-3 mb-3"
          style={{
            background: "linear-gradient(135deg, #1e2a45, #162035)",
            border: "1px solid rgba(59,130,246,0.15)",
          }}
        >
          <p style={{ color: "#64748b", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>
            Resumen semanal
          </p>
          <div className="grid grid-cols-4 gap-2">
            {[
              { label: "Total", value: stats.total, color: "#60a5fa" },
              { label: "Entregados", value: stats.entregados, color: "#10b981" },
              { label: "En tránsito", value: stats.enTransito, color: "#38bdf8" },
              { label: "Pendientes", value: stats.pendientes, color: "#f59e0b" },
            ].map(({ label, value, color }) => (
              <div key={label} className="flex flex-col items-center">
                <span style={{ color, fontSize: 20, fontWeight: 800, lineHeight: 1 }}>{value}</span>
                <span style={{ color: "#475569", fontSize: 9, fontWeight: 600, textAlign: "center", marginTop: 2 }}>{label}</span>
              </div>
            ))}
          </div>
          {/* Progress bar */}
          <div className="mt-3 rounded-full overflow-hidden" style={{ height: 4, background: "rgba(255,255,255,0.06)" }}>
            <div
              className="h-full rounded-full"
              style={{
                width: stats.total > 0 ? `${(stats.entregados / stats.total) * 100}%` : "0%",
                background: "linear-gradient(90deg, #059669, #10b981)",
                transition: "width 0.5s ease",
              }}
            />
          </div>
          <p style={{ color: "#475569", fontSize: 10, marginTop: 4 }}>
            {stats.total > 0 ? Math.round((stats.entregados / stats.total) * 100) : 0}% completado esta semana
          </p>
        </div>

        {/* Search */}
        <div className="relative">
          <Search size={15} color="#475569" style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }} />
          <input
            type="text"
            placeholder="Buscar por código, contenedor, ruta..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full"
            style={{
              background: "#1e2a45",
              border: "1px solid rgba(59,130,246,0.18)",
              borderRadius: 12,
              color: "#e2e8f0",
              fontSize: 13,
              padding: "9px 12px 9px 36px",
              outline: "none",
              fontFamily: "inherit",
            }}
          />
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(59,130,246,0.25), transparent)", flexShrink: 0 }} />

      {/* List */}
      <div
        className="flex-1 overflow-y-auto px-5 py-3"
        style={{ scrollbarWidth: "none" }}
      >
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-3 py-8">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.15)" }}
            >
              <Search size={24} color="#3b82f6" opacity={0.5} />
            </div>
            <div className="text-center">
              <p style={{ color: "#475569", fontSize: 14, fontWeight: 600 }}>Sin resultados</p>
              <p style={{ color: "#334155", fontSize: 12, marginTop: 2 }}>
                No se encontraron guías para "{search}"
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3 pb-3">
            <p style={{ color: "#475569", fontSize: 11, fontWeight: 600 }}>
              {filtered.length} guía{filtered.length !== 1 ? "s" : ""} encontrada{filtered.length !== 1 ? "s" : ""}
            </p>
            {filtered.map((guia) => (
              <GuiaCard key={guia.codigo} guia={guia} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
