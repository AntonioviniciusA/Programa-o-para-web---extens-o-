import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Sidebar from "../../components/layout/Sidebar";
import { ufs } from "../../data/ufs";

export default function CrudUFPage() {
  const sidebarLinks = [
    { to: "/admin/dashboard", label: "Dashboard" },
    { to: "/admin/usuarios", label: "Usuários" },
    { to: "/admin/ufs", label: "Estados (UFs)" },
    { to: "/admin/cidades", label: "Cidades" },
    { to: "/admin/tags", label: "Tags" },
    { to: "/", label: "Voltar para o Portal" },
  ];

  return (
    <div
      style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
    >
      <Header />
      <div style={{ display: "flex", flex: 1 }}>
        <Sidebar links={sidebarLinks} />
        <main style={{ flex: 1, padding: "2rem" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "2rem",
            }}
          >
            <h2>Gerenciar Estados (UFs)</h2>
            <button
              style={{
                padding: "0.75rem 1.5rem",
                background: "#28a745",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              + Novo Estado
            </button>
          </div>

          <div
            style={{
              background: "#fff",
              borderRadius: "8px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
              overflow: "hidden",
            }}
          >
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#f8f9fa", textAlign: "left" }}>
                  <th
                    style={{
                      padding: "1rem",
                      borderBottom: "2px solid #dee2e6",
                    }}
                  >
                    ID
                  </th>
                  <th
                    style={{
                      padding: "1rem",
                      borderBottom: "2px solid #dee2e6",
                    }}
                  >
                    Sigla
                  </th>
                  <th
                    style={{
                      padding: "1rem",
                      borderBottom: "2px solid #dee2e6",
                    }}
                  >
                    Nome
                  </th>
                  <th
                    style={{
                      padding: "1rem",
                      borderBottom: "2px solid #dee2e6",
                    }}
                  >
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody>
                {ufs.map((uf) => (
                  <tr key={uf.id} style={{ borderBottom: "1px solid #eee" }}>
                    <td style={{ padding: "1rem" }}>{uf.id}</td>
                    <td style={{ padding: "1rem", fontWeight: "bold" }}>
                      {uf.sigla}
                    </td>
                    <td style={{ padding: "1rem" }}>{uf.nome}</td>
                    <td style={{ padding: "1rem" }}>
                      <button
                        style={{
                          marginRight: "0.5rem",
                          background: "#ffc107",
                          border: "none",
                          padding: "0.4rem 0.8rem",
                          borderRadius: "4px",
                          cursor: "pointer",
                        }}
                      >
                        Editar
                      </button>
                      <button
                        style={{
                          background: "#dc3545",
                          color: "#fff",
                          border: "none",
                          padding: "0.4rem 0.8rem",
                          borderRadius: "4px",
                          cursor: "pointer",
                        }}
                      >
                        Excluir
                      </button>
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
