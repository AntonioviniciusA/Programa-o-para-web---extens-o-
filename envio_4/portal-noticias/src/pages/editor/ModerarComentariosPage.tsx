import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Sidebar from "../../components/layout/Sidebar";
import { comentarios } from "../../data/comentarios";
import { usuarios } from "../../data/usuarios";
import { noticias } from "../../data/noticias";

export default function ModerarComentariosPage() {
  const sidebarLinks = [
    { to: "/editor/painel", label: "Painel Geral" },
    { to: "/editor/noticias", label: "Revisar Notícias" },
    { to: "/editor/comentarios", label: "Moderar Comentários" },
    { to: "/", label: "Voltar para o Portal" },
  ];

  const getAutorNome = (autorId: number) => {
    return usuarios.find(u => u.id === autorId)?.nome || "Desconhecido";
  };

  const getNoticiaTitulo = (noticiaId: number) => {
    return noticias.find(n => n.id === noticiaId)?.titulo || "Notícia não encontrada";
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <div style={{ display: "flex", flex: 1 }}>
        <Sidebar links={sidebarLinks} />
        <main style={{ flex: 1, padding: "2rem" }}>
          <h2>💬 Moderar Comentários</h2>
          <p style={{ color: "#666", marginBottom: "2rem" }}>Aprove ou remova comentários feitos pelos leitores.</p>

          <div style={{ background: "#fff", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)", overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#f8f9fa", textAlign: "left" }}>
                  <th style={{ padding: "1rem", borderBottom: "2px solid #dee2e6" }}>ID</th>
                  <th style={{ padding: "1rem", borderBottom: "2px solid #dee2e6" }}>Comentário</th>
                  <th style={{ padding: "1rem", borderBottom: "2px solid #dee2e6" }}>Autor</th>
                  <th style={{ padding: "1rem", borderBottom: "2px solid #dee2e6" }}>Notícia</th>
                  <th style={{ padding: "1rem", borderBottom: "2px solid #dee2e6" }}>Status</th>
                  <th style={{ padding: "1rem", borderBottom: "2px solid #dee2e6" }}>Ações</th>
                </tr>
              </thead>
              <tbody>
                {comentarios.map(comentario => (
                  <tr key={comentario.id} style={{ borderBottom: "1px solid #eee" }}>
                    <td style={{ padding: "1rem" }}>{comentario.id}</td>
                    <td style={{ padding: "1rem", maxWidth: "300px" }}>
                      <p style={{ margin: 0, fontSize: "0.95rem", fontStyle: "italic" }}>"{comentario.texto}"</p>
                      <small style={{ color: "#888" }}>{comentario.criadoEm}</small>
                    </td>
                    <td style={{ padding: "1rem" }}>{getAutorNome(comentario.autorId)}</td>
                    <td style={{ padding: "1rem", fontSize: "0.85rem" }}>{getNoticiaTitulo(comentario.noticiaId)}</td>
                    <td style={{ padding: "1rem" }}>
                      <span style={{ 
                        padding: "0.25rem 0.5rem", 
                        borderRadius: "20px", 
                        fontSize: "0.85rem",
                        background: comentario.aprovado ? "#d4edda" : "#fff3cd",
                        color: comentario.aprovado ? "#155724" : "#856404"
                      }}>
                        {comentario.aprovado ? "Aprovado" : "Pendente"}
                      </span>
                    </td>
                    <td style={{ padding: "1rem" }}>
                      {!comentario.aprovado && (
                        <button style={{ marginRight: "0.5rem", background: "#28a745", color: "#fff", border: "none", padding: "0.4rem 0.8rem", borderRadius: "4px", cursor: "pointer" }}>Aprovar</button>
                      )}
                      <button style={{ background: "#dc3545", color: "#fff", border: "none", padding: "0.4rem 0.8rem", borderRadius: "4px", cursor: "pointer" }}>Excluir</button>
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
