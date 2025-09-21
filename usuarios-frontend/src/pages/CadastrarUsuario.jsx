import React, { useState } from "react";
import axios from "axios";

function CadastrarUsuario() {
  const [nome, setNome] = useState("");
  const [senha, setSenha] = useState("");
  const [tipo, setTipo] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3000/usuarios", {
        nome,
        senha,
        tipo
      });
      setMensagem("Usuário cadastrado com sucesso!");
      setNome("");
      setSenha("");
      setTipo("");
    } catch (err) {
      setMensagem("Erro ao cadastrar usuário!");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Cadastrar Novo Usuário</h2>
      <form onSubmit={handleSubmit}>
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

      {mensagem && <p style={{ marginTop: "10px" }}>{mensagem}</p>}
    </div>
  );
}

export default CadastrarUsuario;
