import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="card">
      <h1 className="notfound-title">404</h1>
      <p>Ups... La página que buscas no existe o se fue a tomar un café.</p>
      <Link to="/" className="link">
        Volver al Inicio
      </Link>
    </div>
  );
};

export default NotFound;