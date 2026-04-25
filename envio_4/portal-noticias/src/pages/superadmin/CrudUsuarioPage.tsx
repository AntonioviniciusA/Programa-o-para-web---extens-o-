import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Sidebar from "../../components/layout/Sidebar";
import { usuarios } from "../../data/usuarios";

export default function CrudUsuarioPage() {
  const sidebarLinks = [
    { to: "/admin/dashboard", label: "Dashboard" },
    { to: "/admin/usuarios", label: "Usuários" },
    { to: "/admin/ufs", label: "Estados (UFs)" },
    { to: "/admin/cidades", label: "Cidades" },
    { to: "/admin/tags", label: "Tags" },
    { to: "/", label: "Voltar para o Portal" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <div style={{ display: "flex", flex: 1 }}>
        <Sidebar links={sidebarLinks} />
        <main style={{ flex: 1, padding: "2rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
            <h2>Gerenciar Usuários</h2>
            <button style={{ padding: "0.75rem 1.5rem", background: "#28a745", color: "#fff", border: "none", borderRadius: "4px", fontWeight: "bold", cursor: "pointer" }}>
              + Novo Usuário
            </button>
          </div>

          <div style={{ background: "#fff", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)", overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#f8f9fa", textAlign: "left" }}>
                  <th style={{ padding: "1rem", borderBottom: "2px solid #dee2e6" }}>ID</th>
                  <th style={{ padding: "1rem", borderBottom: "2px solid #dee2e6" }}>Nome</th>
                  <th style={{ padding: "1rem", borderBottom: "2px solid #dee2e6" }}>E-mail</th>
                  <th style={{ padding: "1rem", borderBottom: "2px solid #dee2e6" }}>Perfil</th>
                  <th style={{ padding: "1rem", borderBottom: "2px solid #dee2e6" }}>Status</th>
                  <th style={{ padding: "1rem", borderBottom: "2px solid #dee2e6" }}>Ações</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map(user => (
                  <tr key={user.id} style={{ borderBottom: "1px solid #eee" }}>
                    <td style={{ padding: "1rem" }}>{user.id}</td>
                    <td style={{ padding: "1rem", fontWeight: "bold" }}>{user.nome}</td>
                    <td style={{ padding: "1rem" }}>{user.email}</td>
                    <td style={{ padding: "1rem" }}>
                      <span style={{ 
                        padding: "0.25rem 0.5rem", 
                        borderRadius: "4px", 
                        fontSize: "0.85rem",
                        background: user.perfil === "SUPERADMIN" ? "#343a40" : user.perfil === "EDITOR" ? "#17a2b8" : user.perfil === "AUTOR" ? "#007bff" : "#6c757d",
                        color: "#fff"
                      }}>
                        {user.perfil}
                      </span>
                    </td>
                    <td style={{ padding: "1rem" }}>
                      <span style={{ 
                        padding: "0.25rem 0.5rem", 
                        borderRadius: "20px", 
                        fontSize: "0.85rem",
                        background: user.ativo ? "#d4edda" : "#f8d7da",
                        color: user.ativo ? "#155724" : "#721c24"
                      }}>
                        {user.ativo ? "Ativo" : "Inativo"}
                      </span>
                    </td>
                    <td style={{ padding: "1rem" }}>
                      <button style={{ marginRight: "0.5rem", background: "#ffc107", border: "none", padding: "0.4rem 0.8rem", borderRadius: "4px", cursor: "pointer" }}>Editar</button>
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
