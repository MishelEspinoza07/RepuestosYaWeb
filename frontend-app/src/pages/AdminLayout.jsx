import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Función para obtener la vista activa basada en la URL (ej: /admin/reports -> 'reports')
  const getActiveView = () => {
    const parts = location.pathname.split('/');
    // Retorna el último segmento, o 'reports' si solo es '/admin'
    return parts[parts.length - 1] || 'reports'; 
  };
  const currentView = getActiveView();

  // Función de Logout
  const handleLogout = () => {
    // 1. Aquí iría la lógica real para limpiar el token/sesión (localStorage, contexto, etc.)
    console.log("Cerrando sesión y redirigiendo a /login");
    // 2. Redirigir al usuario a la pantalla de Signin
    navigate('/login'); 
  };

  const SidebarItem = ({ icon, label, viewName }) => (
    <li
      style={{
        ...styles.navItem,
        ...(currentView === viewName ? styles.activeNavItem : {}),
      }}
      // Navegación con React Router Dom
      onClick={() => navigate(viewName)} 
    >
      {/* Círculo rojo 'A' solo para la vista activa de 'reports' */}
      {viewName === 'reports' && currentView === 'reports' ? (
        <div style={styles.activeIconCircle}>A</div>
      ) : (
        <span style={styles.icon}>{icon}</span>
      )}
      {label}
    </li>
  );

  return (
    <div style={styles.container}>
      {/* Sidebar: Usamos flex para separar la navegación y el botón de logout */}
      <div style={styles.sidebar}>
        
        {/* Contenedor Superior: Logo y Nav */}
        <div style={styles.sidebarTop}>
          <div style={styles.adminHeader}>
            <h2 style={styles.adminTitle}>Admin</h2>
            <div style={styles.logo}>
              {/* Simulación del logo */}
              <span style={{color: '#fff', fontWeight: 'bold'}}>96</span>
            </div>
          </div>
          <ul style={styles.sidebarNav}>
            <SidebarItem icon="📊" label="Análisis" viewName="analysis" />
            <SidebarItem icon="🏪" label="Tiendas" viewName="stores" />
            <SidebarItem icon="✉️" label="Solicitudes" viewName="requests" />
            <SidebarItem icon="📄" label="Reportes" viewName="reports" />
          </ul>
        </div>

        {/* --- Botón de Logout (Parte Inferior) --- */}
        <button 
          onClick={handleLogout}
          style={styles.logoutButton}
          title="Cerrar sesión"
        >
          Cerrar Sesión
        </button>
      </div>

      {/* Contenido Principal */}
      <div style={styles.mainContent}>
        <Outlet /> 
      </div>
    </div>
  );
};

// Estilos ACTUALIZADOS
const COLOR_PRIMARY = '#961A1A'; // Rojo Oscuro / Vino
const COLOR_ACCENT = '#cc0000';   // Rojo Brillante
const COLOR_BACKGROUND = '#F0F3F4'; 
const COLOR_SIDEBAR_BG = '#FFFFFF'; 

const styles = {
  container: {
    display: 'flex',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: COLOR_BACKGROUND, 
    minHeight: '100vh',
    width: '100%',
  },
  sidebar: {
    width: '250px',
    backgroundColor: COLOR_SIDEBAR_BG,
    padding: '20px',
    boxShadow: '2px 0 5px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between', // Clave: Empuja el logout hacia abajo
    minHeight: '100vh',
  },
  sidebarTop: { // Nuevo contenedor para agrupar el logo y el nav
    flexGrow: 1,
  },
  adminHeader: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '30px',
    width: '100%',
    justifyContent: 'space-between',
  },
  adminTitle: {
    margin: 0,
    fontSize: '24px',
    color: '#333',
  },
  logo: {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    backgroundColor: COLOR_PRIMARY,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontWeight: 'bold',
    fontSize: '14px',
  },
  sidebarNav: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    width: '100%',
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 15px',
    cursor: 'pointer',
    color: '#555',
    fontSize: '16px',
    borderRadius: '8px',
    marginBottom: '5px',
    transition: 'background-color 0.2s',
  },
  activeNavItem: {
    backgroundColor: '#fff5f5',
    color: COLOR_PRIMARY,
    fontWeight: 'bold',
  },
  icon: {
    marginRight: '10px',
    fontSize: '20px',
  },
  activeIconCircle: {
    backgroundColor: COLOR_ACCENT,
    color: '#ffffff',
    width: '30px',
    height: '30px',
    borderRadius: '50%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: '10px',
    fontSize: '16px',
    fontWeight: 'bold',
  },
  mainContent: {
    flexGrow: 1,
    padding: '30px',
    overflowY: 'auto',
    backgroundColor: '#ffffff',
    margin: '20px',
    borderRadius: '8px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
  },
  logoutButton: {
    backgroundColor: COLOR_ACCENT,
    color: '#ffffff',
    padding: '10px 15px',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold',
    // margin-top se remueve porque 'space-between' ya lo separa
    width: '100%',
    transition: 'background-color 0.2s',
  },
};

export default AdminLayout;