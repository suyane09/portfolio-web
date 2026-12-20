import { mkdirSync, writeFileSync } from 'node:fs'
import { segments, segmentPath } from '../src/data/segments.js'
import { whatsappLink, whatsappMessages } from '../src/config/site.js'
const esc = v => String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const arrow = ' <span aria-hidden="true">↗</span>'
const brand = '<a class="brand" href="/" aria-label="Orbit Web, início"><img src="/orbit-symbol-small.webp" width="52" height="46" alt=""><span>orbit<span class="brand-accent">web.</span></span></a>'
// Ícones do site: .ico (16/32/48), PNGs, apple-touch e manifest, todos gerados a partir do logotipo.
const icons = '<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png"><link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png"><link rel="icon" type="image/png" sizes="192x192" href="/android-chrome-192x192.png"><link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest">'
const waLink = whatsappLink(whatsappMessages.general)
// Footer escuro com chamada para ação e wordmark gigante, igual ao da home.
const siteFooter = links => `<footer class="footer site-footer-pro footer--compact">
<div class="wrap footer-cta"><div class="footer-cta__copy"><p class="section-label">Pronto para começar?</p><h2>Vamos colocar sua marca em outra órbita.</h2></div><div class="footer-cta__actions"><a class="button-primary" href="/#contato">Pedir orçamento${arrow}</a><a class="button-secondary" href="${waLink}" target="_blank" rel="noopener noreferrer">Chamar no WhatsApp${arrow}<span class="sr-only"> (abre em nova aba)</span></a></div></div>
<div class="wrap footer-bottom">${brand}<span>Desenvolvimento web e marketing digital · Todo o Brasil</span>${links}</div>
<div class="footer-wordmark" aria-hidden="true"><span>orbit<em>web.</em></span></div>
</footer>`
const instagramLink = '<a href="https://www.instagram.com/orbitweb_/" target="_blank" rel="noopener noreferrer">@orbitweb_</a>'
const privacyLink = '<a href="/politica-de-privacidade/">Política de privacidade</a>'
const analytics = `<script>
window.va = window.va || function(){(window.vaq=window.vaq||[]).push(arguments)};
window.va('beforeSend', function(event){try{if(localStorage.getItem('orbit-analytics-opt-out')==='1')return null;if(event.url){var url=new URL(event.url,window.location.origin);url.search='';url.hash='';return Object.assign({},event,{url:url.toString()})}}catch(e){}return event});
var s=document.createElement('script');s.defer=true;s.src='/_vercel/insights/script.js';document.head.appendChild(s);
</script>`
for (const s of segments) {
 const path = segmentPath(s.slug), title = s.title+' | Orbit Web', canonical = '__SITE_URL__'+path
 const schema = JSON.stringify({'@context':'https://schema.org','@type':'Service',name:s.title,description:s.description,url:canonical,areaServed:{'@type':'Country',name:'Brasil'},provider:{'@type':'Organization',name:'Orbit Web',url:'__SITE_URL__/'}}).replaceAll('<','\\u003c')
 const html = `<!doctype html>
<html lang="pt-BR"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(s.description)}">
<meta name="theme-color" content="#faf9f6">
<link rel="canonical" href="${canonical}">${icons}
<meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="Orbit Web">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(s.description)}"><meta property="og:url" content="${canonical}">
<meta property="og:image" content="__SITE_URL__/og-orbit-portfolio.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="Orbit Web — sites profissionais e marketing digital">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(s.description)}"><meta name="twitter:image" content="__SITE_URL__/og-orbit-portfolio.jpg"><meta name="twitter:image:alt" content="Orbit Web — sites profissionais e marketing digital">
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
${siteFooter(instagramLink+privacyLink)}
<div id="segment-controls"></div>
${analytics}<script type="module" src="/src/segment-page.jsx"></script></body></html>`
 mkdirSync(s.slug,{recursive:true}); writeFileSync(s.slug+'/index.html',html)
}

