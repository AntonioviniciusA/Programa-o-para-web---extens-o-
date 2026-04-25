import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import { noticias } from "../../data/noticias";
import { Link } from "react-router-dom";

export default function HomePage() {
  const publicadas = noticias.filter((n) => n.publicada);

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
        <div style={{ flex: 3 }}>
          <section
            className="hero"
            style={{ position: "relative", marginBottom: "2rem" }}
          >
            <img
              src="https://picsum.photos/1200/400?random=hero"
              alt="Destaque"
              style={{ width: "100%", height: "300px", objectFit: "cover", borderRadius: "8px" }}
            />
            <h2
              style={{
                position: "absolute",
                bottom: "10px",
                left: "20px",
                color: "#fff",
                background: "rgba(0,0,0,0.6)",
                padding: "0.5rem",
                borderRadius: "4px"
              }}
            >
              Notícia em Destaque
            </h2>
            {publicadas.length > 0 && (
              <Link
                to={`/noticia/${publicadas[0].id}`}
                style={{
                  position: "absolute",
                  bottom: "10px",
                  right: "20px",
                  color: "#fff",
                  background: "red",
                  padding: "0.5rem 1rem",
                  textDecoration: "none",
                  borderRadius: "4px",
                  fontWeight: "bold"
                }}
              >
                Ler mais
              </Link>
            )}
          </section>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {publicadas.map((noticia) => (
              <Link
                key={noticia.id}
                to={`/noticia/${noticia.id}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div
                  style={{
                    border: "1px solid #ddd",
                    borderRadius: "8px",
                    overflow: "hidden",
                    transition: "transform 0.2s",
                    background: "#fff",
                    boxShadow: "0 2px 5px rgba(0,0,0,0.05)"
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                >
                  <img
                    src={noticia.imagemCapa}
                    alt={noticia.titulo}
                    style={{ width: "100%", height: "160px", objectFit: "cover" }}
                  />
                  <div style={{ padding: "1rem" }}>
                    <h3 style={{ margin: "0 0 0.5rem", fontSize: "1.1rem" }}>{noticia.titulo}</h3>
                    <p style={{ fontSize: "0.9rem", color: "#666", lineHeight: "1.4" }}>
                      {noticia.subtitulo}
                    </p>
                    <p style={{ fontSize: "0.8rem", marginTop: "1rem", color: "#888" }}>
                      📅 {noticia.criadoEm} • 👁️ {noticia.visualizacoes}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <aside style={{ flex: 1 }}>
          <div style={adBoxStyle}>
            <div>
              <p>ANÚNCIO</p>
              <small>Espaço disponível para publicidade</small>
            </div>
          </div>

          <div
            style={{
              background: "#f9f9f9",
              padding: "1.5rem",
              borderRadius: "8px",
              marginBottom: "1rem",
              border: "1px solid #eee"
            }}
          >
            <h4 style={{ marginTop: 0, borderBottom: "2px solid #007bff", paddingBottom: "0.5rem" }}>
              Trending Topics
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: "1rem 0 0" }}>
              {["#Tecnologia", "#Brasil", "#Economia", "#Saude", "#Educação"].map(topic => (
                <li key={topic} style={{ marginBottom: "0.8rem" }}>
                  <a href="#" style={{ color: "#007bff", textDecoration: "none", fontWeight: "500" }}>{topic}</a>
                </li>
              ))}
            </ul>
          </div>

          <div style={adBoxStyle}>
            <div>
              <p>ANÚNCIO</p>
              <small>300 x 600</small>
            </div>
          </div>
        </aside>
      </main>
      <Footer />
    </div>
  );
}
