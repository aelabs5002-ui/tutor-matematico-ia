import React, { useEffect, useState } from 'react';
import BaseLayout from '../components/BaseLayout';
import TarjetaProgreso from '../components/TarjetaProgreso';
import { memoriaAlumno } from '../servicios/RepositorioMemoriaAlumno';
import { ErrorFrecuente } from '../tipos/errorFrecuente';
import { ResumenSesion } from '../tipos/resumenSesion';
import { ProgresoAlumno } from '../tipos/progresoAlumno';

/**
 * Pantalla de Progreso con refuerzo pedagógico visual en el historial.
 */
const ProgresoScreen: React.FC = () => {
  const [progreso, setProgreso] = useState<ProgresoAlumno>(memoriaAlumno.obtenerProgreso());
  const [errores, setErrores] = useState<ErrorFrecuente[]>([]);
  const [historial, setHistorial] = useState<ResumenSesion[]>([]);
  const [indiceExpandido, setIndiceExpandido] = useState<number | null>(null);

  useEffect(() => {
    setProgreso(memoriaAlumno.obtenerProgreso());
    setErrores(memoriaAlumno.listarErroresFrecuentesOrdenadosPorConteo());
    setHistorial(memoriaAlumno.listarResumenesSesionRecientes(5));
  }, []);

  const maximoError = errores.length > 0 ? Math.max(...errores.map(e => e.conteo)) : 1;

  return (
    <BaseLayout titulo="Mi Progreso">
      <div style={estilos.contenedor}>
        
        {/* SECCIÓN DE PROGRESO POR CATEGORÍA */}
        <div style={estilos.seccion}>
          <h3 style={estilos.subtitulo}>Avance por Materia</h3>
          <div style={estilos.grupoProgreso}>
            <TarjetaProgreso titulo="Aritmética" porcentaje={progreso.porcentajePorCategoria.Aritmetica} />
            <p style={estilos.textoExplicativo}>Progreso calculado según sesiones exitosas y gestión de errores.</p>
          </div>
          <div style={estilos.grupoProgreso}>
            <TarjetaProgreso titulo="Álgebra" porcentaje={progreso.porcentajePorCategoria.Algebra} />
            <p style={estilos.textoExplicativo}>Progreso calculado según sesiones exitosas y gestión de errores.</p>
          </div>
        </div>

        {/* ANÁLISIS DE ERRORES */}
        <div style={estilos.seccion}>
          <h3 style={estilos.subtitulo}>Desafíos Identificados</h3>
          <div style={estilos.cajaBlanca}>
            {errores.length === 0 ? (
              <p style={estilos.vacio}>Aún no hay errores registrados. ¡Sigue practicando!</p>
            ) : (
              errores.slice(0, 3).map(err => (
                <div key={err.id} style={estilos.itemError}>
                  <div style={estilos.fila}>
                    <span style={estilos.catErr}>{err.categoria}</span>
                    <span style={estilos.cntErr}>{err.conteo} veces</span>
                  </div>
                  <div style={estilos.barraErr}>
                    <div style={{ ...estilos.llenadoErr, width: `${(err.conteo / maximoError) * 100}%` }} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* HISTORIAL PEDAGÓGICO */}
        <div style={estilos.seccion}>
          <h3 style={estilos.subtitulo}>Historial Reciente</h3>
          <p style={estilos.microtexto}>Toca una sesión para ver detalles pedagógicos.</p>
          
          {historial.length === 0 ? (
            <p style={estilos.vacio}>Inicia una tutoría para ver tu historial aquí.</p>
          ) : (
            <div style={estilos.listaHistorial}>
              {historial.map((sesion, indice) => {
                const estaAbierto = indiceExpandido === indice;
                // Lógica del distintivo: erroresDetectados.length === 0 es Limpia
                const esLimpia = sesion.erroresDetectados.length === 0;

                return (
                  <div 
                    key={sesion.idSesion} 
                    style={estilos.itemHistorial} 
                    onClick={() => setIndiceExpandido(estaAbierto ? null : indice)}
                  >
                    <div style={estilos.cabeceraHist}>
                      <div style={estilos.infoSesion}>
                        <div style={estilos.filaTitulo}>
                          <span style={estilos.temaTexto}>{sesion.tema}</span>
                          <span style={estilos.fechaHist}>{sesion.fechaInicio.toLocaleDateString('es-ES')}</span>
                        </div>
                        
                        {/* DISTINTIVO VISUAL PEDAGÓGICO */}
                        <div style={{
                          ...estilos.distintivo,
                          backgroundColor: esLimpia ? '#D1E7DD' : '#FFF3CD',
                          color: esLimpia ? '#0F5132' : '#856404'
                        }}>
                          {esLimpia ? 'Sesión limpia' : 'Sesión de refuerzo'}
                        </div>
                      </div>

                      <div style={{
                        ...estilos.botonPildora,
                        backgroundColor: estaAbierto ? '#F1F3F5' : '#E7F1FF',
                        color: estaAbierto ? '#495057' : '#007BFF'
                      }}>
                        {estaAbierto ? 'Ocultar ▲' : 'Ver detalles ▼'}
                      </div>
                    </div>

                    {estaAbierto && (
                      <div style={estilos.detalleHist}>
                        <div style={estilos.bloqueInfo}>
                          <p><strong>Logros alcanzados:</strong></p>
                          <p>{sesion.logros.join(', ')}</p>
                        </div>
                        <div style={{ ...estilos.bloqueInfo, marginTop: '8px' }}>
                          <p><strong>Recomendación del Tutor:</strong></p>
                          <p>{sesion.recomendacionSiguientePaso}</p>
                        </div>
                        {sesion.erroresDetectados.length > 0 && (
                          <div style={{ ...estilos.bloqueInfo, marginTop: '8px', color: '#DC3545' }}>
                            <p><strong>Temas reforzados:</strong></p>
                            <p>{sesion.erroresDetectados.join(', ')}</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>
    </BaseLayout>
  );
};

const estilos = {
  contenedor: { padding: '20px' },
  seccion: { marginBottom: '30px' },
  subtitulo: { fontSize: '17px', fontWeight: '800' as const, marginBottom: '4px', color: '#212529' },
  microtexto: { fontSize: '12px', color: '#ADB5BD', marginBottom: '15px' },
  grupoProgreso: { marginBottom: '20px' },
  textoExplicativo: { fontSize: '11px', color: '#6C757D', marginTop: '6px', fontStyle: 'italic' as const, lineHeight: '1.4' },
  cajaBlanca: { backgroundColor: 'white', borderRadius: '16px', padding: '15px', border: '1px solid #F1F3F5' },
  vacio: { fontSize: '13px', color: '#ADB5BD', textAlign: 'center' as const, margin: '10px 0' },
  itemError: { marginBottom: '12px' },
  fila: { display: 'flex', justifyContent: 'space-between', marginBottom: '5px' },
  catErr: { fontSize: '12px', fontWeight: 'bold' as const, color: '#DC3545' },
  cntErr: { fontSize: '10px', color: '#6C757D' },
  barraErr: { height: '4px', backgroundColor: '#F8F9FA', borderRadius: '2px', overflow: 'hidden' as const },
  llenadoErr: { height: '100%', backgroundColor: '#DC3545' },
  listaHistorial: { backgroundColor: 'white', borderRadius: '16px', border: '1px solid #F1F3F5', overflow: 'hidden' as const },
  itemHistorial: { padding: '15px', borderBottom: '1px solid #F8F9FA', cursor: 'pointer' },
  cabeceraHist: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  infoSesion: { display: 'flex', flexDirection: 'column' as const, gap: '2px', flex: 1 },
  filaTitulo: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingRight: '15px' },
  temaTexto: { fontSize: '14px', fontWeight: '700' as const, color: '#212529' },
  fechaHist: { fontSize: '11px', color: '#ADB5BD' },
  distintivo: { 
    fontSize: '10px', 
    padding: '2px 8px', 
    borderRadius: '10px', 
    display: 'inline-block', 
    marginTop: '4px', 
    fontWeight: '700' as const,
    alignSelf: 'flex-start'
  },
  botonPildora: { 
    fontSize: '11px', 
    fontWeight: 'bold' as const, 
    padding: '6px 12px', 
    borderRadius: '20px', 
    transition: 'all 0.2s ease',
    whiteSpace: 'nowrap' as const
  },
  detalleHist: { 
    marginTop: '12px', 
    fontSize: '12px', 
    color: '#495057', 
    backgroundColor: '#F8F9FA', 
    padding: '12px', 
    borderRadius: '12px',
    lineHeight: '1.5'
  },
  bloqueInfo: {
    marginBottom: '4px'
  }
};

export default ProgresoScreen;