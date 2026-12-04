# LOOP RPG — Livro de Regras

> *"Há apenas a floresta... e o que habita nela, e após seu despertar, o mundo deixou de ser o mesmo."*

**LOOP RPG** é um sistema de RPG de **horror e investigação** ambientado em meados do século XX, em uma expedição a um canto extremo e pouco documentado perto da fronteira com a Sibéria, na região de **Kertaus**. Os jogadores interpretam investigadores comuns — jornalistas, médiuns, detetives, bombeiros, cientistas forenses, paranormalistas e operadores de sinais — tentando desvendar desaparecimentos e fenômenos inexplicáveis antes que a sanidade ou a vida cheguem ao fim.

- **Autores:** Lilzin, Milgalhas, RD
- **Sistema base:** D20 adaptado para investigação e horror

---

## Estrutura do Repositório

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/          # Modelos de issue para revisão de regras e sugestões
│   └── workflows/
│       └── pages.yml            # Deploy automático da versão web no GitHub Pages
├── docs/                        # Livro dividido em capítulos em Markdown para leitura no GitHub
│   ├── 01-introducao.md
│   ├── 02-visao-geral.md
│   ├── 03-atributos-e-pericias.md
│   ├── 04-regras-fundamentais.md
│   └── 05-criando-sua-ficha.md
├── homebrewery/
│   └── livro-de-regras.md       # Código-fonte original para o Homebrewery (diagramação PDF/impressão)
├── site/                        # Versão web interativa pronta para GitHub Pages
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── CONTRIBUTING.md
└── README.md
```

---

## Capítulos do Livro

1. [Introdução — O que é um RPG?](./docs/01-introducao.md)
2. [Visão Geral do Mundo de LOOP](./docs/02-visao-geral.md)
3. [Atributos de Personagem e Perícias](./docs/03-atributos-e-pericias.md)
4. [Regras Fundamentais — Testes e Soluções](./docs/04-regras-fundamentais.md)
5. [Criando Sua Ficha (Antecedentes e Classes)](./docs/05-criando-sua-ficha.md)

---

## Como Usar Este Projeto

### 1. Ler a versão web (GitHub Pages ou local)
A pasta [`site/`](./site/index.html) contém um livro digital interativo em HTML/CSS/JS puro (sem necessidade de build ou Node.js), incluindo:
- Navegação por capítulos e busca instantânea
- **Carta em Espiral de Kertaus** em SVG com opção de transcrição
- Filtro de perícias por atributo e filtro de classes
- Simulador interativo de **Teste Padrão (1d20)** e calculadora de modificadores
- Alternância entre tema **Dossiê Noturno** e **Pergaminho**

Para testar localmente com Python:

```bash
python -m http.server 8000 -d site
```

Depois acesse `http://localhost:8000` no navegador.

### 2. Gerar PDF / Diagramação no Homebrewery
O arquivo [`homebrewery/livro-de-regras.md`](./homebrewery/livro-de-regras.md) preserva o código compatível com o [Homebrewery (NaturalCrit)](https://homebrewery.naturalcrit.com/) v3. Basta copiar o conteúdo e colar no editor do Homebrewery para visualizar as páginas diagramadas e exportar em PDF.

---

## Publicando no GitHub e Ativando o GitHub Pages

1. Crie um repositório novo no GitHub (por exemplo, `loop-rpg`).
2. Conecte este repositório local e envie a branch `main`:

```bash
git remote add origin https://github.com/SEU-USUARIO/loop-rpg.git
git branch -M main
git push -u origin main
```

3. No GitHub, acesse **Settings → Pages → Build and deployment** e selecione **Source: GitHub Actions**.
4. O workflow [`.github/workflows/pages.yml`](./.github/workflows/pages.yml) publicará a pasta `site/` automaticamente a cada push na `main`.

---

## Pendências Conhecidas no Manuscrito

- **Pontos de Perícia (Capítulo 4):** o valor numérico de `X` (pontos iniciais e limite por perícia) ainda está como marcador `X` para definição dos autores.
- **Operador de Sinais → Radiotelegrafista (Capítulo 5):** a descrição da habilidade de nível 5 foi marcada como `[texto incompleto no manuscrito original — a completar]`.
