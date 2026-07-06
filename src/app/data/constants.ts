export const EMPRESAS = ["Perene", "GKO", "Pao Cargo", "Elam", "Grelan"] as const;
export const TERMINALES = ["APM Terminals", "DP World"] as const;
export const ALMACENES  = ["Almacén Gambetta", "Almacén Lurín", "Almacén Ate", "Almacén Callao"] as const;
export const TIPOS_SERVICIO = ["Lleno", "Vacío", "Devolución", "Retiro"] as const;
export const CONFIGURACIONES = ["1x20", "2x20", "1x40"] as const;

export const CONDUCTORES_LIST = [
  { id: "C01", nombre: "R. Huanca", placa: "ABC-123" },
  { id: "C02", nombre: "J. Quispe", placa: "DEF-456" },
  { id: "C03", nombre: "C. Flores", placa: "ABC-123" },
  { id: "C04", nombre: "M. Torres", placa: "DEF-456" },
] as const;

export const NAVES = ["MSC ADRIANA", "EVER GIVEN", "COSCO SHIPPING", "ONE INNOVATION", "MAERSK SANA"];

export const CONTENEDORES_EXAMPLE = ["TCKU3456789", "MSDU9871234", "HLXU4521098", "CMAU6634512"];

export const RUTAS = [
  "Almacén Gambetta → APM Terminals",
  "DP World → Almacén Lurín",
  "APM Terminals → Almacén Ate",
  "Almacén Callao → DP World",
  "Almacén Gambetta → DP World",
  "APM Terminals → Almacén Lurín",
] as const;

// ── Semantic colors ──────────────────────────────────────────────────────────
export const CLR = {
  primary:    "#185FA5",
  primaryDk:  "#0C447C",
  primaryLt:  "#E6F1FB",
  success:    "#3B6D11",
  successLt:  "#EAF3DE",
  warning:    "#854F0B",
  warningLt:  "#FAEEDA",
  danger:     "#A32D2D",
  dangerLt:   "#FCEBEB",
  border:     "#D0DFF0",
  bg:         "#F0F5FA",
  muted:      "#5A7FA8",
  text:       "#0C2D54",
  textSub:    "#4A6785",
};

export const TIPO_CLR: Record<string, { text: string; bg: string }> = {
  Lleno:      { text: CLR.success,  bg: CLR.successLt  },
  Vacío:      { text: CLR.primary,  bg: CLR.primaryLt  },
  Devolución: { text: CLR.warning,  bg: CLR.warningLt  },
  Retiro:     { text: "#5B21B6",   bg: "#EDE9FE"       },
};

export const ESTADO_CLR: Record<string, { text: string; bg: string; label: string }> = {
  "en-tránsito": { text: CLR.primary,  bg: CLR.primaryLt,  label: "En tránsito" },
  "entregado":   { text: CLR.success,  bg: CLR.successLt,  label: "Entregado"   },
  "pendiente":   { text: CLR.warning,  bg: CLR.warningLt,  label: "Pendiente"   },
  "observado":   { text: CLR.danger,   bg: CLR.dangerLt,   label: "Observado"   },
};

// ── Master guías dataset ─────────────────────────────────────────────────────
export interface Guia {
  id: string;
  conductor: string;
  placa: string;
  contenedor: string;
  precinto: string;
  empresa: string;
  tipo: string;
  config: string;
  origen: string;
  destino: string;
  ruta: string;
  peso: string;
  nave: string;
  fecha: string;
  hora: string;
  estado: string;
}

