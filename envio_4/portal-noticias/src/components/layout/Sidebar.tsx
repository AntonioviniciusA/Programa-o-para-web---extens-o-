import { Link } from "react-router-dom";

interface SidebarProps {
  links: { to: string; label: string }[];
}

export default function Sidebar({ links }: SidebarProps) {
  return (
    <aside
      style={{
        width: "200px",
        background: "#f0f0f0",
        padding: "1rem",
        height: "100vh",
      }}
    >
      <nav style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            style={{
              textDecoration: "none",
              color: "#333",
              padding: "0.5rem",
              borderRadius: "4px",
              backgroundColor: "#fff",
            }}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
