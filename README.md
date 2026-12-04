# 🌿 BioRecursos

Banco de recursos para professores de **Ciências Naturais e Biologia** (5.º ao 12.º ano):
apresentações, resumos, jogos de cartas, escape rooms, quizzes, fichas e padlets.

É um site estático (HTML + CSS + JavaScript), sem servidor nem base de dados: funciona de graça no **GitHub Pages**.

## 📁 Estrutura

Todos os ficheiros ficam ao mesmo nível (sem subpastas), para ser fácil carregar no GitHub:

```
index.html       ← página principal
adicionar.html   ← guia + gerador de código para novos recursos
estilo.css       ← visual
app.js           ← lógica (filtros, pesquisa…)
recursos.js      ← ⭐ A LISTA DE RECURSOS (o único ficheiro a editar)
ficheiros/       ← (criada mais tarde) PPT, PDF, DOCX… por ano
```

Para criar a pasta de um ano no GitHub: **Add file → Create new file** → escreve
`ficheiros/9ano/LEIA-ME.txt` (a barra `/` cria as pastas) → escreve qualquer texto → **Commit changes**.
Depois entra nessa pasta e usa **Add file → Upload files**.

## 🚀 Publicar no GitHub Pages (uma vez só)

1. Cria uma conta em [github.com](https://github.com) e um repositório novo, público (ex.: `biorecursos`).
2. No repositório: **Add file → Upload files** → carrega os 6 ficheiros (`index.html`, `adicionar.html`, `estilo.css`, `app.js`, `recursos.js`, `README.md`) → **Commit changes**.
3. Vai a **Settings → Pages** → em *Branch* escolhe `main` e `/ (root)` → **Save**.
4. Passado 1–2 minutos o site fica em `https://O-TEU-UTILIZADOR.github.io/biorecursos/`.

## ➕ Adicionar recursos ao longo do tempo

1. **Ficheiro** (PPT, PDF…): abre `ficheiros/<ano>ano/` no GitHub → **Add file → Upload files**.
   *Links externos (Padlet, Kahoot, Genially, Wordwall, Drive) não precisam deste passo.*
2. Abre a página **Adicionar recurso** do teu site e preenche o formulário: gera o bloco de código.
3. No GitHub abre `recursos.js` → ✏️ → cola o bloco por baixo de `ADICIONA OS RECURSOS NOVOS AQUI` → **Commit changes**.

Recursos com menos de 30 dias aparecem com a etiqueta **NOVO**. Os de exemplo podem ser apagados.

### Exemplo de entrada

```js
{
  titulo: "O sistema respiratório",
  ano: 9, tipo: "ppt", tema: "Organismo humano em equilíbrio",
  descricao: "Apresentação com a anatomia e as trocas gasosas.",
  link: "ficheiros/9ano/sistema-respiratorio.pptx",
  autor: "Prof. Ana", data: "2026-12-04"
},
```

Tipos válidos: `ppt` · `resumo` · `cartas` · `escape` · `quiz` · `ficha` · `padlet` · `link`

### 🌐 Recursos externos (links)

Podes integrar no banco qualquer recurso que esteja noutro site — uma escape room no Genially,
um jogo no Wordwall, um Kahoot, um simulador, um vídeo… Basta pôr o endereço completo em `link`.
Escolhe o `tipo` pelo que o recurso **é** (ex.: `escape`), e usa `link` (Links úteis) para sites gerais.

```js
{
  titulo: "Escape room: o mistério da célula",
  ano: 10, tipo: "escape", tema: "Diversidade na biosfera",
  descricao: "Escape room digital, ótima para introduzir o tema.",
  link: "https://view.genially.com/xxxxxxxx",
  fonte: "Genially · Prof. Rui Costa", data: "2026-12-04"
},
```

No site aparecem com a etiqueta **🌐 Externo**, a fonte (ou o nome do site) e o botão *Abrir no site ↗*.
O filtro **Origem** permite ver só os teus ficheiros ou só os externos.

## ⚙️ Personalizar

- **Temas de cada ano**, cores e disciplina: objeto `ANOS` em `recursos.js`.
- **Novo tipo de recurso** (ex.: vídeos): acrescenta uma linha ao objeto `TIPOS` no mesmo ficheiro.
- **Links partilháveis**: o endereço guarda os filtros, ex.: `…/?ano=9&tipo=quiz`.

## 💡 Notas

- O GitHub aceita ficheiros até **25 MB** pelo browser (100 MB no máximo). Para PPTs muito pesados, guarda-os no Google Drive/OneDrive e usa o link partilhado.
- Os ficheiros de um repositório público são visíveis por qualquer pessoa — não carregues testes com soluções que os alunos não devam ver.
- Para testar no computador basta abrir `index.html` com duplo clique.
