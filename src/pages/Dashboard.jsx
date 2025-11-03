import React from 'react';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css'; // Crearemos este CSS después
import { useNavigate, useLocation } from 'react-router-dom';
const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="dashboard-container">
      {/* Navbar */}
      <nav className="dashboard-navbar">
        <div className="navbar-brand">
          <h2>Mi App</h2>
        </div>
        <div className="navbar-user">
          <span>Hola, <strong>{user?.login || 'Usuario'}</strong></span>
          <button 
            onClick={logout}
            className="btn btn-outline"
          >
            Cerrar Sesión
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="dashboard-content">
        {/* Sidebar */}
        <aside className="dashboard-sidebar">
          <div className="sidebar-section">
            <h3>Menú Principal</h3>
            <ul className="sidebar-menu">
              <li className="active">📊 Dashboard</li>
              <li 
  className={location.pathname === '/statistics' ? 'active' : ''}
  onClick={() => navigate('/statistics')}
  style={{cursor: 'pointer'}}
>
  📈 Estadísticas
</li>
            </ul>
          </div>

          <div className="sidebar-section">
            <h3>Herramientas</h3>
            <ul className="sidebar-menu">
              <li>🔧 Configuración</li>
              <li>🛠️ Utilidades</li>
              <li>📋 Reportes</li>
            </ul>
          </div>
        </aside>

        {/* Main Panel */}
        <main className="dashboard-main">
          {/* Welcome Card */}
          <div className="welcome-card">
            <h1>¡Bienvenido de vuelta, {user?.login || 'Usuario'}! 👋</h1>
            <p>Aquí tienes un resumen de tu actividad reciente</p>
          </div>

          {/* Stats Grid */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">📈</div>
              <div className="stat-info">
                <h3>245</h3>
                <p>Visitas Hoy</p>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon">💰</div>
              <div className="stat-info">
                <h3>$12,456</h3>
                <p>Ingresos</p>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <div className="stat-info">
                <h3>1,234</h3>
                <p>Usuarios Activos</p>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon">✅</div>
              <div className="stat-info">
                <h3>89%</h3>
                <p>Eficiencia</p>
              </div>
            </div>
          </div>

          {/* User Info Section */}
          <div className="user-info-card">
            <h2>👤 Información del Usuario</h2>
            <div className="user-details">
              <div className="detail-item">
                <label>Usuario:</label>
                <span>{user?.login || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <label>Email:</label>
                <span>{user?.email || 'email@ejemplo.com'}</span>
              </div>
              <div className="detail-item">
                <label>Rol:</label>
                <span>{user?.role || 'Usuario Estándar'}</span>
              </div>
              <div className="detail-item">
                <label>Último acceso:</label>
                <span>{new Date().toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="activity-card">
            <h2>📋 Actividad Reciente</h2>
            <div className="activity-list">
              <div className="activity-item">
                <div className="activity-icon">✅</div>
                <div className="activity-content">
                  <p>Sesión iniciada correctamente</p>
                  <small>Hace unos momentos</small>
                </div>
              </div>
              
              <div className="activity-item">
                <div className="activity-icon">📊</div>
                <div className="activity-content">
                  <p>Reporte mensual generado</p>
                  <small>Hace 2 horas</small>
                </div>
              </div>
              
              <div className="activity-item">
                <div className="activity-icon">👥</div>
                <div className="activity-content">
                  <p>Nuevo usuario registrado</p>
                  <small>Hoy a las 10:30 AM</small>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="actions-card">
            <h2>🚀 Acciones Rápidas</h2>
            <div className="actions-grid">
              <button className="action-btn">
                <span className="action-icon">➕</span>
                <span>Nuevo Proyecto</span>
              </button>
              
              <button className="action-btn">
                <span className="action-icon">📤</span>
                <span>Exportar Datos</span>
              </button>
              
              <button className="action-btn">
                <span className="action-icon">🔔</span>
                <span>Notificaciones</span>
              </button>
              
              <button className="action-btn">
                <span className="action-icon">🔄</span>
                <span>Actualizar</span>
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;