const header = '<a class="segment-skip" href="#conteudo">Pular para o conteúdo</a>\n<header class="segment-header wrap">'+brand+'<nav aria-label="Menu principal"><a href="/#portfolio">Portfólio</a><a href="/#servicos">Serviços</a><a class="button-primary" href="/#contato">Pedir orçamento'+arrow+'</a></nav></header>'
const privacyTitle = 'Política de privacidade | Orbit Web'
const privacyDescription = 'Como a Orbit Web trata dados no site, no formulário de orçamento, nas métricas de acesso e nos contatos por WhatsApp, conforme a LGPD.'
const privacyUrl = '__SITE_URL__/politica-de-privacidade/'
const privacySections = [
 ['Quem é o responsável','A Orbit Web, de Suyane Cardoso, é a responsável pelas informações tratadas neste site. Para qualquer assunto sobre seus dados, o canal de atendimento é o WhatsApp (82) 98214-3150.'],
 ['Quais informações tratamos','Informações que você escolhe enviar ao pedir um orçamento: nome, segmento, serviço de interesse, objetivo, prazo, faixa de investimento e os detalhes que você escrever. Dados de navegação, como páginas visitadas e tipo de dispositivo, medidos de forma agregada pelas ferramentas de métricas descritas abaixo.'],
 ['Orçamentos e contato','O formulário apenas prepara uma mensagem para você enviar pelo WhatsApp. O site não possui banco de dados de formulários e não guarda o que você digita. Quando você envia a mensagem, ela passa a ser tratada para responder ao seu pedido, elaborar propostas e prestar atendimento.'],
 ['Métricas de acesso','Usamos a Vercel Web Analytics para acompanhar visitas e entender o uso geral do portfólio. Os endereços são registrados sem parâmetros e sem o conteúdo do formulário.'],
 ['Métricas opcionais de conversão','Somente se você autorizar, usamos o Google Analytics para registrar visitas, cliques em links comerciais do WhatsApp e a preparação de pedidos de orçamento. Não enviamos números de telefone, textos de mensagens nem os dados preenchidos no formulário, e os recursos de publicidade do Google ficam desativados. Você pode recusar ou retirar a autorização quando quiser.'],
 ['Serviços de terceiros','A hospedagem é feita pela Vercel. Ao abrir links para WhatsApp, Instagram ou para os sites de projetos apresentados, você passa a usar serviços com políticas de privacidade próprias.'],
 ['Seus direitos','Conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode pedir confirmação de que tratamos seus dados, acesso, correção, anonimização, exclusão e informações sobre o compartilhamento. Basta falar com a gente pelo WhatsApp.'],
 ['Atualizações','Esta política pode ser atualizada quando o site mudar. Última atualização: 19 de dezembro de 2026.'],
]
const privacySchema = JSON.stringify({'@context':'https://schema.org','@type':'WebPage',name:'Política de privacidade',url:privacyUrl,inLanguage:'pt-BR',isPartOf:{'@type':'WebSite',name:'Orbit Web',url:'__SITE_URL__/'}}).replaceAll('<','\\u003c')
const privacyHtml = `<!doctype html>
<html lang="pt-BR"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(privacyTitle)}</title><meta name="description" content="${esc(privacyDescription)}">
<meta name="theme-color" content="#faf9f6">
<link rel="canonical" href="${privacyUrl}">${icons}
<meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="Orbit Web">
<meta property="og:title" content="${esc(privacyTitle)}"><meta property="og:description" content="${esc(privacyDescription)}"><meta property="og:url" content="${privacyUrl}">
<meta property="og:image" content="__SITE_URL__/og-orbit-portfolio.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="Orbit Web — sites profissionais e marketing digital">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(privacyTitle)}"><meta name="twitter:description" content="${esc(privacyDescription)}"><meta name="twitter:image" content="__SITE_URL__/og-orbit-portfolio.jpg"><meta name="twitter:image:alt" content="Orbit Web — sites profissionais e marketing digital">
<script type="application/ld+json">${privacySchema}</script>
</head><body class="segment-page">
${header}
<main class="wrap legal-page" id="conteudo">
<nav class="segment-breadcrumb" aria-label="Localização"><a href="/">Início</a><span aria-hidden="true">/</span><span aria-current="page">Política de privacidade</span></nav>
<section class="segment-section"><p class="section-label">Orbit Web</p><h1>Política de privacidade.</h1><p class="segment-intro">Como tratamos as informações durante a sua visita e o primeiro contato.</p>
${privacySections.map(([h,b])=>`<article class="legal-block"><h2>${esc(h)}</h2><p>${esc(b)}</p></article>`).join('\n')}
<div class="legal-actions"><button type="button" class="button-secondary" id="segment-privacy">Gerenciar preferências de métricas</button></div>
</section>
</main>
${siteFooter(instagramLink)}
<div id="segment-controls"></div>
${analytics}<script type="module" src="/src/segment-page.jsx"></script></body></html>`
mkdirSync('politica-de-privacidade',{recursive:true}); writeFileSync('politica-de-privacidade/index.html',privacyHtml)

const notFoundHtml = `<!doctype html>
<html lang="pt-BR"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Página não encontrada | Orbit Web</title><meta name="robots" content="noindex">
<meta name="theme-color" content="#faf9f6">${icons}
</head><body class="segment-page">
${header}
<main class="wrap legal-page" id="conteudo">
<section class="segment-section"><p class="section-label">Erro 404</p><h1>Essa página saiu de órbita.</h1><p class="segment-intro">O endereço que você abriu não existe ou foi alterado. Volte para o início ou conheça os projetos da Orbit Web.</p>
<div class="legal-actions"><a class="button-primary" href="/">Voltar ao início${arrow}</a> <a class="button-secondary" href="/#portfolio">Ver projetos${arrow}</a></div>
</section>
</main>
${siteFooter(privacyLink)}
<div id="segment-controls"></div>
<script type="module" src="/src/segment-page.jsx"></script></body></html>`
writeFileSync('404.html',notFoundHtml)
