import { PerfilAlumno } from '../tipos/perfilAlumno';
import { ProgresoAlumno } from '../tipos/progresoAlumno';
import { ErrorFrecuente } from '../tipos/errorFrecuente';
import { ResumenSesion } from '../tipos/resumenSesion';

/**
 * Gestión de la persistencia y lógica de negocio para el progreso educativo.
 * Arquitectura EdTech para seguimiento de aprendizaje atómico.
 */
class RepositorioMemoriaAlumno {
  private CLAVE_PERFIL = 'mgx_perfil_alumno';
  private CLAVE_PROGRESO = 'mgx_progreso_alumno';
  private CLAVE_ERRORES = 'mgx_errores_frecuentes';
  private CLAVE_RESUMENES = 'mgx_resumenes_sesion';
  private CLAVE_SESION_ESTADO = 'mgx_sesion_estado';
  private CLAVE_SESION_DELTAS = 'mgx_sesion_deltas_por_categoria';

  /**
   * Gestión del Perfil del Alumno
   */
  obtenerPerfil(): PerfilAlumno | null {
    const datos = localStorage.getItem(this.CLAVE_PERFIL);
    return datos ? JSON.parse(datos) : null;
  }

  guardarPerfil(perfil: PerfilAlumno): void {
    localStorage.setItem(this.CLAVE_PERFIL, JSON.stringify(perfil));
  }

  /**
   * REGLA PEDAGÓGICA: Actualización de progreso por cierre de sesión.
   */
  actualizarProgresoPorCierreDeSesion(categoriaPrincipal: string, huboErroresEnSesion: boolean): void {
    if (!huboErroresEnSesion) {
      const progreso = this.obtenerProgreso();
      const claveCategoria = categoriaPrincipal as keyof typeof progreso.porcentajePorCategoria;
      
      if (progreso.porcentajePorCategoria.hasOwnProperty(claveCategoria)) {
        const valorActual = progreso.porcentajePorCategoria[claveCategoria] || 0;
        progreso.porcentajePorCategoria[claveCategoria] = Math.min(100, valorActual + 5);
        progreso.ultimaActualizacion = new Date();
        this.guardarProgreso(progreso);
      }
    }
  }

  /**
   * HERRAMIENTA DE PRUEBAS: Restablecer datos al estado inicial.
   */
  restablecerDatosDePrueba(): void {
    localStorage.removeItem(this.CLAVE_PERFIL);
    localStorage.removeItem(this.CLAVE_PROGRESO);
    localStorage.removeItem(this.CLAVE_ERRORES);
    localStorage.removeItem(this.CLAVE_RESUMENES);
    localStorage.removeItem(this.CLAVE_SESION_ESTADO);
    localStorage.removeItem(this.CLAVE_SESION_DELTAS);
  }

  /**
   * Gestión de Sesión Provisional
   */
  iniciarSesion(): void {
    localStorage.setItem(this.CLAVE_SESION_ESTADO, 'activa');
    const progresoHistorico = this.obtenerProgreso();
    const deltasIniciales: Record<string, number> = {};
    
    Object.keys(progresoHistorico.porcentajePorCategoria).forEach(categoria => {
      deltasIniciales[categoria] = 0;
    });
    
    localStorage.setItem(this.CLAVE_SESION_DELTAS, JSON.stringify(deltasIniciales));
  }

  sesionActiva(): boolean {
    return localStorage.getItem(this.CLAVE_SESION_ESTADO) === 'activa';
  }

  finalizarSesionYConfirmar(): void {
    localStorage.removeItem(this.CLAVE_SESION_ESTADO);
    localStorage.removeItem(this.CLAVE_SESION_DELTAS);
  }

  finalizarSesionSinConfirmar(): void {
    localStorage.removeItem(this.CLAVE_SESION_ESTADO);
    localStorage.removeItem(this.CLAVE_SESION_DELTAS);
  }

  /**
   * Gestión de Datos Históricos
   */
  obtenerProgreso(): ProgresoAlumno {
    const datos = localStorage.getItem(this.CLAVE_PROGRESO);
    if (!datos) {
      return {
        porcentajePorCategoria: {
          Algebra: 65,
          Geometria: 40,
          Aritmetica: 90,
          Estadistica: 20,
        },
        ultimaActualizacion: new Date()
      };
    }
    const progreso = JSON.parse(datos);
    return { ...progreso, ultimaActualizacion: new Date(progreso.ultimaActualizacion) };
  }

  guardarProgreso(progreso: ProgresoAlumno): void {
    localStorage.setItem(this.CLAVE_PROGRESO, JSON.stringify(progreso));
  }

  registrarError(errorEntrante: ErrorFrecuente): void {
    const datos = localStorage.getItem(this.CLAVE_ERRORES);
    const errores: ErrorFrecuente[] = datos ? JSON.parse(datos) : [];
    const indice = errores.findIndex(e => e.categoria === errorEntrante.categoria && e.descripcionCorta === errorEntrante.descripcionCorta);
    
    if (indice >= 0) {
      errores[indice].conteo += 1;
      errores[indice].ultimaVez = new Date();
    } else {
      errores.push({ ...errorEntrante, conteo: 1, ultimaVez: new Date() });
    }
    localStorage.setItem(this.CLAVE_ERRORES, JSON.stringify(errores));
  }

  guardarResumenSesion(resumen: ResumenSesion): void {
    const datos = localStorage.getItem(this.CLAVE_RESUMENES);
    const resumenes = datos ? JSON.parse(datos) : [];
    resumenes.push(resumen);
    localStorage.setItem(this.CLAVE_RESUMENES, JSON.stringify(resumenes));
  }

  listarResumenesSesionRecientes(limite: number = 5): ResumenSesion[] {
    const datos = localStorage.getItem(this.CLAVE_RESUMENES);
    if (!datos) return [];
    const lista = JSON.parse(datos);
    return lista.map((s: any) => ({ ...s, fechaInicio: new Date(s.fechaInicio), fechaFin: new Date(s.fechaFin) }))
                .sort((a: any, b: any) => b.fechaInicio.getTime() - a.fechaInicio.getTime())
                .slice(0, limite);
  }

  listarErroresFrecuentesOrdenadosPorConteo(): ErrorFrecuente[] {
    const datos = localStorage.getItem(this.CLAVE_ERRORES);
    if (!datos) return [];
    const lista = JSON.parse(datos);
    return lista.map((e: any) => ({ ...e, ultimaVez: new Date(e.ultimaVez) }))
                .sort((a: any, b: any) => b.conteo - a.conteo);
  }
}

export const memoriaAlumno = new RepositorioMemoriaAlumno();