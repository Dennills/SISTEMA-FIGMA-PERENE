import { Plus, Edit2, Truck } from "lucide-react";
import { CLR, CONDUCTORES_LIST, EMPRESAS, TIPO_CLR, GUIAS_MASTER } from "../../data/constants";

const CONDUCTOR_DETAIL = CONDUCTORES_LIST.map((c) => {
  const guias = GUIAS_MASTER.filter((g) => g.conductor === c.nombre);
  const empresas = [...new Set(guias.map((g) => g.empresa))].join(", ") || EMPRESAS[0];
  const tipos = [...new Set(guias.map((g) => g.tipo))];
  return { ...c, empresas, tipos, totalGuias: guias.length + Math.floor(Math.random() * 6 + 4), activo: c.id !== "C04" };
});

export function AdminConductores() {
  return (
    <div className="p-6 flex flex-col gap-5">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 style={{ color: CLR.text, fontSize: 20, fontWeight: 800, marginBottom: 2 }}>Gestión de conductores</h2>
          <p style={{ color: CLR.muted, fontSize: 13 }}>{CONDUCTORES_LIST.length} conductores registrados</p>
        </div>
        <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: 8, background: CLR.primary, border: "none", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
          <Plus size={14} /> Nuevo conductor
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {CONDUCTOR_DETAIL.map((c) => (
          <div key={c.id} className="rounded-xl p-5" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: CLR.primaryLt, border: `1px solid ${CLR.border}` }}>
                  <Truck size={20} color={CLR.primary} />
                </div>
                <div>
                  <p style={{ color: CLR.text, fontSize: 15, fontWeight: 800 }}>{c.nombre}</p>
                  <p style={{ color: CLR.muted, fontSize: 12 }}>Placa: <span style={{ fontFamily: "monospace", fontWeight: 700, color: CLR.textSub }}>{c.placa}</span></p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 rounded-full" style={{ background: c.activo ? CLR.successLt : CLR.bg, color: c.activo ? CLR.success : CLR.muted, fontSize: 10, fontWeight: 700, border: `1px solid ${c.activo ? CLR.success + "30" : CLR.border}` }}>
                  {c.activo ? "Activo" : "Inactivo"}
                </span>
                <button style={{ background: CLR.bg, border: `1px solid ${CLR.border}`, borderRadius: 6, color: CLR.muted, padding: "4px 8px", cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontSize: 12 }}>
                  <Edit2 size={12} /> Editar
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              {[
                { l: "Guías quincena", v: String(c.totalGuias) },
                { l: "Empresas",       v: c.empresas.split(", ").length.toString() },
                { l: "ID",             v: c.id },
              ].map(({ l, v }) => (
                <div key={l} className="rounded-lg p-3 text-center" style={{ background: CLR.bg }}>
                  <p style={{ color: CLR.text, fontSize: 18, fontWeight: 800 }}>{v}</p>
                  <p style={{ color: CLR.muted, fontSize: 10, fontWeight: 600 }}>{l}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-start justify-between">
                <span style={{ color: CLR.muted, fontSize: 12 }}>Empresas</span>
                <span style={{ color: CLR.text, fontSize: 12, fontWeight: 600, textAlign: "right", maxWidth: 200 }}>{c.empresas}</span>
              </div>
              <div className="flex items-center justify-between">
                <span style={{ color: CLR.muted, fontSize: 12 }}>Tipos de servicio</span>
                <div className="flex gap-1 flex-wrap justify-end">
                  {c.tipos.map((t) => {
                    const tc = TIPO_CLR[t] ?? TIPO_CLR["Lleno"];
                    return <span key={t} className="px-1.5 py-0.5 rounded-full" style={{ background: tc.bg, color: tc.text, fontSize: 9, fontWeight: 700 }}>{t}</span>;
                  })}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
