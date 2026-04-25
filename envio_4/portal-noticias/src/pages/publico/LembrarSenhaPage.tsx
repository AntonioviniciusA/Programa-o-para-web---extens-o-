import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

export default function LembrarSenhaPage() {
  const [email, setEmail] = useState("");
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnviado(true);
  };

  return (
    <div>
      <Header />
      <main style={{ minHeight: "80vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <div style={{ width: "400px", boxShadow: "0 0 10px rgba(0,0,0,0.1)", padding: "2rem", borderRadius: "8px", background: "#fff" }}>
          <h2 style={{ textAlign: "center", marginBottom: "1.5rem" }}>🔑 Recuperar Senha</h2>
          
          {!enviado ? (
            <form onSubmit={handleSubmit}>
              <p style={{ marginBottom: "1.5rem", color: "#666", fontSize: "0.95rem" }}>
                Informe seu e-mail cadastrado e enviaremos as instruções para você criar uma nova senha.
              </p>
              <div style={{ marginBottom: "1.5rem" }}>
                <label style={{ display: "block", marginBottom: "0.5rem" }}>E-mail</label>
                <input 
                  type="email" 
                  required 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  placeholder="seu@email.com"
                  style={{ width: "100%", padding: "0.75rem", border: "1px solid #ddd", borderRadius: "4px" }} 
                />
              </div>
              <button type="submit" style={{ width: "100%", padding: "0.75rem", background: "#007bff", color: "#fff", border: "none", borderRadius: "4px", fontWeight: "bold", cursor: "pointer", marginBottom: "1rem" }}>
                Enviar link de recuperação
              </button>
            </form>
          ) : (
            <div style={{ textAlign: "center", padding: "1rem 0" }}>
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📧</div>
              <h3 style={{ color: "#28a745", marginBottom: "1rem" }}>E-mail enviado!</h3>
              <p style={{ color: "#666", marginBottom: "1.5rem" }}>
                Verifique sua caixa de entrada (<strong>{email}</strong>) e siga as instruções para redefinir sua senha.
              </p>
            </div>
          )}

          <div style={{ textAlign: "center", fontSize: "0.9rem", borderTop: "1px solid #eee", paddingTop: "1rem" }}>
            <Link to="/login" style={{ color: "#007bff", textDecoration: "none" }}>Voltar para o Login</Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
