import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Sidebar from "../../components/layout/Sidebar";
import { noticias } from "../../data/noticias";
import { usuarios } from "../../data/usuarios";

export default function RevisarNoticiasPage() {
  const sidebarLinks = [
    { to: "/editor/painel", label: "Painel Geral" },
    { to: "/editor/noticias", label: "Revisar Notícias" },
    { to: "/editor/comentarios", label: "Moderar Comentários" },
    { to: "/", label: "Voltar para o Portal" },
  ];

  const getAutorNome = (autorId: number) => {
    return usuarios.find(u => u.id === autorId)?.nome || "Desconhecido";
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <div style={{ display: "flex", flex: 1 }}>
        <Sidebar links={sidebarLinks} />
        <main style={{ flex: 1, padding: "2rem" }}>
          <h2>🔍 Revisar Notícias</h2>
          <p style={{ color: "#666", marginBottom: "2rem" }}>Gerencie as notícias enviadas pelos autores para publicação.</p>

          <div style={{ background: "#fff", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)", overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#f8f9fa", textAlign: "left" }}>
                  <th style={{ padding: "1rem", borderBottom: "2px solid #dee2e6" }}>ID</th>
                  <th style={{ padding: "1rem", borderBottom: "2px solid #dee2e6" }}>Título</th>
                  <th style={{ padding: "1rem", borderBottom: "2px solid #dee2e6" }}>Autor</th>
                  <th style={{ padding: "1rem", borderBottom: "2px solid #dee2e6" }}>Data</th>
                  <th style={{ padding: "1rem", borderBottom: "2px solid #dee2e6" }}>Status</th>
                  <th style={{ padding: "1rem", borderBottom: "2px solid #dee2e6" }}>Ações</th>
                </tr>
              </thead>
              <tbody>
                {noticias.map(noticia => (
                  <tr key={noticia.id} style={{ borderBottom: "1px solid #eee" }}>
                    <td style={{ padding: "1rem" }}>{noticia.id}</td>
                    <td style={{ padding: "1rem", fontWeight: "bold" }}>{noticia.titulo}</td>
                    <td style={{ padding: "1rem" }}>{getAutorNome(noticia.autorId)}</td>
                    <td style={{ padding: "1rem" }}>{noticia.criadoEm}</td>
                    <td style={{ padding: "1rem" }}>
                      <span style={{ 
                        padding: "0.25rem 0.5rem", 
                        borderRadius: "20px", 
                        fontSize: "0.85rem",
                        background: noticia.publicada ? "#d4edda" : "#fff3cd",
                        color: noticia.publicada ? "#155724" : "#856404"
                      }}>
                        {noticia.publicada ? "Publicada" : "Pendente"}
                      </span>
                    </td>
                    <td style={{ padding: "1rem" }}>
                      {!noticia.publicada && (
                        <button style={{ marginRight: "0.5rem", background: "#28a745", color: "#fff", border: "none", padding: "0.4rem 0.8rem", borderRadius: "4px", cursor: "pointer" }}>Publicar</button>
                      )}
                      <button style={{ marginRight: "0.5rem", background: "#007bff", color: "#fff", border: "none", padding: "0.4rem 0.8rem", borderRadius: "4px", cursor: "pointer" }}>Ver</button>
                      <button style={{ background: "#dc3545", color: "#fff", border: "none", padding: "0.4rem 0.8rem", borderRadius: "4px", cursor: "pointer" }}>Recusar</button>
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
