import React from 'react';
import BaseLayout from '../components/BaseLayout';

/**
 * Pantalla Entrenar - Placeholder para Bloque C1
 * Aquí el alumno podrá practicar ejercicios.
 */
const EntrenarScreen: React.FC = () => {
  return (
    <BaseLayout titulo="Entrenar">
      <div style={estilos.contenedor}>
        <div style={estilos.placeholder}>
          <span style={estilos.icono}>💪</span>
          <h2 style={estilos.titulo}>Zona de Entrenamiento</h2>
          <p style={estilos.descripcion}>
            Aquí podrás practicar ejercicios de matemáticas.
          </p>
        </div>
      </div>
    </BaseLayout>
  );
};

const estilos = {
  contenedor: {
    padding: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 'calc(100vh - 140px)',
  },
  placeholder: {
    textAlign: 'center' as const,
    maxWidth: '300px',
  },
  icono: {
    fontSize: '64px',
    display: 'block',
    marginBottom: '20px',
  },
  titulo: {
    fontSize: '20px',
    fontWeight: '700' as const,
    color: '#212529',
    marginBottom: '10px',
  },
  descripcion: {
    fontSize: '14px',
    color: '#6C757D',
    lineHeight: '1.5',
  },
};

export default EntrenarScreen;