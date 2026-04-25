import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Sidebar from "../../components/layout/Sidebar";
import { noticias } from "../../data/noticias";

export default function ComentarLeitorPage() {
  const { noticiaId } = useParams<{ noticiaId: string }>();
  const navigate = useNavigate();
  const noticia = noticias.find((n) => n.id === Number(noticiaId));
  const [comentario, setComentario] = useState("");

  const sidebarLinks = [
    { to: "/leitor/perfil", label: "Meu Perfil" },
    { to: "/", label: "Voltar para o Portal" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Comentário enviado para aprovação!");
    navigate(`/noticia/${noticiaId}`);
  };

  if (!noticia) return <p>Notícia não encontrada.</p>;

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
            <h2>Comentar na Notícia</h2>
            <div
              style={{
                border: "1px solid #eee",
                padding: "1rem",
                borderRadius: "4px",
                marginBottom: "2rem",
                background: "#f9f9f9",
              }}
            >
              <h4 style={{ margin: 0 }}>{noticia.titulo}</h4>
              <p
                style={{
                  margin: "0.5rem 0 0",
                  color: "#666",
                  fontSize: "0.9rem",
                }}
              >
                {noticia.subtitulo}
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: "1.5rem" }}>
                <label
                  style={{
                    display: "block",
                    fontWeight: "bold",
                    marginBottom: "0.5rem",
                  }}
                >
                  Seu Comentário
                </label>
                <textarea
                  required
                  value={comentario}
                  onChange={(e) => setComentario(e.target.value)}
                  placeholder="Escreva seu comentário aqui..."
                  style={{
                    width: "100%",
                    minHeight: "150px",
                    padding: "1rem",
                    borderRadius: "4px",
                    border: "1px solid #ddd",
                    fontSize: "1rem",
                  }}
                />
                <p
                  style={{
                    fontSize: "0.8rem",
                    color: "#888",
                    marginTop: "0.5rem",
                  }}
                >
                  * Seu comentário passará por moderação antes de ser publicado.
                </p>
              </div>

              <div style={{ display: "flex", gap: "1rem" }}>
                <button
                  type="submit"
                  style={{
                    padding: "0.75rem 1.5rem",
                    background: "#28a745",
                    color: "#fff",
                    border: "none",
                    borderRadius: "4px",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  Enviar Comentário
                </button>
                <button
                  type="button"
                  onClick={() => navigate(`/noticia/${noticiaId}`)}
                  style={{
                    padding: "0.75rem 1.5rem",
                    background: "#ccc",
                    color: "#333",
                    border: "none",
                    borderRadius: "4px",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}
