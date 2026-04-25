import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Sidebar from "../../components/layout/Sidebar";
import { noticias } from "../../data/noticias";
import { comentarios } from "../../data/comentarios";

export default function PainelEditorPage() {
  const sidebarLinks = [
    { to: "/editor/painel", label: "Painel Geral" },
    { to: "/editor/noticias", label: "Revisar Notícias" },
    { to: "/editor/comentarios", label: "Moderar Comentários" },
    { to: "/", label: "Voltar para o Portal" },
  ];

  const comentariosPendentes = comentarios.filter((c) => !c.aprovado);
  const noticiasNaoPublicadas = noticias.filter((n) => !n.publicada);

  return (
    <div
      style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
    >
      <Header />
      <div style={{ display: "flex", flex: 1 }}>
        <Sidebar links={sidebarLinks} />
        <main style={{ flex: 1, padding: "2rem" }}>
          <h2>Painel do Editor</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "2rem",
              marginTop: "2rem",
            }}
          >
            <div
              style={{
                background: "#fff",
                padding: "1.5rem",
                borderRadius: "8px",
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
              }}
            >
              <h3>
                Notícias Aguardando Revisão ({noticiasNaoPublicadas.length})
              </h3>
              <ul style={{ listStyle: "none", padding: 0 }}>
                {noticiasNaoPublicadas.length > 0 ? (
                  noticiasNaoPublicadas.map((n) => (
                    <li
                      key={n.id}
                      style={{
                        padding: "1rem 0",
                        borderBottom: "1px solid #eee",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span>{n.titulo}</span>
                      <button
                        style={{
                          background: "#007bff",
                          color: "#fff",
                          border: "none",
                          padding: "0.3rem 0.6rem",
                          borderRadius: "4px",
                          cursor: "pointer",
                        }}
                      >
                        Revisar
                      </button>
                    </li>
                  ))
                ) : (
                  <p style={{ color: "#888" }}>Nenhuma notícia pendente.</p>
                )}
              </ul>
            </div>

            <div
              style={{
                background: "#fff",
                padding: "1.5rem",
                borderRadius: "8px",
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
              }}
            >
              <h3>
                Comentários para Moderação ({comentariosPendentes.length})
              </h3>
              <ul style={{ listStyle: "none", padding: 0 }}>
                {comentariosPendentes.length > 0 ? (
                  comentariosPendentes.map((c) => (
                    <li
                      key={c.id}
                      style={{
                        padding: "1rem 0",
                        borderBottom: "1px solid #eee",
                      }}
                    >
                      <p style={{ margin: "0 0 0.5rem", fontStyle: "italic" }}>
                        "{c.texto}"
                      </p>
                      <div style={{ display: "flex", gap: "0.5rem" }}>
                        <button
                          style={{
                            background: "#28a745",
                            color: "#fff",
                            border: "none",
                            padding: "0.3rem 0.6rem",
                            borderRadius: "4px",
                            cursor: "pointer",
                          }}
                        >
                          Aprovar
                        </button>
                        <button
                          style={{
                            background: "#dc3545",
                            color: "#fff",
                            border: "none",
                            padding: "0.3rem 0.6rem",
                            borderRadius: "4px",
                            cursor: "pointer",
                          }}
                        >
                          Reprovar
                        </button>
                      </div>
                    </li>
                  ))
                ) : (
                  <p style={{ color: "#888" }}>Nenhum comentário pendente.</p>
                )}
              </ul>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}
