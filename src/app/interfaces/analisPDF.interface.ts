export interface Requisito {
  seccion: string;
  requisito: string;
  valor: string;
  cumple: boolean;
  comentario: string;
  confianza_extraccion: number;
}

export interface Estadisticas {
  total_requisitos: number;
  requisitos_cumple: number;
  requisitos_no_cumple: number;
  porcentaje_cumplimiento: number;
}

export interface AnalisisDocumento {
  tipo_documento: string;
  organismo_inspeccion: string;
  nombre_depurado : string,
  norma_referenciada: string;
  riesgo_integridad: boolean;
  observaciones_generales: string;
}

export interface ResultadoAnalisis {
  analisis_documento: AnalisisDocumento;
  requisitos: Requisito[];
  estadisticas: Estadisticas;
}