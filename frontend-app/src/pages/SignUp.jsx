import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = ({ onSave }) => {
  const [storeName, setStoreName] = useState("");
  const [companyEmail, setCompanyEmail] = useState("");
  const [companyPhone, setCompanyPhone] = useState("");
  const [nitImage, setNitImage] = useState(null);
  const [storeAddress, setStoreAddress] = useState("");
  const [storeImage, setStoreImage] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const navigate = useNavigate();

  const handleNitImageChange = (e) => {
    if (e.target.files?.[0]) {
      setNitImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleStoreImageChange = (e) => {
    if (e.target.files?.[0]) {
      setStoreImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(isAdmin ? "admin" : "user");
    setShowPopup(true);
    setTimeout(() => {
      navigate("/store-management");
    }, 2000);
  };

  const handleSignIn = () => {
    navigate("/login");
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "#E5EFF5",
        maxWidth: "1440px",
        margin: "0 auto",
        padding: "2rem",
        gap: "2rem",
      }}
    >
      {/* Formulario lado izquierdo */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            backgroundColor: "#fff",
            padding: "2rem",
            borderRadius: "12px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
            width: "100%",
            maxWidth: "420px",
          }}
        >
          <h2
            style={{
              color: "#7E1C13",
              textAlign: "center",
              marginBottom: "1.8rem",
              fontSize: "2rem",
              fontWeight: "700",
            }}
          >
            Bienvenido
          </h2>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "1rem" }}>
              <label style={labelStyle} htmlFor="storeName">
                Nombre de la tienda
              </label>
              <input
                id="storeName"
                type="text"
                placeholder="Nombre de la tienda"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                required
                aria-required="true"
                style={inputStyle}
              />
            </div>

            <div style={{ marginBottom: "1rem" }}>
              <label style={labelStyle} htmlFor="companyEmail">
                Correo de la empresa
              </label>
              <input
                id="companyEmail"
                type="email"
                placeholder="Correo de la empresa"
                value={companyEmail}
                onChange={(e) => setCompanyEmail(e.target.value)}
                required
                aria-required="true"
                style={inputStyle}
              />
            </div>

            <div style={{ marginBottom: "1rem" }}>
              <label style={labelStyle} htmlFor="companyPhone">
                Número de la empresa
              </label>
              <input
                id="companyPhone"
                type="tel"
                placeholder="Número de la empresa"
                value={companyPhone}
                onChange={(e) => setCompanyPhone(e.target.value)}
                required
                aria-required="true"
                style={inputStyle}
              />
            </div>

            <div style={{ marginBottom: "1rem" }}>
              <label style={labelStyle} htmlFor="nitImage">
                Subir NIT escaneado
              </label>
              <label style={fileButtonStyle}>
                📷 Subir imagen
                <input
                  id="nitImage"
                  type="file"
                  accept="image/*"
                  onChange={handleNitImageChange}
                  style={{ display: "none" }}
                  required
                  aria-required="true"
                />
              </label>
              {nitImage && (
                <img src={nitImage} alt="NIT Preview" style={previewImgStyle} />
              )}
            </div>

            <div style={{ marginBottom: "1rem" }}>
              <label style={labelStyle} htmlFor="storeAddress">
                Dirección de la tienda
              </label>
              <input
                id="storeAddress"
                type="text"
                placeholder="Dirección de la tienda"
                value={storeAddress}
                onChange={(e) => setStoreAddress(e.target.value)}
                required
                aria-required="true"
                style={inputStyle}
              />
            </div>

            <div style={{ marginBottom: "1rem" }}>
              <label style={labelStyle} htmlFor="storeImage">
                Subir foto de la tienda
              </label>
              <label style={fileButtonStyle}>
                📷 Subir imagen
                <input
                  id="storeImage"
                  type="file"
                  accept="image/*"
                  onChange={handleStoreImageChange}
                  style={{ display: "none" }}
                  required
                  aria-required="true"
                />
              </label>
              {storeImage && (
                <img
                  src={storeImage}
                  alt="Store Preview"
                  style={previewImgStyle}
                />
              )}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
              <label style={labelStyle} htmlFor="isAdmin">
                Registrarse como administrador
              </label>
              <input
                id="isAdmin"
                type="checkbox"
                checked={isAdmin}
                onChange={(e) => setIsAdmin(e.target.checked)}
              />
            </div>

            {(storeName || companyEmail || companyPhone || storeAddress) && (
              <div style={previewBoxStyle}>
                <h3 style={{ textAlign: "center", color: "#7E1C13", fontSize: "1rem" }}>
                  Vista previa de datos
                </h3>
                <p><strong>Nombre de la tienda:</strong> {storeName || "N/A"}</p>
                <p><strong>Correo de la empresa:</strong> {companyEmail || "N/A"}</p>
                <p><strong>Teléfono:</strong> {companyPhone || "N/A"}</p>
                <p><strong>Dirección:</strong> {storeAddress || "N/A"}</p>
                <p><strong>Rol:</strong> {isAdmin ? "Administrador" : "Usuario"}</p>
              </div>
            )}

            <button type="submit" style={buttonStyle}>
              Crear cuenta
            </button>
            <button
              type="button"
              style={{ ...buttonStyle, backgroundColor: "#47667B", marginTop: "0.5rem" }}
              onClick={handleSignIn}
              aria-label="Sign In"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>

      {/* Texto lado derecho */}
      <div
        style={{
          flex: 1,
          backgroundColor: "#fff",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "2rem",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        }}
      >
        <div style={{ maxWidth: "400px" }}>
          <h2
            style={{
              color: "#7E1C13",
              textAlign: "center",
              marginBottom: "1rem",
              fontSize: "1.8rem",
            }}
          >
            Gracias por unirte a nosotros!
          </h2>
          <p
            style={{
              color: "#47667B",
              textAlign: "center",
              lineHeight: "1.6",
              fontSize: "0.95rem",
            }}
          >
            Una vez confirmados tus datos, podrás continuar con la creación de tu
            cuenta y disfrutar de una mejor experiencia en nuestra aplicación.
          </p>
        </div>
      </div>

      {/* Popup */}
      {showPopup && (
        <>
          <div style={overlayStyle} onClick={() => setShowPopup(false)} />
          <div style={popupStyle}>
            <h3 style={{ color: "#7E1C13", fontSize: "1.2rem", marginBottom: "1rem" }}>
              Solicitud Enviada
            </h3>
            <p style={{ color: "#47667B", fontSize: "0.95rem" }}>
              Tu solicitud ha sido enviada a la parte administrativa. Te notificaremos una vez sea procesada. (Enviado el 03:48 PM -04, Jueves, 02 de Octubre de 2025)
            </p>
            <button
              onClick={() => setShowPopup(false)}
              style={{ ...buttonStyle, backgroundColor: "#47667B" }}
            >
              Cerrar
            </button>
          </div>
        </>
      )}
    </div>
  );
};

