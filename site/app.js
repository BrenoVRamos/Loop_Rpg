const SKILLS = [
  { name: "Lutar", attr: "Força", desc: "Combate corpo a corpo, com mãos nuas ou armas corpo a corpo. Define o acerto do golpe contra o adversário." },
  { name: "Arremessar", attr: "Força", desc: "Lançar itens a uma distância ou com a precisão desejada." },
  { name: "Atletismo", attr: "Força", desc: "Correr, saltar, escalar, nadar, esforços físicos gerais." },
  { name: "Carga", attr: "Força", desc: "Testes de força bruta; define quanto peso o personagem consegue levantar." },
  { name: "Arrombar", attr: "Força", desc: "Usar força bruta para abrir, destrancar ou arrombar portas, janelas, cadeados, etc." },
  { name: "Agarrar", attr: "Força", desc: "Segurar ou imobilizar criaturas e personagens usando a força." },
  { name: "Usar Armas", attr: "Destreza", desc: "Manejar armas de longo alcance com eficiência; define o acerto de tiros, flechadas e projéteis em geral." },
  { name: "Pilotagem", attr: "Destreza", desc: "Conduzir e controlar veículos ou montarias, mantendo estabilidade e controle." },
  { name: "Destrancar", attr: "Destreza", desc: "Abrir fechaduras, cofres, algemas e outros mecanismos de segurança sem causar danos." },
  { name: "Acrobacia", attr: "Destreza", desc: "Executar movimentos corporais ágeis e precisos — saltos, rolamentos, equilíbrio, manobras." },
  { name: "Reflexo", attr: "Destreza", desc: "Rapidez de reação diante de situações inesperadas; esquivar-se de ataques, armadilhas ou perigos repentinos." },
  { name: "Furtividade", attr: "Destreza", desc: "Mover-se silenciosamente e permanecer oculto, evitando ser percebido." },
  { name: "Atuação", attr: "Mente", desc: "Interpretar papéis, imitar comportamentos ou expressar emoções para entreter, enganar ou convencer." },
  { name: "Persuasão", attr: "Mente", desc: "Influenciar pessoas através de argumentos, carisma e diálogo convincente." },
  { name: "Ameaça", attr: "Mente", desc: "Intimidar ou pressionar alguém por meio de postura, palavras ou demonstração de poder." },
  { name: "Medicina", attr: "Mente", desc: "Métodos de cura para ajudar a recuperar o status de personagens." },
  { name: "Conhecimento", attr: "Mente", desc: "Aprendizado e cultura geral; lembrar informações, fatos, teorias ou dados importantes. Tem mecânica própria (ver 2.2)." },
  { name: "Malandragem", attr: "Mente", desc: "Agir com astúcia nas ruas, improvisar soluções, aplicar pequenos golpes ou tirar vantagem de situações sociais." }
];

