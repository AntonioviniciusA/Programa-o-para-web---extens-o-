import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();

  const loginRapido = (perfil: string) => {
    // Simula login e redireciona conforme o perfil
    switch (perfil) {
      case "LEITOR": navigate("/leitor/perfil"); break;
      case "AUTOR": navigate("/autor/noticias"); break;
      case "EDITOR": navigate("/editor/painel"); break;
      case "SUPERADMIN": navigate("/admin/dashboard"); break;
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
      <div style={{ width: "400px", boxShadow: "0 0 10px rgba(0,0,0,0.1)", padding: "2rem", borderRadius: "8px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "1.5rem" }}>📰 Portal Notícias</h2>
        <div style={{ marginBottom: "1rem" }}>
          <label>E-mail</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: "100%", padding: "0.5rem", marginTop: "0.25rem" }} />
        </div>
        <div style={{ marginBottom: "1rem" }}>
          <label>Senha</label>
          <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} style={{ width: "100%", padding: "0.5rem", marginTop: "0.25rem" }} />
        </div>
        <div style={{ marginBottom: "1rem" }}>
          <label>
            <input type="checkbox" /> Lembrar-me
          </label>
        </div>
        <button style={{ width: "100%", padding: "0.75rem", background: "#007bff", color: "#fff", border: "none", borderRadius: "4px", fontWeight: "bold", marginBottom: "0.5rem" }}>
          Entrar
        </button>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
          <Link to="/lembrar-senha">Esqueci minha senha</Link>
          <Link to="/cadastro">Não tem conta? Cadastre-se</Link>
        </div>
        <hr />
        <p style={{ margin: "1rem 0", fontWeight: "bold", color: "red" }}>Acesso Rápido (Desenvolvimento)</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
          <button onClick={() => loginRapido("LEITOR")} style={{ border: "2px solid red", background: "#fff", color: "red", padding: "0.5rem", cursor: "pointer" }}>
            LEITOR
          </button>
          <button onClick={() => loginRapido("AUTOR")} style={{ border: "2px solid red", background: "#fff", color: "red", padding: "0.5rem", cursor: "pointer" }}>
            AUTOR
          </button>
          <button onClick={() => loginRapido("EDITOR")} style={{ border: "2px solid red", background: "#fff", color: "red", padding: "0.5rem", cursor: "pointer" }}>
            EDITOR
          </button>
          <button onClick={() => loginRapido("SUPERADMIN")} style={{ border: "2px solid red", background: "#fff", color: "red", padding: "0.5rem", cursor: "pointer" }}>
            SUPERADMIN
          </button>
        </div>
      </div>
    </div>
  );
}
