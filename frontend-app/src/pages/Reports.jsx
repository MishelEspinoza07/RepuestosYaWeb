import React, { useState } from 'react';

// Definición de colores para consistencia
const COLOR_PRIMARY = '#961A1A'; // Rojo Oscuro / Vino
const COLOR_ACCENT = '#cc0000';   // Rojo Brillante
const COLOR_CARD_BG = '#DDDDDD'; // Gris claro para las tarjetas de métricas

const Reports = () => {
  const [period, setPeriod] = useState('Semestre');
  
  // Datos simulados que cambian según el período
  const dataByPeriod = {
    Trimestre: {
      recentValue: 1,
      metrics: { totalClicks: 100, totalUsers: 100, newUsers: 100 },
      popularStores: [
        { n: 1, store: 'Tienda 1', likes: 100 },
        { n: 2, store: 'Tienda 2', likes: 25 },
        { n: 3, store: 'Tienda 3', likes: 18 },
        { n: 4, store: 'Tienda 4', likes: 10 },
        { n: 5, store: 'Tienda 5', likes: 8 },
      ],
    },
    Semestre: {
      recentValue: 2,
      metrics: { totalClicks: 200, totalUsers: 200, newUsers: 200 },
      popularStores: [
        { n: 1, store: 'Tienda 1', likes: 200 },
        { n: 2, store: 'Tienda 2', likes: 50 },
        { n: 3, store: 'Tienda 3', likes: 36 },
        { n: 4, store: 'Tienda 4', likes: 20 },
        { n: 5, store: 'Tienda 5', likes: 15 },
      ],
    },
  };

  const handlePeriodChange = (newPeriod) => {
    setPeriod(newPeriod);
  };

  const currentData = dataByPeriod[period];

  return (
    <div style={styles.reportsContainer}>
      <h1 style={styles.viewTitle}>Reportes</h1>
      
      {/* Top Bar con Selectores de Período */}
      <div style={styles.topBar}>
        <div style={styles.periodSelectors}>
          <button 
            style={{ 
              ...styles.periodButton, 
              ...(period === 'Trimestre' ? styles.activePeriodButton : {})
            }} 
            onClick={() => handlePeriodChange('Trimestre')}
          >
            Trimestre
          </button>
          <button 
            style={{ 
              ...styles.periodButton, 
              ...(period === 'Semestre' ? styles.activePeriodButton : {})
            }} 
            onClick={() => handlePeriodChange('Semestre')}
          >
            Semestre
          </button>
        </div>
      </div>
      
      {/* Sección "Ultimos 2" */}
      <div say style={styles.recentSection}>
        <span style={styles.recentLabel}>Ultimos</span>
        <span style={styles.recentValue}>{currentData.recentValue}</span>
      </div>

      {/* User Interaction Section */}
      <h3 style={styles.sectionTitle}>Interaccion de usuarios</h3>
      <div style={styles.cardsContainer}>
        <div style={styles.card}>
          <h4 style={styles.cardTitle}>Total Clicks</h4>
          <p style={styles.cardValue}>{currentData.metrics.totalClicks}</p>
        </div>
        <div style={styles.card}>
          <h4 style={styles.cardTitle}>Total Users</h4>
          <p style={styles.cardValue}>{currentData.metrics.totalUsers}</p>
        </div>
        <div style={styles.card}>
          <h4 style={styles.cardTitle}>New Users</h4>
          <p style={styles.cardValue}>{currentData.metrics.newUsers}</p>
        </div>
      </div>

      {/* Popular Stores Section */}
      <h3 style={styles.sectionTitle}>Tiendas Populares</h3>
      <div style={styles.tableContainer}>
        <div style={styles.tableColumn}>
          <div style={styles.tableHeaderRow}>
            <span style={styles.tableHeader}>N</span>
            <span style={styles.tableHeader}>Tienda</span>
            <span style={styles.tableHeader}>Likes</span>
          </div>
          {currentData.popularStores.slice(0, 5).map((item) => (
            <div key={item.n} style={styles.tableRow}>
              <span style={styles.tableCell}>{item.n}</span>
              <span style={styles.tableCell}>{item.store}</span>
              <span style={styles.tableCell}>{item.likes}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  reportsContainer: { padding: '0 10px' },
  viewTitle: { fontSize: '28px', color: '#333', marginBottom: '30px' },
  topBar: { display: 'flex', justifyContent: 'flex-start', alignItems: 'center', marginBottom: '30px' },
  periodSelectors: { display: 'flex', borderRadius: '8px', overflow: 'hidden', border: '1px solid #ddd', marginRight: 'auto' },
  periodButton: { padding: '8px 15px', border: 'none', backgroundColor: '#f9f9f9', cursor: 'pointer', fontSize: '15px', color: '#555', outline: 'none' },
  activePeriodButton: { backgroundColor: COLOR_PRIMARY, color: '#ffffff', fontWeight: 'bold' },
  recentSection: { display: 'flex', alignItems: 'center', marginBottom: '20px' },
  recentLabel: { fontSize: '18px', color: '#333', marginRight: '10px' },
  recentValue: {
    backgroundColor: COLOR_ACCENT,
    color: '#ffffff',
    borderRadius: '50%',
    width: '30px',
    height: '30px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontWeight: 'bold',
    fontSize: '16px',
  },
  sectionTitle: { fontSize: '22px', color: '#333', marginBottom: '20px' },
  cardsContainer: { display: 'flex', gap: '20px', marginBottom: '40px' },
  card: {
    backgroundColor: COLOR_CARD_BG,
    borderRadius: '10px',
    padding: '25px',
    width: '33%',
    minWidth: '200px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
    color: '#333',
  },
  cardTitle: { margin: 0, fontSize: '18px', marginBottom: '10px' },
  cardValue: { fontSize: '32px', fontWeight: 'bold', margin: '10px 0 0 0' },
  tableContainer: { display: 'flex', gap: '30px', flexWrap: 'wrap' },
  tableColumn: {
    backgroundColor: '#ffffff',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
    padding: '20px',
    minWidth: '350px',
    flex: 1,
  },
  tableHeaderRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '10px 0',
    borderBottom: '1px solid #eee',
    marginBottom: '10px',
    fontWeight: 'bold',
    color: '#555',
  },
  tableHeader: { flex: 1, textAlign: 'left' },
  tableRow: { display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f5f5f5', color: '#333' },
  tableCell: { flex: 1, textAlign: 'left' },
};

export default Reports;