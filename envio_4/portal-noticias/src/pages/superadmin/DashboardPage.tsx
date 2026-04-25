import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Sidebar from "../../components/layout/Sidebar";
import { usuarios } from "../../data/usuarios";
import { noticias } from "../../data/noticias";

export default function DashboardPage() {
  const sidebarLinks = [
    { to: "/admin/dashboard", label: "Dashboard" },
    { to: "/admin/usuarios", label: "Usuários" },
    { to: "/admin/ufs", label: "Estados (UFs)" },
    { to: "/admin/cidades", label: "Cidades" },
    { to: "/admin/tags", label: "Tags" },
    { to: "/", label: "Voltar para o Portal" },
  ];

  const totalUsuarios = usuarios.length;
  const totalNoticias = noticias.length;
  const usuariosAtivos = usuarios.filter((u) => u.ativo).length;
  const noticiasPublicadas = noticias.filter((n) => n.publicada).length;

  return (
    <div
      style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
    >
      <Header />
      <div style={{ display: "flex", flex: 1 }}>
        <Sidebar links={sidebarLinks} />
        <main style={{ flex: 1, padding: "2rem" }}>
          <h2>Painel Administrativo</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "1.5rem",
              marginTop: "2rem",
            }}
          >
            <div
              style={{
                background: "#fff",
                padding: "1.5rem",
                borderRadius: "8px",
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                textAlign: "center",
              }}
            >
              <h4 style={{ margin: "0 0 0.5rem", color: "#666" }}>
                Total Usuários
              </h4>
              <p
                style={{
                  fontSize: "2rem",
                  margin: 0,
                  fontWeight: "bold",
                  color: "#007bff",
                }}
              >
                {totalUsuarios}
              </p>
            </div>
            <div
              style={{
                background: "#fff",
                padding: "1.5rem",
                borderRadius: "8px",
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                textAlign: "center",
              }}
            >
              <h4 style={{ margin: "0 0 0.5rem", color: "#666" }}>
                Usuários Ativos
              </h4>
              <p
                style={{
                  fontSize: "2rem",
                  margin: 0,
                  fontWeight: "bold",
                  color: "#28a745",
                }}
              >
                {usuariosAtivos}
              </p>
            </div>
            <div
              style={{
                background: "#fff",
                padding: "1.5rem",
                borderRadius: "8px",
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                textAlign: "center",
              }}
            >
              <h4 style={{ margin: "0 0 0.5rem", color: "#666" }}>
                Total Notícias
              </h4>
              <p
                style={{
                  fontSize: "2rem",
                  margin: 0,
                  fontWeight: "bold",
                  color: "#17a2b8",
                }}
              >
                {totalNoticias}
              </p>
            </div>
            <div
              style={{
                background: "#fff",
                padding: "1.5rem",
                borderRadius: "8px",
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                textAlign: "center",
              }}
            >
              <h4 style={{ margin: "0 0 0.5rem", color: "#666" }}>
                Notícias Publicadas
              </h4>
              <p
                style={{
                  fontSize: "2rem",
                  margin: 0,
                  fontWeight: "bold",
                  color: "#ffc107",
                }}
              >
                {noticiasPublicadas}
              </p>
            </div>
          </div>

          <div
            style={{
              marginTop: "3rem",
              background: "#fff",
              padding: "1.5rem",
              borderRadius: "8px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
          >
            <h3>Últimos Usuários Cadastrados</h3>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                marginTop: "1rem",
              }}
            >
              <thead>
                <tr style={{ background: "#f8f9fa", textAlign: "left" }}>
                  <th
                    style={{
                      padding: "0.75rem",
                      borderBottom: "1px solid #dee2e6",
                    }}
                  >
                    Nome
                  </th>
                  <th
                    style={{
                      padding: "0.75rem",
                      borderBottom: "1px solid #dee2e6",
                    }}
                  >
                    Email
                  </th>
                  <th
                    style={{
                      padding: "0.75rem",
                      borderBottom: "1px solid #dee2e6",
                    }}
                  >
                    Perfil
                  </th>
                  <th
                    style={{
                      padding: "0.75rem",
                      borderBottom: "1px solid #dee2e6",
                    }}
                  >
                    Data
                  </th>
                </tr>
              </thead>
              <tbody>
                {usuarios
                  .slice(-5)
                  .reverse()
                  .map((u) => (
                    <tr key={u.id}>
                      <td
                        style={{
                          padding: "0.75rem",
                          borderBottom: "1px solid #eee",
                        }}
                      >
                        {u.nome}
                      </td>
                      <td
                        style={{
                          padding: "0.75rem",
                          borderBottom: "1px solid #eee",
                        }}
                      >
                        {u.email}
                      </td>
                      <td
                        style={{
                          padding: "0.75rem",
                          borderBottom: "1px solid #eee",
                        }}
                      >
                        {u.perfil}
                      </td>
                      <td
                        style={{
                          padding: "0.75rem",
                          borderBottom: "1px solid #eee",
                        }}
                      >
                        {u.criadoEm}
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
