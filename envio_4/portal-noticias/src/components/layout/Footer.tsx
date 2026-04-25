import { Link } from "react-router-dom";
import { useState } from "react";

export default function Footer() {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  const footerStyle: React.CSSProperties = {
    background: "linear-gradient(180deg, #1e1e2f, #12121e)",
    color: "#fff",
    padding: "3rem 2rem 1.5rem",
    marginTop: "auto",
    boxShadow: "0 -4px 10px rgba(0, 0, 0, 0.2)",
  };

  const containerStyle: React.CSSProperties = {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "2rem",
    textAlign: "left",
  };

  const sectionStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: "0.8rem",
  };

  const titleStyle: React.CSSProperties = {
    fontSize: "1.2rem",
    fontWeight: "bold",
    marginBottom: "0.5rem",
    color: "#00c6ff",
    borderBottom: "2px solid #2c2c54",
    paddingBottom: "0.5rem",
    width: "fit-content",
  };

  const getLinkStyle = (id: string): React.CSSProperties => ({
    color: hoveredLink === id ? "#fff" : "#aaa",
    textDecoration: "none",
    fontSize: "0.95rem",
    transition: "all 0.3s ease",
    transform: hoveredLink === id ? "translateX(5px)" : "translateX(0)",
    display: "inline-block",
  });

  const copyrightStyle: React.CSSProperties = {
    marginTop: "3rem",
    paddingTop: "1.5rem",
    borderTop: "1px solid #2c2c54",
    textAlign: "center",
    fontSize: "0.85rem",
    color: "#666",
  };

  const socialLinksStyle: React.CSSProperties = {
    display: "flex",
    gap: "1rem",
    marginTop: "0.5rem",
  };

  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        {/* Sobre */}
        <div style={sectionStyle}>
          <h4 style={titleStyle}>📰 Portal Notícias</h4>
          <p style={{ fontSize: "0.9rem", color: "#aaa", lineHeight: "1.6" }}>
            Sua fonte confiável de informações em tempo real. Notícias locais,
            nacionais e internacionais com transparência e agilidade.
          </p>
          <div style={socialLinksStyle}>
            {["Facebook", "Twitter", "Instagram", "LinkedIn"].map((social) => (
              <a
                key={social}
                href={`#${social.toLowerCase()}`}
                style={{
                  color: "#aaa",
                  textDecoration: "none",
                  fontSize: "1.2rem",
                }}
                title={social}
              >
                ●
              </a>
            ))}
          </div>
        </div>

        {/* Links Rápidos */}
        <div style={sectionStyle}>
          <h4 style={titleStyle}>Links Rápidos</h4>
          <Link
            to="/"
            style={getLinkStyle("home")}
            onMouseEnter={() => setHoveredLink("home")}
            onMouseLeave={() => setHoveredLink(null)}
          >
            Página Inicial
          </Link>
          <Link
            to="/login"
            style={getLinkStyle("login")}
            onMouseEnter={() => setHoveredLink("login")}
            onMouseLeave={() => setHoveredLink(null)}
          >
            Área do Usuário
          </Link>
          <Link
            to="/cadastro"
            style={getLinkStyle("cadastro")}
            onMouseEnter={() => setHoveredLink("cadastro")}
            onMouseLeave={() => setHoveredLink(null)}
          >
            Criar Conta
          </Link>
        </div>

        {/* Categorias */}
        <div style={sectionStyle}>
          <h4 style={titleStyle}>Categorias</h4>
          {["Política", "Economia", "Esportes", "Tecnologia", "Cultura"].map(
            (cat) => (
              <a
                key={cat}
                href={`#${cat.toLowerCase()}`}
                style={getLinkStyle(cat)}
                onMouseEnter={() => setHoveredLink(cat)}
                onMouseLeave={() => setHoveredLink(null)}
              >
                {cat}
              </a>
            ),
          )}
        </div>

        {/* Contato */}
        <div style={sectionStyle}>
          <h4 style={titleStyle}>Contato</h4>
          <p style={{ fontSize: "0.9rem", color: "#aaa" }}>
            📍 Av. Paulista, 1000 - SP
          </p>
          <p style={{ fontSize: "0.9rem", color: "#aaa" }}>
            📧 contato@portalnoticias.com
          </p>
          <p style={{ fontSize: "0.9rem", color: "#aaa" }}>
            📞 (11) 99999-9999
          </p>
        </div>
      </div>

      <div style={copyrightStyle}>
        <p>
          © {new Date().getFullYear()} Portal Notícias - Todos os direitos
          reservados.
        </p>
        <div style={{ marginTop: "0.5rem" }}>
          <a
            href="#termos"
            style={{
              color: "#666",
              textDecoration: "none",
              marginRight: "1rem",
            }}
          >
            Termos de Uso
          </a>
          <a
            href="#privacidade"
            style={{ color: "#666", textDecoration: "none" }}
          >
            Política de Privacidade
          </a>
        </div>
      </div>
    </footer>
  );
}
