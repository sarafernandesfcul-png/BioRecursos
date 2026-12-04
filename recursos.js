/* =====================================================================
   BioRecursos · BASE DE DADOS
   ---------------------------------------------------------------------
   Este é o ÚNICO ficheiro que precisas de editar para adicionar recursos.

   Para adicionar um recurso novo:
   1. (Opcional) Coloca o ficheiro na pasta  ficheiros/<ano>ano/
      ex.: ficheiros/9ano/sistema-digestivo.pptx
   2. Copia um dos blocos { ... } da lista RECURSOS (lá em baixo),
      cola-o NO TOPO da lista e altera os campos.
   3. Guarda (commit). O site atualiza-se sozinho em 1-2 minutos.

   Dica: a página "adicionar.html" do site gera o bloco por ti.

   Campos de cada recurso:
     titulo     (obrigatório) texto
     ano        (obrigatório) 5, 6, 7, 8, 9, 10, 11 ou 12
     tipo       (obrigatório) ppt | resumo | cartas | escape | quiz | ficha | padlet | link
     tema       (obrigatório) um dos temas do ano (ver ANOS abaixo)
     descricao  texto curto
     link       caminho do ficheiro (ex.: "ficheiros/9ano/x.pdf")
                ou endereço externo (Padlet, Kahoot, Genially, Google Drive…)
                → links que começam por http aparecem com a etiqueta 🌐 EXTERNO
     fonte      (opcional, para externos) quem fez / de onde vem
                ex.: "Genially · Prof. Rui", "PhET", "Wordwall"
                se não puseres nada, mostra o nome do site (ex.: genially.com)
     solucoes   (opcional) link para soluções / correção
     autor      (opcional) nome de quem fez
     data       "AAAA-MM-DD" — recursos com menos de 30 dias aparecem como NOVO
   ===================================================================== */

const TIPOS = {
  ppt:    { nome: "Apresentações",  singular: "Apresentação", emoji: "📊", cor: "#5b8def" },
  resumo: { nome: "Resumos",        singular: "Resumo",       emoji: "📝", cor: "#58b947" },
  cartas: { nome: "Jogos de cartas",singular: "Jogo de cartas",emoji: "🃏", cor: "#e85d75" },
  escape: { nome: "Escape rooms",   singular: "Escape room",  emoji: "🗝️", cor: "#7e46b8" },
  quiz:   { nome: "Quizzes",        singular: "Quiz",         emoji: "❓", cor: "#f39c12" },
  ficha:  { nome: "Fichas",         singular: "Ficha",        emoji: "📄", cor: "#3a9aa5" },
  padlet: { nome: "Padlets",        singular: "Padlet",       emoji: "📌", cor: "#ff8a5b" },
  link:   { nome: "Links úteis",    singular: "Link útil",    emoji: "🔗", cor: "#3d4a5c" }
};

const ANOS = {
  5:  { disciplina: "Ciências Naturais", ciclo: "2.º Ciclo", cor: "#58b947", icone: "flor",
        temas: ["A água, o ar, as rochas e o solo", "Diversidade de seres vivos", "Unidade na diversidade (célula)"] },
  6:  { disciplina: "Ciências Naturais", ciclo: "2.º Ciclo", cor: "#ff8a5b", icone: "macieira",
        temas: ["Alimentação e digestão", "Respiração e circulação", "Reprodução humana", "Trocas nutricionais nas plantas", "Microrganismos"] },
  7:  { disciplina: "Ciências Naturais", ciclo: "3.º Ciclo", cor: "#e85d75", icone: "vulcao",
        temas: ["Dinâmica externa da Terra", "Estrutura e dinâmica interna da Terra", "Consequências da dinâmica interna", "História da Terra"] },
  8:  { disciplina: "Ciências Naturais", ciclo: "3.º Ciclo", cor: "#3a9aa5", icone: "arvore",
        temas: ["Sistema Terra: da célula à biodiversidade", "Ecossistemas", "Gestão sustentável dos recursos"] },
  9:  { disciplina: "Ciências Naturais", ciclo: "3.º Ciclo", cor: "#b67be6", icone: "coracao",
        temas: ["Saúde individual e comunitária", "Organismo humano em equilíbrio", "Transmissão da vida"] },
  10: { disciplina: "Biologia e Geologia", ciclo: "Secundário", cor: "#5b8def", icone: "celula",
        temas: ["Diversidade na biosfera", "Obtenção de matéria", "Distribuição de matéria", "Transformação e utilização de energia", "Regulação nos seres vivos"] },
  11: { disciplina: "Biologia e Geologia", ciclo: "Secundário", cor: "#f39c12", icone: "adn",
        temas: ["Crescimento e renovação celular", "Reprodução", "Evolução biológica", "Sistemática dos seres vivos"] },
  12: { disciplina: "Biologia", ciclo: "Secundário", cor: "#2f7d32", icone: "microscopio",
        temas: ["Reprodução e manipulação da fertilidade", "Património genético", "Imunidade e controlo de doenças", "Produção de alimentos e sustentabilidade", "Preservar e recuperar o ambiente"] }
};

