import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import { ufs } from "../../data/ufs";
import { cidades } from "../../data/cidades";

export default function CadastroPage() {
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [ufId, setUfId] = useState<number>(0);
  const [cidadeId, setCidadeId] = useState<number>(0);

  const cidadesFiltradas = cidades.filter((c) => c.ufId === ufId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Cadastro realizado com sucesso! (Simulação)");
    navigate("/login");
  };

  return (
    <div>
      <Header />
      <main
        style={{
          minHeight: "80vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "2rem 0",
        }}
      >
        <div
          style={{
            width: "500px",
            boxShadow: "0 0 15px rgba(0,0,0,0.1)",
            padding: "2.5rem",
            borderRadius: "10px",
            background: "#fff",
          }}
        >
          <h2 style={{ textAlign: "center", marginBottom: "1.5rem" }}>
            📝 Criar sua conta
          </h2>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "1rem" }}>
              <label style={{ display: "block", marginBottom: "0.5rem" }}>
                Nome Completo
              </label>
              <input
                type="text"
                required
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                style={{
                  width: "100%",
                  padding: "0.75rem",
                  border: "1px solid #ddd",
                  borderRadius: "4px",
                }}
              />
            </div>

            <div style={{ marginBottom: "1rem" }}>
              <label style={{ display: "block", marginBottom: "0.5rem" }}>
                E-mail
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: "100%",
                  padding: "0.75rem",
                  border: "1px solid #ddd",
                  borderRadius: "4px",
                }}
              />
            </div>

            <div style={{ marginBottom: "1rem" }}>
              <label style={{ display: "block", marginBottom: "0.5rem" }}>
                Senha
              </label>
              <input
                type="password"
                required
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                style={{
                  width: "100%",
                  padding: "0.75rem",
                  border: "1px solid #ddd",
                  borderRadius: "4px",
                }}
              />
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1rem",
                marginBottom: "1.5rem",
              }}
            >
              <div>
                <label style={{ display: "block", marginBottom: "0.5rem" }}>
                  UF
                </label>
                <select
                  required
                  value={ufId}
                  onChange={(e) => {
                    setUfId(Number(e.target.value));
                    setCidadeId(0);
                  }}
                  style={{
                    width: "100%",
                    padding: "0.75rem",
                    border: "1px solid #ddd",
                    borderRadius: "4px",
                  }}
                >
                  <option value="0">Selecione</option>
                  {ufs.map((uf) => (
                    <option key={uf.id} value={uf.id}>
                      {uf.sigla} - {uf.nome}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ display: "block", marginBottom: "0.5rem" }}>
                  Cidade
                </label>
                <select
                  required
                  value={cidadeId}
                  onChange={(e) => setCidadeId(Number(e.target.value))}
                  disabled={!ufId}
                  style={{
                    width: "100%",
                    padding: "0.75rem",
                    border: "1px solid #ddd",
                    borderRadius: "4px",
                  }}
                >
                  <option value="0">Selecione</option>
                  {cidadesFiltradas.map((cidade) => (
                    <option key={cidade.id} value={cidade.id}>
                      {cidade.nome}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "1rem",
                background: "#28a745",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                fontWeight: "bold",
                cursor: "pointer",
                fontSize: "1rem",
              }}
            >
              Finalizar Cadastro
            </button>
          </form>

          <div
            style={{
              marginTop: "1.5rem",
              textAlign: "center",
              fontSize: "0.9rem",
            }}
          >
            Já possui uma conta?{" "}
            <Link
              to="/login"
              style={{
                color: "#007bff",
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              Faça Login
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
