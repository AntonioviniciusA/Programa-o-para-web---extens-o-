import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Header() {
  const [isHoveredLogo, setIsHoveredLogo] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const headerStyle: React.CSSProperties = {
    background: "linear-gradient(90deg, #1e1e2f, #2c2c54)",
    color: "#fff",
    padding: "0.8rem 2rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  };

  const logoStyle: React.CSSProperties = {
    fontSize: "1.6rem",
    fontWeight: "bold",
    textDecoration: "none",
    color: "#fff",
    transition: "transform 0.2s ease",
    transform: isHoveredLogo ? "scale(1.05)" : "scale(1)",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  };

  const navStyle: React.CSSProperties = {
    display: isMobile ? "none" : "flex",
    gap: "1.5rem",
  };

  const getLinkStyle = (path: string): React.CSSProperties => ({
    color: hoveredLink === path ? "#fff" : "#ddd",
    textDecoration: "none",
    fontWeight: 500,
    position: "relative",
    transition: "color 0.3s",
    paddingBottom: "4px",
    borderBottom:
      hoveredLink === path ? "2px solid #00c6ff" : "2px solid transparent",
  });

  const menuButtonStyle: React.CSSProperties = {
    display: isMobile ? "block" : "none",
    fontSize: "1.8rem",
    background: "none",
    border: "none",
    color: "#fff",
    cursor: "pointer",
  };

  return (
    <header style={headerStyle}>
      <Link
        to="/"
        style={logoStyle}
        onMouseEnter={() => setIsHoveredLogo(true)}
        onMouseLeave={() => setIsHoveredLogo(false)}
      >
        <span>📰</span> Portal Notícias
      </Link>

      <nav style={navStyle}>
        <Link
          to="/"
          style={getLinkStyle("/")}
          onMouseEnter={() => setHoveredLink("/")}
          onMouseLeave={() => setHoveredLink(null)}
        >
          Home
        </Link>
        <Link
          to="/login"
          style={getLinkStyle("/login")}
          onMouseEnter={() => setHoveredLink("/login")}
          onMouseLeave={() => setHoveredLink(null)}
        >
          Login
        </Link>
        <Link
          to="/cadastro"
          style={getLinkStyle("/cadastro")}
          onMouseEnter={() => setHoveredLink("/cadastro")}
          onMouseLeave={() => setHoveredLink(null)}
        >
          Cadastro
        </Link>
      </nav>

      <button style={menuButtonStyle}>☰</button>
    </header>
  );
}
