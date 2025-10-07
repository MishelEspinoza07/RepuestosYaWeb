import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const StoreManagement = () => {
  const [favorites, setFavorites] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState('product');
  const [products, setProducts] = useState([
    { id: 1, name: 'Indoor Succulent Plants', sold: 46, category: 'Plant', stock: 'Out of Stock', price: '$125.00' },
    { id: 2, name: 'Cartoon Press Pen', sold: 22, category: 'Gadget', stock: 'In Stock', price: '$5.00' },
    { id: 3, name: 'Tripod Camera Stand', sold: 33, category: 'Electronic', stock: 'Coming Soon', price: '$125.00' },
    { id: 4, name: 'Smart Watch for Man', sold: 25, category: 'Electronic', stock: 'Out of Stock', price: '$125.00' },
    { id: 5, name: 'Stylish Headphone', sold: 12, category: 'Gadget', stock: 'In Stock', price: '$52.00' },
  ]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', category: '', stock: '', price: '' });
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({ id: 0, name: '', sold: 0, category: '', stock: 'In Stock', price: '' });
  const navigate = useNavigate();

  // Functions
  const toggleFavorite = (id) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setEditForm({ name: product.name, category: product.category, stock: product.stock, price: product.price });
  };

  const handleSaveEdit = (id) => {
    setProducts(products.map((p) => (p.id === id ? { ...p, ...editForm } : p)));
    setEditingId(null);
  };

  const handleDelete = (id) => {
    setProducts(products.filter((p) => p.id !== id));
    setFavorites(favorites.filter((f) => f !== id));
  };

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.category || !newProduct.price) {
      alert('Please fill in all required fields (Product, Category, Price).');
      return;
    }
    const newId = Math.max(...products.map((p) => p.id)) + 1;
    setProducts([...products, { ...newProduct, id: newId }]);
    setNewProduct({ id: 0, name: '', sold: 0, category: '', stock: 'In Stock', price: '' });
    setIsPopupOpen(false);
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Inline Styles
  const styles = {
    container: {
      padding: '2rem',
      backgroundColor: '#E5EFF5',
      borderRadius: '12px',
      fontFamily: 'Arial, sans-serif',
      maxWidth: '1200px',
      margin: '0 auto',
    },
    title: {
      color: '#47667B',
      fontSize: '1.8rem',
      fontWeight: 'bold',
      marginBottom: '1rem',
      textAlign: 'center',
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '1rem',
      flexWrap: 'wrap',
      gap: '1rem',
    },
    searchInput: {
      padding: '0.6rem',
      borderRadius: '6px',
      border: '1px solid #ccc',
      fontSize: '0.9rem',
      width: '220px',
    },
    select: {
      padding: '0.6rem',
      borderRadius: '6px',
      border: '1px solid #ccc',
      fontSize: '0.9rem',
    },
    button: {
      padding: '0.6rem 1.2rem',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      fontSize: '0.9rem',
      transition: 'background-color 0.3s ease',
    },
    addButton: {
      backgroundColor: '#7E1C13',
      color: 'white',
      ':hover': { backgroundColor: '#9A0C1A' },
    },
    logoutButton: {
      backgroundColor: '#47667B',
      color: 'white',
      ':hover': { backgroundColor: '#5A6268' },
    },
    saveButton: {
      backgroundColor: '#2E7D32',
      color: 'white',
      ':hover': { backgroundColor: '#388E3C' },
    },
    cancelButton: {
      backgroundColor: '#6C757D',
      color: 'white',
      ':hover': { backgroundColor: '#5A6268' },
    },
    editButton: {
      backgroundColor: '#7E1C13',
      color: 'white',
      ':hover': { backgroundColor: '#9A0C1A' },
    },
    deleteButton: {
      backgroundColor: '#47667B',
      color: 'white',
      ':hover': { backgroundColor: '#5A6268' },
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      backgroundColor: '#fff',
      borderRadius: '8px',
      overflow: 'hidden',
    },
    th: {
      padding: '0.9rem',
      backgroundColor: '#47667B',
      color: 'white',
      textAlign: 'left',
      fontSize: '0.9rem',
    },
    td: {
      padding: '0.8rem',
      borderBottom: '1px solid #ddd',
      fontSize: '0.9rem',
    },
    stockTd: (stock) => ({
      padding: '0.8rem',
      borderBottom: '1px solid #ddd',
      fontSize: '0.9rem',
      color: stock === 'Out of Stock' ? '#7E1C13' : stock === 'Coming Soon' ? '#FF9800' : '#2E7D32',
      fontWeight: 'bold',
    }),
    input: {
      padding: '0.6rem',
      border: '1px solid #ccc',
      borderRadius: '6px',
      fontSize: '0.9rem',
      width: '100%',
      boxSizing: 'border-box',
    },
    popup: {
      position: 'fixed',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      backgroundColor: '#fff',
      padding: '2rem',
      borderRadius: '10px',
      boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
      zIndex: 1000,
      width: '100%',
      maxWidth: '400px',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
    },
    overlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      zIndex: 999,
    },
    popupTitle: {
      color: '#47667B',
      fontSize: '1.2rem',
      textAlign: 'center',
      marginBottom: '0.5rem',
    },
    label: {
      color: '#6D747C',
      fontSize: '0.9rem',
      fontWeight: 500,
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Store Management</h2>
      <div style={styles.header}>
        <input
          style={styles.searchInput}
          type="text"
          placeholder="Search anything..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <select
            style={styles.select}
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
          >
            <option value="product">Product</option>
            <option value="sold">Sold</option>
            <option value="category">Category</option>
            <option value="stock">Stock</option>
            <option value="price">Price</option>
          </select>
          <button
            style={{ ...styles.button, ...styles.addButton }}
            onClick={() => setIsPopupOpen(true)}
          >
            + New Product
          </button>
          <button
            style={{ ...styles.button, ...styles.logoutButton }}
            onClick={() => navigate('/')}
          >
            Logout
          </button>
        </div>
      </div>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Product</th>
            <th style={styles.th}>Sold</th>
            <th style={styles.th}>Category</th>
            <th style={styles.th}>Stock</th>
            <th style={styles.th}>Price</th>
            <th style={styles.th}>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.map((p) => (
            <tr
              key={p.id}
              style={{ backgroundColor: favorites.includes(p.id) ? '#fce4ec' : 'transparent' }}
            >
              <td style={styles.td}>
                <input
                  type="checkbox"
                  checked={favorites.includes(p.id)}
                  onChange={() => toggleFavorite(p.id)}
                  aria-label={`Favorite ${p.name}`}
                />
                {editingId === p.id ? (
                  <input
                    style={styles.input}
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    aria-label="Edit product name"
                  />
                ) : (
                  p.name
                )}
              </td>
              <td style={styles.td}>{p.sold}</td>
              <td style={styles.td}>
                {editingId === p.id ? (
                  <input
                    style={styles.input}
                    value={editForm.category}
                    onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                    aria-label="Edit product category"
                  />
                ) : (
                  p.category
                )}
              </td>
              <td style={styles.stockTd(p.stock)}>
                <select
                  style={styles.select}
                  value={editingId === p.id ? editForm.stock : p.stock}
                  onChange={(e) =>
                    editingId === p.id
                      ? setEditForm({ ...editForm, stock: e.target.value })
                      : setProducts(
                          products.map((prod) =>
                            prod.id === p.id ? { ...prod, stock: e.target.value } : prod
                          )
                        )
                  }
                  aria-label="Product stock status"
                >
                  <option value="Out of Stock">Out of Stock</option>
                  <option value="In Stock">In Stock</option>
                  <option value="Coming Soon">Coming Soon</option>
                </select>
              </td>
              <td style={styles.td}>
                {editingId === p.id ? (
                  <input
                    style={styles.input}
                    value={editForm.price}
                    onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                    aria-label="Edit product price"
                  />
                ) : (
                  p.price
                )}
              </td>
              <td style={styles.td}>
                {editingId === p.id ? (
                  <>
                    <button
                      style={{ ...styles.button, ...styles.saveButton }}
                      onClick={() => handleSaveEdit(p.id)}
                    >
                      Save
                    </button>
                    <button
                      style={{ ...styles.button, ...styles.cancelButton }}
                      onClick={() => setEditingId(null)}
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      style={{ ...styles.button, ...styles.editButton }}
                      onClick={() => handleEdit(p)}
                    >
                      Edit
                    </button>
                    <button
                      style={{ ...styles.button, ...styles.deleteButton }}
                      onClick={() => handleDelete(p.id)}
                    >
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {isPopupOpen && (
        <>
          <div style={styles.overlay} onClick={() => setIsPopupOpen(false)} />
          <div style={styles.popup}>
            <h3 style={styles.popupTitle}>Add New Product</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={styles.label} htmlFor="newProductName">
                Product Name
              </label>
              <input
                style={styles.input}
                id="newProductName"
                placeholder="Product Name"
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                required
                aria-required="true"
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={styles.label} htmlFor="newProductSold">
                Sold
              </label>
              <input
                style={styles.input}
                id="newProductSold"
                type="number"
                placeholder="Sold"
                value={newProduct.sold}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, sold: parseInt(e.target.value) || 0 })
                }
                min="0"
                aria-required="true"
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={styles.label} htmlFor="newProductCategory">
                Category
              </label>
              <select
                style={styles.select}
                id="newProductCategory"
                value={newProduct.category}
                onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                required
                aria-required="true"
              >
                <option value="">Select Category</option>
                <option value="Plant">Plant</option>
                <option value="Gadget">Gadget</option>
                <option value="Electronic">Electronic</option>
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={styles.label} htmlFor="newProductStock">
                Stock
              </label>
              <select
                style={styles.select}
                id="newProductStock"
                value={newProduct.stock}
                onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                aria-required="true"
              >
                <option value="In Stock">In Stock</option>
                <option value="Out of Stock">Out of Stock</option>
                <option value="Coming Soon">Coming Soon</option>
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={styles.label} htmlFor="newProductPrice">
                Price
              </label>
              <input
                style={styles.input}
                id="newProductPrice"
                placeholder="Price (e.g., $125.00)"
                value={newProduct.price}
                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                required
                aria-required="true"
              />
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
              <button
                style={{ ...styles.button, ...styles.saveButton }}
                onClick={handleAddProduct}
              >
                Save
              </button>
              <button
                style={{ ...styles.button, ...styles.cancelButton }}
                onClick={() => setIsPopupOpen(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default StoreManagement;