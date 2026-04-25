import type { Noticia } from "../types";

export const noticias: Noticia[] = [
  {
    id: 1,
    titulo: "Nova Descoberta Científica",
    subtitulo: "Cientistas encontram evidências de água em Marte.",
    conteudo: "Uma nova pesquisa publicada hoje revela que existem depósitos de gelo significativos sob a superfície de Marte, o que pode mudar nossa compreensão sobre a habitabilidade do planeta vermelho...",
    autorId: 6, // Laura Autora
    cidadeId: 25, // São Paulo
    imagemCapa: "https://picsum.photos/800/400?random=1",
    publicada: true,
    visualizacoes: 1500,
    criadoEm: "2024-04-20",
    atualizadoEm: "2024-04-21",
    tags: [9, 3] // Ciência, Tecnologia
  },
  {
    id: 2,
    titulo: "Avanços na Inteligência Artificial",
    subtitulo: "IA agora consegue compor sinfonias complexas.",
    conteudo: "Um novo modelo de IA desenvolvido por pesquisadores em Berlim demonstrou a capacidade de criar composições musicais que são indistinguíveis das obras de grandes mestres clássicos...",
    autorId: 7, // Marcos Autor
    cidadeId: 13, // Belo Horizonte
    imagemCapa: "https://picsum.photos/800/400?random=2",
    publicada: true,
    visualizacoes: 850,
    criadoEm: "2024-04-22",
    atualizadoEm: "2024-04-22",
    tags: [3, 9] // Tecnologia, Ciência
  },
  {
    id: 3,
    titulo: "Economia Global em 2024",
    subtitulo: "Mercados mostram resiliência após crises recentes.",
    conteudo: "Apesar das incertezas geopolíticas, os principais indicadores econômicos globais apontam para uma recuperação estável no segundo trimestre de 2024...",
    autorId: 9, // Paulo Autor
    cidadeId: 16, // Curitiba
    imagemCapa: "https://picsum.photos/800/400?random=3",
    publicada: true,
    visualizacoes: 2100,
    criadoEm: "2024-04-24",
    atualizadoEm: "2024-04-24",
    tags: [6] // Economia
  },
  {
    id: 4,
    titulo: "Final do Campeonato Nacional de Futebol",
    subtitulo: "Duelo decisivo promete agitar o final de semana.",
    conteudo: "As duas maiores equipes do país se enfrentam no próximo domingo na grande final do campeonato nacional. A expectativa é de estádio lotado e recorde de audiência na TV...",
    autorId: 10, // Ricardo Autor
    cidadeId: 19, // Porto Alegre
    imagemCapa: "https://picsum.photos/800/400?random=4",
    publicada: true,
    visualizacoes: 3500,
    criadoEm: "2024-04-25",
    atualizadoEm: "2024-04-25",
    tags: [5] // Esportes
  },
  {
    id: 5,
    titulo: "Exposição de Arte Moderna abre as portas",
    subtitulo: "Obras de artistas renomados estão em exibição na capital.",
    conteudo: "O museu de arte moderna inaugurou hoje uma nova exposição que reúne mais de 100 obras de artistas contemporâneos. A mostra ficará aberta ao público por três meses...",
    autorId: 8, // Ana Autora
    cidadeId: 25, // São Paulo
    imagemCapa: "https://picsum.photos/800/400?random=5",
    publicada: true,
    visualizacoes: 1200,
    criadoEm: "2024-04-25",
    atualizadoEm: "2024-04-25",
    tags: [7] // Cultura
  },
  {
    id: 6,
    titulo: "Nova Lei Ambiental entra em vigor",
    subtitulo: "Regras mais rígidas buscam reduzir a emissão de carbono.",
    conteudo: "A partir desta segunda-feira, as empresas deverão seguir novos protocolos de sustentabilidade estabelecidos pelo governo. A medida visa cumprir metas internacionais de preservação...",
    autorId: 6,
    cidadeId: 2, // Brasília
    imagemCapa: "https://picsum.photos/800/400?random=6",
    publicada: true,
    visualizacoes: 950,
    criadoEm: "2024-04-26",
    atualizadoEm: "2024-04-26",
    tags: [1, 9] // Política, Ciência
  },
  {
    id: 7,
    titulo: "Festival de Cinema divulga vencedores",
    subtitulo: "Produções independentes ganham destaque na premiação.",
    conteudo: "O festival internacional de cinema encerrou sua 30ª edição premiando filmes que exploram temas sociais profundos. O grande vencedor foi um documentário sobre comunidades isoladas...",
    autorId: 8,
    cidadeId: 22, // Rio de Janeiro
    imagemCapa: "https://picsum.photos/800/400?random=7",
    publicada: true,
    visualizacoes: 1800,
    criadoEm: "2024-04-26",
    atualizadoEm: "2024-04-26",
    tags: [7, 10] // Cultura, Educação
  },
  {
    id: 8,
    titulo: "Lançamento do Novo Smartphone Premium",
    subtitulo: "Aparelho promete revolucionar a fotografia móvel.",
    conteudo: "A gigante da tecnologia anunciou seu novo flagship com um sistema de câmeras quádruplas e processamento dedicado para IA, prometendo fotos profissionais em qualquer condição...",
    autorId: 7,
    cidadeId: 25,
    imagemCapa: "https://picsum.photos/800/400?random=8",
    publicada: true,
    visualizacoes: 4200,
    criadoEm: "2024-04-27",
    atualizadoEm: "2024-04-27",
    tags: [3] // Tecnologia
  },
  {
    id: 9,
    titulo: "Mudanças no Sistema Educacional",
    subtitulo: "Novas diretrizes focam no ensino tecnológico e prático.",
    conteudo: "O Ministério da Educação apresentou um novo plano que prioriza habilidades práticas e letramento digital desde as séries iniciais, buscando preparar melhor os jovens para o mercado...",
    autorId: 10,
    cidadeId: 2,
    imagemCapa: "https://picsum.photos/800/400?random=9",
    publicada: true,
    visualizacoes: 1100,
    criadoEm: "2024-04-27",
    atualizadoEm: "2024-04-27",
    tags: [10, 1] // Educação, Política
  },
  {
    id: 10,
    titulo: "Descoberta Arqueológica em Minas Gerais",
    subtitulo: "Artefatos de 3 mil anos são encontrados em caverna.",
    conteudo: "Arqueólogos descobriram uma série de utensílios e pinturas rupestres que indicam a presença de civilizações complexas muito antes do que se imaginava na região central do país...",
    autorId: 6,
    cidadeId: 13,
    imagemCapa: "https://picsum.photos/800/400?random=10",
    publicada: true,
    visualizacoes: 2300,
    criadoEm: "2024-04-28",
    atualizadoEm: "2024-04-28",
    tags: [9, 7] // Ciência, Cultura
  }
];
