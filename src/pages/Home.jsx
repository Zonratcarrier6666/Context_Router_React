import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isAuthenticated } = useAuth();

  // ✅ Redirigir al dashboard si ya está autenticado
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="card">
      <h1>Bienvenido a la App</h1>
      <p>Por favor, inicia sesión para ver el contenido exclusivo.</p>
      <Link to="/login" className="btn btn-primary">
        Iniciar Sesión
      </Link>
    </div>
  );
};

export default Home;