const BACKGROUNDS = [
  {
    name: "Detetive Particular",
    desc: "Você era o tipo de pessoa contratada para resolver pequenos casos na sua cidade natal, desde pequenos desaparecimentos até seguir pessoas sob ordem de seus cônjuges.",
    perks: "Informações confiáveis de todos os seus clientes e de todas as pessoas que investigou; vantagem em Furtividade; +1 em Investigação."
  },
  {
    name: "Policial",
    desc: "Você atuava como policial antes de se juntar às investigações paranormais, sabe bem como interrogar um suspeito e sabe melhor ainda como jogar um atrás das grades.",
    perks: "Vantagem em Ameaça; +1 Criminologia ou Estudo Forense; informações sobre a rede de criminosos da região onde você atuava."
  },
  {
    name: "Jornalista",
    desc: "Você atuava nos jornais da cidade e quase sempre conseguia ser a matéria de capa das edições semanais, acompanhou diversos casos criminais e até alguns que não pareciam ser possíveis por coisas desse mundo.",
    perks: "Fontes confiáveis na sua área de atuação; 1 ponto de Conhecimento livre; recebe uma câmera."
  },
  {
    name: "Advogado",
    desc: "Você ganhava a vida como um \"homem da lei\", mesmo nem sempre defendendo alguém que estava do lado certo dela. Sabe como tirar informações das testemunhas pra beneficiar sua narrativa como ninguém.",
    perks: "+1 Política, +1 Persuasão, +1 Atuação."
  },
  {
    name: "Professor",
    desc: "Você ganhava a vida lecionando e transmitindo seu conhecimento para as próximas gerações, é muito habilidoso em conhecimentos gerais pela sua experiência e estudos.",
    perks: "3 pontos de Conhecimento para aplicar como quiser na sua ficha."
  },
  {
    name: "Médico",
    desc: "Você atuava na área da saúde, salvando vidas e dando o seu melhor pelos seus pacientes, estudando tratamentos e medicamentos experimentais para fazer sua parte pelo mundo.",
    perks: "+1 Medicina, vantagem em Medicina, conhecimentos em anatomia humana ou animal."
  },
  {
    name: "Sobrevivente",
    desc: "Você é um aventureiro que viajou o mundo em busca de jornadas emocionantes, mas teve imprevistos e se meteu em situações tão extremas que isso moldou sua mente.",
    perks: "+2 Sobrevivência."
  },
  {
    name: "Ocultista",
    desc: "Você trabalhava com rituais e seitas sombrias, desconhecidas do público comum, e vez ou outra já teve que lidar com alguém que quis bisbilhotar mais do que deveria.",
    perks: "+2 Ocultismo; recebe um grimório que cataloga várias criaturas das trevas."
  },
  {
    name: "Religioso",
    desc: "Você dedicou sua vida a tentar entender o Divino, estudou por anos, e sempre foi eloquente ao falar sobre o que aprendeu.",
    perks: "+2 Religião; possui um livro ou documento referente à religião que decidiu seguir."
  },
  {
    name: "Retornado",
    desc: "Você esteve do outro lado. Viu coisas que cultistas e religiosos apenas teorizam ser verdade, e de alguma forma, voltou, porém sua mente jamais será a mesma.",
    perks: "+1 Ocultismo, +1 Religião; não recebe dano de Sanidade apenas por encontrar um monstro novo, só quando o ataque ou habilidade retira Sanidade explicitamente. Desvantagem: tem desvantagem em testes de Sanidade."
  },
  {
    name: "Sucateiro",
    desc: "Você sempre foi fascinado por tralhas, sucata e engrenagens. Enquanto os outros veem lixo, você vê potencial, e sua mente encontra conexões mecânicas ocultas que permitem consertar o impossível com o que tiver em mãos.",
    perks: "+1 Tecnologia; Ferramenta Certa, Hora Certa: uma vez por sessão, gastando 1 PP e uma ação de movimento, você \"descobre\" que carregava um item geral pequeno ou médio (até 2 Espaços de Item) o tempo todo. O item some ou quebra misteriosamente ao fim da sessão."
  }
];

