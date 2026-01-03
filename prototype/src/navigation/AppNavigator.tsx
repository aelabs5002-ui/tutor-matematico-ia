import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import MisionScreen from '../screens/MisionScreen';
import EntrenarScreen from '../screens/EntrenarScreen';
import ProgresoScreen from '../screens/ProgresoScreen';
import PerfilScreen from '../screens/PerfilScreen';
import SubirTareaScreen from '../screens/SubirTareaScreen';
import C4_SesionActivaScreen from '../screens/C4_SesionActivaScreen';

/**
 * Navegador principal de la aplicación (Bloque C1).
 * Implementa Bottom Tab Bar con 4 pestañas: Misión, Entrenar, Progreso, Perfil.
 */
const AppNavigator: React.FC = () => {
  const { sesion } = useApp();
  const [rutaActual, setRutaActual] = useState('Misión');
  const [vistaAuth, setVistaAuth] = useState<'Login' | 'Registro'>('Login');
  const [mostrarSubirTarea, setMostrarSubirTarea] = useState(false);
  const [mostrarC4Sesion, setMostrarC4Sesion] = useState(false);

  // Flujo de Autenticación
  if (!sesion.estaAutenticado) {
    return vistaAuth === 'Login' 
      ? <LoginScreen alIrARegistro={() => setVistaAuth('Registro')} /> 
      : <RegisterScreen alIrALogin={() => setVistaAuth('Login')} />;
  }

  // Función para navegar a SubirTarea
  const irASubirTarea = () => {
    setMostrarSubirTarea(true);
  };

  // Función para volver desde SubirTarea
  const volverDesdeSubirTarea = () => {
    setMostrarSubirTarea(false);
  };

  // Función para navegar a C4 Sesión Activa
  const irASesion = () => {
    setMostrarC4Sesion(true);
  };

  // Función para volver desde C4 Sesión Activa
  const volverDesdeC4Sesion = () => {
    setMostrarC4Sesion(false);
  };

  // Renderizado de pantallas según pestaña activa
  const renderizarPantalla = () => {
    // Prioridad: C4 Sesión > SubirTarea > Tabs normales
    if (mostrarC4Sesion) {
      return <C4_SesionActivaScreen alVolver={volverDesdeC4Sesion} />;
    }
    
    if (mostrarSubirTarea) {
      return <SubirTareaScreen alVolver={volverDesdeSubirTarea} />;
    }
    
    switch (rutaActual) {
      case 'Misión': return <MisionScreen alIrASubirTarea={irASubirTarea} alIrASesion={irASesion} />;
      case 'Entrenar': return <EntrenarScreen />;
      case 'Progreso': return <ProgresoScreen />;
      case 'Perfil': return <PerfilScreen />;
      default: return <MisionScreen alIrASubirTarea={irASubirTarea} alIrASesion={irASesion} />;
    }
  };

  // Configuración de pestañas (orden obligatorio)
  const pestanas = [
    { id: 'Misión', etiqueta: 'Misión', icono: '🎯' },
    { id: 'Entrenar', etiqueta: 'Entrenar', icono: '💪' },
    { id: 'Progreso', etiqueta: 'Progreso', icono: '📊' },
    { id: 'Perfil', etiqueta: 'Perfil', icono: '👤' }
  ];

  return (
    <div style={estilos.contenedor}>
      <div style={estilos.areaPantalla}>
        {renderizarPantalla()}
      </div>
      
      {/* Bottom Tab Bar */}
      <nav style={estilos.barraNavegacion}>
        {pestanas.map((pestana) => (
          <button 
            key={pestana.id} 
            onClick={() => {
              setRutaActual(pestana.id);
              setMostrarSubirTarea(false);
              setMostrarC4Sesion(false);
            }}
            style={{
              ...estilos.botonPestana,
              borderTop: rutaActual === pestana.id && !mostrarSubirTarea && !mostrarC4Sesion ? '3px solid #007BFF' : '3px solid transparent',
              color: rutaActual === pestana.id && !mostrarSubirTarea && !mostrarC4Sesion ? '#007BFF' : '#ADB5BD',
            }}
          >
            <span style={estilos.iconoPestana}>{pestana.icono}</span>
            <span style={estilos.textoPestana}>{pestana.etiqueta}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

const estilos = {
  contenedor: {
    height: '100vh',
    display: 'flex',
    flexDirection: 'column' as const,
    backgroundColor: '#F8F9FA',
  },
  areaPantalla: {
    flex: 1,
    overflow: 'auto',
  },
  barraNavegacion: {
    height: '70px',
    backgroundColor: '#FFFFFF',
    borderTop: '1px solid #E9ECEF',
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 'env(safe-area-inset-bottom)',
    boxShadow: '0 -2px 10px rgba(0,0,0,0.05)',
  },
  botonPestana: {
    flex: 1,
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    height: '100%',
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s ease',
    gap: '4px',
  },
  iconoPestana: {
    fontSize: '24px',
  },
  textoPestana: {
    fontSize: '11px',
    fontWeight: '600' as const,
  },
};

export default AppNavigator;