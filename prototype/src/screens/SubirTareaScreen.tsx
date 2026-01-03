import React, { useState } from 'react';
import BaseLayout from '../components/BaseLayout';

/**
 * Pantalla Subir Tarea - Bloque C3
 * Permite al alumno subir una foto o PDF de su tarea para análisis.
 */

type EstadoSubida = 'sin-archivo' | 'archivo-seleccionado' | 'cargando' | 'analizando' | 'error' | 'exito';

interface SubirTareaScreenProps {
  alVolver?: () => void;
}

const SubirTareaScreen: React.FC<SubirTareaScreenProps> = ({ alVolver }) => {
  const [estadoActual, setEstadoActual] = useState<EstadoSubida>('sin-archivo');
  const [archivoSeleccionado, setArchivoSeleccionado] = useState<string>('');
  const [simularError, setSimularError] = useState(false);

  const manejarTomarFoto = () => {
    setArchivoSeleccionado('Foto tomada');
    setEstadoActual('archivo-seleccionado');
  };

  const manejarSubirPDF = () => {
    setArchivoSeleccionado('tarea_matematicas.pdf');
    setEstadoActual('archivo-seleccionado');
  };

  const manejarAnalizarTarea = () => {
    setEstadoActual('cargando');
    
    setTimeout(() => {
      setEstadoActual('analizando');
      
      setTimeout(() => {
        if (simularError) {
          setEstadoActual('error');
        } else {
          setEstadoActual('exito');
        }
      }, 2000);
    }, 1500);
  };

  const manejarElegirTemaManual = () => {
    alert('Elegir tema manualmente (próximamente)');
  };

  const manejarIrASesion = () => {
    alert('Ir a sesión de tutoría (próximamente)');
  };

  const reiniciar = () => {
    setEstadoActual('sin-archivo');
    setArchivoSeleccionado('');
    setSimularError(false);
  };

  return (
    <BaseLayout titulo="Subir tarea">
      <div style={estilos.contenedor}>
        
        {/* BOTÓN VOLVER */}
        {alVolver && (
          <button style={estilos.botonVolver} onClick={alVolver}>
            ← Volver
          </button>
        )}
        
        {/* ENCABEZADO */}
        <div style={estilos.encabezado}>
          <h2 style={estilos.titulo}>Subir tarea</h2>
          <p style={estilos.subtitulo}>Toma una foto clara o sube un PDF</p>
        </div>

        {/* ESTADO: SIN ARCHIVO / ARCHIVO SELECCIONADO */}
        {(estadoActual === 'sin-archivo' || estadoActual === 'archivo-seleccionado') && (
          <>
            {/* OPCIONES DE CARGA */}
            <div style={estilos.seccionOpciones}>
              <button style={estilos.tarjetaOpcion} onClick={manejarTomarFoto}>
                <span style={estilos.iconoOpcion}>📷</span>
                <span style={estilos.textoOpcion}>Tomar foto</span>
              </button>
              
              <button style={estilos.tarjetaOpcion} onClick={manejarSubirPDF}>
                <span style={estilos.iconoOpcion}>📄</span>
                <span style={estilos.textoOpcion}>Subir PDF</span>
              </button>
            </div>

            {/* ARCHIVO SELECCIONADO */}
            {estadoActual === 'archivo-seleccionado' && (
              <div style={estilos.archivoSeleccionado}>
                <span style={estilos.iconoCheck}>✓</span>
                <div style={estilos.infoArchivo}>
                  <span style={estilos.etiquetaArchivo}>Archivo seleccionado:</span>
                  <span style={estilos.nombreArchivo}>{archivoSeleccionado}</span>
                </div>
              </div>
            )}

            {/* AYUDA / TIPS */}
            <div style={estilos.seccionAyuda}>
              <p style={estilos.tituloAyuda}>Tips para una buena foto:</p>
              <div style={estilos.listaTips}>
                <div style={estilos.itemTip}>
                  <span style={estilos.iconoTip}>💡</span>
                  <span style={estilos.textoTip}>Buena luz</span>
                </div>
                <div style={estilos.itemTip}>
                  <span style={estilos.iconoTip}>📐</span>
                  <span style={estilos.textoTip}>Hoja completa</span>
                </div>
                <div style={estilos.itemTip}>
                  <span style={estilos.iconoTip}>✍️</span>
                  <span style={estilos.textoTip}>Que se vea el enunciado</span>
                </div>
              </div>
            </div>

            {/* BOTÓN ANALIZAR */}
            <button 
              style={{
                ...estilos.botonPrincipal,
                opacity: estadoActual === 'sin-archivo' ? 0.5 : 1,
                cursor: estadoActual === 'sin-archivo' ? 'not-allowed' : 'pointer',
              }}
              onClick={manejarAnalizarTarea}
              disabled={estadoActual === 'sin-archivo'}
            >
              Analizar tarea
            </button>
          </>
        )}

        {/* ESTADO: CARGANDO */}
        {estadoActual === 'cargando' && (
          <div style={estilos.estadoCarga}>
            <div style={estilos.spinner} />
            <h3 style={estilos.tituloCarga}>Subiendo archivo...</h3>
            <p style={estilos.textoCarga}>Esto puede tomar unos segundos</p>
          </div>
        )}

        {/* ESTADO: ANALIZANDO */}
        {estadoActual === 'analizando' && (
          <div style={estilos.estadoCarga}>
            <div style={estilos.spinner} />
            <h3 style={estilos.tituloCarga}>Analizando tu tarea...</h3>
            <p style={estilos.textoCarga}>Estoy leyendo los ejercicios</p>
          </div>
        )}

        {/* ESTADO: ERROR */}
        {estadoActual === 'error' && (
          <div style={estilos.estadoError}>
            <span style={estilos.iconoError}>⚠️</span>
            <h3 style={estilos.tituloError}>No pude leer bien tu tarea</h3>
            <p style={estilos.textoError}>
              La imagen está borrosa o el texto no es claro.
            </p>
            
            <button style={estilos.botonAlternativo} onClick={manejarElegirTemaManual}>
              Elegir tema manualmente
            </button>
            
            <button style={estilos.botonSecundario} onClick={reiniciar}>
              Intentar de nuevo
            </button>
            
            <p style={estilos.textoAyudaError}>
              Si no pude leer bien tu tarea, elige el tema y seguimos.
            </p>
          </div>
        )}

        {/* ESTADO: ÉXITO */}
        {estadoActual === 'exito' && (
          <div style={estilos.estadoExito}>
            <span style={estilos.iconoExito}>✅</span>
            <h3 style={estilos.tituloExito}>¡Tarea lista!</h3>
            <p style={estilos.textoExito}>
              Identifiqué los ejercicios. Vamos a resolverlos juntos.
            </p>
            
            <div style={estilos.resumenTarea}>
              <div style={estilos.itemResumen}>
                <span style={estilos.etiquetaResumen}>Tema detectado:</span>
                <span style={estilos.valorResumen}>Ecuaciones lineales</span>
              </div>
              <div style={estilos.itemResumen}>
                <span style={estilos.etiquetaResumen}>Ejercicios:</span>
                <span style={estilos.valorResumen}>5 problemas</span>
              </div>
            </div>
            
            <button style={estilos.botonExito} onClick={manejarIrASesion}>
              Ir a sesión
            </button>
            
            <button style={estilos.botonSecundario} onClick={reiniciar}>
              Subir otra tarea
            </button>
          </div>
        )}

        {/* CONTROLES DE PRUEBA */}
        <div style={estilos.controlesPrueba}>
          <p style={estilos.tituloPrueba}>Controles de prueba:</p>
          <div style={estilos.grupoBotonesPrueba}>
            <button style={estilos.botonPrueba} onClick={reiniciar}>
              Reiniciar
            </button>
            <button style={estilos.botonPrueba} onClick={() => setSimularError(!simularError)}>
              {simularError ? '✓ Simular error' : 'Simular éxito'}
            </button>
          </div>
          <p style={estilos.estadoActualTexto}>Estado actual: {estadoActual}</p>
        </div>
      </div>
    </BaseLayout>
  );
};