const CLASSES = [
  {
    name: "Jornalista",
    stats: "d6 Vida · d10 Sanidade · PP base 4 · Conhecimento / Utilidade",
    flavor: "Você tem um compromisso sério com a informação — cada pista é uma manchete, e cada manchete pode ser a diferença entre a verdade e mais um desaparecimento sem explicação.",
    skills: "Escolha 3 entre Persuasão, Atuação, Investigação (Conhecimento) e Malandragem.",
    abilities: [
      "Nível 1 — Faro de Notícia: uma vez por sessão, pergunte ao mestre \"isso é importante?\" sobre uma pista ou pessoa; ele deve responder com sim ou não, sem mentir.",
      "Nível 3 — Fontes em Todo Lugar: gastando 1 PP e uma cena inteira, você consegue contato com alguém que \"conhece alguém\" relevante para o caso, em qualquer cidade onde a trama se passe."
    ],
    subclasses: [
      {
        name: "Correspondente Internacional",
        desc: "Nível 2: treinamento em um idioma estrangeiro à escolha e em Orientação; Nível 5: uma vez por sessão pode revelar que já esteve nesse tipo de situação antes, em outro país, e sabe uma informação relevante sobre o fenômeno."
      },
      {
        name: "Repórter Policial",
        desc: "Nível 2: treinamento em Criminologia e vantagem para conseguir acesso a cenas de crime interditadas; Nível 5: uma fonte na polícia avisa o grupo sobre um perigo iminente uma vez por sessão."
      }
    ]
  },
  {
    name: "Detetive",
    stats: "d10 Vida · d8 Sanidade · PP base 3 · Investigativo / Combate leve",
    flavor: "Você resolve o que os outros preferem esquecer. Não por dinheiro — ou não só por dinheiro.",
    skills: "Investigação (Conhecimento), Reflexo, Lutar.",
    abilities: [
      "Nível 1 — Olho Treinado: vantagem em testes de Investigação para notar o que está fora do lugar numa cena.",
      "Nível 3 — Nunca é Coincidência: uma vez por sessão, conecta automaticamente dois elementos do Quadro de Investigação (11.3), sem precisar de teste."
    ],
    subclasses: [
      {
        name: "Detetive de Rua",
        desc: "Nível 2: treinamento em Malandragem e Furtividade; contatos no submundo conseguem qualquer documento falso, passagem ou informação ilegal em poucas horas; Nível 5: uma vez por sessão, \"conhece alguém\" que resolve um problema logístico específico."
      },
      {
        name: "Interrogador",
        desc: "Nível 2: treinamento em Ameaça e Persuasão, escolhe qual usar ao interrogar, sempre a de maior bônus; Nível 5: uma vez por sessão, após um interrogatório bem-sucedido, faz uma pergunta extra que o NPC deve responder com sinceridade."
      }
    ]
  },
  {
    name: "Médium",
    stats: "d6 Vida · d6 Sanidade · PP base 5 · Suporte sobrenatural",
    flavor: "Você ouve o que não deveria ser ouvido. A linha entre ajudar os mortos e ser ajudado por eles é mais fina do que gostaria.",
    skills: "Ocultismo (Conhecimento), Persuasão, Intuição.",
    abilities: [
      "Nível 1 — Sensibilidade: sente a presença de algo sobrenatural num raio de 20 metros, sem saber exatamente o quê.",
      "Nível 3 — Palavras do Além: uma vez por sessão, pode fazer uma pergunta direta a um espírito ou entidade morta recentemente ligada ao caso; a resposta é sincera, mas raramente completa."
    ],
    subclasses: [
      {
        name: "Médium de Transe",
        desc: "Nível 2: pode entrar em transe por 1 cena para enxergar eventos passados ligados a um local, gastando 1 PP e sofrendo 1 ponto de Sanidade; Nível 5: o transe passa a durar até 3 cenas por sessão."
      },
      {
        name: "Guia de Almas",
        desc: "Nível 2: treinamento em Persuasão para acalmar espíritos hostis; Nível 5: uma vez por sessão, pode ajudar um espírito a \"seguir em frente\", encerrando uma ameaça sem combate."
      }
    ]
  },
  {
    name: "Paranormalista",
    stats: "d8 Vida · d8 Sanidade · PP base 3 · Ciência / Suporte",
    flavor: "Você trata o impossível como um problema de pesquisa. Isso não o torna menos perigoso — só mais catalogado.",
    skills: "Ciência, Tecnologia, Investigação (todas Conhecimento).",
    abilities: [
      "Nível 1 — Catalogação: identifica automaticamente o tipo geral de fenômeno paranormal enfrentado (espectral, físico mutado, ritualístico, etc.), mesmo sem saber os detalhes.",
      "Nível 3 — Hipótese de Trabalho: uma vez por sessão, pode gastar 1 PP para que o mestre confirme ou negue uma teoria específica sobre a natureza de uma ameaça."
    ],
    subclasses: [
      {
        name: "Caçador de Relíquias",
        desc: "Nível 2: treinamento em Ocultismo; identifica automaticamente se um objeto tem propriedades sobrenaturais; Nível 5: pode neutralizar temporariamente um artefato amaldiçoado com um teste de Ciência ou Ocultismo, CD 20."
      },
      {
        name: "Teórico do Véu",
        desc: "Nível 2: treinamento em Religião; vantagem em testes de Sanidade ao presenciar algo que confirme uma teoria própria sobre a natureza da realidade; Nível 5: uma vez por sessão, prevê corretamente uma característica de uma ameaça nunca antes vista, a critério do mestre."
      }
    ]
  },
  {
    name: "Bombeiro",
    stats: "d10 Vida · d8 Sanidade · PP base 3 · Resgate / Combate",
    flavor: "Você corre pra dentro quando todo mundo corre pra fora. É um hábito difícil de quebrar, mesmo quando \"dentro\" deixou de ser só fogo.",
    skills: "Atletismo, Arrombar, Carga.",
    abilities: [
      "Nível 1 — Primeira Resposta: vantagem em testes para estabilizar um aliado caído ou arrombar uma saída de emergência.",
      "Nível 3 — Não Sem Você: uma vez por combate, pode gastar sua ação para carregar um aliado inconsciente e ainda se mover com deslocamento normal."
    ],
    subclasses: [
      {
        name: "Resgatista",
        desc: "Nível 2: treinamento em Medicina; estabiliza aliados sem precisar de teste; Nível 5: uma vez por sessão, reanima um aliado agonizante que falhou seu último teste, sem gastar ação."
      },
      {
        name: "Combate a Incêndio",
        desc: "Nível 2: treinamento em Arrombar; resistência a dano de fogo reduzido pela metade; Nível 5: pode criar uma barreira de contenção improvisada que bloqueia uma ameaça física por 1 rodada."
      }
    ]
  },
  {
    name: "Cientista Forense",
    stats: "d6 Vida · d6 Sanidade · PP base 4 · Perícia técnica / Suporte",
    flavor: "Os mortos não falam, mas deixam evidências. Você é quem escuta o que sobrou.",
    skills: "Medicina, Criminologia (Conhecimento), Ciência (Conhecimento).",
    abilities: [
      "Nível 1 — Autópsia: examinando um corpo por uma cena, determina a causa da morte e um detalhe extra que o mestre considere relevante, sem teste.",
      "Nível 3 — Evidência Irrefutável: uma vez por sessão, uma peça de evidência que você analisou não pode ser contestada ou ignorada por um NPC dentro da ficção."
    ],
    subclasses: [
      {
        name: "Toxicologista",
        desc: "Nível 2: treinamento em Ciência para identificar venenos e substâncias; Nível 5: pode preparar um antídoto genérico eficaz contra uma toxina já identificada."
      },
      {
        name: "Patologista do Oculto",
        desc: "Nível 2: treinamento em Ocultismo aplicado a autópsias de vítimas de ataques sobrenaturais; Nível 5: uma vez por sessão, uma autópsia revela a fraqueza de uma criatura que causou a morte examinada."
      }
    ]
  },
  {
    name: "Operador de Sinais",
    stats: "d6 Vida · d8 Sanidade · PP base 3 · Investigação técnica / Suporte",
    flavor: "Antes de existir um computador em cada mesa, já havia gente que decifrava, transmitia e escutava o que não deveria ser ouvido.",
    skills: "Escolha 3 entre Tecnologia (Conhecimento), Investigação (Conhecimento), Ciência (Conhecimento) e Furtividade.",
    abilities: [
      "Nível 1 — Escuta Constante: gastando 10 minutos operando um rádio, capta transmissões na área — incluindo, ocasionalmente, coisas que não deveriam estar transmitindo nada.",
      "Nível 3 — Quebra de Código: uma vez por sessão, decifra automaticamente uma mensagem codificada, cifra ou padrão simbólico repetitivo."
    ],
    subclasses: [
      {
        name: "Criptoanalista",
        desc: "Nível 2: treinamento em Ciência; vantagem para decifrar textos ou símbolos ocultistas repetidos; Nível 5: pode gastar 1 PP para que o mestre revele uma conexão real entre duas pistas do Quadro de Investigação."
      },
      {
        name: "Radiotelegrafista",
        desc: "Nível 2: treinamento em Persuasão; monta ou repara rádio improvisado com sucata; Nível 5: uma vez por sessão [texto incompleto no manuscrito original — a completar]."
      }
    ]
  }
];

