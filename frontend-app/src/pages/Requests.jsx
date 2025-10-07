import React, { useState } from 'react';

const COLOR_PRIMARY = '#961A1A'; // Rojo Oscuro / Vino
const COLOR_ACCENT = '#cc0000';   // Rojo Brillante

const Requests = () => {
  const [requests, setRequests] = useState([
    { id: 1, store: 'Tienda 2A', email: 'hola@hola.com', orders: 4, rank: 504, ruta: 2, visit: 'Martes 4' },
    { id: 2, store: 'Tienda B7', email: 'mail@mail.com', orders: 1, rank: 345, ruta: 1, visit: 'Jueves 8' },
    { id: 3, store: 'Tienda C3', email: 'user@app.com', orders: 7, rank: 294, ruta: 3, visit: 'Lunes 1' },
    { id: 4, store: 'Tienda D0', email: 'data@data.com', orders: 2, rank: 681, ruta: 4, visit: 'Viernes 9' },
    { id: 1, store: 'Tienda 2A', email: 'hola@hola.com', orders: 4, rank: 504, ruta: 2, visit: 'Martes 4' },
    { id: 2, store: 'Tienda B7', email: 'mail@mail.com', orders: 1, rank: 345, ruta: 1, visit: 'Jueves 8' },
    { id: 3, store: 'Tienda C3', email: 'user@app.com', orders: 7, rank: 294, ruta: 3, visit: 'Lunes 1' },
    { id: 4, store: 'Tienda D0', email: 'data@data.com', orders: 2, rank: 681, ruta: 4, visit: 'Viernes 9' },
  ]);

  const handleAccept = (id, store) => {
    alert(`Solicitud de ${store} aceptada`);
    // In a real app, you might want to call an API here
    setRequests(requests.filter(request => request.id !== id));
  };

  const handleReject = (id, store) => {
    alert(`Solicitud de ${store} rechazada`);
    // In a real app, you might want to call an API here
    setRequests(requests.filter(request => request.id !== id));
  };

  return (
    <div style={styles.contentWrapper}>
      <h1 style={styles.viewTitle}>Solicitudes</h1>
      <div style={styles.contentCard}>
        <div style={styles.searchBar}>
          <span style={styles.searchIcon}>🔍</span>
          <input type="text" placeholder="Search" style={styles.searchInput} />
        </div>
        <div style={styles.tableWrapper}>
          <div style={styles.tableHeaderRow}>
            <span style={{ ...styles.tableHeader, flex: 2 }}>Tienda (Id)</span>
            <span style={{ ...styles.tableHeader, flex: 1.5 }}>Email/Teléfono</span>
            <span style={{ ...styles.tableHeader, flex: 1 }}>Pedidos</span>
            <span style={{ ...styles.tableHeader, flex: 1 }}>Ranking</span>
            <span style={{ ...styles.tableHeader, flex: 1 }}>N° de Ruta</span>
            <span style={{ ...styles.tableHeader, flex: 1 }}>Día de Visita</span>
            <span style={{ ...styles.tableHeader, flex: 2, textAlign: 'right' }}>Acciones</span>
          </div>
          {requests.map((item) => (
            <div key={item.id} style={styles.tableRow}>
              <span style={{ ...styles.tableCell, flex: 2 }}>{item.store}</span>
              <span style={{ ...styles.tableCell, flex: 1.5 }}>{item.email}</span>
              <span style={{ ...styles.tableCell, flex: 1 }}>{item.orders}</span>
              <span style={{ ...styles.tableCell, flex: 1 }}>{item.rank}</span>
              <span style={{ ...styles.tableCell, flex: 1 }}>{item.ruta}</span>
              <span style={{ ...styles.tableCell, flex: 1 }}>{item.visit}</span>
              <span style={{ ...styles.tableCell, flex: 2, textAlign: 'right' }}>
                <span 
                  style={styles.actionIcon} 
                  onClick={() => handleReject(item.id, item.store)}
                  title="Rechazar solicitud"
                >
                  🗑️
                </span>
                <span 
                  style={{...styles.actionIcon, color: COLOR_ACCENT}} 
                  onClick={() => handleAccept(item.id, item.store)}
                  title="Aceptar solicitud"
                >
                  ✓
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  contentWrapper: { padding: '0 10px' },
  viewTitle: { fontSize: '28px', color: '#333', marginBottom: '30px' },
  contentCard: {
    backgroundColor: '#F5F5F5',
    borderRadius: '10px',
    padding: '20px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
  },
  searchBar: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: '5px',
    padding: '5px 10px',
    width: '300px',
    marginBottom: '20px',
    border: '1px solid #ddd',
  },
  searchIcon: { marginRight: '10px', color: '#999' },
  searchInput: { border: 'none', outline: 'none', fontSize: '16px', flexGrow: 1 },
  tableWrapper: {
    backgroundColor: '#ffffff',
    borderRadius: '5px',
    border: '1px solid #eee',
  },
  tableHeaderRow: {
    display: 'flex',
    padding: '15px 10px',
    borderBottom: '1px solid #eee',
    fontWeight: 'bold',
    color: '#555',
  },
  tableHeader: { textAlign: 'left' },
  tableRow: {
    display: 'flex',
    padding: '15px 10px',
    borderBottom: '1px solid #f5f5f5',
    color: '#333',
    alignItems: 'center',
  },
  tableCell: { textAlign: 'left', fontSize: '15px' },
  actionIcon: {
    marginLeft: '15px',
    cursor: 'pointer',
    color: COLOR_PRIMARY,
    fontSize: '16px',
  },
};

export default Requests;