const RECURSOS = [
  /* ↓↓↓ ADICIONA OS RECURSOS NOVOS AQUI EM CIMA ↓↓↓ */

  /* Exemplo de recurso EXTERNO (uma escape room feita por outra pessoa):
  {
    titulo: "Escape room: o mistério da célula",
    ano: 10, tipo: "escape", tema: "Diversidade na biosfera",
    descricao: "Escape room digital encontrada online, ótima para introduzir o tema.",
    link: "https://view.genially.com/…endereço-completo…",
    fonte: "Genially · Prof. Fulano", data: "2026-12-04"
  },
  */

  // --- EXEMPLOS: apaga-os ou substitui pelos teus quando quiseres ---
  {
    titulo: "A célula: unidade básica da vida",
    ano: 5, tipo: "resumo", tema: "Unidade na diversidade (célula)",
    descricao: "Resumo de uma página com a célula animal e vegetal, legendas e comparação.",
    link: "",
    autor: "BioRecursos", data: "2026-12-01"
  },
  {
    titulo: "Simulações interativas PhET",
    ano: 10, tipo: "link", tema: "Diversidade na biosfera",
    descricao: "Simulações gratuitas da Universidade do Colorado (em português) — úteis para várias unidades.",
    link: "https://phet.colorado.edu/pt/",
    fonte: "PhET · Univ. do Colorado", data: "2026-12-04"
  },
  {
    titulo: "Quem come quem? Cadeias alimentares",
    ano: 8, tipo: "cartas", tema: "Ecossistemas",
    descricao: "Baralho de cartas de seres vivos para montar cadeias e teias alimentares em grupo.",
    link: "", autor: "BioRecursos", data: "2026-11-20"
  },
  {
    titulo: "Fuga do laboratório: missão mitose",
    ano: 11, tipo: "escape", tema: "Crescimento e renovação celular",
    descricao: "Escape room com 5 enigmas sobre as fases da mitose e o ciclo celular.",
    link: "", autor: "BioRecursos", data: "2026-11-10"
  },
  {
    titulo: "Sistema digestivo",
    ano: 6, tipo: "ppt", tema: "Alimentação e digestão",
    descricao: "Apresentação com órgãos do tubo digestivo, glândulas anexas e etapas da digestão.",
    link: "", autor: "BioRecursos", data: "2026-10-05"
  },
  {
    titulo: "Quiz: vulcões e sismos",
    ano: 7, tipo: "quiz", tema: "Consequências da dinâmica interna",
    descricao: "15 perguntas de escolha múltipla para rever antes do teste.",
    link: "", autor: "BioRecursos", data: "2026-09-28"
  },
  {
    titulo: "Mural: hábitos de vida saudáveis",
    ano: 9, tipo: "padlet", tema: "Saúde individual e comunitária",
    descricao: "Padlet colaborativo para os alunos partilharem campanhas de promoção da saúde.",
    link: "", autor: "BioRecursos", data: "2026-09-15"
  },
  {
    titulo: "Ficha: fotossíntese",
    ano: 10, tipo: "ficha", tema: "Obtenção de matéria",
    descricao: "Ficha de trabalho com análise de gráficos e questões tipo exame.",
    link: "", solucoes: "", autor: "BioRecursos", data: "2026-09-10"
  },
  {
    titulo: "Engenharia genética em 10 minutos",
    ano: 12, tipo: "ppt", tema: "Património genético",
    descricao: "Apresentação curta sobre ADN recombinante, PCR e aplicações.",
    link: "", autor: "BioRecursos", data: "2026-09-01"
  }
];