function getAttrModifier(val) {
  const n = Math.max(1, Math.min(21, Number(val) || 10));
  return Math.floor((n - 10) / 2);
}

function formatMod(mod) {
  return mod >= 0 ? `+${mod}` : `${mod}`;
}

function renderSkills(attrFilter = "all", query = "") {
  const tbody = document.querySelector("#skillsTable tbody");
  const q = query.trim().toLowerCase();
  const filtered = SKILLS.filter((skill) => {
    const matchAttr = attrFilter === "all" || skill.attr === attrFilter;
    const matchQuery = !q || skill.name.toLowerCase().includes(q) || skill.desc.toLowerCase().includes(q) || skill.attr.toLowerCase().includes(q);
    return matchAttr && matchQuery;
  });

  tbody.innerHTML = filtered.map((s) => `
    <tr>
      <td><strong>${s.name}</strong></td>
      <td>${s.attr}</td>
      <td>${s.desc}</td>
    </tr>
  `).join("") || `<tr><td colspan="3">Nenhuma perícia encontrada.</td></tr>`;
}

function renderBackgrounds() {
  const grid = document.getElementById("backgroundsGrid");
  grid.innerHTML = BACKGROUNDS.map((bg) => `
    <article class="card">
      <h4>${bg.name}</h4>
      <p>${bg.desc}</p>
      <p class="card-meta"><strong>Vantagens:</strong> ${bg.perks}</p>
    </article>
  `).join("");
}

