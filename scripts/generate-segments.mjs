import { mkdirSync, writeFileSync } from 'node:fs'
import { segments, segmentPath } from '../src/data/segments.js'
const esc = v => String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const arrow = ' <span aria-hidden="true">↗</span>'
const brand = '<a class="brand" href="/" aria-label="Orbit Web, início"><img src="/orbit-symbol-small.webp" width="52" height="46" alt=""><span>orbit<span class="brand-accent">web.</span></span></a>'
const analytics = `<script>
window.va = window.va || function(){(window.vaq=window.vaq||[]).push(arguments)};
window.va('beforeSend', function(event){try{if(localStorage.getItem('orbit-analytics-opt-out')==='1')return null;if(event.url){var url=new URL(event.url,window.location.origin);url.search='';url.hash='';return Object.assign({},event,{url:url.toString()})}}catch(e){}return event});
</script><script defer src="/_vercel/insights/script.js"></script>`
for (const s of segments) {
 const path = segmentPath(s.slug), title = s.title+' | Orbit Web', canonical = '__SITE_URL__'+path
 const schema = JSON.stringify({'@context':'https://schema.org','@type':'Service',name:s.title,description:s.description,url:canonical,areaServed:{'@type':'Country',name:'Brasil'},provider:{'@type':'Organization',name:'Orbit Web',url:'__SITE_URL__/'}}).replaceAll('<','\\u003c')
 const html = `<!doctype html>
<html lang="pt-BR"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(s.description)}">
<meta name="theme-color" content="#faf9f6">
<link rel="canonical" href="${canonical}"><link rel="icon" href="/favicon.png" type="image/png">
<meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="Orbit Web">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(s.description)}"><meta property="og:url" content="${canonical}">
<meta property="og:image" content="__SITE_URL__/og-orbit-portfolio.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Orbit Web — sites profissionais e marketing digital">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(s.description)}"><meta name="twitter:image" content="__SITE_URL__/og-orbit-portfolio.jpg">
<script type="application/ld+json">${schema}</script>
</head><body class="segment-page">
<a class="segment-skip" href="#conteudo">Pular para o conteúdo</a>
<header class="segment-header wrap">${brand}<nav aria-label="Menu principal"><a href="/#portfolio">Portfólio</a><a href="/#servicos">Serviços</a><a class="button-primary" href="/#contato">Pedir orçamento${arrow}</a></nav></header>
<main class="wrap" id="conteudo">
<nav class="segment-breadcrumb" aria-label="Localização"><a href="/">Início</a><span aria-hidden="true">/</span><a href="/#segmentos">Segmentos</a><span aria-hidden="true">/</span><span aria-current="page">${esc(s.label)}</span></nav>
<section class="segment-hero" aria-labelledby="segment-title">
<div><p class="section-label">${esc(s.title)}</p><h1 id="segment-title">${esc(s.heading)}</h1><p class="segment-intro">${esc(s.intro)}</p><div class="segment-actions"><a class="button-primary" href="/#contato">Solicitar proposta${arrow}</a><a class="button-secondary" href="#estudo-de-caso">Ver projeto realizado ↓</a></div></div>
<div class="segment-hero-image" aria-label="Capturas reais do site de ${esc(s.project)}"><div class="segment-desktop"><img src="${s.desktop}" alt="Site de ${esc(s.project)} no computador" width="1400" height="960" fetchpriority="high" decoding="async"></div><div class="segment-mobile"><img src="${s.mobile}" alt="Site de ${esc(s.project)} no celular" width="390" height="844" decoding="async"></div><span class="segment-photo-caption">${esc(s.project)} · Projeto desenvolvido pela Orbit Web</span></div>
</section>
<section class="segment-section"><p class="section-label">O que podemos desenvolver</p><h2>Feito para a rotina do seu negócio.</h2><div class="segment-benefits">${s.benefits.map(([heading,body])=>`<article><h3>${esc(heading)}</h3><p>${esc(body)}</p></article>`).join('')}</div></section>
<section id="estudo-de-caso" class="segment-section segment-case"><div><p class="section-label">Projeto realizado</p><h2>${esc(s.project)}</h2><p class="segment-type">${esc(s.projectType)}</p><a class="button-secondary" href="${s.url}" target="_blank" rel="noopener noreferrer">Visitar o site${arrow}</a></div><div class="segment-case-details"><article><h3>Objetivo</h3><p>${esc(s.goal)}</p></article><article><h3>O que desenvolvemos</h3><p>${esc(s.solution)}</p></article><article><h3>Entrega</h3><p>${esc(s.delivery)}</p></article></div></section>
<section class="segment-section"><p class="section-label">Dúvidas frequentes</p><h2>Antes de começar.</h2><div class="segment-faq">${s.faqs.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></section>
<section class="segment-cta"><div><h2>Vamos conversar sobre o seu projeto?</h2><p>Atendimento personalizado em todo o Brasil, com proposta conforme o que você precisa.</p></div><a class="button-primary" href="/#contato">Solicitar orçamento${arrow}</a></section>
<nav class="segment-other" aria-label="Outros segmentos"><h2>Conheça também</h2>${segments.filter(x=>x.slug!==s.slug).map(x=>`<a href="${segmentPath(x.slug)}">${esc(x.label)}${arrow}</a>`).join('')}<a href="/#portfolio">Todos os projetos${arrow}</a></nav>
</main>
<footer class="segment-footer wrap">${brand}<span>Desenvolvimento web e marketing digital · Todo o Brasil</span><a href="https://www.instagram.com/orbitweb_/" target="_blank" rel="noopener noreferrer">@orbitweb_</a><button type="button" id="segment-privacy">Política de privacidade</button></footer>
<div id="segment-controls"></div>
${analytics}<script type="module" src="/src/segment-page.jsx"></script></body></html>`
 mkdirSync(s.slug,{recursive:true}); writeFileSync(s.slug+'/index.html',html)
}
