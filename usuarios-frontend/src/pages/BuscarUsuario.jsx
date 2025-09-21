import React, { useState } from "react";
import axios from "axios";

function BuscarUsuario() {
  const [id, setId] = useState("");
  const [usuario, setUsuario] = useState(null);
  const [mensagem, setMensagem] = useState("");

  const buscar = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.get(`http://localhost:3000/usuarios/${id}`);
      setUsuario(res.data);
      setMensagem("");
    } catch (err) {
      setUsuario(null);
      setMensagem("Usuário não encontrado!");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Buscar Usuário por ID</h2>
      <form onSubmit={buscar}>
        <input
          type="number"
          placeholder="Digite o ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
          required
        />
        <button type="submit">Buscar</button>
      </form>

      {mensagem && <p>{mensagem}</p>}
      {usuario && (
        <p>
          <strong>{usuario.nome}</strong> - Tipo: {usuario.tipo}
        </p>
      )}
    </div>
  );
}

export default BuscarUsuario;