function renderClassFilters() {
  const bar = document.getElementById("classFilters");
  CLASSES.forEach((cls) => {
    const btn = document.createElement("button");
    btn.className = "chip";
    btn.type = "button";
    btn.dataset.class = cls.name;
    btn.textContent = cls.name;
    bar.appendChild(btn);
  });
}

function renderClasses(filterName = "all") {
  const stack = document.getElementById("classesStack");
  const list = filterName === "all" ? CLASSES : CLASSES.filter((c) => c.name === filterName);
  stack.innerHTML = list.map((cls) => `
    <article class="class-card">
      <div class="class-card-header">
        <h4>${cls.name}</h4>
        <span class="stat-pill">${cls.stats}</span>
      </div>
      <p><em>${cls.flavor}</em></p>
      <p><strong>Perícias treinadas iniciais:</strong> ${cls.skills}</p>
      <ul>
        ${cls.abilities.map((ab) => `<li>${ab}</li>`).join("")}
      </ul>
      <div class="subclass-grid">
        ${cls.subclasses.map((sub) => `
          <div class="subclass-box">
            <strong>${sub.name}</strong>
            <p>${sub.desc}</p>
          </div>
        `).join("")}
      </div>
    </article>
  `).join("");
}

function setupRoller() {
  const attrInput = document.getElementById("attrValue");
  const skillInput = document.getElementById("skillBonus");
  const extraInput = document.getElementById("extraBonus");
  const modeSelect = document.getElementById("rollMode");
  const dtInput = document.getElementById("targetDt");
  const output = document.getElementById("rollOutput");
  const btn = document.getElementById("rollTestBtn");

  const updateModPreview = () => {
    const mod = getAttrModifier(attrInput.value);
    output.className = "roller-output";
    output.textContent = `Modificador calculado: ${formatMod(mod)} · Clique em "Rolar Teste" para simular.`;
  };

  attrInput.addEventListener("input", updateModPreview);

  btn.addEventListener("click", () => {
    const mod = getAttrModifier(attrInput.value);
    const skill = Number(skillInput.value) || 0;
    const extra = Number(extraInput.value) || 0;
    const dt = Number(dtInput.value) || 10;
    const mode = modeSelect.value;

    const r1 = Math.floor(Math.random() * 20) + 1;
    const r2 = Math.floor(Math.random() * 20) + 1;

    let chosen = r1;
    let rollLabel = `${r1}`;
    if (mode === "adv") {
      chosen = Math.max(r1, r2);
      rollLabel = `(${r1}, ${r2}) → maior ${chosen}`;
    } else if (mode === "dis") {
      chosen = Math.min(r1, r2);
      rollLabel = `(${r1}, ${r2}) → menor ${chosen}`;
    }

    const total = chosen + mod + skill + extra;
    const isNat20 = chosen === 20;
    const isNat1 = chosen === 1;
    const success = isNat20 || (!isNat1 && total >= dt);

    let statusText = success ? "SUCESSO" : "FALHA";
    if (isNat20) statusText = "SUCESSO AUTOMÁTICO (20 NATURAL / CRÍTICO)";
    if (isNat1) statusText = "FALHA AUTOMÁTICA (1 NATURAL)";

    output.className = `roller-output ${success ? "success" : "fail"}`;
    output.textContent = `Dado: ${rollLabel} | Mod: ${formatMod(mod)} | Perícia: +${skill} | Extra: ${formatMod(extra)} = ${total} vs DT ${dt} → ${statusText}`;
  });
}

