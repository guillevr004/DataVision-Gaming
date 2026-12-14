import type { View, IconName } from "../types";

export const nav: { id: View; label: string; icon: IconName; code: string }[] = [
  { id: "dashboard", label: "Dashboard", icon: "grid", code: "01" },
  { id: "import", label: "Importar datos", icon: "upload", code: "02" },
  { id: "processing", label: "Procesamiento", icon: "sliders", code: "03" },
  { id: "analysis", label: "Análisis visual", icon: "chart", code: "04" },
  { id: "reports", label: "Informes", icon: "file", code: "05" },
  { id: "design", label: "Sistema de diseño", icon: "palette", code: "UI" },
];

export const titles: Record<View, [string, string]> = {
  dashboard: ["CENTRO DE CONTROL", "Visión general del mercado histórico"],
  import: ["IMPORTACIÓN DE DATOS", "Incorpora un nuevo dataset al sistema"],
  processing: ["PROCESAMIENTO", "Limpia, valida y prepara la información"],
  analysis: ["ANÁLISIS Y VISUALIZACIÓN", "Explora patrones y compara resultados"],
  reports: ["INFORMES E HISTORIAL", "Exporta las métricas del dataset seleccionado"],
  design: ["SISTEMA DE DISEÑO", "Componentes y fundamentos de Yellow Matrix"],
};