const estilos = {
  contenedor: {
    padding: '20px',
    paddingBottom: '40px',
  },
  
  // Botón volver
  botonVolver: {
    backgroundColor: 'transparent',
    color: '#007BFF',
    border: 'none',
    padding: '12px 0',
    fontSize: '15px',
    fontWeight: '600' as const,
    cursor: 'pointer',
    marginBottom: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  
  // Encabezado
  encabezado: {
    marginBottom: '24px',
  },
  titulo: {
    fontSize: '24px',
    fontWeight: '800' as const,
    color: '#212529',
    marginBottom: '8px',
  },
  subtitulo: {
    fontSize: '14px',
    color: '#6C757D',
  },

  // Opciones de carga
  seccionOpciones: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
    marginBottom: '20px',
  },
  tarjetaOpcion: {
    backgroundColor: '#FFFFFF',
    border: '2px solid #E9ECEF',
    borderRadius: '16px',
    padding: '24px 16px',
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    gap: '12px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  iconoOpcion: {
    fontSize: '48px',
  },
  textoOpcion: {
    fontSize: '14px',
    fontWeight: '600' as const,
    color: '#495057',
  },

  // Archivo seleccionado
  archivoSeleccionado: {
    backgroundColor: '#D4EDDA',
    border: '1px solid #28A745',
    borderRadius: '12px',
    padding: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '20px',
  },
  iconoCheck: {
    fontSize: '24px',
    color: '#28A745',
  },
  infoArchivo: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '4px',
  },
  etiquetaArchivo: {
    fontSize: '11px',
    fontWeight: '600' as const,
    color: '#155724',
    textTransform: 'uppercase' as const,
  },
  nombreArchivo: {
    fontSize: '14px',
    fontWeight: '700' as const,
    color: '#155724',
  },

  // Ayuda / Tips
  seccionAyuda: {
    backgroundColor: '#F8F9FA',
    borderRadius: '12px',
    padding: '16px',
    marginBottom: '24px',
  },
  tituloAyuda: {
    fontSize: '13px',
    fontWeight: '700' as const,
    color: '#495057',
    marginBottom: '12px',
  },
  listaTips: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '10px',
  },
  itemTip: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  iconoTip: {
    fontSize: '18px',
  },
  textoTip: {
    fontSize: '13px',
    color: '#495057',
  },

  // Botones
  botonPrincipal: {
    width: '100%',
    backgroundColor: '#007BFF',
    color: '#FFFFFF',
    border: 'none',
    borderRadius: '16px',
    padding: '16px',
    fontSize: '16px',
    fontWeight: '700' as const,
    transition: 'all 0.2s ease',
    boxShadow: '0 4px 12px rgba(0,123,255,0.3)',
  },
  botonSecundario: {
    width: '100%',
    backgroundColor: 'transparent',
    color: '#6C757D',
    border: '1px solid #DEE2E6',
    borderRadius: '16px',
    padding: '14px',
    fontSize: '14px',
    fontWeight: '600' as const,
    cursor: 'pointer',
    marginTop: '12px',
  },
  botonAlternativo: {
    width: '100%',
    backgroundColor: '#FFC107',
    color: '#212529',
    border: 'none',
    borderRadius: '16px',
    padding: '16px',
    fontSize: '16px',
    fontWeight: '700' as const,
    cursor: 'pointer',
    marginBottom: '12px',
  },
  botonExito: {
    width: '100%',
    backgroundColor: '#28A745',
    color: '#FFFFFF',
    border: 'none',
    borderRadius: '16px',
    padding: '16px',
    fontSize: '16px',
    fontWeight: '700' as const,
    cursor: 'pointer',
    marginBottom: '12px',
    boxShadow: '0 4px 12px rgba(40,167,69,0.3)',
  },

  // Estados de carga
  estadoCarga: {
    textAlign: 'center' as const,
    padding: '60px 20px',
  },
  spinner: {
    width: '48px',
    height: '48px',
    border: '4px solid #E9ECEF',
    borderTop: '4px solid #007BFF',
    borderRadius: '50%',
    margin: '0 auto 24px',
    animation: 'spin 1s linear infinite',
  },
  tituloCarga: {
    fontSize: '20px',
    fontWeight: '700' as const,
    color: '#212529',
    marginBottom: '8px',
  },
  textoCarga: {
    fontSize: '14px',
    color: '#6C757D',
  },

  // Estado de error
  estadoError: {
    textAlign: 'center' as const,
    padding: '40px 20px',
  },
  iconoError: {
    fontSize: '64px',
    display: 'block',
    marginBottom: '20px',
  },
  tituloError: {
    fontSize: '20px',
    fontWeight: '700' as const,
    color: '#212529',
    marginBottom: '8px',
  },
  textoError: {
    fontSize: '14px',
    color: '#6C757D',
    marginBottom: '24px',
    lineHeight: '1.5',
  },
  textoAyudaError: {
    fontSize: '13px',
    color: '#856404',
    marginTop: '16px',
    lineHeight: '1.4',
  },

  // Estado de éxito
  estadoExito: {
    textAlign: 'center' as const,
    padding: '40px 20px',
  },
  iconoExito: {
    fontSize: '64px',
    display: 'block',
    marginBottom: '20px',
  },
  tituloExito: {
    fontSize: '20px',
    fontWeight: '700' as const,
    color: '#212529',
    marginBottom: '8px',
  },
  textoExito: {
    fontSize: '14px',
    color: '#6C757D',
    marginBottom: '24px',
    lineHeight: '1.5',
  },
  resumenTarea: {
    backgroundColor: '#F8F9FA',
    borderRadius: '12px',
    padding: '16px',
    marginBottom: '24px',
    textAlign: 'left' as const,
  },
  itemResumen: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '8px 0',
    borderBottom: '1px solid #E9ECEF',
  },
  etiquetaResumen: {
    fontSize: '13px',
    color: '#6C757D',
  },
  valorResumen: {
    fontSize: '13px',
    fontWeight: '700' as const,
    color: '#212529',
  },

  // Controles de prueba
  controlesPrueba: {
    marginTop: '40px',
    padding: '16px',
    backgroundColor: '#FFF3CD',
    borderRadius: '12px',
    border: '1px solid #FFC107',
  },
  tituloPrueba: {
    fontSize: '12px',
    fontWeight: '700' as const,
    color: '#856404',
    marginBottom: '10px',
  },
  grupoBotonesPrueba: {
    display: 'flex',
    gap: '8px',
    marginBottom: '10px',
  },
  botonPrueba: {
    backgroundColor: '#FFFFFF',
    color: '#856404',
    border: '1px solid #FFC107',
    borderRadius: '8px',
    padding: '8px 12px',
    fontSize: '11px',
    fontWeight: '600' as const,
    cursor: 'pointer',
  },
  estadoActualTexto: {
    fontSize: '11px',
    color: '#856404',
    margin: 0,
  },
};

export default SubirTareaScreen;