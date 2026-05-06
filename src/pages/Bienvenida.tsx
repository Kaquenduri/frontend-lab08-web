import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext.tsx";
import { getUserBoard } from "../services/user.service.ts";

export default function Bienvenida() {
  const [content, setContent] = useState("");
  const { currentUser } = useContext<any>(AuthContext);

  useEffect(() => {
    // Al montar el componente, consume el endpoint GET protegido
    getUserBoard().then(
      (response: any) => {
        setContent(response.data); // Guarda "User Content." que viene del backend
      },
      (error: any) => {
        setContent(error.response?.data?.message || error.message);
      }
    );
  }, []);

  return (
    <div className="text-center mt-12 max-w-2xl mx-auto px-4">
      <h2 className="text-3xl font-bold text-sky-600 mb-2">
        BIENVENIDO {currentUser?.username.toUpperCase()}
      </h2>
      <p className="text-gray-500 mb-6">Aquí encuentras tu información básica</p>

      {/* Imprime los roles del usuario obtenidos al iniciar sesión */}
      <div className="mb-8">
        <span className="bg-sky-100 text-sky-800 text-sm font-semibold px-4 py-1.5 rounded-full border border-sky-200">
          ROL: {currentUser?.roles.join(", ")}
        </span>
      </div>

      {/* Imprime el mensaje que devolvió el backend (User Content) */}
      <div className="p-6 border border-gray-200 inline-block rounded-xl shadow-sm bg-gray-50 max-w-md w-full">
        <strong className="block text-gray-700 text-sm uppercase tracking-wide mb-2">
          Mensaje del servidor:
        </strong> 
        <span className="text-lg text-gray-900 font-medium">{content}</span>
      </div>
    </div>
  );
}