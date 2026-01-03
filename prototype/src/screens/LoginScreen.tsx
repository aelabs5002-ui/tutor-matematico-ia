import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

interface Props {
  alIrARegistro: () => void;
}

/**
 * Pantalla de inicio de sesión con Email y Contraseña (con visibilidad conmutable).
 */
const LoginScreen: React.FC<Props> = ({ alIrARegistro }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const { iniciarSesion } = useApp();

  const manejarLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password.length >= 6) {
      iniciarSesion({
        id: 'usr_123',
        nombre: email.split('@')[0],
        correo: email,
        rol: 'Alumno'
      });
    } else {
      alert('Por favor, ingresa credenciales válidas (Contraseña mín. 6 caracteres)');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Matemáticas IA</h1>
        <p style={styles.subtitle}>Ingresa para continuar aprendiendo</p>
        
        <form onSubmit={manejarLogin}>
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
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={styles.inputPassword}
                required
              />
              <button 
                type="button" 
                onClick={() => setMostrarPassword(!mostrarPassword)}
                style={styles.eyeButton}
                aria-label="Alternar visibilidad de contraseña"
              >
                {mostrarPassword ? '👁️‍🗨️' : '👁️'}
              </button>
            </div>
          </div>

          <button type="submit" style={styles.button}>
            Iniciar sesión
          </button>
        </form>

        <div style={styles.footer}>
          ¿No tienes una cuenta? <span onClick={alIrARegistro} style={styles.link}>Crear cuenta</span>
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
    padding: '35px 25px',
    borderRadius: '20px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
    width: '100%',
    maxWidth: '400px',
    textAlign: 'center' as const,
  },
  title: {
    fontSize: '26px',
    color: '#212529',
    marginBottom: '8px',
    fontWeight: '800',
  },
  subtitle: {
    color: '#6C757D',
    marginBottom: '30px',
    fontSize: '14px',
  },
  inputGroup: {
    textAlign: 'left' as const,
    marginBottom: '20px',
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
    padding: '12px 15px',
    borderRadius: '10px',
    border: '1px solid #DEE2E6',
    fontSize: '15px',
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
    padding: '12px 45px 12px 15px',
    borderRadius: '10px',
    border: '1px solid #DEE2E6',
    fontSize: '15px',
    boxSizing: 'border-box' as const,
    outline: 'none',
  },
  eyeButton: {
    position: 'absolute' as const,
    right: '10px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '18px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '5px',
    color: '#6C757D',
  },
  button: {
    width: '100%',
    padding: '14px',
    backgroundColor: '#007BFF',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '16px',
    fontWeight: '700',
    cursor: 'pointer',
    marginTop: '10px',
  },
  footer: {
    marginTop: '25px',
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

export default LoginScreen;