import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.tsx";
import Navbar from "./components/Navbar.tsx";
import Home from "./pages/Home";
import Login from "./pages/Login.tsx";
import Bienvenida from "./pages/Bienvenida.tsx";

function App() {
  return (
    // Envuelve todo en el proveedor de autenticación y el router
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/bienvenida" element={<Bienvenida />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;


