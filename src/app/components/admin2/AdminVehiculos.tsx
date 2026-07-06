import { useState } from "react";
import { Search, ChevronDown, Download, RefreshCw, Upload, Edit2, Eye, X, CheckCircle, AlertTriangle, XCircle, Truck, FileText } from "lucide-react";
import { CLR, EMPRESAS } from "../../data/constants";

type DocEstado = "Vigente" | "Próximo a vencer" | "Vencido";

interface DocInfo {
  vence: string;
  estado: DocEstado;
}

interface Vehiculo {
  id: string;
  placa: string;
  empresa: string;
  conductor: string;
  soat: DocInfo;
  revision: DocInfo;
  licencia: DocInfo;
  modelo: string;
}

const DOC_CLR: Record<DocEstado, { text: string; bg: string; icon: React.ReactNode }> = {
  "Vigente":           { text: CLR.success,  bg: CLR.successLt,  icon: <CheckCircle size={12} />   },
  "Próximo a vencer":  { text: CLR.warning,  bg: CLR.warningLt,  icon: <AlertTriangle size={12} /> },
  "Vencido":           { text: CLR.danger,   bg: CLR.dangerLt,   icon: <XCircle size={12} />       },
};

const VEHICULOS: Vehiculo[] = [
  {
    id: "V01", placa: "ABC-123", empresa: "Perene",    conductor: "R. Huanca", modelo: "Volvo FH16",
    soat:     { vence: "01 Jul 2026", estado: "Vencido"          },
    revision: { vence: "16 Jul 2026", estado: "Próximo a vencer" },
    licencia: { vence: "15 Mar 2027", estado: "Vigente"          },
  },
  {
    id: "V02", placa: "DEF-456", empresa: "GKO",        conductor: "J. Quispe", modelo: "Mercedes Actros",
    soat:     { vence: "30 Sep 2026", estado: "Vigente"          },
    revision: { vence: "20 Jul 2026", estado: "Próximo a vencer" },
    licencia: { vence: "08 Nov 2026", estado: "Vigente"          },
  },
  {
    id: "V03", placa: "GHI-789", empresa: "Grelan",     conductor: "L. Mamani", modelo: "Scania R450",
    soat:     { vence: "12 Ago 2026", estado: "Vigente"          },
    revision: { vence: "05 Oct 2026", estado: "Vigente"          },
    licencia: { vence: "22 Ene 2027", estado: "Vigente"          },
  },
  {
    id: "V04", placa: "JKL-012", empresa: "Perene",     conductor: "P. Ccopa",  modelo: "Man TGX",
    soat:     { vence: "18 Jun 2026", estado: "Vencido"          },
    revision: { vence: "14 Nov 2026", estado: "Vigente"          },
    licencia: { vence: "30 Jun 2026", estado: "Vencido"          },
  },
  {
    id: "V05", placa: "MNO-345", empresa: "GKO",        conductor: "E. Solano", modelo: "Volvo FM",
    soat:     { vence: "25 Oct 2026", estado: "Vigente"          },
    revision: { vence: "11 Ago 2026", estado: "Vigente"          },
    licencia: { vence: "19 Jul 2026", estado: "Próximo a vencer" },
  },
  {
    id: "V06", placa: "PQR-678", empresa: "Pao Cargo",  conductor: "D. Canales",modelo: "Kenworth T680",
    soat:     { vence: "03 Dic 2026", estado: "Vigente"          },
    revision: { vence: "08 Sep 2026", estado: "Vigente"          },
    licencia: { vence: "27 May 2026", estado: "Vencido"          },
  },
  {
    id: "V07", placa: "STU-901", empresa: "Elam",       conductor: "M. Torres", modelo: "Freightliner",
    soat:     { vence: "14 Nov 2026", estado: "Vigente"          },
    revision: { vence: "22 Dic 2026", estado: "Vigente"          },
    licencia: { vence: "10 Oct 2026", estado: "Vigente"          },
  },
  {
    id: "V08", placa: "VWX-234", empresa: "Elam",       conductor: "C. Flores", modelo: "Scania P410",
    soat:     { vence: "19 Jul 2026", estado: "Próximo a vencer" },
    revision: { vence: "30 Jul 2026", estado: "Próximo a vencer" },
    licencia: { vence: "04 Feb 2027", estado: "Vigente"          },
  },
];

