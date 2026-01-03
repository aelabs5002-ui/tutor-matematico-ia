/**
 * Almacena el resultado consolidado de una sesión de tutoría específica.
 */
export interface ResumenSesion {
  idSesion: string;
  tema: string;
  fechaInicio: Date;
  fechaFin: Date;
  logros: string[];
  erroresDetectados: string[];
  recomendacionSiguientePaso: string;
}