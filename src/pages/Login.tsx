import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.tsx";
import { login } from "../services/auth.service";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();
  const { setCurrentUser } = useContext<any>(AuthContext);

  const handleLogin = async (e: any) => {
    e.preventDefault();
    setMessage("");

    // Validación en el Front-end antes de enviar al servidor
    if (!username || !password) {
      setMessage("Por favor, completa todos los campos.");
      return;
    }

    try {
      // Consume el endpoint POST /api/auth/signin
      const data = await login(username, password);

      setCurrentUser(data); // Actualiza el estado global
      navigate("/bienvenida"); // Redirige a la página protegida
    } catch (error: any) {
      const resMessage =
        error.response?.data?.message || error.message;

      setMessage(resMessage); // Muestra el error del backend
    }
  };

  return (
    <div className="text-center mt-12">
      <h1 className="text-sky-400 text-4xl font-bold mb-8">
        Logueate!
      </h1>

      <form
        onSubmit={handleLogin}
        className="inline-block text-left bg-white p-8 rounded-2xl shadow-lg"
      >
        <div>
          <label className="font-medium">Nombre:</label>

          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full mt-2 px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-sky-400"
          />
        </div>

        <div className="mt-5">
          <label className="font-medium">Contraseña:</label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mt-2 px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-sky-400"
          />
        </div>

        <button
          type="submit"
          className="w-full mt-6 bg-sky-400 text-white py-2 rounded-lg hover:bg-sky-500 transition cursor-pointer"
        >
          Entrar
        </button>

        {/* Muestra mensajes de validación o error */}
        {message && (
          <div className="text-red-500 mt-4">
            {message}
          </div>
        )}
      </form>
    </div>
  );
}