function countEstado(data: Vehiculo[], estado: DocEstado) {
  return data.filter((v) => [v.soat.estado, v.revision.estado, v.licencia.estado].includes(estado)).length;
}

function DocBadge({ doc }: { doc: DocInfo }) {
  const clr = DOC_CLR[doc.estado];
  return (
    <div>
      <span className="flex items-center gap-1 w-fit px-2 py-0.5 rounded-full" style={{ background: clr.bg, color: clr.text, fontSize: 10, fontWeight: 700 }}>
        {clr.icon} {doc.estado}
      </span>
      <span style={{ color: CLR.muted, fontSize: 10, display: "block", marginTop: 2, fontFamily: "monospace" }}>{doc.vence}</span>
    </div>
  );
}

interface UploadModalProps { vehiculo: Vehiculo; onClose: () => void }
function UploadModal({ vehiculo, onClose }: UploadModalProps) {
  const [docTipo, setDocTipo] = useState("SOAT");
  const [uploading, setUploading] = useState(false);
  const [done, setDone] = useState(false);

  function handleUpload() {
    setUploading(true);
    setTimeout(() => { setUploading(false); setDone(true); }, 1200);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(12,45,84,0.4)" }} onClick={onClose}>
      <div className="rounded-2xl w-full max-w-md mx-4" style={{ background: "#fff", border: `1px solid ${CLR.border}`, boxShadow: "0 20px 60px rgba(12,45,84,0.18)" }} onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: `1px solid ${CLR.border}`, background: CLR.bg }}>
          <div>
            <p style={{ color: CLR.muted, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>{vehiculo.placa} · {vehiculo.empresa}</p>
            <p style={{ color: CLR.text, fontSize: 15, fontWeight: 800 }}>Subir documento</p>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: CLR.muted }}><X size={18} /></button>
        </div>
        <div className="px-5 py-5 space-y-4">
          {done ? (
            <div className="flex flex-col items-center gap-3 py-6">
              <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: CLR.successLt }}>
                <CheckCircle size={28} color={CLR.success} />
              </div>
              <p style={{ color: CLR.text, fontSize: 15, fontWeight: 700 }}>Documento cargado</p>
              <p style={{ color: CLR.muted, fontSize: 13 }}>El documento fue registrado exitosamente.</p>
            </div>
          ) : (
            <>
              <div>
                <label style={{ color: CLR.muted, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 6 }}>Tipo de documento</label>
                <select value={docTipo} onChange={(e) => setDocTipo(e.target.value)}
                  style={{ width: "100%", appearance: "none", border: `1px solid ${CLR.border}`, borderRadius: 8, padding: "9px 12px", fontSize: 13, fontFamily: "inherit", color: CLR.text, background: CLR.bg, outline: "none" }}>
                  {["SOAT", "Revisión Técnica", "Licencia de conducir"].map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label style={{ color: CLR.muted, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 6 }}>Fecha de vencimiento</label>
                <input type="date" defaultValue="2027-07-06"
                  style={{ width: "100%", border: `1px solid ${CLR.border}`, borderRadius: 8, padding: "9px 12px", fontSize: 13, fontFamily: "inherit", color: CLR.text, background: CLR.bg, outline: "none" }} />
              </div>
              <div>
                <label style={{ color: CLR.muted, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 6 }}>Archivo</label>
                <div className="flex items-center justify-center rounded-xl border-2 border-dashed py-8 cursor-pointer"
                  style={{ borderColor: CLR.border, background: CLR.bg }}>
                  <div className="text-center">
                    <Upload size={24} color={CLR.muted} style={{ margin: "0 auto 8px" }} />
                    <p style={{ color: CLR.muted, fontSize: 13 }}>Arrastra o haz clic para seleccionar</p>
                    <p style={{ color: CLR.muted, fontSize: 11, marginTop: 4 }}>PDF, JPG, PNG — máx. 10 MB</p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
        <div className="flex items-center justify-end gap-3 px-5 py-4" style={{ borderTop: `1px solid ${CLR.border}` }}>
          <button onClick={onClose} style={{ background: CLR.bg, border: `1px solid ${CLR.border}`, borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 600, color: CLR.textSub, cursor: "pointer", fontFamily: "inherit" }}>
            {done ? "Cerrar" : "Cancelar"}
          </button>
          {!done && (
            <button onClick={handleUpload} disabled={uploading}
              style={{ background: uploading ? CLR.muted : CLR.primary, border: "none", borderRadius: 8, padding: "8px 20px", fontSize: 13, fontWeight: 700, color: "#fff", cursor: "pointer", fontFamily: "inherit", minWidth: 100 }}>
              {uploading ? "Subiendo…" : "Subir"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function AdminVehiculos() {
  const [filEmpresa, setFilEmpresa] = useState("");
  const [filEstado,  setFilEstado]  = useState<DocEstado | "">("");
  const [search, setSearch]         = useState("");
  const [selected, setSelected]     = useState<Vehiculo | null>(null);
  const [upload, setUpload]         = useState<Vehiculo | null>(null);

  const totalVigs  = VEHICULOS.filter((v) => v.soat.estado === "Vigente" && v.revision.estado === "Vigente" && v.licencia.estado === "Vigente").length;
  const totalProx  = countEstado(VEHICULOS, "Próximo a vencer");
  const totalVenc  = countEstado(VEHICULOS, "Vencido");

  const filtered = VEHICULOS.filter((v) => {
    if (filEmpresa && v.empresa !== filEmpresa) return false;
    if (filEstado) {
      const match = [v.soat.estado, v.revision.estado, v.licencia.estado].includes(filEstado as DocEstado);
      if (!match) return false;
    }
    if (search) {
      const q = search.toLowerCase();
      if (!v.placa.toLowerCase().includes(q) && !v.conductor.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const SUMMARY = [
    { label: "Vehículos activos",      value: VEHICULOS.length, icon: <Truck size={18} />,         clr: CLR.primary, bg: CLR.primaryLt },
    { label: "Documentos vigentes",    value: totalVigs,        icon: <CheckCircle size={18} />,   clr: CLR.success, bg: CLR.successLt },
    { label: "Próximos a vencer",      value: totalProx,        icon: <AlertTriangle size={18} />, clr: CLR.warning, bg: CLR.warningLt },
    { label: "Documentos vencidos",    value: totalVenc,        icon: <XCircle size={18} />,       clr: CLR.danger,  bg: CLR.dangerLt  },
  ];

  return (
    <div className="p-6 space-y-5">
      {/* Summary */}
      <div className="grid grid-cols-4 gap-4">
        {SUMMARY.map((s) => (
          <div key={s.label} className="rounded-xl p-4 flex items-center gap-4" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
            <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: s.bg, color: s.clr }}>{s.icon}</div>
            <div>
              <p style={{ color: CLR.text, fontSize: 22, fontWeight: 800, lineHeight: 1 }}>{s.value}</p>
              <p style={{ color: CLR.muted, fontSize: 12, marginTop: 2 }}>{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="rounded-xl p-4 flex flex-wrap items-center gap-3" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg flex-1 min-w-[160px]" style={{ background: CLR.bg, border: `1px solid ${CLR.border}` }}>
          <Search size={14} color={CLR.muted} />
          <input placeholder="Buscar placa o conductor…" value={search} onChange={(e) => setSearch(e.target.value)}
            style={{ border: "none", outline: "none", background: "transparent", fontSize: 13, color: CLR.text, fontFamily: "inherit", width: "100%" }} />
        </div>
        <Sel value={filEmpresa} onChange={setFilEmpresa} placeholder="Empresa" options={[...EMPRESAS]} />
        <Sel value={filEstado}  onChange={setFilEstado}  placeholder="Estado"  options={["Vigente", "Próximo a vencer", "Vencido"]} />
        {(filEmpresa || filEstado || search) && (
          <button onClick={() => { setFilEmpresa(""); setFilEstado(""); setSearch(""); }}
            style={{ background: CLR.dangerLt, color: CLR.danger, border: "none", borderRadius: 8, padding: "8px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
            <X size={13} />
          </button>
        )}
        <div className="ml-auto flex items-center gap-2">
          <ActionBtn icon={<RefreshCw size={14} />} label="Actualizar" clr={CLR.muted}    bg={CLR.bg}        />
          <ActionBtn icon={<Download size={14} />}  label="Exportar"   clr={CLR.primary}  bg={CLR.primaryLt} />
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl overflow-hidden" style={{ background: "#fff", border: `1px solid ${CLR.border}` }}>
        <div className="flex items-center justify-between px-5 py-3" style={{ borderBottom: `1px solid ${CLR.border}` }}>
          <p style={{ color: CLR.text, fontSize: 14, fontWeight: 700 }}>Documentos de Vehículos</p>
          <p style={{ color: CLR.muted, fontSize: 12 }}>{filtered.length} vehículos</p>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: CLR.bg }}>
                {["Placa / Modelo", "Empresa", "Conductor", "SOAT", "Rev. Técnica", "Licencia", "Estado general", "Acciones"].map((h) => (
                  <th key={h} style={{ padding: "10px 14px", textAlign: "left", color: CLR.muted, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((v, i) => {
                const docs = [v.soat.estado, v.revision.estado, v.licencia.estado];
                const overallEstado: DocEstado = docs.includes("Vencido") ? "Vencido" : docs.includes("Próximo a vencer") ? "Próximo a vencer" : "Vigente";
                const oc = DOC_CLR[overallEstado];
                return (
                  <tr key={v.id} style={{ borderTop: `1px solid ${CLR.border}`, background: i % 2 === 0 ? "#fff" : CLR.bg + "60" }}>
                    <td style={{ padding: "12px 14px" }}>
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: CLR.primaryLt }}>
                          <Truck size={14} color={CLR.primary} />
                        </div>
                        <div>
                          <p style={{ color: CLR.text, fontWeight: 700 }}>{v.placa}</p>
                          <p style={{ color: CLR.muted, fontSize: 11 }}>{v.modelo}</p>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "12px 14px", color: CLR.textSub }}>{v.empresa}</td>
                    <td style={{ padding: "12px 14px", color: CLR.textSub, whiteSpace: "nowrap" }}>{v.conductor}</td>
                    <td style={{ padding: "12px 14px" }}><DocBadge doc={v.soat} /></td>
                    <td style={{ padding: "12px 14px" }}><DocBadge doc={v.revision} /></td>
                    <td style={{ padding: "12px 14px" }}><DocBadge doc={v.licencia} /></td>
                    <td style={{ padding: "12px 14px" }}>
                      <span className="flex items-center gap-1.5 w-fit px-2.5 py-1 rounded-full" style={{ background: oc.bg, color: oc.text, fontSize: 11, fontWeight: 700 }}>
                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: oc.text }} />
                        {overallEstado}
                      </span>
                    </td>
                    <td style={{ padding: "12px 14px" }}>
                      <div className="flex items-center gap-1">
                        <TBtn icon={<Upload size={12} />}   label="Subir"     clr={CLR.primary} bg={CLR.primaryLt} onClick={() => setUpload(v)} />
                        <TBtn icon={<Eye size={12} />}      label="Ver"       clr={CLR.textSub} bg={CLR.bg}        onClick={() => setSelected(v)} />
                        <TBtn icon={<Edit2 size={12} />}    label="Editar"    clr={CLR.textSub} bg={CLR.bg}        onClick={() => setSelected(v)} />
                        {overallEstado !== "Vigente" && (
                          <TBtn icon={<RefreshCw size={12} />} label="Renovar" clr={CLR.warning} bg={CLR.warningLt} onClick={() => setUpload(v)} />
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(12,45,84,0.4)" }} onClick={() => setSelected(null)}>
          <div className="rounded-2xl w-full max-w-lg mx-4" style={{ background: "#fff", border: `1px solid ${CLR.border}`, boxShadow: "0 20px 60px rgba(12,45,84,0.18)" }} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: `1px solid ${CLR.border}`, background: CLR.bg }}>
              <div>
                <p style={{ color: CLR.muted, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>{selected.modelo}</p>
                <p style={{ color: CLR.text, fontSize: 18, fontWeight: 800 }}>{selected.placa}</p>
              </div>
              <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", cursor: "pointer", color: CLR.muted }}><X size={18} /></button>
            </div>
            <div className="px-6 py-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {[{ label: "Empresa", value: selected.empresa }, { label: "Conductor", value: selected.conductor }].map((r) => (
                  <div key={r.label} className="p-3 rounded-xl" style={{ background: CLR.bg }}>
                    <p style={{ color: CLR.muted, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 3 }}>{r.label}</p>
                    <p style={{ color: CLR.text, fontSize: 14, fontWeight: 700 }}>{r.value}</p>
                  </div>
                ))}
              </div>
              <div className="space-y-3">
                {([["SOAT", selected.soat], ["Revisión Técnica", selected.revision], ["Licencia de conducir", selected.licencia]] as [string, DocInfo][]).map(([nombre, doc]) => {
                  const clr = DOC_CLR[doc.estado];
                  return (
                    <div key={nombre} className="flex items-center justify-between p-4 rounded-xl" style={{ background: CLR.bg, border: `1px solid ${clr.text}30` }}>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: clr.bg, color: clr.text }}>
                          <FileText size={16} />
                        </div>
                        <div>
                          <p style={{ color: CLR.text, fontSize: 13, fontWeight: 700 }}>{nombre}</p>
                          <p style={{ color: CLR.muted, fontSize: 11 }}>Vence: {doc.vence}</p>
                        </div>
                      </div>
                      <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full" style={{ background: clr.bg, color: clr.text, fontSize: 11, fontWeight: 700 }}>
                        {clr.icon} {doc.estado}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 px-6 py-4" style={{ borderTop: `1px solid ${CLR.border}` }}>
              <button onClick={() => setSelected(null)} style={{ background: CLR.bg, border: `1px solid ${CLR.border}`, borderRadius: 8, padding: "8px 18px", fontSize: 13, fontWeight: 600, color: CLR.textSub, cursor: "pointer", fontFamily: "inherit" }}>Cerrar</button>
              <button onClick={() => { setSelected(null); setUpload(selected); }} style={{ background: CLR.primary, border: "none", borderRadius: 8, padding: "8px 18px", fontSize: 13, fontWeight: 700, color: "#fff", cursor: "pointer", fontFamily: "inherit" }}>Subir documento</button>
            </div>
          </div>
        </div>
      )}

      {upload && <UploadModal vehiculo={upload} onClose={() => setUpload(null)} />}
    </div>
  );
}

function Sel({ value, onChange, placeholder, options }: { value: string; onChange: (v: string) => void; placeholder: string; options: string[] }) {
  return (
    <div className="relative" style={{ minWidth: 140 }}>
      <select value={value} onChange={(e) => onChange(e.target.value)}
        style={{ appearance: "none", WebkitAppearance: "none", background: CLR.bg, border: `1px solid ${CLR.border}`, borderRadius: 8, padding: "8px 28px 8px 10px", fontSize: 12, color: value ? CLR.text : CLR.muted, fontWeight: value ? 600 : 400, cursor: "pointer", fontFamily: "inherit", width: "100%", outline: "none" }}>
        <option value="">{placeholder}</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      <ChevronDown size={13} color={CLR.muted} style={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
    </div>
  );
}

function ActionBtn({ icon, label, clr, bg }: { icon: React.ReactNode; label: string; clr: string; bg: string }) {
  return (
    <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg"
      style={{ background: bg, color: clr, border: `1px solid ${clr}20`, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
      {icon} {label}
    </button>
  );
}

function TBtn({ icon, label, clr, bg, onClick }: { icon: React.ReactNode; label: string; clr: string; bg: string; onClick?: () => void }) {
  return (
    <button onClick={onClick}
      className="flex items-center gap-1 px-2 py-1.5 rounded-lg"
      style={{ background: bg, color: clr, border: `1px solid ${clr}25`, fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }}>
      {icon} {label}
    </button>
  );
}
