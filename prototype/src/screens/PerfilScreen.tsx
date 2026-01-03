import React from 'react';
import BaseLayout from '../components/BaseLayout';
import { memoriaAlumno } from '../servicios/RepositorioMemoriaAlumno';

const PerfilScreen: React.FC = () => {
  const perfil = memoriaAlumno.obtenerPerfil();

  // Función para restablecer datos de prueba
  const handleRestablecer = () => {
    const confirma = window.confirm("Esto borrará tu progreso en este dispositivo. ¿Deseas continuar?");
    if (confirma) {
      memoriaAlumno.restablecerDatosDePrueba();
      alert("Datos restablecidos. La aplicación se recargará para aplicar los cambios.");
      window.location.reload();
    }
  };

  return (
    <BaseLayout titulo="Mi Perfil">
      <div style={estilos.contenedor}>
        <div style={estilos.header}>
          <div style={estilos.avatar}>👤</div>
          <h2 style={estilos.nombre}>{perfil?.nombre || 'Estudiante'}</h2>
          <p style={estilos.email}>{perfil?.email || 'estudiante@ejemplo.com'}</p>
        </div>

        <div style={estilos.seccion}>
          <h3 style={estilos.seccionTitulo}>Ajustes de Cuenta</h3>
          <div style={estilos.opcion}>
            <span>Editar perfil</span>
            <span>〉</span>
          </div>
          <div style={estilos.opcion}>
            <span>Preferencias de aprendizaje</span>
            <span>〉</span>
          </div>
          <div style={estilos.opcion}>
            <span>Notificaciones</span>
            <span>〉</span>
          </div>
        </div>

        <div style={estilos.seccion}>
          <h3 style={estilos.seccionTitulo}>Herramientas de Desarrollador</h3>
          <button onClick={handleRestablecer} style={estilos.botonRestablecer}>
            Restablecer datos (solo pruebas)
          </button>
        </div>

        <button style={estilos.botonSalir}>Cerrar Sesión</button>
      </div>
    </BaseLayout>
  );
};

const estilos = {
  contenedor: { padding: '20px' },
  header: { textAlign: 'center' as const, marginBottom: '30px', padding: '20px', backgroundColor: 'white', borderRadius: '24px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' },
  avatar: { fontSize: '64px', marginBottom: '10px' },
  nombre: { fontSize: '20px', fontWeight: 'bold' as const, marginBottom: '4px' },
  email: { fontSize: '14px', color: '#6C757D' },
  seccion: { marginBottom: '25px' },
  seccionTitulo: { fontSize: '14px', fontWeight: 'bold' as const, color: '#ADB5BD', textTransform: 'uppercase' as const, letterSpacing: '1px', marginBottom: '12px', paddingLeft: '10px' },
  opcion: { display: 'flex', justifyContent: 'space-between', padding: '16px', backgroundColor: 'white', borderRadius: '16px', marginBottom: '8px', fontSize: '15px' },
  botonRestablecer: { width: '100%', padding: '16px', backgroundColor: '#FFF0F0', color: '#DC3545', border: '1px solid #FFDADA', borderRadius: '16px', fontWeight: 'bold' as const, fontSize: '14px', cursor: 'pointer', textAlign: 'center' as const },
  botonSalir: { width: '100%', padding: '16px', backgroundColor: '#F8F9FA', color: '#DC3545', border: 'none', borderRadius: '16px', fontWeight: 'bold' as const, fontSize: '15px', marginTop: '10px' }
};

export default PerfilScreen;