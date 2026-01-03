import React, { useState, useEffect } from 'react';
import { getTutorFeedback, checkBackendHealth } from '../utils/tutorApi';

/**
 * Pantalla C4 - Motor de Sesión Activa
 * Implementa el bucle de ejercicios con IA para feedback pedagógico.
 */

interface Ejercicio {
  id: string;
  enunciado: string;
  respuestaEsperada: string;
  pista: string;
  tema: string;
}

interface Intento {
  ejercicioId: string;
  respuesta: string;
  correcto: boolean;
  ts: number;
}

interface C4SesionActivaScreenProps {
  alVolver: () => void;
}

const C4_SesionActivaScreen: React.FC<C4SesionActivaScreenProps> = ({ alVolver }) => {
  // Lista de ejercicios placeholder
  const ejercicios: Ejercicio[] = [
    {
      id: 'ej1',
      enunciado: '¿Cuánto es 2x + 3 = 11? Resuelve para x.',
      respuestaEsperada: '4',
      pista: 'Resta 3 de ambos lados primero, luego divide por 2.',
      tema: 'Ecuaciones lineales'
    },
    {
      id: 'ej2',
      enunciado: 'Si 5y - 7 = 18, ¿cuál es el valor de y?',
      respuestaEsperada: '5',
      pista: 'Suma 7 a ambos lados, luego divide por 5.',
      tema: 'Ecuaciones lineales'
    }
  ];

  const [indiceActual, setIndiceActual] = useState(0);
  const [respuestaUsuario, setRespuestaUsuario] = useState('');
  const [feedback, setFeedback] = useState<{ tipo: 'correcto' | 'incorrecto' | null; mensaje: string }>({ tipo: null, mensaje: '' });
  const [mostrarPista, setMostrarPista] = useState(false);
  const [intentos, setIntentos] = useState<Intento[]>([]);
  const [numeroIntento, setNumeroIntento] = useState(1);
  const [cargando, setCargando] = useState(false);
  const [backendDisponible, setBackendDisponible] = useState(true);
  const [nextAction, setNextAction] = useState<'retry' | 'hint' | 'next'>('retry');

  const ejercicioActual = ejercicios[indiceActual];
  const totalEjercicios = ejercicios.length;

  // Verificar disponibilidad del backend al montar
  useEffect(() => {
    checkBackendHealth().then(setBackendDisponible);
  }, []);

  const validarRespuestaLocal = (respuesta: string): boolean => {
    return respuesta.trim() === ejercicioActual.respuestaEsperada;
  };

  const manejarEnviar = async () => {
    const respuestaTrimmed = respuestaUsuario.trim();
    
    if (!respuestaTrimmed) {
      setFeedback({ tipo: 'incorrecto', mensaje: 'Por favor ingresa una respuesta.' });
      return;
    }

    setCargando(true);

    // Intentar usar IA si el backend está disponible
    if (backendDisponible) {
      try {
        const response = await getTutorFeedback({
          userId: 'demo-user',
          sessionId: `session-${Date.now()}`,
          exerciseId: ejercicioActual.id,
          grade: '1sec',
          topic: ejercicioActual.tema,
          studentAnswer: respuestaTrimmed,
          attemptNumber: numeroIntento,
          mode: 'text',
          exercisePrompt: ejercicioActual.enunciado,
          hintAllowed: numeroIntento > 1
        });

        // Usar feedback de la IA
        setFeedback({
          tipo: response.nextAction === 'next' ? 'correcto' : 'incorrecto',
          mensaje: response.assistantText
        });

        setNextAction(response.nextAction);

        // Mostrar pista si la IA sugiere hint
        if (response.nextAction === 'hint') {
          setMostrarPista(true);
        }

        // Registrar intento
        const nuevoIntento: Intento = {
          ejercicioId: ejercicioActual.id,
          respuesta: respuestaTrimmed,
          correcto: response.nextAction === 'next',
          ts: Date.now()
        };
        setIntentos([...intentos, nuevoIntento]);

        if (response.nextAction !== 'next') {
          setNumeroIntento(numeroIntento + 1);
        }

        console.log('✅ Feedback de IA recibido:', response.meta);

      } catch (error) {
        console.error('❌ Error al obtener feedback de IA, usando validación local:', error);
        setBackendDisponible(false);
        usarValidacionLocal(respuestaTrimmed);
      }
    } else {
      // Fallback a validación local
      usarValidacionLocal(respuestaTrimmed);
    }

    setCargando(false);
  };

  const usarValidacionLocal = (respuesta: string) => {
    const esCorrecto = validarRespuestaLocal(respuesta);

    // Registrar intento
    const nuevoIntento: Intento = {
      ejercicioId: ejercicioActual.id,
      respuesta: respuesta,
      correcto: esCorrecto,
      ts: Date.now()
    };
    setIntentos([...intentos, nuevoIntento]);

    if (esCorrecto) {
      setFeedback({ 
        tipo: 'correcto', 
        mensaje: '✅ ¡Excelente! Tu respuesta es correcta.' 
      });
      setNextAction('next');
      setMostrarPista(false);
    } else {
      setFeedback({ 
        tipo: 'incorrecto', 
        mensaje: '🧠 El error es útil para aprender. Intenta de nuevo.' 
      });
      setNextAction('retry');
      setMostrarPista(true);
      setNumeroIntento(numeroIntento + 1);
    }
  };

  const manejarSiguiente = () => {
    if (indiceActual < totalEjercicios - 1) {
      // Avanzar al siguiente ejercicio
      setIndiceActual(indiceActual + 1);
      setRespuestaUsuario('');
      setFeedback({ tipo: null, mensaje: '' });
      setMostrarPista(false);
      setNumeroIntento(1);
      setNextAction('retry');
    } else {
      // Terminar sesión
      console.log('Sesión completada. Intentos registrados:', intentos);
      alVolver();
    }
  };

  return (
    <div style={estilos.contenedor}>
      {/* Header */}
      <div style={estilos.header}>
        <button style={estilos.botonVolver} onClick={alVolver}>
          ← Volver
        </button>
        <div style={estilos.indicadorReto}>
          Reto {indiceActual + 1} de {totalEjercicios}
        </div>
        {!backendDisponible && (
          <div style={estilos.badgeOffline}>
            Modo offline
          </div>
        )}
      </div>

      {/* Contenido principal */}
      <div style={estilos.contenidoPrincipal}>
        <div style={estilos.tarjetaEjercicio}>
          <h2 style={estilos.tituloEjercicio}>Ejercicio {indiceActual + 1}</h2>
          <p style={estilos.enunciado}>{ejercicioActual.enunciado}</p>

          {/* Input de respuesta */}
          <div style={estilos.seccionRespuesta}>
            <label style={estilos.etiquetaInput}>Tu respuesta:</label>
            <input
              type="text"
              value={respuestaUsuario}
              onChange={(e) => setRespuestaUsuario(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && nextAction !== 'next' && !cargando) {
                  manejarEnviar();
                }
              }}
              style={estilos.inputRespuesta}
              placeholder="Escribe tu respuesta aquí"
              disabled={nextAction === 'next' || cargando}
            />
          </div>

          {/* Feedback */}
          {feedback.mensaje && (
            <div style={{
              ...estilos.feedback,
              backgroundColor: feedback.tipo === 'correcto' ? '#D4EDDA' : '#FFF3CD',
              color: feedback.tipo === 'correcto' ? '#155724' : '#856404',
              border: feedback.tipo === 'correcto' ? '1px solid #C3E6CB' : '1px solid #FFEAA7'
            }}>
              {feedback.mensaje}
            </div>
          )}

          {/* Pista (solo en modo offline) */}
          {mostrarPista && !backendDisponible && feedback.tipo === 'incorrecto' && (
            <div style={estilos.pista}>
              <strong>💡 Pista:</strong> {ejercicioActual.pista}
            </div>
          )}

          {/* Botones de acción */}
          <div style={estilos.seccionBotones}>
            {nextAction === 'next' ? (
              <button style={estilos.botonSiguiente} onClick={manejarSiguiente}>
                {indiceActual < totalEjercicios - 1 ? 'Siguiente →' : 'Terminar sesión'}
              </button>
            ) : (
              <button 
                style={{
                  ...estilos.botonEnviar,
                  opacity: cargando ? 0.6 : 1,
                  cursor: cargando ? 'not-allowed' : 'pointer'
                }} 
                onClick={manejarEnviar}
                disabled={cargando}
              >
                {cargando ? 'Pensando...' : 'Enviar'}
              </button>
            )}
          </div>
        </div>

        {/* Información de progreso */}
        <div style={estilos.infoProgreso}>
          <div style={estilos.barraProgreso}>
            <div style={{
              ...estilos.llenadoProgreso,
              width: `${((indiceActual + (nextAction === 'next' ? 1 : 0)) / totalEjercicios) * 100}%`
            }} />
          </div>
          <p style={estilos.textoProgreso}>
            {indiceActual + (nextAction === 'next' ? 1 : 0)} de {totalEjercicios} ejercicios completados
          </p>
          {backendDisponible && (
            <p style={estilos.textoIA}>
              🤖 Tutor IA activo
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

const estilos = {
  contenedor: {
    height: '100vh',
    backgroundColor: '#F8F9FA',
    display: 'flex',
    flexDirection: 'column' as const,
  },
  header: {
    backgroundColor: '#FFFFFF',
    padding: '16px 20px',
    borderBottom: '1px solid #E9ECEF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
  },
  botonVolver: {
    background: 'none',
    border: 'none',
    fontSize: '16px',
    fontWeight: '600' as const,
    color: '#007BFF',
    cursor: 'pointer',
    padding: '8px 12px',
    borderRadius: '8px',
    transition: 'background-color 0.2s',
  },
  indicadorReto: {
    fontSize: '14px',
    fontWeight: '700' as const,
    color: '#495057',
    backgroundColor: '#E7F1FF',
    padding: '6px 12px',
    borderRadius: '8px',
  },
  badgeOffline: {
    fontSize: '11px',
    fontWeight: '600' as const,
    color: '#856404',
    backgroundColor: '#FFF3CD',
    padding: '4px 8px',
    borderRadius: '6px',
  },
  contenidoPrincipal: {
    flex: 1,
    overflow: 'auto',
    padding: '20px',
    maxWidth: '600px',
    margin: '0 auto',
    width: '100%',
  },
  tarjetaEjercicio: {
    backgroundColor: '#FFFFFF',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    marginBottom: '20px',
  },
  tituloEjercicio: {
    fontSize: '20px',
    fontWeight: '700' as const,
    color: '#212529',
    marginBottom: '16px',
    margin: '0 0 16px 0',
  },
  enunciado: {
    fontSize: '16px',
    color: '#495057',
    lineHeight: '1.6',
    marginBottom: '24px',
    padding: '16px',
    backgroundColor: '#F8F9FA',
    borderRadius: '12px',
    border: '1px solid #E9ECEF',
  },
  seccionRespuesta: {
    marginBottom: '20px',
  },
  etiquetaInput: {
    display: 'block',
    fontSize: '14px',
    fontWeight: '600' as const,
    color: '#495057',
    marginBottom: '8px',
  },
  inputRespuesta: {
    width: '100%',
    padding: '12px 16px',
    fontSize: '16px',
    border: '2px solid #DEE2E6',
    borderRadius: '12px',
    outline: 'none',
    transition: 'border-color 0.2s',
    boxSizing: 'border-box' as const,
  },
  feedback: {
    padding: '12px 16px',
    borderRadius: '12px',
    marginBottom: '16px',
    fontSize: '14px',
    fontWeight: '600' as const,
    lineHeight: '1.5',
  },
  pista: {
    padding: '12px 16px',
    backgroundColor: '#E7F1FF',
    borderRadius: '12px',
    marginBottom: '16px',
    fontSize: '14px',
    color: '#495057',
    border: '1px solid #B8DAFF',
  },
  seccionBotones: {
    display: 'flex',
    gap: '12px',
  },
  botonEnviar: {
    flex: 1,
    backgroundColor: '#007BFF',
    color: '#FFFFFF',
    border: 'none',
    padding: '14px',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: '700' as const,
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  botonSiguiente: {
    flex: 1,
    backgroundColor: '#28A745',
    color: '#FFFFFF',
    border: 'none',
    padding: '14px',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: '700' as const,
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  infoProgreso: {
    backgroundColor: '#FFFFFF',
    borderRadius: '16px',
    padding: '20px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
  },
  barraProgreso: {
    height: '8px',
    backgroundColor: '#E9ECEF',
    borderRadius: '4px',
    overflow: 'hidden' as const,
    marginBottom: '12px',
  },
  llenadoProgreso: {
    height: '100%',
    backgroundColor: '#007BFF',
    transition: 'width 0.3s ease',
  },
  textoProgreso: {
    fontSize: '13px',
    fontWeight: '600' as const,
    color: '#6C757D',
    textAlign: 'center' as const,
    margin: '0 0 8px 0',
  },
  textoIA: {
    fontSize: '12px',
    fontWeight: '600' as const,
    color: '#28A745',
    textAlign: 'center' as const,
    margin: 0,
  },
};

export default C4_SesionActivaScreen;