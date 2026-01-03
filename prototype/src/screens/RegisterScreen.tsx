import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

interface Props {
  alIrALogin: () => void;
}

/**
 * Pantalla de registro con campos de visibilidad de contraseña.
 */
const RegisterScreen: React.FC<Props> = ({ alIrALogin }) => {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [mostrarConfirmar, setMostrarConfirmar] = useState(false);
  const { iniciarSesion } = useApp();

  const manejarRegistro = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmar) {
      alert('Las contraseñas no coinciden');
      return;
    }
    
    iniciarSesion({
      id: `usr_${Date.now()}`,
      nombre: nombre || email.split('@')[0],
      correo: email,
      rol: 'Alumno'
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Crear Cuenta</h1>
        <p style={styles.subtitle}>Regístrate para empezar tus clases</p>
        
        <form onSubmit={manejarRegistro}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Nombre (opcional)</label>
            <input 
              type="text" 
              placeholder="Tu nombre completo" 
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Correo Electrónico</label>
            <input 
              type="email" 
              placeholder="ejemplo@correo.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Contraseña</label>
            <div style={styles.passwordWrapper}>
              <input 
                type={mostrarPassword ? "text" : "password"} 
                placeholder="Mínimo 6 caracteres" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={styles.inputPassword}
                required
                minLength={6}
              />
              <button 
                type="button" 
                onClick={() => setMostrarPassword(!mostrarPassword)}
                style={styles.eyeButton}
              >
                {mostrarPassword ? '👁️‍🗨️' : '👁️'}
              </button>
            </div>
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Confirmar Contraseña</label>
            <div style={styles.passwordWrapper}>
              <input 
                type={mostrarConfirmar ? "text" : "password"} 
                placeholder="Repite tu contraseña" 
                value={confirmar}
                onChange={(e) => setConfirmar(e.target.value)}
                style={styles.inputPassword}
                required
              />
              <button 
                type="button" 
                onClick={() => setMostrarConfirmar(!mostrarConfirmar)}
                style={styles.eyeButton}
              >
                {mostrarConfirmar ? '👁️‍🗨️' : '👁️'}
              </button>
            </div>
          </div>

          <button type="submit" style={styles.button}>
            Registrarme
          </button>
        </form>

        <div style={styles.footer}>
          ¿Ya tienes cuenta? <span onClick={alIrALogin} style={styles.link}>Inicia sesión</span>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8F9FA',
    padding: '20px',
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: '30px 25px',
    borderRadius: '20px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
    width: '100%',
    maxWidth: '400px',
    textAlign: 'center' as const,
  },
  title: {
    fontSize: '24px',
    color: '#212529',
    marginBottom: '8px',
    fontWeight: '800',
  },
  subtitle: {
    color: '#6C757D',
    marginBottom: '25px',
    fontSize: '14px',
  },
  inputGroup: {
    textAlign: 'left' as const,
    marginBottom: '15px',
  },
  label: {
    display: 'block',
    marginBottom: '6px',
    fontSize: '13px',
    fontWeight: '600',
    color: '#495057',
  },
  input: {
    width: '100%',
    padding: '11px 14px',
    borderRadius: '10px',
    border: '1px solid #DEE2E6',
    fontSize: '14px',
    boxSizing: 'border-box' as const,
    outline: 'none',
  },
  passwordWrapper: {
    position: 'relative' as const,
    display: 'flex',
    alignItems: 'center',
  },
  inputPassword: {
    width: '100%',
    padding: '11px 45px 11px 14px',
    borderRadius: '10px',
    border: '1px solid #DEE2E6',
    fontSize: '14px',
    boxSizing: 'border-box' as const,
    outline: 'none',
  },
  eyeButton: {
    position: 'absolute' as const,
    right: '10px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '5px',
    color: '#6C757D',
  },
  button: {
    width: '100%',
    padding: '14px',
    backgroundColor: '#28A745',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '16px',
    fontWeight: '700',
    cursor: 'pointer',
    marginTop: '15px',
  },
  footer: {
    marginTop: '20px',
    fontSize: '13px',
    color: '#6C757D',
  },
  link: {
    color: '#007BFF',
    fontWeight: '700',
    cursor: 'pointer',
    textDecoration: 'underline',
  }
};

export default RegisterScreen;