import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:8080"}/api/auth/`; // url predeterminada

// Función para enviar credenciales e iniciar sesión
export const login = async (
  username: string,
  password: string
) => {
  const response = await axios.post(API_URL + "signin", {
    username,
    password,
  });

  // Si el backend devuelve un token, guardamos los datos del usuario en localStorage
  if (response.data.accessToken) {
    localStorage.setItem("user", JSON.stringify(response.data));
  }

  return response.data;
};

// Función para cerrar sesión borrando el localStorage
export const logout = () => {
  localStorage.removeItem("user");
};

// Obtiene el usuario actual guardado
export const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem("user") as string);
};



