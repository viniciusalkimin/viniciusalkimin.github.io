# Vinícius Alkimin — Portfólio

Portfólio pessoal de **Vinícius Alkimin**, Engenheiro de Software Backend (Java & Go), construído com foco em
performance, acessibilidade, simplicidade e manutenção.

O projeto reúne duas experiências independentes no mesmo domínio:

| Experiência | URL | Descrição |
| --- | --- | --- |
| **Nova versão** | `/` | Landing page moderna e responsiva com trajetória, stack, formação e contato. |
| **Nostalgia (Old Version)** | `/legacy/` | Site original preservado exatamente como era: HTML, CSS, imagens e identidade visual originais. |

O link **Nostalgia** está disponível na navegação principal (desktop e mobile) e no rodapé.

---

## Stack e decisões de arquitetura

- **[Astro](https://astro.build/)** com saída estática (`output: 'static'`): HTML puro no navegador, sem framework de UI
  desnecessário para uma página de conteúdo, com componentes reutilizáveis e build rápido.
- **TypeScript** para os dados do portfólio (`src/data/portfolio.ts`) e scripts de interação.
- **CSS puro** com design tokens (variáveis CSS), tema claro/escuro, `prefers-reduced-motion` e breakpoints
  responsivos. Sem framework de CSS para manter o bundle pequeno e o controle total do design.
- **Fontes self-hosted** (Inter, Space Grotesk e JetBrains Mono — SIL Open Font License) em `src/assets/fonts/`,
  sem requisições a CDNs de terceiros.
- **Imagens otimizadas** pelo pipeline de assets do Astro a partir de `src/assets/` (foto de perfil em WebP com
  múltiplas resoluções) e metadados Open Graph em `public/og-image.png`.
- **GitHub Actions** para build, verificação de tipos e deploy automático no GitHub Pages a cada push em `master`.

### Estrutura

```text
.
├── .github/workflows/deploy.yml   # CI: check + build + deploy no GitHub Pages
├── public/
│   ├── legacy/                    # Site original preservado (HTML, CSS, imagens)
│   ├── files/                     # Currículo em PDF para download
│   ├── favicon.svg / favicon.ico
│   ├── og-image.png
│   ├── robots.txt / sitemap.xml
│   └── .nojekyll
├── src/
│   ├── assets/                    # Foto de perfil e fontes (otimizadas no build)
│   ├── components/                # Header, Hero, About, Experience, Stack, Education, Contact, Footer, Icon
│   ├── data/portfolio.ts          # Conteúdo estruturado (fonte única de verdade)
│   ├── layouts/BaseLayout.astro   # SEO, Open Graph, JSON-LD, tema e script de inicialização
│   ├── pages/
│   │   ├── index.astro            # Página principal
│   │   └── 404.astro
│   └── styles/global.css          # Design system em CSS
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

### Conteúdo

O conteúdo da nova versão é baseado no currículo de 2026 em `files/Curriculo_Vinicius_Alkimin_2026.pdf`.
Para atualizar textos, experiências, stack, formação ou links, edite apenas `src/data/portfolio.ts`.

O currículo para download fica em `public/files/Curriculo_Vinicius_Alkimin_2026.pdf`.

### Site original (Nostalgia)

Os arquivos originais foram movidos **sem alterações de conteúdo** para `public/legacy/`:

```text
public/legacy/
├── index.html
├── cv.html
├── contato.html
├── css/estilo.css
├── css/responsive.css
└── img/vinicius1.jpeg
```

Como o Astro copia `public/` integralmente para `dist/`, o site antigo é publicado em
`https://viniciusalkimin.github.io/legacy/` exatamente com seus caminhos relativos originais.
A única adição feita ao site original é um link no topo de `public/legacy/index.html` para voltar à versão principal.

---

## Desenvolvimento local

Requisitos: Node.js 22+ e npm.

```bash
npm install
npm run dev       # servidor local em http://localhost:4321
npm run check     # verificação de tipos (astro check)
npm run build     # gera dist/
npm run preview   # serve dist/ localmente
```

## Deploy

O deploy é automático via GitHub Actions (`.github/workflows/deploy.yml`):

1. Push para a branch `master` (ou execução manual via `workflow_dispatch`).
2. O workflow instala dependências (`npm ci`), roda `npm run check`, `npm run build` e publica `dist/` no GitHub Pages.

> **Configuração única no GitHub:** em _Settings → Pages_, defina **Source** como **GitHub Actions**.

## Acessibilidade e qualidade

- Estrutura semântica (`header`, `nav`, `main`, `section`, `footer`), um único `h1`, landmarks e skip link.
- Navegação por teclado, foco visível, `aria-expanded` no menu mobile, `aria-live` no botão de copiar e-mail.
- Tema claro/escuro com persistência em `localStorage` e respeito a `prefers-color-scheme`.
- Animações de entrada desativadas com `prefers-reduced-motion` e fallback sem JavaScript.
- Contraste, imagens com `alt`, links externos com `rel="noopener noreferrer"` e SEO com Open Graph, JSON-LD e sitemap.
