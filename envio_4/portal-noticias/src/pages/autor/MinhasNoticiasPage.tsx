import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Sidebar from "../../components/layout/Sidebar";
import { noticias } from "../../data/noticias";

export default function MinhasNoticiasPage() {
  const autorId = 6; // Laura Autora
  const minhasNoticias = noticias.filter((n) => n.autorId === autorId);

  const sidebarLinks = [
    { to: "/autor/noticias", label: "Minhas Notícias" },
    { to: "/autor/nova-noticia", label: "Nova Notícia" },
    { to: "/", label: "Voltar para o Portal" },
  ];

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
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "2rem",
            }}
          >
            <h2>Minhas Notícias</h2>
            <button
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
              + Criar Nova Notícia
            </button>
          </div>

          <div
            style={{
              background: "#fff",
              borderRadius: "8px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
              overflow: "hidden",
            }}
          >
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#f8f9fa", textAlign: "left" }}>
                  <th
                    style={{
                      padding: "1rem",
                      borderBottom: "2px solid #dee2e6",
                    }}
                  >
                    Título
                  </th>
                  <th
                    style={{
                      padding: "1rem",
                      borderBottom: "2px solid #dee2e6",
                    }}
                  >
                    Data
                  </th>
                  <th
                    style={{
                      padding: "1rem",
                      borderBottom: "2px solid #dee2e6",
                    }}
                  >
                    Status
                  </th>
                  <th
                    style={{
                      padding: "1rem",
                      borderBottom: "2px solid #dee2e6",
                    }}
                  >
                    Visualizações
                  </th>
                  <th
                    style={{
                      padding: "1rem",
                      borderBottom: "2px solid #dee2e6",
                    }}
                  >
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody>
                {minhasNoticias.map((n) => (
                  <tr key={n.id} style={{ borderBottom: "1px solid #eee" }}>
                    <td style={{ padding: "1rem" }}>{n.titulo}</td>
                    <td style={{ padding: "1rem" }}>{n.criadoEm}</td>
                    <td style={{ padding: "1rem" }}>
                      <span
                        style={{
                          padding: "0.25rem 0.5rem",
                          borderRadius: "12px",
                          fontSize: "0.75rem",
                          background: n.publicada ? "#d4edda" : "#fff3cd",
                          color: n.publicada ? "#155724" : "#856404",
                        }}
                      >
                        {n.publicada ? "Publicada" : "Rascunho"}
                      </span>
                    </td>
                    <td style={{ padding: "1rem" }}>{n.visualizacoes}</td>
                    <td style={{ padding: "1rem" }}>
                      <button
                        style={{
                          marginRight: "0.5rem",
                          background: "#ffc107",
                          border: "none",
                          padding: "0.4rem 0.8rem",
                          borderRadius: "4px",
                          cursor: "pointer",
                        }}
                      >
                        Editar
                      </button>
                      <button
                        style={{
                          background: "#dc3545",
                          color: "#fff",
                          border: "none",
                          padding: "0.4rem 0.8rem",
                          borderRadius: "4px",
                          cursor: "pointer",
                        }}
                      >
                        Excluir
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}
