import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

const Statistics = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Datos de ejemplo para las estadísticas
  const statsData = {
    monthly: {
      visits: 12458,
      growth: 12.5,
      users: 3456,
      revenue: 45230,
      conversions: 23.4
    },
    weekly: {
      visits: 2845,
      growth: 8.2,
      users: 892,
      revenue: 12345,
      conversions: 18.7
    },
    charts: {
      traffic: [65, 59, 80, 81, 56, 55, 40, 70, 85, 90, 75, 95],
      revenue: [28000, 32000, 41000, 38000, 52000, 45000, 48000, 55000, 52000, 58000, 62000, 75000],
      users: [1200, 1500, 1800, 2200, 2500, 2800, 3100, 2900, 3300, 3600, 3900, 4200]
    }
  };

  const topPages = [
    { name: 'Página Principal', visits: 8452, growth: 15.2 },
    { name: 'Dashboard', visits: 6231, growth: 8.7 },
    { name: 'Perfil', visits: 4215, growth: 22.1 },
    { name: 'Configuración', visits: 3158, growth: -3.4 },
    { name: 'Ayuda', visits: 2847, growth: 12.8 }
  ];

  const trafficSources = [
    { source: 'Búsqueda Orgánica', percentage: 45, visits: 12458 },
    { source: 'Redes Sociales', percentage: 28, visits: 7750 },
    { source: 'Email Marketing', percentage: 15, visits: 4150 },
    { source: 'Directo', percentage: 8, visits: 2215 },
    { source: 'Referidos', percentage: 4, visits: 1105 }
  ];

  return (
    <div className="dashboard-container">
      {/* Navbar - Igual al Dashboard */}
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
        {/* Sidebar - Igual al Dashboard */}
        <aside className="dashboard-sidebar">
          <div className="sidebar-section">
            <h3>Menú Principal</h3>
            <ul className="sidebar-menu">
              <li 
                className={location.pathname === '/dashboard' ? 'active' : ''}
                onClick={() => navigate('/dashboard')}
                style={{cursor: 'pointer'}}
              >
                📊 Dashboard
              </li>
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

        {/* Main Panel - Contenido de Estadísticas */}
        <main className="dashboard-main">
          <div className="statistics-page">
            {/* Header */}
            <div className="page-header">
              <h1>📈 Estadísticas Detalladas</h1>
              <p>Análisis completo del rendimiento y métricas de tu aplicación</p>
            </div>

            {/* Resumen Rápido */}
            <div className="stats-overview">
              <div className="stat-card large">
                <div className="stat-header">
                  <h3>📊 Resumen Mensual</h3>
                  <span className="period-badge">Noviembre 2024</span>
                </div>
                <div className="stat-grid-mini">
                  <div className="stat-mini">
                    <div className="stat-value">{statsData.monthly.visits.toLocaleString()}</div>
                    <div className="stat-label">Visitas</div>
                    <div className="stat-growth positive">+{statsData.monthly.growth}%</div>
                  </div>
                  <div className="stat-mini">
                    <div className="stat-value">{statsData.monthly.users.toLocaleString()}</div>
                    <div className="stat-label">Usuarios</div>
                    <div className="stat-growth positive">+8.3%</div>
                  </div>
                  <div className="stat-mini">
                    <div className="stat-value">${statsData.monthly.revenue.toLocaleString()}</div>
                    <div className="stat-label">Ingresos</div>
                    <div className="stat-growth positive">+15.7%</div>
                  </div>
                  <div className="stat-mini">
                    <div className="stat-value">{statsData.monthly.conversions}%</div>
                    <div className="stat-label">Conversión</div>
                    <div className="stat-growth positive">+2.1%</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Grid Principal de Métricas */}
            <div className="metrics-grid">
              {/* Tráfico Mensual */}
              <div className="metric-card">
                <div className="metric-header">
                  <h4>👥 Tráfico Mensual</h4>
                  <span className="metric-trend positive">+12.5%</span>
                </div>
                <div className="metric-value">{statsData.monthly.visits.toLocaleString()}</div>
                <div className="metric-chart">
                  {statsData.charts.traffic.map((value, index) => (
                    <div 
                      key={index}
                      className="chart-bar"
                      style={{ height: `${value}%` }}
                      title={`Día ${index + 1}: ${value} visitas`}
                    ></div>
                  ))}
                </div>
              </div>

              {/* Ingresos */}
              <div className="metric-card">
                <div className="metric-header">
                  <h4>💰 Ingresos</h4>
                  <span className="metric-trend positive">+15.7%</span>
                </div>
                <div className="metric-value">${statsData.monthly.revenue.toLocaleString()}</div>
                <div className="metric-chart">
                  {statsData.charts.revenue.map((value, index) => (
                    <div 
                      key={index}
                      className="chart-bar revenue"
                      style={{ height: `${(value / 80000) * 100}%` }}
                      title={`Mes ${index + 1}: $${value.toLocaleString()}`}
                    ></div>
                  ))}
                </div>
              </div>

              {/* Usuarios Activos */}
              <div className="metric-card">
                <div className="metric-header">
                  <h4>🚀 Usuarios Activos</h4>
                  <span className="metric-trend positive">+8.3%</span>
                </div>
                <div className="metric-value">{statsData.monthly.users.toLocaleString()}</div>
                <div className="metric-chart">
                  {statsData.charts.users.map((value, index) => (
                    <div 
                      key={index}
                      className="chart-bar users"
                      style={{ height: `${(value / 5000) * 100}%` }}
                      title={`Mes ${index + 1}: ${value.toLocaleString()} usuarios`}
                    ></div>
                  ))}
                </div>
              </div>

              {/* Tasa de Conversión */}
              <div className="metric-card">
                <div className="metric-header">
                  <h4>🎯 Tasa de Conversión</h4>
                  <span className="metric-trend positive">+2.1%</span>
                </div>
                <div className="metric-value">{statsData.monthly.conversions}%</div>
                <div className="conversion-chart">
                  <div className="conversion-circle">
                    <div className="conversion-value">{statsData.monthly.conversions}%</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sección Inferior - Tablas */}
            <div className="tables-grid">
              {/* Páginas Más Visitadas */}
              <div className="table-card">
                <h3>🌐 Páginas Más Visitadas</h3>
                <div className="table-container">
                  <table className="stats-table">
                    <thead>
                      <tr>
                        <th>Página</th>
                        <th>Visitas</th>
                        <th>Crecimiento</th>
                      </tr>
                    </thead>
                    <tbody>
                      {topPages.map((page, index) => (
                        <tr key={index}>
                          <td className="page-name">{page.name}</td>
                          <td className="page-visits">{page.visits.toLocaleString()}</td>
                          <td className={`page-growth ${page.growth >= 0 ? 'positive' : 'negative'}`}>
                            {page.growth >= 0 ? '+' : ''}{page.growth}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Fuentes de Tráfico */}
              <div className="table-card">
                <h3>🔍 Fuentes de Tráfico</h3>
                <div className="traffic-sources">
                  {trafficSources.map((source, index) => (
                    <div key={index} className="traffic-source">
                      <div className="source-info">
                        <span className="source-name">{source.source}</span>
                        <span className="source-percentage">{source.percentage}%</span>
                      </div>
                      <div className="source-bar">
                        <div 
                          className="source-progress"
                          style={{ width: `${source.percentage}%` }}
                        ></div>
                      </div>
                      <div className="source-visits">{source.visits.toLocaleString()} visitas</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Resumen Semanal */}
            <div className="weekly-summary">
              <h3>📅 Resumen Semanal</h3>
              <div className="weekly-stats">
                <div className="weekly-stat">
                  <div className="weekly-value">{statsData.weekly.visits.toLocaleString()}</div>
                  <div className="weekly-label">Visitas Esta Semana</div>
                </div>
                <div className="weekly-stat">
                  <div className="weekly-value">{statsData.weekly.users.toLocaleString()}</div>
                  <div className="weekly-label">Nuevos Usuarios</div>
                </div>
                <div className="weekly-stat">
                  <div className="weekly-value">${statsData.weekly.revenue.toLocaleString()}</div>
                  <div className="weekly-label">Ingresos Semanales</div>
                </div>
                <div className="weekly-stat">
                  <div className="weekly-value">{statsData.weekly.conversions}%</div>
                  <div className="weekly-label">Tasa de Conversión</div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Statistics;