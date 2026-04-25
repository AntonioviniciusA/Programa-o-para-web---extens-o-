import { useParams } from "react-router-dom";
import { noticias } from "../../data/noticias";
import { comentarios } from "../../data/comentarios";
import { usuarios } from "../../data/usuarios";
import { tags } from "../../data/tags";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

export default function DetalheNoticiaPage() {
  const { id } = useParams<{ id: string }>();
  const noticia = noticias.find((n) => n.id === Number(id));

  if (!noticia) return <p>Notícia não encontrada.</p>;

  const autor = usuarios.find((u) => u.id === noticia.autorId);
  const tagsNoticia = tags.filter((t) => noticia.tags.includes(t.id));
  const comentariosNoticia = comentarios.filter(
    (c) => c.noticiaId === noticia.id && c.aprovado,
  );

  const adBoxStyle: React.CSSProperties = {
    background: "#f0f0f0",
    border: "2px dashed #ccc",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#888",
    fontSize: "0.9rem",
    fontWeight: "bold",
    marginBottom: "1rem",
    minHeight: "250px",
    padding: "1rem",
    textAlign: "center"
  };

  return (
    <div>
      <Header />
      <main
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "1rem",
          display: "flex",
          gap: "2rem",
        }}
      >
        <div style={{ flex: 2 }}>
          <img
            src={noticia.imagemCapa}
            alt={noticia.titulo}
            style={{
              width: "100%",
              height: "400px",
              objectFit: "cover",
              borderRadius: "8px",
            }}
          />
          <h1>{noticia.titulo}</h1>
          <h2 style={{ color: "#666", fontWeight: "normal" }}>
            {noticia.subtitulo}
          </h2>
          <div
            style={{
              display: "flex",
              gap: "1rem",
              alignItems: "center",
              marginBottom: "1rem",
            }}
          >
            <img
              src={`https://i.pravatar.cc/40?u=${autor?.id}`}
              alt="avatar"
              style={{ borderRadius: "50%" }}
            />
            <span>{autor?.nome}</span>
            <span>{noticia.criadoEm}</span>
            <span>{noticia.visualizacoes} visualizações</span>
          </div>
          <div style={{ marginBottom: "1rem" }}>
            {tagsNoticia.map((tag) => (
              <span
                key={tag.id}
                style={{
                  background: "#007bff",
                  color: "#fff",
                  padding: "0.2rem 0.5rem",
                  borderRadius: "12px",
                  marginRight: "0.5rem",
                  fontSize: "0.8rem",
                }}
              >
                {tag.nome}
              </span>
            ))}
          </div>
          <p style={{ lineHeight: "1.6", fontSize: "1.1rem" }}>{noticia.conteudo}</p>

          <div style={{ margin: "2rem 0", padding: "1.5rem", background: "#f8f9fa", borderRadius: "8px" }}>
             <p style={{ margin: 0, fontStyle: "italic", color: "#666" }}>
                "Esta é uma notícia completa com conteúdo simulado para fins de demonstração do layout do portal de notícias."
             </p>
          </div>

          <h3 style={{ borderBottom: "2px solid #eee", paddingBottom: "0.5rem" }}>Comentários</h3>
          {comentariosNoticia.map((c) => {
            const user = usuarios.find((u) => u.id === c.autorId);
            return (
              <div
                key={c.id}
                style={{
                  borderBottom: "1px solid #ddd",
                  padding: "1rem 0",
                  display: "flex",
                  gap: "1rem",
                  alignItems: "start",
                }}
              >
                <img
                  src={`https://i.pravatar.cc/30?u=${user?.id}`}
                  alt="avatar"
                  style={{ borderRadius: "50%" }}
                />
                <div>
                  <strong>{user?.nome}</strong>
                  <span
                    style={{
                      marginLeft: "1rem",
                      fontSize: "0.8rem",
                      color: "#888",
                    }}
                  >
                    {c.criadoEm}
                  </span>
                  <p style={{ marginTop: "0.5rem" }}>{c.texto}</p>
                </div>
              </div>
            );
          })}
        </div>
        <aside style={{ flex: 1 }}>
          <div style={adBoxStyle}>
             <div>
                <p>ADS</p>
                <small>Publicidade Lateral</small>
             </div>
          </div>

          <div
            style={{
              background: "#f9f9f9",
              padding: "1rem",
              borderRadius: "8px",
              marginBottom: "1rem",
              border: "1px solid #eee"
            }}
          >
            <h4 style={{ marginTop: 0 }}>Sobre o Autor</h4>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
              <img
                src={`https://i.pravatar.cc/60?u=${autor?.id}`}
                alt="avatar"
                style={{ borderRadius: "50%" }}
              />
              <p style={{ fontWeight: "bold", margin: 0 }}>{autor?.nome}</p>
            </div>
            <p style={{ fontSize: "0.9rem", color: "#666" }}>{autor?.bio || "Autor contribuinte do Portal Notícias, focado em trazer as melhores informações para você."}</p>
          </div>

          <div style={adBoxStyle}>
             <div>
                <p>ADS</p>
                <small>Banner Vertical</small>
             </div>
          </div>
        </aside>
      </main>
      <Footer />
    </div>
  );
}
