import React, { useState } from "react";

// Importamos los estilos CSS del login
import "../../styles/LoginUsuario.css";
import fotoPerfileps from "../../image/Img/1.png";

// Creamos el componente funcional LoginUsuario
const LoginUsuario = () => {

  const [tipoUsuario, setTipoUsuario] = useState("");
  const [numeroDocumento, setNumeroDocumento] = useState("");

  // Estado que guarda la contraseña
  const [password, setPassword] = useState("");

  const manejarLogin = async (e) => {
    e.preventDefault();

    // Validación: verificar que el usuario haya seleccionado tipo de usuario
    if (!tipoUsuario) {
      alert("Seleccione tipo de usuario");
      return;
    }

    try {

      // Se realiza la petición al backend usando fetch
      // Se envían los datos del formulario como parámetros en la URL
    const peticion = await fetch(`http://localhost:3000/login?numero_documento=${numeroDocumento}&password=${password}&rol=${tipoUsuario}`,
  {
    method: "GET",
    credentials: "include"
  }
);
      if (peticion.ok) { // Si el servidor responde correctamente
        alert("Inicio de sesión exitoso"); // Mensaje de inicio de sesión exitoso
      } else {
        alert("Usuario o clave incorrectos");   // Si las credenciales son incorrectas
      }

    } catch (error) {

      // Si ocurre un error al conectar con el backend
      console.error("Error al conectar con el servidor:", error);

      alert("Error al conectar con el servidor");
    }
  };
async  function validar (){
  const peticion = await fetch("http://localhost:3000/validate",);
      if (peticion.ok) {
      }    
}// Retorno del componente: aquí se construye la interfaz del login
  return (

    // Contenedor principal del login
    <div className="login-container">
      <img
          src={fotoPerfileps}
          alt="Mi foto de eps"
          className="foto-perfil"
        />
      <h1>Bienvenido a EPS</h1>
      
<div className="tipo-usuario">

  {/* Botón para seleccionar paciente */}
  <button
    type="button"
    onClick={() => setTipoUsuario("paciente")}
  >
    Paciente
  </button>

  {/* Botón para seleccionar médico */}
  <button
    type="button"
    onClick={() => setTipoUsuario("medico")}
  >
    Médico
  </button>

  {/* Botón para seleccionar EPS */}
  <button
    type="button"
    onClick={() => setTipoUsuario("eps")}
  >
    EPS
  </button>

</div>

      <form onSubmit={manejarLogin}>

        <label>Número de documento*</label>
        <input
          type="text"
          value={numeroDocumento}
          onChange={(e) => setNumeroDocumento(e.target.value)}
          required
        />

        <label>Contraseña*</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
  {/* BOTÓN OLVIDÉ CONTRASEÑA */}
  <div className="forgot-container">
    <button
      type="button"
      className="forgot-password"
      onClick={() => {
        alert("Funcionalidad en proceso: recuperación de contraseña");
        // Aquí luego puedes redirigir:
        // window.location.href = "/recuperar-password";
      }}
    >
      ¿Olvidaste tu contraseña?
    </button>
  </div>
        <button type="submit">
          Iniciar Sesión
        </button>

      </form>

    </div>
  );
};

// Exportamos el componente para poder usarlo en App.js
export default LoginUsuario;