import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [mensagem, setMensagem] = useState("");

  useEffect(() => {
    carregarUsuarios();
  }, []);

  const carregarUsuarios = async () => {
    try {
      const res = await axios.get("http://localhost:3000/usuarios");
      setUsuarios(res.data);
    } catch (err) {
      setMensagem("❌ Erro ao carregar usuários!");
    }
  };

  const excluirUsuario = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/usuarios/${id}`);
      setMensagem("Usuário excluído!");
      carregarUsuarios();
    } catch (err) {
      setMensagem("Erro ao excluir usuário!");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Lista de Usuários</h2>
      {mensagem && <p>{mensagem}</p>}
      <ul>
        {usuarios.map((u) => (
          <li key={u.id}>
            {u.nome} ({u.tipo})
            <Link to={`/editar/${u.id}`} style={{ marginLeft: "10px" }}>
              Editar
            </Link>
            <button
              onClick={() => excluirUsuario(u.id)}
              style={{ marginLeft: "10px" }}
            >
              Excluir
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Usuarios;
