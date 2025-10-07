import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'; // Importamos Navigate
import Signup from './pages/SignUp';
import Signin from './pages/SignIn';
import StoreManagement from './pages/StoreManagement';
// Asegúrate de que las rutas de importación coincidan con dónde guardaste los archivos
import AdminLayout from './pages/AdminLayout'; 
import Reports from './pages/Reports';
import Stores from './pages/Stores';
import Requests from './pages/Requests';
import Analysis from './pages/Analysis';

// Opcional: Si Dashboard es tu componente principal de Admin, puedes renombrarlo
// import Dashboard from './pages/Dashboard'; 

const App = () => {
  // 👇 Aquí puedes manejar el rol o datos del usuario
  const handleSave = (role) => {
    console.log(`Usuario registrado como: ${role}`);
    // Aquí podrías guardar el estado en localStorage o contexto global
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* ==================================== */}
        {/* RUTAS PÚBLICAS/USUARIO */}
        {/* ==================================== */}

        {/* 👉 Pantalla inicial de registro */}
        <Route path="/" element={<Signup onSave={handleSave} />} />

        {/* 👉 Pantalla de login */}
        <Route path="/login" element={<Signin />} />

        {/* 👉 Pantalla de Store Management (Si es diferente a la de Admin) */}
        <Route path="/store-management" element={<StoreManagement />} />

        {/* ==================================== */}
        {/* RUTAS DE ADMINISTRACIÓN (ANIDADAS) */}
        {/* ==================================== */}

        <Route path="/admin" element={<AdminLayout />}>
          {/* 🎯 Ruta por defecto: Redirige de /admin a /admin/reports (la vista principal) */}
          <Route index element={<Navigate to="reports" replace />} />
          
          {/* 📊 Análisis */}
          <Route path="analysis" element={<Analysis />} />

          {/* 🏪 Tiendas */}
          <Route path="stores" element={<Stores />} />

          {/* ✉️ Solicitudes */}
          <Route path="requests" element={<Requests />} />
          
          {/* 📄 Reportes (La pantalla principal que creaste) */}
          <Route path="reports" element={<Reports />} />
        </Route>

        {/* ==================================== */}
        {/* RUTA 404 */}
        {/* ==================================== */}
        <Route
          path="*"
          element={<div style={{ padding: '2rem' }}>⚠️ 404 - Página no encontrada</div>}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;