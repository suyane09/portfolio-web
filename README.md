# Orbit Web (React + Vite)

Site oficial da Orbit Web: portfólio de sites, lojas virtuais, sistemas e marketing digital. Feito com React 19 e Vite 8, publicado na Vercel em <https://orbitweboficial.vercel.app>.

## Requisitos

- Node.js 20.19+ ou 22.12+ (o arquivo `.nvmrc` indica a versão 22)
- npm 10+

## Comandos

```bash
npm install        # instala as dependências
npm run dev        # servidor de desenvolvimento em http://localhost:5173
npm run build      # gera a versão de produção na pasta dist/
npm run preview    # abre a versão de produção localmente em http://localhost:4173
```

`npm run dev` e `npm run build` rodam antes o script `generate:segments`, que gera as páginas estáticas de cada segmento e a página de política de privacidade.

## Onde editar

| O que | Onde |
| --- | --- |
| WhatsApp, e-mail, Instagram, nome | `src/config/site.js` |
| Projetos do portfólio | `src/data/projects.js`, `src/components/PortfolioExtras.jsx` e `src/App.jsx` (imagens em `public/projects/`) |
| Serviços e etapas | `src/data/services.js` e `src/data/process.js` |
| Páginas por segmento (SEO) | `src/data/segments.js` |
| Política de privacidade | `scripts/generate-segments.mjs` (lista `privacySections`) |
| Título, descrição e Open Graph da home | `index.html` |

O e-mail em `site.js` está vazio de propósito: enquanto ele não for preenchido, o contato aparece só pelo WhatsApp. Ao criar o e-mail profissional, preencha `email` e inclua-o também na política de privacidade e no JSON-LD de `index.html`.

## Estrutura

```
index.html                 home: SEO, JSON-LD e conteúdo inicial para buscadores
scripts/generate-segments.mjs   gera as páginas de segmento e /politica-de-privacidade/
vite.config.js             React, robots.txt e sitemap.xml (gerados no build)
vercel.json                cabeçalhos de segurança e cache
public/                    favicon.ico, ícones PNG (16 a 512 px), apple-touch-icon, site.webmanifest,
                           imagem de compartilhamento (og-orbit-portfolio.jpg, 1200x630) e fotos dos projetos
src/
  config/                  site.js (contatos) e conversions.js (Google Analytics com consentimento)
  data/                    projetos, serviços, etapas e segmentos
  components/              seções da home, formulário de orçamento, janelas de projeto
  styles/                  global.css e segments.css
  page-behavior.js         navbar que esconde ao rolar, scrollbar discreta e FAQ animado (home e páginas estáticas)
```

## Como o formulário funciona

O site não tem servidor. Ao enviar, o formulário valida os campos, monta uma mensagem e abre o WhatsApp com o texto pronto. Nenhum dado é guardado no site.

## Métricas e privacidade

- **Vercel Web Analytics:** ativo por padrão, sem parâmetros de URL; o visitante pode desativar na janela de preferências.
- **Google Analytics 4:** só carrega depois que o visitante aceita no aviso de privacidade. O ID padrão está em `src/config/conversions.js` e pode ser trocado pela variável `VITE_GA_MEASUREMENT_ID`.
- A política completa fica em `/politica-de-privacidade/`.

## SEO

- `lang="pt-BR"`, título, descrição, canonical, Open Graph, Twitter Card e dados estruturados (JSON-LD).
- `robots.txt` e `sitemap.xml` são gerados no build, incluindo as páginas de segmento e a de privacidade.
- A URL do site é detectada na Vercel automaticamente. Para usar domínio próprio, defina `VITE_SITE_URL` (veja `.env.example`) nas configurações do projeto na Vercel e faça um novo deploy.
- Verificação do Google Search Console: o arquivo em `public/google*.html` já resolve; a variável opcional `VITE_GOOGLE_SITE_VERIFICATION` adiciona a meta tag equivalente e não precisa ser usada junto.

## Publicar na Vercel

O projeto `portfolio-web` está ligado à branch `main` deste repositório: cada push em `main` gera um novo deploy de produção. A Vercel detecta o Vite sozinha (Build Command `npm run build`, Output Directory `dist`).
