/* BioRecursos · lógica da página (não precisas de mexer aqui para adicionar recursos) */
(function () {
  "use strict";

  /* ---------- Ilustrações de cada ano ---------- */
  const ICONES = {
    flor: '<svg viewBox="0 0 100 100"><path d="M50 55v40" stroke="#3f8a2e" stroke-width="6" stroke-linecap="round"/><path d="M50 78c10-12 24-12 30-8-8 10-20 12-30 8z" fill="#7cc242"/><g fill="#ff8a5b"><circle cx="50" cy="22" r="13"/><circle cx="71" cy="37" r="13"/><circle cx="63" cy="60" r="13"/><circle cx="37" cy="60" r="13"/><circle cx="29" cy="37" r="13"/></g><circle cx="50" cy="42" r="11" fill="#f5b700"/></svg>',
    macieira: '<svg viewBox="0 0 100 100"><path d="M50 30c-20-10-38 4-34 28 3 22 18 36 34 30 16 6 31-8 34-30 4-24-14-38-34-28z" fill="#e85d75"/><path d="M50 30c0-10 4-16 10-20" stroke="#6b4226" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M54 22c8-10 22-8 26-2-8 8-18 8-26 2z" fill="#7cc242"/><ellipse cx="34" cy="48" rx="5" ry="9" fill="#fff" opacity=".5"/></svg>',
    vulcao: '<svg viewBox="0 0 100 100"><path d="M8 92l30-52h24l30 52z" fill="#8d6e63"/><path d="M38 40h24l-6 12-6-6-6 8z" fill="#ff8a5b"/><path d="M44 40c-4-12 0-22 6-28 0 8 10 10 6 28z" fill="#f5b700"/><circle cx="30" cy="16" r="7" fill="#cfd8dc"/><circle cx="20" cy="22" r="5" fill="#cfd8dc"/><circle cx="72" cy="14" r="6" fill="#cfd8dc"/></svg>',
    arvore: '<svg viewBox="0 0 100 100"><rect x="44" y="60" width="12" height="32" rx="4" fill="#6b4226"/><circle cx="50" cy="38" r="26" fill="#58b947"/><circle cx="30" cy="50" r="16" fill="#7cc242"/><circle cx="70" cy="50" r="16" fill="#7cc242"/><circle cx="40" cy="34" r="4" fill="#e85d75"/><circle cx="62" cy="28" r="4" fill="#e85d75"/><circle cx="58" cy="50" r="4" fill="#e85d75"/><path d="M14 92h72" stroke="#3a9aa5" stroke-width="4" stroke-linecap="round"/></svg>',
    coracao: '<svg viewBox="0 0 100 100"><path d="M50 88C20 66 8 50 10 32 12 16 32 8 50 26 68 8 88 16 90 32c2 18-10 34-40 56z" fill="#e85d75"/><path d="M18 46h18l6-12 8 24 6-12h26" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    celula: '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="44" ry="38" fill="#d7eefc" stroke="#5b8def" stroke-width="4"/><circle cx="55" cy="46" r="14" fill="#b67be6"/><circle cx="55" cy="46" r="5" fill="#7e46b8"/><ellipse cx="28" cy="62" rx="10" ry="5" fill="#ff8a5b"/><ellipse cx="72" cy="70" rx="7" ry="4" fill="#ff8a5b"/><circle cx="28" cy="36" r="3" fill="#5b8def"/><circle cx="78" cy="34" r="3" fill="#5b8def"/></svg>',
    adn: '<svg viewBox="0 0 100 100"><g transform="rotate(25 50 50)"><path d="M38 5C70 22 70 40 38 50S6 78 38 95" stroke="#5b8def" stroke-width="6" fill="none"/><path d="M62 5C30 22 30 40 62 50S94 78 62 95" stroke="#e85d75" stroke-width="6" fill="none"/><g stroke="#f5b700" stroke-width="4"><line x1="42" y1="12" x2="58" y2="12"/><line x1="44" y1="28" x2="56" y2="28"/><line x1="40" y1="42" x2="60" y2="42"/><line x1="40" y1="58" x2="60" y2="58"/><line x1="44" y1="72" x2="56" y2="72"/><line x1="42" y1="88" x2="58" y2="88"/></g></g></svg>',
    microscopio: '<svg viewBox="0 0 100 100"><rect x="18" y="84" width="64" height="10" rx="5" fill="#3d4a5c"/><path d="M62 84c0-20-8-32-22-36" stroke="#3d4a5c" stroke-width="8" fill="none" stroke-linecap="round"/><rect x="34" y="6" width="15" height="46" rx="4" transform="rotate(-25 42 30)" fill="#58b947"/><rect x="22" y="62" width="38" height="7" rx="3" fill="#3d4a5c"/><circle cx="58" cy="9" r="7" fill="#f5b700"/></svg>'
  };
  const ICONE_TODOS = '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#e9f7df"/><path d="M25 72c4-26 22-40 48-42-2 24-18 40-48 42z" fill="#58b947"/><path d="M25 72c10-12 22-22 38-30" stroke="#2f7d32" stroke-width="4" fill="none" stroke-linecap="round"/></svg>';
  const ICONE_VAZIO = '<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" fill="#e9f7df"/><ellipse cx="60" cy="64" rx="30" ry="24" fill="#c8f0ef" stroke="#4fb3bf" stroke-width="4"/><circle cx="50" cy="60" r="4" fill="#1f2d27"/><circle cx="70" cy="60" r="4" fill="#1f2d27"/><path d="M52 74c5-4 11-4 16 0" stroke="#1f2d27" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M36 46c-6-10-4-18 2-22M84 46c6-10 4-18-2-22" stroke="#4fb3bf" stroke-width="4" fill="none" stroke-linecap="round"/></svg>';

  /* ---------- Estado e utilidades ---------- */
  const $ = (s) => document.querySelector(s);
  const params = new URLSearchParams(location.search);
  const estado = {
    ano: params.get("ano") ? Number(params.get("ano")) : null,
    tipo: params.get("tipo") || null,
    tema: params.get("tema") || "",
    pesquisa: params.get("q") || "",
    origem: params.get("origem") || "",
    ordenar: "recentes"
  };
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const normalizar = (t) => String(t ?? "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const listaAnos = Object.keys(ANOS).map(Number).sort((a, b) => a - b);
  const recursos = RECURSOS.filter((r) => r && r.titulo && ANOS[r.ano] && TIPOS[r.tipo]);
  const HOJE = new Date();
  const eNovo = (r) => r.data && (HOJE - new Date(r.data)) / 864e5 <= 30;
  const externo = (l) => /^https?:\/\//i.test(l || "");
  const dominio = (l) => { try { return new URL(l).hostname.replace(/^www\./, ""); } catch (e) { return ""; } };
  const fonteDe = (r) => r.fonte || (externo(r.link) ? dominio(r.link) : "");

  /* ---------- Estatísticas do herói ---------- */
  function desenharEstatisticas() {
    const nTipos = new Set(recursos.map((r) => r.tipo)).size;
    $("#estatisticas").innerHTML =
      `<span class="estat"><b>${recursos.length}</b>recursos</span>` +
      `<span class="estat"><b>${listaAnos.length}</b>anos</span>` +
      `<span class="estat"><b>${nTipos}</b>tipos</span>`;
  }

  /* ---------- Cartões de ano ---------- */
  function desenharAnos() {
    let html = "", cicloAtual = "";
    listaAnos.forEach((n) => {
      const a = ANOS[n];
      if (a.ciclo !== cicloAtual) { cicloAtual = a.ciclo; html += `<div class="ciclo">${esc(a.ciclo)}</div>`; }
      const qtd = recursos.filter((r) => r.ano === n).length;
      html += `
        <button class="ano" style="--c:${a.cor}" data-ano="${n}" aria-label="${n}.º ano — ${esc(a.disciplina)}">
          <span class="ano-icone" aria-hidden="true">${ICONES[a.icone] || ""}</span>
          <span class="ano-num">${n}<small>.º ano</small></span>
          <span class="ano-disc">${esc(a.disciplina)}</span>
          <p class="ano-temas">${a.temas.slice(0, 3).map(esc).join(" · ")}${a.temas.length > 3 ? " …" : ""}</p>
          <span class="ano-contagem">${qtd} ${qtd === 1 ? "recurso" : "recursos"}</span>
        </button>`;
    });
    $("#grelha-anos").innerHTML = html;
    $("#grelha-anos").addEventListener("click", (e) => {
      const b = e.target.closest(".ano");
      if (!b) return;
      escolherAno(Number(b.dataset.ano));
      $("#explorar").scrollIntoView({ behavior: "smooth" });
    });
  }

  /* ---------- Filtros ---------- */
  function escolherAno(n) {
    estado.ano = n;
    estado.tema = "";
    atualizar();
  }

  function desenharCabecalho() {
    const el = $("#explorar-cabecalho");
    if (estado.ano) {
      const a = ANOS[estado.ano];
      el.style.setProperty("--c", a.cor);
      el.innerHTML = `${ICONES[a.icone]}<div><h2>${estado.ano}.º ano · ${esc(a.disciplina)}</h2><p>${a.temas.length} temas · escolhe um tipo de recurso ou um tema para filtrar.</p></div>`;
    } else {
      el.style.setProperty("--c", "var(--verde)");
      el.innerHTML = `${ICONE_TODOS}<div><h2>Explorar todos os recursos</h2><p>Filtra por ano, tipo de recurso ou tema — ou pesquisa por palavra-chave.</p></div>`;
    }
  }

  function desenharPills() {
    const cor = estado.ano ? ANOS[estado.ano].cor : "var(--verde)";
    let html = `<button class="pill ${estado.ano ? "" : "ativo"}" data-ano="" role="tab" aria-selected="${!estado.ano}">Todos</button>`;
    listaAnos.forEach((n) => {
      const at = estado.ano === n;
      html += `<button class="pill ${at ? "ativo" : ""}" style="--c:${ANOS[n].cor}" data-ano="${n}" role="tab" aria-selected="${at}">${n}.º</button>`;
    });
    $("#pills-anos").innerHTML = html;
    $("#pills-anos").style.setProperty("--c", cor);
  }

  function desenharChips() {
    const base = recursos.filter((r) => !estado.ano || r.ano === estado.ano);
    let html = `<button class="chip ${estado.tipo ? "" : "ativo"}" data-tipo="">✨ Tudo <span class="n">${base.length}</span></button>`;
    Object.entries(TIPOS).forEach(([k, t]) => {
      const n = base.filter((r) => r.tipo === k).length;
      html += `<button class="chip ${estado.tipo === k ? "ativo" : ""}" style="--c:${t.cor}" data-tipo="${k}">${t.emoji} ${esc(t.nome)} <span class="n">${n}</span></button>`;
    });
    $("#chips-tipos").innerHTML = html;
  }

  function desenharTemas() {
    const temas = estado.ano
      ? ANOS[estado.ano].temas
      : [...new Set(listaAnos.flatMap((n) => ANOS[n].temas))];
    if (estado.tema && !temas.includes(estado.tema)) estado.tema = "";
    $("#filtro-tema").innerHTML = `<option value="">Todos os temas</option>` +
      temas.map((t) => `<option ${t === estado.tema ? "selected" : ""}>${esc(t)}</option>`).join("");
  }

  /* ---------- Lista de recursos ---------- */
  function filtrados() {
    const q = normalizar(estado.pesquisa.trim());
    let lista = recursos.filter((r) =>
      (!estado.ano || r.ano === estado.ano) &&
      (!estado.tipo || r.tipo === estado.tipo) &&
      (!estado.tema || r.tema === estado.tema) &&
      (estado.origem !== "externos" || externo(r.link)) &&
      (estado.origem !== "meus" || !externo(r.link)) &&
      (!q || normalizar([r.titulo, r.descricao, r.tema, r.autor, fonteDe(r), externo(r.link) ? "externo link" : "", TIPOS[r.tipo].nome, r.ano + "ano", r.ano + ".º"].join(" ")).includes(q))
    );
    lista.sort(estado.ordenar === "az"
      ? (a, b) => a.titulo.localeCompare(b.titulo, "pt")
      : (a, b) => (b.data || "").localeCompare(a.data || ""));
    return lista;
  }

  function botoes(r) {
    if (!r.link) return `<span class="botao" aria-disabled="true">⏳ Em breve</span>`;
    let h = externo(r.link)
      ? `<a class="botao" href="${esc(r.link)}" target="_blank" rel="noopener">Abrir no site ↗</a>`
      : `<a class="botao" href="${esc(r.link)}" target="_blank" rel="noopener">Abrir</a><a class="botao secundario" href="${esc(r.link)}" download>⬇ Descarregar</a>`;
    if (r.solucoes) h += `<a class="botao secundario" href="${esc(r.solucoes)}" target="_blank" rel="noopener">✔ Soluções</a>`;
    return h;
  }

  function dataBonita(d) {
    if (!d) return "";
    const dt = new Date(d);
    return isNaN(dt) ? "" : dt.toLocaleDateString("pt-PT", { day: "numeric", month: "short", year: "numeric" });
  }

  function desenharRecursos() {
    const lista = filtrados();
    $("#contagem").textContent = `${lista.length} ${lista.length === 1 ? "recurso encontrado" : "recursos encontrados"}`;
    if (!lista.length) {
      $("#grelha-recursos").innerHTML = `
        <div class="vazio">${ICONE_VAZIO}
          <h3>Ainda não há nada por aqui</h3>
          <p>Não encontrámos recursos com estes filtros. Experimenta outros, ou adiciona o primeiro!</p>
          <a class="botao" href="adicionar.html">+ Adicionar recurso</a>
        </div>`;
      return;
    }
    $("#grelha-recursos").innerHTML = lista.map((r, i) => {
      const t = TIPOS[r.tipo];
      const ext = externo(r.link);
      const meta = [`${r.ano}.º ano`, dataBonita(r.data), r.autor].filter(Boolean).map((m) => `<span>${esc(m)}</span>`).join("");
      const fonte = fonteDe(r);
      return `
        <article class="recurso ${ext ? "e-externo" : ""}" style="--c:${t.cor};animation-delay:${Math.min(i, 12) * 40}ms">
          <div class="recurso-topo">
            <span class="recurso-emoji" aria-hidden="true">${t.emoji}</span>
            <span class="recurso-tipo">${esc(t.singular)}</span>
            <span class="selos">
              ${ext ? '<span class="selo-externo" title="Recurso alojado noutro site">🌐 Externo</span>' : ""}
              ${eNovo(r) ? '<span class="novo">NOVO</span>' : ""}
            </span>
          </div>
          ${fonte ? `<div class="fonte">${ext ? "via" : "Fonte:"} <b>${esc(fonte)}</b></div>` : ""}
          <div class="recurso-corpo">
            <p class="recurso-tema">${esc(r.tema)}</p>
            <h3>${esc(r.titulo)}</h3>
            <p class="recurso-desc">${esc(r.descricao)}</p>
            <div class="recurso-meta">${meta}</div>
            <div class="acoes">${botoes(r)}</div>
          </div>
        </article>`;
    }).join("");
  }

  /* ---------- Sincronizar URL (permite partilhar ?ano=9&tipo=quiz) ---------- */
  function guardarURL() {
    const p = new URLSearchParams();
    if (estado.ano) p.set("ano", estado.ano);
    if (estado.tipo) p.set("tipo", estado.tipo);
    if (estado.tema) p.set("tema", estado.tema);
    if (estado.pesquisa) p.set("q", estado.pesquisa);
    if (estado.origem) p.set("origem", estado.origem);
    const s = p.toString();
    history.replaceState(null, "", location.pathname + (s ? "?" + s : "") + location.hash);
  }

  function atualizar() {
    desenharCabecalho();
    desenharPills();
    desenharChips();
    desenharTemas();
    desenharRecursos();
    guardarURL();
  }

  /* ---------- Eventos ---------- */
  $("#pills-anos").addEventListener("click", (e) => {
    const b = e.target.closest(".pill");
    if (b) escolherAno(b.dataset.ano ? Number(b.dataset.ano) : null);
  });
  $("#chips-tipos").addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    estado.tipo = b.dataset.tipo || null;
    atualizar();
  });
  $("#filtro-tema").addEventListener("change", (e) => { estado.tema = e.target.value; atualizar(); });
  $("#ordenar").addEventListener("change", (e) => { estado.ordenar = e.target.value; desenharRecursos(); });
  $("#filtro-origem").addEventListener("change", (e) => { estado.origem = e.target.value; desenharRecursos(); guardarURL(); });
  $("#pesquisa").addEventListener("input", (e) => {
    estado.pesquisa = e.target.value;
    $("#pesquisa-heroi").value = e.target.value;
    desenharRecursos(); guardarURL();
  });
  $("#form-pesquisa").addEventListener("submit", (e) => {
    e.preventDefault();
    estado.pesquisa = $("#pesquisa-heroi").value;
    $("#pesquisa").value = estado.pesquisa;
    estado.ano = null; estado.tipo = null; estado.tema = "";
    atualizar();
    $("#explorar").scrollIntoView({ behavior: "smooth" });
  });

  /* ---------- Arranque ---------- */
  if (estado.ano && !ANOS[estado.ano]) estado.ano = null;
  if (estado.tipo && !TIPOS[estado.tipo]) estado.tipo = null;
  if (!["", "meus", "externos"].includes(estado.origem)) estado.origem = "";
  $("#filtro-origem").value = estado.origem;
  $("#pesquisa").value = estado.pesquisa;
  $("#pesquisa-heroi").value = estado.pesquisa;
  desenharEstatisticas();
  desenharAnos();
  atualizar();
})();
