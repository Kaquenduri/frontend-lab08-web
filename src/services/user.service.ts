import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:8080"}/api/test/`;

// Función para obtener contenido protegido
export const getUserBoard = () => {
  // Recupera el usuario para extraer su token
  const user = JSON.parse(localStorage.getItem("user")|| "null");
  
  // Prepara la cabecera de Autorización requerida por tu middleware verifyToken
  const headers = user && user.accessToken ? { Authorization: `Bearer ${user.accessToken}` } : {};
  
  // Realiza la petición GET enviando el token
  return axios.get(API_URL + "user", { headers });
};