function setupSearch() {
  const input = document.getElementById("searchInput");
  const results = document.getElementById("searchResults");

  const entries = [
    { title: "1. O que é um RPG?", section: "#introducao", kind: "Capítulo 01" },
    { title: "Exemplo de Jogo (Andrei / Furtividade)", section: "#introducao", kind: "Capítulo 01" },
    { title: "Termos Importantes (Mestre, PJ, DT, PP)", section: "#introducao", kind: "Capítulo 01" },
    { title: "A Carta em Espiral de Kertaus", section: "#visao-geral", kind: "Capítulo 02" },
    { title: "O Silêncio de Kertaus & Sanidade", section: "#visao-geral", kind: "Capítulo 02" },
    { title: "Tabela de Perícias & Conhecimento (2.2)", section: "#atributos", kind: "Capítulo 03" },
    { title: "Estado Físico (Leve, Moderado, Crítico, Fatal)", section: "#atributos", kind: "Capítulo 03" },
    { title: "O Teste Padrão (4.1) & Tabela de Conversão", section: "#regras", kind: "Capítulo 04" },
    { title: "Atributos Derivados (PV, Sanidade, CA, PP)", section: "#criando-ficha", kind: "Capítulo 05" },
    ...SKILLS.map((s) => ({ title: `Perícia: ${s.name} (${s.attr})`, section: "#atributos", kind: "Perícia" })),
    ...BACKGROUNDS.map((b) => ({ title: `Antecedente: ${b.name}`, section: "#criando-ficha", kind: "Antecedente" })),
    ...CLASSES.map((c) => ({ title: `Classe: ${c.name}`, section: "#criando-ficha", kind: "Classe" }))
  ];

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!q) {
      results.classList.remove("open");
      results.innerHTML = "";
      return;
    }

    const matches = entries.filter((e) => e.title.toLowerCase().includes(q)).slice(0, 8);
    if (matches.length === 0) {
      results.innerHTML = `<div class="search-result-item">Nenhum resultado para "${input.value}"</div>`;
    } else {
      results.innerHTML = matches.map((m) => `
        <button class="search-result-item" type="button" data-target="${m.section}">
          ${m.title}
          <span>${m.kind}</span>
        </button>
      `).join("");
    }
    results.classList.add("open");
  });

  results.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-target]");
    if (!btn) return;
    const target = document.querySelector(btn.dataset.target);
    if (target) target.scrollIntoView({ behavior: "smooth" });
    results.classList.remove("open");
    document.getElementById("sidebar").classList.remove("open");
  });
}

function setupNavigationAndTheme() {
  const sidebar = document.getElementById("sidebar");
  const menuToggle = document.getElementById("menuToggle");
  const themeToggle = document.getElementById("themeToggle");
  const letterBtn = document.getElementById("toggleLetterBtn");
  const letterTranscript = document.getElementById("letterTranscript");

  if (localStorage.getItem("loop-rpg-theme") === "parchment") {
    document.body.classList.add("theme-parchment");
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("theme-parchment");
    const isParchment = document.body.classList.contains("theme-parchment");
    localStorage.setItem("loop-rpg-theme", isParchment ? "parchment" : "dossier");
  });

  menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => sidebar.classList.remove("open"));
  });

  letterBtn.addEventListener("click", () => {
    const open = letterTranscript.classList.toggle("open");
    letterBtn.textContent = open ? "Ocultar Transcrição da Carta" : "Ler Transcrição da Carta";
  });

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((l) => {
          l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-25% 0px -65% 0px" });

  sections.forEach((sec) => observer.observe(sec));
}

document.addEventListener("DOMContentLoaded", () => {
  renderSkills();
  renderBackgrounds();
  renderClassFilters();
  renderClasses();
  setupRoller();
  setupSearch();
  setupNavigationAndTheme();

  let currentSkillAttr = "all";
  const skillSearch = document.getElementById("skillSearch");
  document.getElementById("skillFilters").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-attr]");
    if (!chip) return;
    currentSkillAttr = chip.dataset.attr;
    document.querySelectorAll("#skillFilters .chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    renderSkills(currentSkillAttr, skillSearch.value);
  });

  skillSearch.addEventListener("input", () => {
    renderSkills(currentSkillAttr, skillSearch.value);
  });

  document.getElementById("classFilters").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-class]");
    if (!chip) return;
    document.querySelectorAll("#classFilters .chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    renderClasses(chip.dataset.class);
  });
});
