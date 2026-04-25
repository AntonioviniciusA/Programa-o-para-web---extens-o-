import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/publico/HomePage";
import LoginPage from "./pages/publico/LoginPage";
import CadastroPage from "./pages/publico/CadastroPage";
import LembrarSenhaPage from "./pages/publico/LembrarSenhaPage";
import DetalheNoticiaPage from "./pages/publico/DetalheNoticiaPage";
import PerfilLeitorPage from "./pages/leitor/PerfilLeitorPage";
import ComentarLeitorPage from "./pages/leitor/ComentarLeitorPage";
import MinhasNoticiasPage from "./pages/autor/MinhasNoticiasPage";
import NovaNoticiaPage from "./pages/autor/NovaNoticiaPage";
import PainelEditorPage from "./pages/editor/PainelEditorPage";
import RevisarNoticiasPage from "./pages/editor/RevisarNoticiasPage";
import ModerarComentariosPage from "./pages/editor/ModerarComentariosPage";
import DashboardPage from "./pages/superadmin/DashboardPage";
import CrudUFPage from "./pages/superadmin/CrudUFPage";
import CrudUsuarioPage from "./pages/superadmin/CrudUsuarioPage";
import CrudCidadePage from "./pages/superadmin/CrudCidadePage";
import CrudTagPage from "./pages/superadmin/CrudTagPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Público */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/cadastro" element={<CadastroPage />} />
        <Route path="/lembrar-senha" element={<LembrarSenhaPage />} />
        <Route path="/noticia/:id" element={<DetalheNoticiaPage />} />

        {/* Leitor */}
        <Route path="/leitor/perfil" element={<PerfilLeitorPage />} />
        <Route
          path="/leitor/comentar/:noticiaId"
          element={<ComentarLeitorPage />}
        />

        {/* Autor */}
        <Route path="/autor/noticias" element={<MinhasNoticiasPage />} />
        <Route path="/autor/nova-noticia" element={<NovaNoticiaPage />} />

        {/* Editor */}
        <Route path="/editor/painel" element={<PainelEditorPage />} />
        <Route path="/editor/noticias" element={<RevisarNoticiasPage />} />
        <Route
          path="/editor/comentarios"
          element={<ModerarComentariosPage />}
        />

        {/* SuperAdmin */}
        <Route path="/admin/dashboard" element={<DashboardPage />} />
        <Route path="/admin/ufs" element={<CrudUFPage />} />
        <Route path="/admin/usuarios" element={<CrudUsuarioPage />} />
        <Route path="/admin/cidades" element={<CrudCidadePage />} />
        <Route path="/admin/tags" element={<CrudTagPage />} />

        {/* Fallback */}
        <Route path="*" element={<h1>Página não encontrada</h1>} />
      </Routes>
    </BrowserRouter>
  );
}