export const GUIAS_MASTER: Guia[] = [
  { id: "#GR-2026-0847", conductor: "R. Huanca", placa: "ABC-123", contenedor: "TCKU3456789", precinto: "PT-22841", empresa: "Perene",   tipo: "Lleno",      config: "1x40", origen: "Almacén Gambetta",  destino: "APM Terminals",  ruta: "Almacén Gambetta → APM Terminals",   peso: "22 400 kg", nave: "MSC ADRIANA",          fecha: "13 Jun 2026", hora: "09:14", estado: "entregado"   },
  { id: "#GR-2026-0846", conductor: "J. Quispe", placa: "DEF-456", contenedor: "MSDU9871234", precinto: "PT-22840", empresa: "GKO",      tipo: "Vacío",      config: "1x20", origen: "DP World",           destino: "Almacén Lurín",  ruta: "DP World → Almacén Lurín",           peso: "3 800 kg",  nave: "EVER GIVEN",           fecha: "13 Jun 2026", hora: "08:30", estado: "en-tránsito" },
  { id: "#GR-2026-0845", conductor: "C. Flores", placa: "ABC-123", contenedor: "HLXU4521098", precinto: "PT-22839", empresa: "Pao Cargo",tipo: "Devolución",  config: "2x20", origen: "APM Terminals",      destino: "Almacén Ate",    ruta: "APM Terminals → Almacén Ate",        peso: "8 200 kg",  nave: "COSCO SHIPPING",       fecha: "12 Jun 2026", hora: "15:50", estado: "entregado"   },
  { id: "#GR-2026-0844", conductor: "M. Torres", placa: "DEF-456", contenedor: "CMAU6634512", precinto: "PT-22838", empresa: "Elam",     tipo: "Retiro",     config: "1x20", origen: "Almacén Callao",     destino: "DP World",       ruta: "Almacén Callao → DP World",          peso: "5 100 kg",  nave: "ONE INNOVATION",       fecha: "12 Jun 2026", hora: "12:05", estado: "entregado"   },
  { id: "#GR-2026-0843", conductor: "R. Huanca", placa: "ABC-123", contenedor: "TCKU3456789", precinto: "PT-22837", empresa: "Grelan",   tipo: "Lleno",      config: "1x40", origen: "Almacén Gambetta",  destino: "DP World",       ruta: "Almacén Gambetta → DP World",        peso: "24 800 kg", nave: "MAERSK SANA",          fecha: "12 Jun 2026", hora: "07:40", estado: "entregado"   },
  { id: "#GR-2026-0842", conductor: "J. Quispe", placa: "DEF-456", contenedor: "MSDU9871234", precinto: "PT-22836", empresa: "Perene",   tipo: "Vacío",      config: "2x20", origen: "APM Terminals",      destino: "Almacén Lurín",  ruta: "APM Terminals → Almacén Lurín",      peso: "4 200 kg",  nave: "MSC ADRIANA",          fecha: "11 Jun 2026", hora: "16:20", estado: "pendiente"   },
  { id: "#GR-2026-0841", conductor: "C. Flores", placa: "ABC-123", contenedor: "HLXU4521098", precinto: "PT-22835", empresa: "GKO",      tipo: "Lleno",      config: "1x40", origen: "Almacén Callao",     destino: "APM Terminals",  ruta: "Almacén Callao → APM Terminals",     peso: "19 600 kg", nave: "EVER GIVEN",           fecha: "11 Jun 2026", hora: "10:55", estado: "entregado"   },
  { id: "#GR-2026-0840", conductor: "M. Torres", placa: "DEF-456", contenedor: "CMAU6634512", precinto: "PT-22834", empresa: "Pao Cargo",tipo: "Devolución",  config: "1x20", origen: "DP World",           destino: "Almacén Ate",    ruta: "DP World → Almacén Ate",             peso: "2 900 kg",  nave: "COSCO SHIPPING",       fecha: "11 Jun 2026", hora: "08:10", estado: "observado"   },
  { id: "#GR-2026-0839", conductor: "R. Huanca", placa: "ABC-123", contenedor: "TCKU3456789", precinto: "PT-22833", empresa: "Elam",     tipo: "Retiro",     config: "2x20", origen: "Almacén Gambetta",  destino: "DP World",       ruta: "Almacén Gambetta → DP World",        peso: "7 300 kg",  nave: "ONE INNOVATION",       fecha: "10 Jun 2026", hora: "14:35", estado: "entregado"   },
  { id: "#GR-2026-0838", conductor: "J. Quispe", placa: "DEF-456", contenedor: "MSDU9871234", precinto: "PT-22832", empresa: "Grelan",   tipo: "Lleno",      config: "1x40", origen: "Almacén Lurín",     destino: "APM Terminals",  ruta: "Almacén Lurín → APM Terminals",      peso: "21 000 kg", nave: "MAERSK SANA",          fecha: "10 Jun 2026", hora: "09:00", estado: "entregado"   },
  { id: "#GR-2026-0837", conductor: "C. Flores", placa: "ABC-123", contenedor: "HLXU4521098", precinto: "PT-22831", empresa: "Perene",   tipo: "Vacío",      config: "1x20", origen: "APM Terminals",      destino: "Almacén Callao", ruta: "APM Terminals → Almacén Callao",     peso: "3 100 kg",  nave: "MSC ADRIANA",          fecha: "09 Jun 2026", hora: "11:25", estado: "entregado"   },
  { id: "#GR-2026-0836", conductor: "M. Torres", placa: "DEF-456", contenedor: "CMAU6634512", precinto: "PT-22830", empresa: "GKO",      tipo: "Lleno",      config: "1x40", origen: "Almacén Ate",        destino: "DP World",       ruta: "Almacén Ate → DP World",             peso: "23 500 kg", nave: "EVER GIVEN",           fecha: "09 Jun 2026", hora: "07:50", estado: "entregado"   },
];

export function generateGuiaId(): string {
  const n = 848 + Math.floor(Math.random() * 10);
  return `#GR-2026-0${n}`;
}
