export interface EmaEntidad {
  TYPE: 'OC' | 'UI' | 'LC' | 'LP' | 'CL' | 'PEA' | 'PMR' | 'BS' | 'RI';

  id: number | string;
  id__mix?: string;

  acreditacion?: string;
  acreditacion__id?: string;
  acreditacion__status__nombre?: string;
  acreditacion__cliente__nombre?: string;

  rama?: string;
  subrama?: string;
  area?: string;
  alcance?: string;
  alcance__id?: string;
  alcance__nombre?: string;
  alcance__area__id?: string;
  alcance__area__nombre?: string;

  razonSocial?: string;
  nombreLaboratorio?: string;
  nombreProductor?: string;

  domicilio?: string;
  domicilio__cp__municipio__estado__nombre?: string;

  telefono?: string;
  email?: string;
  email2?: string;
  web?: string;

  referencia?: string;
  repAutorizado?: string;
  responsable?: string;
  gerenteTecnico?: string;
  gerenteSustituto?: string;
  signatario?: string;

  metodoPrueba?: string;
  norma?: string;
  normaAcreditacion?: string;
  normaAplicable?: string;
  normaAcred?: string;
  normax?: string;

  sector?: string;
  estado?: string;
  region?: string;

  fechaInicio?: Date;
  fechaFinal?: string;
  fechaComite?: Date | string;
  fechaUltimaRev?: Date | null;

  fechaSuspension?: string | Date;
  motivoSuspension?: string;

  fechaCancelacion?: string;
  motivoCancelacion?: string;

  fechaSuspCanc?: string;
  motivoSuspCanc?: string;

  nomArchivo?: string;
  nomArchivoSusp?: string;
  nomArchivoCanc?: string;

  status?: string;

  dependencia?: string;
  tipoLaboratorio?: string;
  tipoPMR?: string;
  tipo?: string;

  persona?: string;
  sitio?: string;
  testificado?: string;

  gnlpaa?: string;

  mixto?: string;
  mixAcredAlcance?: string;

  noAcredREA?: string;

  observacion?: string;

  created_at?: Date;
  updated_at?: Date;
}

export interface Ema<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}