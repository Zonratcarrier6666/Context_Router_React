import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

const Login = () => {
  const [loginField, setLoginField] = useState(''); 
  const [password, setPassword] = useState('');
  const [error, setError] = useState(''); // <- Agregar estado para errores
  const [loading, setLoading] = useState(false); // <- Agregar estado para loading
  
  const { login, isAuthenticated } = useAuth(); 

  const handleSubmit = async (e) => { // <- Hacer la función async
    e.preventDefault();
    setError(''); // <- Limpiar errores anteriores
    setLoading(true); // <- Activar loading
    
    // Preparamos el cuerpo de la petición
    const credentials = {
      login: loginField,
      password: password
    };
    
    console.log('Enviando credenciales a la API:', credentials);
    
    try {
      // ✅ LLAMAR A LA FUNCIÓN LOGIN DEL CONTEXTO
      const result = await login(credentials);
      
      if (!result.success) {
        setError(result.error || 'Error en el login');
      }
      // Si es success, el contexto ya maneja la redirección
      
    } catch (error) {
      setError('Error de conexión');
    } finally {
      setLoading(false); // <- Desactivar loading
    }
  };

  // Si ya está logueado, que lo mande al dashboard
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="card">
      <h1>Iniciar Sesión</h1>
      <p>Bienvenido de vuelta. Ingresa tus credenciales.</p>
      
      {/* ✅ Mostrar error si existe */}
      {error && (
        <div style={{ color: 'red', marginBottom: '15px' }}>
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="form-container">
        
        <div className="form-group">
          <label htmlFor="login">Usuario (Login)</label>
          <input
            id="login"
            type="text"
            className="form-input"
            value={loginField}
            onChange={(e) => setLoginField(e.target.value)}
            placeholder="Ej: AngelPuga"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            type="password"
            className="form-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
        </div>
        
        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={loading} // <- Deshabilitar botón durante loading
        >
          {loading ? 'Iniciando sesión...' : 'Entrar'}
        </button>
      </form>

      {/* ✅ Datos de ejemplo para probar */}
      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '5px' }}>
        <p><strong>Credenciales de prueba:</strong></p>
        <p>Usuario: AngelPuga</p>
        <p>Contraseña: 123456</p>
      </div>
    </div>
  );
};

export default Login;