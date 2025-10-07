import React, { useState } from 'react';

// Colores
const COLOR_PRIMARY = '#961A1A';
const COLOR_ACCENT = '#cc0000';
const COLOR_SUCCESS = '#32CD32';

// Datos iniciales
const initialStores = [
  { id: 'T2A', name: 'Tienda 2A', ranking: 5, visits: 1000, status: 'active' },
  { id: 'TB7', name: 'Tienda B7', ranking: 4, visits: 900, status: 'active' },
  { id: 'TC3', name: 'Tienda C3', ranking: 3, visits: 800, status: 'active' },
  { id: 'TD0', name: 'Tienda D0', ranking: 2, visits: 700, status: 'deleted' },
  { id: 'TE9', name: 'Tienda E9', ranking: 1, visits: 600, status: 'active' },
];

const Stores = () => {
  const [stores, setStores] = useState(initialStores);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingStoreId, setEditingStoreId] = useState(null);
  const [editingStoreName, setEditingStoreName] = useState('');

  // Filtrado
  const getFilteredStores = (statusFilter) =>
    stores.filter(
      (store) =>
        store.status === statusFilter &&
        store.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const activeStores = getFilteredStores('active');
  const deletedStores = getFilteredStores('deleted');

  // Eliminar
  const handleDelete = (id) => {
    setStores(
      stores.map((store) => (store.id === id ? { ...store, status: 'deleted' } : store))
    );
    setEditingStoreId(null);
  };

  // Editar
  const startEdit = (store) => {
    setEditingStoreId(store.id);
    setEditingStoreName(store.name);
  };

  const saveEdit = (id) => {
    if (!editingStoreName.trim()) return;
    setStores(
      stores.map((store) =>
        store.id === id ? { ...store, name: editingStoreName } : store
      )
    );
    setEditingStoreId(null);
  };

  const cancelEdit = () => setEditingStoreId(null);

  // Restaurar
  const handleRestore = (id) => {
    setStores(
      stores.map((store) => (store.id === id ? { ...store, status: 'active' } : store))
    );
  };

  // Render fila
  const renderStoreRow = (store) => {
    const isEditing = editingStoreId === store.id;
    return (
      <div key={store.id} style={styles.tableRow}>
        <span style={{ ...styles.tableCell, flex: 0.2 }}>
          <div
            style={{
              ...styles.circle,
              backgroundColor: store.status === 'deleted' ? '#ddd' : COLOR_PRIMARY,
            }}
          ></div>
        </span>

        <span style={{ ...styles.tableCell, flex: 2 }}>
          {isEditing ? (
            <input
              style={styles.editInput}
              value={editingStoreName}
              onChange={(e) => setEditingStoreName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') saveEdit(store.id);
                if (e.key === 'Escape') cancelEdit();
              }}
              autoFocus
            />
          ) : (
            <>
              {store.name}
              {store.status === 'deleted' && (
                <span style={styles.deletedTag}>(Eliminada)</span>
              )}
            </>
          )}
        </span>

        <span style={{ ...styles.tableCell, flex: 1 }}>{store.ranking}</span>
        <span style={{ ...styles.tableCell, flex: 1 }}>{store.visits}</span>

        <span style={{ ...styles.tableCell, flex: 1.5, textAlign: 'right' }}>
          {store.status === 'active' ? (
            isEditing ? (
              <>
                <span
                  style={{ ...styles.actionIcon, color: COLOR_SUCCESS }}
                  onClick={() => saveEdit(store.id)}
                  title="Guardar"
                >
                  💾
                </span>
                <span
                  style={{ ...styles.actionIcon, color: '#999' }}
                  onClick={cancelEdit}
                  title="Cancelar"
                >
                  ✖️
                </span>
              </>
            ) : (
              <>
                <span
                  style={styles.actionIcon}
                  onClick={() => handleDelete(store.id)}
                  title="Eliminar"
                >
                  🗑️
                </span>
                <span
                  style={styles.actionIcon}
                  onClick={() => startEdit(store)}
                  title="Editar"
                >
                  ✏️
                </span>
                <span style={{ ...styles.actionIcon, color: '#999' }} title="Opciones">
                  ⋮
                </span>
              </>
            )
          ) : (
            <span
              style={{ ...styles.actionIcon, color: COLOR_PRIMARY }}
              onClick={() => handleRestore(store.id)}
              title="Restaurar"
            >
              🔄
            </span>
          )}
        </span>
      </div>
    );
  };

  return (
    <div style={styles.contentWrapper}>
      <h1 style={styles.viewTitle}>Tiendas</h1>
      <div style={styles.contentCard}>
        <div style={styles.searchBar}>
          <span style={styles.searchIcon}>🔍</span>
          <input
            type="text"
            placeholder="Buscar por nombre..."
            style={styles.searchInput}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <h3 style={styles.tableTitle}>Tiendas Activas</h3>
        <div style={styles.tableWrapper}>
          <div style={styles.tableHeaderRow}>
            <span style={{ ...styles.tableHeader, flex: 0.2 }}></span>
            <span style={{ ...styles.tableHeader, flex: 2 }}>Tienda</span>
            <span style={{ ...styles.tableHeader, flex: 1 }}>Ranking</span>
            <span style={{ ...styles.tableHeader, flex: 1 }}>Visitas</span>
            <span style={{ ...styles.tableHeader, flex: 1.5, textAlign: 'right' }}>
              Acciones
            </span>
          </div>
          {activeStores.length > 0
            ? activeStores.map(renderStoreRow)
            : (
              <div style={styles.noResults}>
                No se encontraron tiendas activas que coincidan con la búsqueda.
              </div>
            )}
        </div>

        {deletedStores.length > 0 && (
          <>
            <h3 style={styles.tableTitle}>
              Tiendas Eliminadas ({deletedStores.length})
            </h3>
            <div style={styles.tableWrapper}>
              {deletedStores.map(renderStoreRow)}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// Estilos
const styles = {
  contentWrapper: { padding: '0 10px' },
  viewTitle: { fontSize: '28px', color: '#333', marginBottom: '30px' },
  tableTitle: { fontSize: '18px', color: '#555', marginBottom: '10px', marginTop: '20px' },
  contentCard: {
    backgroundColor: '#F5F5F5',
    borderRadius: '10px',
    padding: '20px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
  },
  searchBar: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: '5px',
    padding: '5px 10px',
    width: '300px',
    marginBottom: '20px',
    border: '1px solid #ddd',
  },
  searchIcon: { marginRight: '10px', color: '#999' },
  searchInput: { border: 'none', outline: 'none', fontSize: '16px', flexGrow: 1 },
  tableWrapper: {
    backgroundColor: '#fff',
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
  circle: {
    width: '15px',
    height: '15px',
    borderRadius: '50%',
    margin: '0 auto',
  },
  actionIcon: {
    marginLeft: '15px',
    cursor: 'pointer',
    color: COLOR_PRIMARY,
    fontSize: '16px',
    transition: 'color 0.2s',
  },
  deletedTag: {
    marginLeft: '10px',
    color: COLOR_PRIMARY,
    fontSize: '12px',
    backgroundColor: '#ffe6e6',
    padding: '2px 5px',
    borderRadius: '4px',
  },
  editInput: {
    border: `1px solid ${COLOR_PRIMARY}`,
    borderRadius: '4px',
    padding: '4px 8px',
    fontSize: '15px',
    width: '80%',
  },
  noResults: {
    textAlign: 'center',
    padding: '20px',
    color: '#999',
  },
};

export default Stores;
