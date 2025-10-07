// src/pages/Signin.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí podrías validar el login con backend
    setShowPopup(true);
    setTimeout(() => {
      navigate("/admin"); // Redirige al dashboard
    }, 2000);
  };

  const handleSignup = () => {
    navigate("/sign-up");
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
            Iniciar Sesión
          </h2>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "1rem" }}>
              <label style={labelStyle} htmlFor="email">
                Correo electrónico
              </label>
              <input
                id="email"
                type="email"
                placeholder="Correo electrónico"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={inputStyle}
              />
            </div>

            <div style={{ marginBottom: "1rem" }}>
              <label style={labelStyle} htmlFor="password">
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={inputStyle}
              />
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                marginBottom: "1rem",
              }}
            >
              <input
                id="rememberMe"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <label style={{ ...labelStyle, marginBottom: 0 }} htmlFor="rememberMe">
                Recordar sesión
              </label>
            </div>

            <button type="submit" style={buttonStyle}>
              Ingresar
            </button>
            <button
              type="button"
              style={{ ...buttonStyle, backgroundColor: "#47667B", marginTop: "0.5rem" }}
              onClick={handleSignup}
            >
              Crear cuenta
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
            Bienvenido de nuevo!
          </h2>
          <p
            style={{
              color: "#47667B",
              textAlign: "center",
              lineHeight: "1.6",
              fontSize: "0.95rem",
            }}
          >
            Ingresa con tu correo y contraseña para acceder a tu cuenta y disfrutar de todas las funcionalidades de la aplicación.
          </p>
        </div>
      </div>

      {/* Popup */}
      {showPopup && (
        <>
          <div style={overlayStyle} onClick={() => setShowPopup(false)} />
          <div style={popupStyle}>
            <h3 style={{ color: "#7E1C13", fontSize: "1.2rem", marginBottom: "1rem" }}>
              Inicio de sesión exitoso
            </h3>
            <p style={{ color: "#47667B", fontSize: "0.95rem" }}>
              Bienvenido de nuevo a nuestra aplicación. Redirigiendo al panel principal...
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

// Reutilizamos estilos de Signup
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

const labelStyle = {
  color: "#47667B",
  fontSize: "0.9rem",
  marginBottom: "0.5rem",
  display: "block",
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

export default Signin;
