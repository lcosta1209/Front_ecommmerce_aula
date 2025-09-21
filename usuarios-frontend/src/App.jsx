import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Usuarios from "./pages/Usuarios";
import CadastrarUsuario from "./pages/CadastrarUsuario";
import BuscarUsuario from "./pages/BuscarUsuario";
import EditarUsuario from "./pages/EditarUsuario";
import { Navbar } from "./components/navbar";



function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/usuarios" element={<Usuarios />} />
        <Route path="/cadastrar" element={<CadastrarUsuario />} />
        <Route path="/buscar" element={<BuscarUsuario />} />
        <Route path="/editar/:id" element={<EditarUsuario />} />
      </Routes>
    </Router>
  );
}

export default App;
