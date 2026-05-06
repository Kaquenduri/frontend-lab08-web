import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { logout } from "../services/auth.service";

export default function Navbar() {
  const { currentUser, setCurrentUser } = useContext<any>(AuthContext);
  const navigate = useNavigate();

  // Ejecuta el cierre de sesión y redirige al inicio
  const logOut = () => {
    logout();
    setCurrentUser(undefined);
    navigate("/");
  };

  return (
    <nav className="flex justify-between items-center p-4 bg-sky-400 text-white shadow-md">
      <div className="font-semibold text-lg">
        User : <span className="font-normal">{currentUser ? currentUser.username : "Invitado"}</span>
      </div>

      <div className="flex items-center gap-5 font-medium">
        <Link 
          to={"/"} 
          className="text-white hover:text-sky-100 transition-colors duration-200"
        >
          INICIO
        </Link>

        {/* Renderizado condicional según el estado de autenticación */}
        {currentUser ? (
          <>
            <Link 
              to={"/bienvenida"} 
              className="text-white hover:text-sky-100 transition-colors duration-200"
            >
              BIENVENIDA
            </Link>

            <button
              onClick={logOut}
              className="cursor-pointer bg-white text-sky-500 px-3 py-1 rounded-md hover:bg-sky-50 transition-colors duration-200 font-semibold"
            >
              Cerrar sesión
            </button>
          </>
        ) : (
          <Link 
            to={"/login"} 
            className="bg-white text-sky-500 px-4 py-1 rounded-md hover:bg-sky-50 transition-colors duration-200 font-semibold"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}