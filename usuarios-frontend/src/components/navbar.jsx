import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <nav style={{ margin: "20px" }}>
      <Link to="/usuarios" style={{ marginRight: "10px" }}>Listar Usuários</Link>
      <Link to="/cadastrar" style={{ marginRight: "10px" }}>Cadastrar Usuário</Link>
      <Link to="/buscar" style={{ marginRight: "10px" }}>Buscar Usuário</Link>
    </nav>
  );
}

