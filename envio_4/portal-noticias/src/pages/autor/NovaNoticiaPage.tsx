import { useState } from "react";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Sidebar from "../../components/layout/Sidebar";
import { tags } from "../../data/tags";
import { useNavigate } from "react-router-dom";

export default function NovaNoticiaPage() {
  const navigate = useNavigate();
  const [titulo, setTitulo] = useState("");
  const [subtitulo, setSubtitulo] = useState("");
  const [conteudo, setConteudo] = useState("");
  const [imagemCapa, setImagemCapa] = useState("");
  const [tagsSelecionadas, setTagsSelecionadas] = useState<number[]>([]);

  const sidebarLinks = [
    { to: "/autor/noticias", label: "Minhas Notícias" },
    { to: "/autor/nova-noticia", label: "Nova Notícia" },
    { to: "/", label: "Voltar para o Portal" },
  ];

  const handleTagToggle = (tagId: number) => {
    if (tagsSelecionadas.includes(tagId)) {
      setTagsSelecionadas(tagsSelecionadas.filter(id => id !== tagId));
    } else {
      setTagsSelecionadas([...tagsSelecionadas, tagId]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Notícia enviada para revisão! (Simulação)");
    navigate("/autor/noticias");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <div style={{ display: "flex", flex: 1 }}>
        <Sidebar links={sidebarLinks} />
        <main style={{ flex: 1, padding: "2rem" }}>
          <h2>✍️ Criar Nova Notícia</h2>
          <form onSubmit={handleSubmit} style={{ background: "#fff", padding: "2rem", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)", marginTop: "1.5rem" }}>
            <div style={{ marginBottom: "1.5rem" }}>
              <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>Título da Notícia</label>
              <input 
                type="text" 
                required 
                value={titulo} 
                onChange={(e) => setTitulo(e.target.value)} 
                placeholder="Ex: Nova Descoberta Científica"
                style={{ width: "100%", padding: "0.75rem", border: "1px solid #ddd", borderRadius: "4px" }} 
              />
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>Subtítulo / Resumo</label>
              <input 
                type="text" 
                required 
                value={subtitulo} 
                onChange={(e) => setSubtitulo(e.target.value)} 
                placeholder="Uma breve descrição da notícia"
                style={{ width: "100%", padding: "0.75rem", border: "1px solid #ddd", borderRadius: "4px" }} 
              />
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>URL da Imagem de Capa</label>
              <input 
                type="text" 
                required 
                value={imagemCapa} 
                onChange={(e) => setImagemCapa(e.target.value)} 
                placeholder="https://exemplo.com/imagem.jpg"
                style={{ width: "100%", padding: "0.75rem", border: "1px solid #ddd", borderRadius: "4px" }} 
              />
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>Conteúdo da Notícia</label>
              <textarea 
                required 
                rows={10}
                value={conteudo} 
                onChange={(e) => setConteudo(e.target.value)} 
                placeholder="Escreva o texto completo da notícia aqui..."
                style={{ width: "100%", padding: "0.75rem", border: "1px solid #ddd", borderRadius: "4px", resize: "vertical" }} 
              />
            </div>

            <div style={{ marginBottom: "2rem" }}>
              <label style={{ display: "block", marginBottom: "1rem", fontWeight: "bold" }}>Tags</label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {tags.map(tag => (
                  <button
                    key={tag.id}
                    type="button"
                    onClick={() => handleTagToggle(tag.id)}
                    style={{
                      padding: "0.5rem 1rem",
                      borderRadius: "20px",
                      border: "1px solid #007bff",
                      background: tagsSelecionadas.includes(tag.id) ? "#007bff" : "#fff",
                      color: tagsSelecionadas.includes(tag.id) ? "#fff" : "#007bff",
                      cursor: "pointer",
                      fontSize: "0.9rem",
                      transition: "all 0.2s"
                    }}
                  >
                    {tag.nome}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", gap: "1rem" }}>
              <button 
                type="submit" 
                style={{ padding: "1rem 2rem", background: "#28a745", color: "#fff", border: "none", borderRadius: "4px", fontWeight: "bold", cursor: "pointer", fontSize: "1rem" }}
              >
                Enviar para Revisão
              </button>
              <button 
                type="button" 
                onClick={() => navigate("/autor/noticias")}
                style={{ padding: "1rem 2rem", background: "#6c757d", color: "#fff", border: "none", borderRadius: "4px", fontWeight: "bold", cursor: "pointer", fontSize: "1rem" }}
              >
                Cancelar
              </button>
            </div>
          </form>
        </main>
      </div>
      <Footer />
    </div>
  );
}
