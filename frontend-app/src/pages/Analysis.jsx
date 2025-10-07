import React, { useState } from 'react';

// Definición de colores para consistencia con AdminLayout
const COLOR_PRIMARY = '#961A1A'; // Rojo Oscuro / Vino
const COLOR_ACCENT = '#cc0000';   // Rojo Brillante
const COLOR_CARD_BG = '#FFFFFF'; // Fondo Blanco para tarjetas

const Analysis = () => {
  const [period, setPeriod] = useState('Semestre');
  const [showGoalPopup, setShowGoalPopup] = useState(false);
  const [newGoal, setNewGoal] = useState({ totalClicks: '', totalUsers: '', newUsers: '' });

  // Datos simulados que cambian según el período
  const [dataByPeriod, setDataByPeriod] = useState({
    Trimestre: {
      metrics: { totalClicks: 100, totalUsers: 100, newUsers: 100 },
      goals: { totalClicks: 500, totalUsers: 500, newUsers: 300 },
      popularStores: [
        { n: 1, store: 'Tienda 1', likes: 100 },
        { n: 2, store: 'Tienda 2', likes: 25 },
        { n: 3, store: 'Tienda 3', likes: 18 },
        { n: 4, store: 'Tienda 4', likes: 10 },
        { n: 5, store: 'Tienda 5', likes: 8 },
      ],
    },
    Semestre: {
      metrics: { totalClicks: 200, totalUsers: 200, newUsers: 200 },
      goals: { totalClicks: 750, totalUsers: 750, newUsers: 500 },
      popularStores: [
        { n: 1, store: 'Tienda 1', likes: 200 },
        { n: 2, store: 'Tienda 2', likes: 50 },
        { n: 3, store: 'Tienda 3', likes: 36 },
        { n: 4, store: 'Tienda 4', likes: 20 },
        { n: 5, store: 'Tienda 5', likes: 15 },
      ],
    },
  });

  const handlePeriodChange = (newPeriod) => {
    setPeriod(newPeriod);
  };

  const handleNewGoal = () => {
    setShowGoalPopup(true);
  };

  const handleGoalSubmit = () => {
    if (newGoal.totalClicks && newGoal.totalUsers && newGoal.newUsers) {
      setDataByPeriod({
        ...dataByPeriod,
        [period]: {
          ...dataByPeriod[period],
          goals: {
            totalClicks: parseInt(newGoal.totalClicks),
            totalUsers: parseInt(newGoal.totalUsers),
            newUsers: parseInt(newGoal.newUsers),
          },
        },
      });
      setShowGoalPopup(false);
      setNewGoal({ totalClicks: '', totalUsers: '', newUsers: '' });
      alert('Nueva meta establecida con éxito');
    } else {
      alert('Por favor, completa todos los campos');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewGoal({ ...newGoal, [name]: value });
  };

  const currentData = dataByPeriod[period];

  return (
    <div style={styles.reportsContainer}>
      <h1 style={styles.viewTitle}>Análisis</h1>
      {/* Top Bar */}
      <div style={styles.topBar}>
        <div style={styles.periodSelectors}>
          <button
            style={{
              ...styles.periodButton,
              ...(period === 'Trimestre' ? styles.activePeriodButton : {}),
            }}
            onClick={() => handlePeriodChange('Trimestre')}
          >
            Trimestre
          </button>
          <button
            style={{
              ...styles.periodButton,
              ...(period === 'Semestre' ? styles.activePeriodButton : {}),
            }}
            onClick={() => handlePeriodChange('Semestre')}
          >
            Semestre
          </button>
        </div>
        <button style={styles.newGoalButton} onClick={handleNewGoal}>
          Nueva Meta
        </button>
      </div>

      {/* User Interaction Section */}
      <h3 style={styles.sectionTitle}>Interaccion de Usuarios</h3>
      <div style={styles.cardsContainer}>
        <div style={styles.card}>
          <h4 style={styles.cardTitle}>Total Clicks</h4>
          <p style={styles.cardValue}>{currentData.metrics.totalClicks}</p>
          <div style={styles.cardGoal}>
            <span style={styles.cardLabel}>Meta</span>
            <span style={styles.cardGoalValue}>{currentData.goals.totalClicks}</span>
          </div>
          <div style={styles.cardGoal}>
            <span style={styles.cardLabel}>Pendiente</span>
            <span style={styles.cardGoalValue}>
              {currentData.goals.totalClicks - currentData.metrics.totalClicks}
            </span>
          </div>
        </div>
        <div style={styles.card}>
          <h4 style={styles.cardTitle}>Total Users</h4>
          <p style={styles.cardValue}>{currentData.metrics.totalUsers}</p>
          <div style={styles.cardGoal}>
            <span style={styles.cardLabel}>Meta</span>
            <span style={styles.cardGoalValue}>{currentData.goals.totalUsers}</span>
          </div>
          <div style={styles.cardGoal}>
            <span style={styles.cardLabel}>Pendiente</span>
            <span style={styles.cardGoalValue}>
              {currentData.goals.totalUsers - currentData.metrics.totalUsers}
            </span>
          </div>
        </div>
        <div style={styles.card}>
          <h4 style={styles.cardTitle}>New Users</h4>
          <p style={styles.cardValue}>{currentData.metrics.newUsers}</p>
          <div style={styles.cardGoal}>
            <span style={styles.cardLabel}>Meta</span>
            <span style={styles.cardGoalValue}>{currentData.goals.newUsers}</span>
          </div>
          <div style={styles.cardGoal}>
            <span style={styles.cardLabel}>Pendiente</span>
            <span style={styles.cardGoalValue}>
              {currentData.goals.newUsers - currentData.metrics.newUsers}
            </span>
          </div>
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
        <div style={styles.tableColumn}>
          <div style={styles.tableHeaderRow}>
            <span style={styles.tableHeader}>N</span>
            <span style={styles.tableHeader}>Tienda</span>
            <span style={styles.tableHeader}>Likes</span>
          </div>
          {currentData.popularStores.slice(5, 10).map((item) => (
            <div key={item.n} style={styles.tableRow}>
              <span style={styles.tableCell}>{item.n}</span>
              <span style={styles.tableCell}>{item.store}</span>
              <span style={styles.tableCell}>{item.likes}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Popup for New Goal */}
      {showGoalPopup && (
        <div style={styles.popupOverlay}>
          <div style={styles.popup}>
            <h3 style={styles.popupTitle}>Crear Nueva Meta</h3>
            <div style={styles.formGroup}>
              <label style={styles.formLabel}>Total Clicks</label>
              <input
                type="number"
                name="totalClicks"
                value={newGoal.totalClicks}
                onChange={handleInputChange}
                style={styles.formInput}
                placeholder="Ej. 1000"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.formLabel}>Total Users</label>
              <input
                type="number"
                name="totalUsers"
                value={newGoal.totalUsers}
                onChange={handleInputChange}
                style={styles.formInput}
                placeholder="Ej. 1000"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.formLabel}>New Users</label>
              <input
                type="number"
                name="newUsers"
                value={newGoal.newUsers}
                onChange={handleInputChange}
                style={styles.formInput}
                placeholder="Ej. 500"
              />
            </div>
            <div style={styles.popupButtons}>
              <button
                style={{ ...styles.popupButton, backgroundColor: '#ccc' }}
                onClick={() => setShowGoalPopup(false)}
              >
                Cancelar
              </button>
              <button
                style={{ ...styles.popupButton, backgroundColor: COLOR_ACCENT }}
                onClick={handleGoalSubmit}
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  reportsContainer: {
    padding: '0 10px',
  },
  viewTitle: {
    fontSize: '28px',
    color: '#333',
    marginBottom: '30px',
  },
  topBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
  },
  periodSelectors: {
    display: 'flex',
    borderRadius: '8px',
    overflow: 'hidden',
    border: '1px solid #ddd',
  },
  periodButton: {
    padding: '10px 20px',
    border: 'none',
    backgroundColor: '#f9f9f9',
    cursor: 'pointer',
    fontSize: '15px',
    color: '#555',
    outline: 'none',
  },
  activePeriodButton: {
    backgroundColor: COLOR_PRIMARY,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  newGoalButton: {
    backgroundColor: COLOR_ACCENT,
    color: '#ffffff',
    padding: '10px 20px',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '15px',
    fontWeight: 'bold',
    outline: 'none',
    boxShadow: '0 2px 4px rgba(150, 26, 26, 0.4)',
  },
  sectionTitle: {
    fontSize: '22px',
    color: '#333',
    marginBottom: '20px',
  },
  cardsContainer: {
    display: 'flex',
    gap: '20px',
    marginBottom: '40px',
  },
  card: {
    backgroundColor: COLOR_CARD_BG,
    borderRadius: '10px',
    padding: '25px',
    width: '33%',
    minWidth: '200px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
    color: '#333',
    border: '1px solid #eee',
  },
  cardTitle: {
    margin: 0,
    fontSize: '18px',
    marginBottom: '10px',
    color: COLOR_PRIMARY,
  },
  cardValue: {
    fontSize: '32px',
    fontWeight: 'bold',
    margin: '10px 0 20px 0',
    color: COLOR_ACCENT,
  },
  cardGoal: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '16px',
    marginBottom: '5px',
    borderTop: '1px dashed #eee',
    paddingTop: '5px',
    marginTop: '5px',
  },
  cardLabel: {
    opacity: 0.8,
  },
  cardGoalValue: {
    fontWeight: 'bold',
  },
  tableContainer: {
    display: 'flex',
    gap: '30px',
    flexWrap: 'wrap',
  },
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
    color: COLOR_PRIMARY,
  },
  tableHeader: {
    flex: 1,
    textAlign: 'left',
  },
  tableRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '8px 0',
    borderBottom: '1px solid #f5f5f5',
    color: '#333',
  },
  tableCell: {
    flex: 1,
    textAlign: 'left',
  },
  popupOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  popup: {
    backgroundColor: '#ffffff',
    borderRadius: '10px',
    padding: '20px',
    width: '400px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
  },
  popupTitle: {
    fontSize: '20px',
    color: COLOR_PRIMARY,
    marginBottom: '20px',
    textAlign: 'center',
  },
  formGroup: {
    marginBottom: '15px',
  },
  formLabel: {
    display: 'block',
    fontSize: '14px',
    color: '#333',
    marginBottom: '5px',
  },
  formInput: {
    width: '100%',
    padding: '8px',
    borderRadius: '5px',
    border: '1px solid #ddd',
    fontSize: '14px',
    outline: 'none',
  },
  popupButtons: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '10px',
    marginTop: '20px',
  },
  popupButton: {
    padding: '8px 15px',
    borderRadius: '5px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '14px',
    color: '#ffffff',
  },
};

export default Analysis;