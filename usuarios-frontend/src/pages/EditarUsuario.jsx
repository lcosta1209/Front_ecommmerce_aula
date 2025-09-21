import React, { useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function EditarUsuario() {
  const { id } = useParams();
  const [nome, setNome] = useState("");
  const [senha, setSenha] = useState("");
  const [tipo, setTipo] = useState("");
  const [mensagem, setMensagem] = useState("");

  const atualizar = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:3000/usuarios/${id}`, {
        nome,
        senha,
        tipo
      });
      setMensagem("Usuário atualizado com sucesso!");
    } catch (err) {
      setMensagem("Erro ao atualizar usuário!");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Editar Usuário (ID: {id})</h2>
      <form onSubmit={atualizar}>
        <div>
          <label>Nome:</label><br />
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Senha:</label><br />
          <input
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Tipo:</label><br />
          <input
            type="text"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            required
          />
        </div>

        <button type="submit">Salvar</button>
      </form>

      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}

export default EditarUsuario;