// Estilos comunes
const inputStyle = {
  width: "100%",
  padding: "0.75rem",
  marginBottom: "1rem",
  border: "2px solid #d3d8de",
  borderRadius: "8px",
  fontSize: "0.95rem",
  transition: "all 0.2s",
};

const buttonStyle = {
  width: "100%",
  padding: "0.9rem",
  backgroundColor: "#7E1C13",
  color: "white",
  fontWeight: "bold",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  marginTop: "1rem",
  fontSize: "1rem",
};

const fileButtonStyle = {
  display: "inline-block",
  padding: "0.5rem 1rem",
  border: "2px solid #d3d8de",
  borderRadius: "6px",
  backgroundColor: "#f9fafb",
  cursor: "pointer",
  marginTop: "0.5rem",
  fontSize: "0.9rem",
};

const labelStyle = {
  color: "#47667B",
  fontSize: "0.9rem",
  marginBottom: "0.5rem",
  display: "block",
};

const previewImgStyle = {
  width: "120px",
  height: "120px",
  objectFit: "cover",
  marginTop: "0.75rem",
  borderRadius: "8px",
  border: "2px solid #47667B",
};

const previewBoxStyle = {
  marginTop: "1.5rem",
  padding: "1rem",
  border: "2px solid #d3d8de",
  borderRadius: "8px",
  backgroundColor: "#f9fafb",
  fontSize: "0.9rem",
};

const popupStyle = {
  position: "fixed",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  backgroundColor: "#fff",
  padding: "2rem",
  borderRadius: "12px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
  zIndex: 1000,
  textAlign: "center",
  maxWidth: "350px",
  width: "100%",
};

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0,0,0,0.5)",
  zIndex: 999,
};

export default Signup; 

