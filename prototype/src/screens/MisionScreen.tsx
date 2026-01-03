import React, { useState } from 'react';
import BaseLayout from '../components/BaseLayout';

/**
 * Pantalla Misión - Home principal del alumno (Bloque C2).
 * Permite al alumno empezar a estudiar con un solo toque.
 */

type EstadoMision = 'sin_mision' | 'disponible' | 'en_progreso' | 'completada';

interface MisionScreenProps {
  alIrASubirTarea?: () => void;
  alIrASesion?: () => void;
}

const MisionScreen: React.FC<MisionScreenProps> = ({ alIrASubirTarea, alIrASesion }) => {
  // Estado simulado para demostración de UI
  const [estadoMision, setEstadoMision] = useState<EstadoMision>('disponible');
  const [progresoMision, setProgresoMision] = useState(0);
  const [porcentajeVoz] = useState(75);

  // Datos simulados de la misión
  const misionActual = {
    tema: 'Ecuaciones lineales',
    tiempoEstimado: '45–60 min',
  };

  const renderizarContenidoPrincipal = () => {
    switch (estadoMision) {
      case 'sin_mision':
        return (
          <div style={estilos.tarjetaPrincipal}>
            <div style={estilos.iconoGrande}>🎯</div>
            <h2 style={estilos.tituloTarjeta}>Aún no tienes una misión para hoy</h2>
            <p style={estilos.textoSecundario}>
              Tu tutor preparará una misión personalizada pronto.
            </p>
          </div>
        );

      case 'disponible':
        return (
          <div style={estilos.tarjetaPrincipal}>
            <div style={estilos.encabezadoTarjeta}>
              <span style={estilos.etiquetaMision}>Misión del día</span>
            </div>
            <h2 style={estilos.temaMision}>{misionActual.tema}</h2>
            <p style={estilos.tiempoEstimado}>
              ⏱️ Tiempo estimado: {misionActual.tiempoEstimado}
            </p>
            
            <div style={estilos.seccionProgreso}>
              <div style={estilos.filaProgreso}>
                <span style={estilos.etiquetaProgreso}>Progreso de la misión</span>
                <span style={estilos.valorProgreso}>{progresoMision}%</span>
              </div>
              <div style={estilos.barraProgreso}>
                <div style={{ ...estilos.llenadoProgreso, width: `${progresoMision}%` }} />
              </div>
            </div>

            <div style={estilos.indicadorVoz}>
              <span style={estilos.iconoVoz}>🎤</span>
              <span style={estilos.textoVoz}>Voz disponible hoy: {porcentajeVoz}%</span>
            </div>

            <button style={estilos.botonPrimario} onClick={() => setEstadoMision('en_progreso')}>
              Empezar misión
            </button>
            {alIrASesion && (
              <button style={estilos.botonPrimarioAlt} onClick={alIrASesion}>
                Empezar sesión
              </button>
            )}
            <button style={estilos.botonSecundario} onClick={alIrASubirTarea}>
              Subir tarea
            </button>
            <button style={estilos.botonTerciario}>
              Sin tarea (reto rápido)
            </button>
          </div>
        );

      case 'en_progreso':
        return (
          <div style={estilos.tarjetaPrincipal}>
            <div style={estilos.encabezadoTarjeta}>
              <span style={{ ...estilos.etiquetaMision, backgroundColor: '#FFF3CD', color: '#856404' }}>
                En progreso
              </span>
            </div>
            <h2 style={estilos.temaMision}>{misionActual.tema}</h2>
            <p style={estilos.tiempoEstimado}>
              ⏱️ Tiempo estimado: {misionActual.tiempoEstimado}
            </p>
            
            <div style={estilos.seccionProgreso}>
              <div style={estilos.filaProgreso}>
                <span style={estilos.etiquetaProgreso}>Progreso de la misión</span>
                <span style={estilos.valorProgreso}>35%</span>
              </div>
              <div style={estilos.barraProgreso}>
                <div style={{ ...estilos.llenadoProgreso, width: '35%' }} />
              </div>
            </div>

            <div style={estilos.indicadorVoz}>
              <span style={estilos.iconoVoz}>🎤</span>
              <span style={estilos.textoVoz}>Voz disponible hoy: {porcentajeVoz}%</span>
            </div>

            <button style={estilos.botonPrimario} onClick={() => setEstadoMision('completada')}>
              Continuar misión
            </button>
            {alIrASesion && (
              <button style={estilos.botonPrimarioAlt} onClick={alIrASesion}>
                Empezar sesión
              </button>
            )}
            <button style={estilos.botonSecundario} onClick={alIrASubirTarea}>
              Subir tarea
            </button>
            <button style={estilos.botonTerciario}>
              Sin tarea (reto rápido)
            </button>
          </div>
        );

      case 'completada':
        return (
          <div style={estilos.tarjetaPrincipal}>
            <div style={estilos.iconoGrande}>✅</div>
            <h2 style={estilos.tituloTarjeta}>¡Misión completada!</h2>
            <p style={estilos.textoSecundario}>
              Has terminado tu misión de hoy: {misionActual.tema}
            </p>
            
            <div style={estilos.seccionProgreso}>
              <div style={estilos.filaProgreso}>
                <span style={estilos.etiquetaProgreso}>Progreso de la misión</span>
                <span style={estilos.valorProgreso}>100%</span>
              </div>
              <div style={estilos.barraProgreso}>
                <div style={{ ...estilos.llenadoProgreso, width: '100%', backgroundColor: '#28A745' }} />
              </div>
            </div>

            <button style={{ ...estilos.botonPrimario, backgroundColor: '#28A745' }}>
              Ver resumen
            </button>
            {alIrASesion && (
              <button style={estilos.botonPrimarioAlt} onClick={alIrASesion}>
                Empezar sesión
              </button>
            )}
            <button style={estilos.botonSecundario} onClick={alIrASubirTarea}>
              Subir tarea
            </button>
            <button style={estilos.botonTerciario}>
              Sin tarea (reto rápido)
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <BaseLayout titulo="Misión">
      <div style={estilos.contenedor}>
        {renderizarContenidoPrincipal()}

        {/* Controles de simulación (solo para desarrollo) */}
        <div style={estilos.controlesSimulacion}>
          <p style={estilos.tituloControles}>Simular estados:</p>
          <div style={estilos.botonesSimulacion}>
            <button style={estilos.botonSimulacion} onClick={() => setEstadoMision('sin_mision')}>
              Sin misión
            </button>
            <button style={estilos.botonSimulacion} onClick={() => setEstadoMision('disponible')}>
              Disponible
            </button>
            <button style={estilos.botonSimulacion} onClick={() => setEstadoMision('en_progreso')}>
              En progreso
            </button>
            <button style={estilos.botonSimulacion} onClick={() => setEstadoMision('completada')}>
              Completada
            </button>
          </div>
        </div>
      </div>
    </BaseLayout>
  );
};

const estilos = {
  contenedor: {
    padding: '20px',
    maxWidth: '600px',
    margin: '0 auto',
  },
  tarjetaPrincipal: {
    backgroundColor: '#FFFFFF',
    borderRadius: '20px',
    padding: '24px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    border: '1px solid #E9ECEF',
  },
  encabezadoTarjeta: {
    marginBottom: '16px',
  },
  etiquetaMision: {
    display: 'inline-block',
    fontSize: '12px',
    fontWeight: '700' as const,
    backgroundColor: '#E7F1FF',
    color: '#007BFF',
    padding: '6px 12px',
    borderRadius: '8px',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.5px',
  },
  temaMision: {
    fontSize: '24px',
    fontWeight: '700' as const,
    color: '#212529',
    margin: '0 0 12px 0',
  },
  tiempoEstimado: {
    fontSize: '14px',
    color: '#6C757D',
    margin: '0 0 24px 0',
  },
  seccionProgreso: {
    marginBottom: '20px',
  },
  filaProgreso: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '8px',
  },
  etiquetaProgreso: {
    fontSize: '13px',
    fontWeight: '600' as const,
    color: '#495057',
  },
  valorProgreso: {
    fontSize: '13px',
    fontWeight: '700' as const,
    color: '#007BFF',
  },
  barraProgreso: {
    height: '8px',
    backgroundColor: '#F1F3F5',
    borderRadius: '4px',
    overflow: 'hidden' as const,
  },
  llenadoProgreso: {
    height: '100%',
    backgroundColor: '#007BFF',
    transition: 'width 0.3s ease',
  },
  indicadorVoz: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#F8F9FA',
    padding: '12px 16px',
    borderRadius: '12px',
    marginBottom: '24px',
  },
  iconoVoz: {
    fontSize: '20px',
  },
  textoVoz: {
    fontSize: '13px',
    fontWeight: '600' as const,
    color: '#495057',
  },
  botonPrimario: {
    width: '100%',
    backgroundColor: '#007BFF',
    color: '#FFFFFF',
    border: 'none',
    padding: '16px',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: '700' as const,
    cursor: 'pointer',
    marginBottom: '12px',
    transition: 'all 0.2s ease',
  },
  botonPrimarioAlt: {
    width: '100%',
    backgroundColor: '#17A2B8',
    color: '#FFFFFF',
    border: 'none',
    padding: '16px',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: '700' as const,
    cursor: 'pointer',
    marginBottom: '12px',
    transition: 'all 0.2s ease',
  },
  botonSecundario: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    color: '#007BFF',
    border: '2px solid #007BFF',
    padding: '14px',
    borderRadius: '12px',
    fontSize: '15px',
    fontWeight: '600' as const,
    cursor: 'pointer',
    marginBottom: '12px',
    transition: 'all 0.2s ease',
  },
  botonTerciario: {
    width: '100%',
    backgroundColor: 'transparent',
    color: '#6C757D',
    border: 'none',
    padding: '14px',
    borderRadius: '12px',
    fontSize: '14px',
    fontWeight: '600' as const,
    cursor: 'pointer',
    textDecoration: 'underline',
  },
  iconoGrande: {
    fontSize: '64px',
    textAlign: 'center' as const,
    marginBottom: '16px',
  },
  tituloTarjeta: {
    fontSize: '22px',
    fontWeight: '700' as const,
    color: '#212529',
    textAlign: 'center' as const,
    margin: '0 0 12px 0',
  },
  textoSecundario: {
    fontSize: '14px',
    color: '#6C757D',
    textAlign: 'center' as const,
    lineHeight: '1.5',
    marginBottom: '24px',
  },
  controlesSimulacion: {
    marginTop: '40px',
    padding: '20px',
    backgroundColor: '#F8F9FA',
    borderRadius: '12px',
    border: '1px solid #DEE2E6',
  },
  tituloControles: {
    fontSize: '12px',
    fontWeight: '700' as const,
    color: '#6C757D',
    textTransform: 'uppercase' as const,
    marginBottom: '12px',
  },
  botonesSimulacion: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '8px',
  },
  botonSimulacion: {
    padding: '8px 12px',
    fontSize: '12px',
    backgroundColor: '#FFFFFF',
    border: '1px solid #DEE2E6',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600' as const,
    color: '#495057',
  },
};

export default MisionScreen;