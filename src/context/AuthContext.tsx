import { createContext, useState, useEffect } from "react";
import { getCurrentUser } from "../services/auth.service";

// Creamos un contexto global para la sesión
export const AuthContext = createContext<any>(null);

export const AuthProvider = ({ children }: any) => {
  const [currentUser, setCurrentUser] = useState(undefined);

  // Al cargar la app, verificamos si ya hay un usuario guardado
  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
  }, []);

  return (
    // Proveemos el estado del usuario a toda la aplicación
    <AuthContext.Provider value={{ currentUser, setCurrentUser }}>
      {children}
    </AuthContext.Provider>
  );
};

