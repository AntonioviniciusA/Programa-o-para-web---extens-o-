import { useState } from "react";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Sidebar from "../../components/layout/Sidebar";
import { usuarios } from "../../data/usuarios";
import { cidades } from "../../data/cidades";
import { ufs } from "../../data/ufs";

export default function PerfilLeitorPage() {
  const usuario = usuarios.find((u) => u.perfil === "LEITOR") || usuarios[0];
  const [editando, setEditando] = useState(false);
  const [nome, setNome] = useState(usuario.nome);
  const [email, setEmail] = useState(usuario.email);
  const [cidadeId, setCidadeId] = useState(usuario.cidadeId);

  const cidade = cidades.find((c) => c.id === cidadeId);
  const uf = ufs.find((u) => u.id === cidade?.ufId);

  const sidebarLinks = [
    { to: "/leitor/perfil", label: "Meu Perfil" },
    { to: "/", label: "Voltar para o Portal" },
  ];

  const handleSave = () => {
    setEditando(false);
    alert("Perfil atualizado!");
  };

  return (
    <div
      style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
    >
      <Header />
      <div style={{ display: "flex", flex: 1 }}>
        <Sidebar links={sidebarLinks} />
        <main style={{ flex: 1, padding: "2rem" }}>
          <div
            style={{
              maxWidth: "800px",
              margin: "0 auto",
              background: "#fff",
              padding: "2rem",
              borderRadius: "8px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "2rem",
              }}
            >
              <h2>Meu Perfil</h2>
              <button
                onClick={() => (editando ? handleSave() : setEditando(true))}
                style={{
                  padding: "0.5rem 1rem",
                  background: editando ? "#28a745" : "#007bff",
                  color: "#fff",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                {editando ? "Salvar Alterações" : "Editar Perfil"}
              </button>
            </div>

            <div style={{ display: "flex", gap: "2rem", alignItems: "start" }}>
              <div style={{ textAlign: "center" }}>
                <img
                  src={`https://i.pravatar.cc/150?u=${usuario.id}`}
                  alt="Avatar"
                  style={{
                    width: "150px",
                    height: "150px",
                    borderRadius: "50%",
                    marginBottom: "1rem",
                    border: "4px solid #eee",
                  }}
                />
                <button
                  style={{
                    fontSize: "0.8rem",
                    color: "#007bff",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Alterar foto
                </button>
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ marginBottom: "1.5rem" }}>
                  <label
                    style={{
                      display: "block",
                      fontWeight: "bold",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Nome
                  </label>
                  {editando ? (
                    <input
                      type="text"
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "0.5rem",
                        borderRadius: "4px",
                        border: "1px solid #ddd",
                      }}
                    />
                  ) : (
                    <p style={{ margin: 0, color: "#333" }}>{nome}</p>
                  )}
                </div>

                <div style={{ marginBottom: "1.5rem" }}>
                  <label
                    style={{
                      display: "block",
                      fontWeight: "bold",
                      marginBottom: "0.5rem",
                    }}
                  >
                    E-mail
                  </label>
                  {editando ? (
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "0.5rem",
                        borderRadius: "4px",
                        border: "1px solid #ddd",
                      }}
                    />
                  ) : (
                    <p style={{ margin: 0, color: "#333" }}>{email}</p>
                  )}
                </div>

                <div style={{ marginBottom: "1.5rem" }}>
                  <label
                    style={{
                      display: "block",
                      fontWeight: "bold",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Localização
                  </label>
                  <p style={{ margin: 0, color: "#333" }}>
                    {cidade?.nome} - {uf?.sigla}
                  </p>
                </div>

                <div style={{ marginBottom: "1.5rem" }}>
                  <label
                    style={{
                      display: "block",
                      fontWeight: "bold",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Status da Conta
                  </label>
                  <span
                    style={{
                      padding: "0.25rem 0.5rem",
                      background: usuario.ativo ? "#d4edda" : "#f8d7da",
                      color: usuario.ativo ? "#155724" : "#721c24",
                      borderRadius: "4px",
                      fontSize: "0.85rem",
                    }}
                  >
                    {usuario.ativo ? "Ativa" : "Inativa"}
                  </span>
                </div>

                <div style={{ marginBottom: "1.5rem" }}>
                  <label
                    style={{
                      display: "block",
                      fontWeight: "bold",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Membro desde
                  </label>
                  <p style={{ margin: 0, color: "#666" }}>{usuario.criadoEm}</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}
