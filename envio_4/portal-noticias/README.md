# 📰 Portal de Notícias

Um portal de notícias completo desenvolvido com **React**, **TypeScript** e **Vite**. O projeto conta com um sistema robusto de gerenciamento de conteúdo, múltiplos perfis de acesso e uma interface moderna e responsiva.

## 🚀 Tecnologias Utilizadas

- **React 18**: Biblioteca para construção de interfaces.
- **TypeScript**: Tipagem estática para maior segurança e produtividade.
- **Vite**: Ferramenta de build extremamente rápida.
- **React Router Dom v7**: Gerenciamento de rotas e navegação.
- **Estilização Inline**: Design moderno com CSS-in-JS (Inline Styles) para facilitar a manutenção e garantir portabilidade.

## 👥 Perfis de Acesso

O portal é segmentado por diferentes níveis de permissão:

1.  **Público**: Acesso à página inicial, leitura de notícias, login e cadastro.
2.  **Leitor**: Perfil personalizado, histórico de comentários e interação.
3.  **Autor**: Criação e gestão de suas próprias notícias (sujeitas à aprovação).
4.  **Editor**: Revisão de notícias pendentes e moderação de comentários.
5.  **SuperAdmin**: Controle total do sistema (Usuários, UFs, Cidades, Tags e Dashboard).

## 🛠️ Funcionalidades Principais

- **Gerenciamento de Notícias**: CRUD completo com categorias e tags.
- **Sistema de Comentários**: Fluxo de aprovação e moderação.
- **Dashboard Administrativo**: Visão geral de estatísticas do portal.
- **Responsividade**: Interface adaptável para dispositivos móveis.
- **Filtros Avançados**: Busca de notícias por cidade, estado e tags.

## 📂 Estrutura de Pastas

```
src/
├── components/    # Componentes reutilizáveis (Layout, UI)
├── data/          # Mock de dados (Simulação de Banco de Dados)
├── pages/         # Páginas organizadas por perfil de acesso
├── types/         # Definições de tipos TypeScript
└── App.tsx        # Configuração principal e rotas
```

## 🔧 Como Executar

1.  Clone o repositório.
2.  Instale as dependências:
    ```bash
    npm install
    ```
3.  Inicie o servidor de desenvolvimento:
    ```bash
    npm run dev
    ```
4.  Acesse `http://localhost:5173` no seu navegador.

---

Desenvolvido com foco em **performance** e **experiência do usuário**.
