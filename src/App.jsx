import { useEffect, useRef, useState } from 'react'
import { projects as originalProjects } from './data/projects'
import { site, whatsappLink, whatsappMessages } from './config/site'
import QuoteForm from './components/QuoteForm'

const featured = {
  id: 'alisson-souza',
  title: 'Alisson Souza',
  type: 'Site institucional · Personal trainer',
  category: 'Fitness',
  image: '/projects/alisson-souza.webp',
  url: 'https://alissonsouza.vercel.app/',
  description: 'Uma experiência digital para apresentar a consultoria, os resultados dos alunos e facilitar o contato pelo WhatsApp.',
}
const projects = [
  featured,
  { id: 'procopio-team', title: 'Procópio Team', type: 'Site institucional · Nutrição esportiva', image: '/projects/procopio.jpg', url: 'https://procopioteam.com.br/', category: 'Saúde' },
  { id: 'imperio-optico', title: 'Império Óptico', type: 'Página de links · Ótica', image: '/projects/imperio-optico.jpg', url: 'https://imperiooptico.vercel.app/', category: 'Comércio' },
  { id: 'joao-veloso', title: 'João Veloso Personal', type: 'Site institucional · Método VERTEX', image: '/projects/joao-veloso.webp', url: 'https://joaovelosopersonal.vercel.app/', category: 'Fitness' },
  { id: 'albuquerque', title: 'Albuquerque Imports', type: 'Página de links · Varejo', image: '/projects/albuquerque-desktop.webp', url: 'https://albuquerqueimports.vercel.app/', category: 'Comércio' },
  { id: 'sinesios', title: 'Sinesios iPhones', type: 'Página de links · Tecnologia', image: '/projects/sinesios.webp', url: 'https://sinesiosiphone.vercel.app/', category: 'Comércio' },
  ...originalProjects.map(p => ({ ...p, category: p.id === 'beatriz-reis' ? 'Saúde' : 'Fitness' })),
]
const services = [
  { title: 'Sites e páginas profissionais', desc: 'Apresente sua marca, serviços e resultados em um site exclusivo, rápido e adaptado ao celular.', detail: 'Institucionais, landing pages e links na bio' },
  { title: 'Lojas e catálogos digitais', desc: 'Mostre seus produtos, facilite a escolha e crie um caminho direto até o pedido.', detail: 'Catálogos, lojas virtuais e cardápios' },
  { title: 'Sistemas sob medida', desc: 'Organize a rotina do seu negócio com ferramentas pensadas para os seus processos.', detail: 'Gestão, pedidos e agendamentos' },
  { title: 'Marketing digital', desc: 'Planejamento de conteúdo e identidade visual para construir uma presença mais consistente nas redes sociais.', detail: 'Social media, artes, Reels e estratégia' },
]
const steps = [
  ['Briefing', 'Entendo sua marca, seus objetivos e o que você precisa para o projeto.'],
  ['Criação', 'Desenvolvo a solução com a sua identidade e compartilho uma prévia para aprovação.'],
  ['Entrega e suporte', 'Reviso o resultado no celular e computador, publico e oriento você no uso.'],
]
function Arrow({ diagonal = true }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={diagonal ? 'M6 18 18 6M6 6h12v12' : 'M3 12h17m-7-7 7 7-7 7'} /></svg>
}
function Brand() {
  return <a href="#inicio" className="brand" aria-label="Orbit Web, início"><img src="/orbit-symbol-purple.png" width="62" height="44" alt="" /><span>orbit<span className="brand-accent">web.</span></span></a>
}
function Reveal({ children, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('revealed'); io.disconnect() }
    }, { threshold: .12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>
}
function ProjectCard({ project }) {
  return <Reveal className="project">
    <a href={project.url} className="project-link" target="_blank" rel="noopener noreferrer" aria-label={`Visitar site de ${project.title}`}>
      <div className="project-image"><img src={project.image} alt={`Captura real do site de ${project.title}`} loading="lazy" width="1400" height="960" /><span className="project-open"><Arrow /></span></div>
      <div className="project-info"><div><p>{project.type}</p><h3>{project.title}</h3></div><Arrow /></div>
    </a>
  </Reveal>
}
export default function App() {
  const [menu, setMenu] = useState(false)
  const [filter, setFilter] = useState('Todos')
  const [quote, setQuote] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const wa = whatsappLink(whatsappMessages.general)
  const filtered = projects.filter(p => filter === 'Todos' || p.category === filter)
  const items = filter === 'Todos' && !expanded ? filtered.slice(0, 6) : filtered
  useEffect(() => {
    const close = e => { if(e.key === 'Escape') setMenu(false) }
    addEventListener('keydown', close)
    return () => removeEventListener('keydown', close)
  }, [])
  return <>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <header className="header">
      <div className="wrap header-inner">
        <Brand />
        <nav id="mobile-links" className={menu ? 'navigation open' : 'navigation'} aria-label="Menu principal">
          {[['#portfolio','Portfólio'],['#servicos','Serviços'],['#sobre','Sobre']].map(([href,label]) => <a key={href} href={href} onClick={() => setMenu(false)}>{label}</a>)}
          <a className="nav-contact" href="#contato" onClick={() => setMenu(false)}>Pedir orçamento <Arrow /></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="mobile-links">{menu ? 'Fechar −' : 'Menu +'}</button>
      </div>
    </header>
    <main id="conteudo">
      <section className="hero wrap" id="inicio">
        <div className="hero-copy">
          <p className="section-label">Estúdio digital · Alagoas, Brasil</p>
          <h1>Seu negócio merece uma presença <em>à altura.</em></h1>
          <p className="hero-lead">Desenvolvimento de sites, sistemas e marketing digital para marcas que querem se destacar e conquistar novos clientes.</p>
          <div className="hero-actions">
            <a className="button-primary" href={wa} target="_blank" rel="noopener noreferrer">Vamos conversar <Arrow /></a>
            <a className="button-secondary" href="#portfolio">Conheça nossos projetos <Arrow diagonal={false} /></a>
          </div>
          <p className="hero-note">Atendimento direto e projetos feitos sob medida.</p>
        </div>
        <div className="hero-project">
          <a className="hero-preview" href={featured.url} target="_blank" rel="noopener noreferrer" aria-label="Visitar o site Alisson Souza">
            <img src={featured.image} width="1334" height="926" alt="Página inicial do site de Alisson Souza, com a identidade visual preta, branca e laranja" fetchPriority="high" />
            <span className="preview-visit"><Arrow /></span>
          </a>
          <div className="hero-caption">
            <div><p>Projeto em destaque</p><h2>Alisson Souza <span>· Personal trainer</span></h2></div>
            <a href={featured.url} target="_blank" rel="noopener noreferrer">Ver site <Arrow /></a>
          </div>
        </div>
      </section>
      <section className="portfolio wrap" id="portfolio">
        <Reveal className="section-heading">
          <div><p className="section-label">Portfólio</p><h2>Projetos que saíram do papel.</h2></div>
          <p>Conheça trabalhos desenvolvidos para profissionais e empresas de diferentes segmentos.</p>
        </Reveal>
        <div className="filters" role="group" aria-label="Filtrar projetos">
          {['Todos','Fitness','Comércio','Saúde'].map(f => <button key={f} aria-pressed={filter === f} onClick={() => { setFilter(f); setExpanded(false) }}>{f}{f === 'Todos' && <span>{projects.length}</span>}</button>)}
        </div>
        <div className="project-grid">{items.map(project => <ProjectCard project={project} key={project.id} />)}</div>
        {filter === 'Todos' && projects.length > 6 && <div className="more-row"><button className="button-secondary" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>{expanded ? 'Mostrar menos projetos' : 'Ver todos os projetos'} <span aria-hidden="true">{expanded ? '−' : '+'}</span></button></div>}
        <a className="inline-link" href={wa} target="_blank" rel="noopener noreferrer">Quero um projeto para minha empresa <Arrow /></a>
      </section>
      <section className="services" id="servicos">
        <div className="wrap">
          <Reveal className="section-heading">
            <div><p className="section-label">Serviços</p><h2>O que podemos desenvolver para você.</h2></div>
            <p>Da criação do seu site à estratégia para o Instagram, soluções alinhadas à realidade do seu negócio.</p>
          </Reveal>
          <div className="service-list">{services.map(service => <Reveal key={service.title} className="service"><div><h3>{service.title}</h3><p>{service.detail}</p></div><p>{service.desc}</p><a href={whatsappLink(`Olá! Gostaria de saber mais sobre ${service.title.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer" aria-label={`Consultar ${service.title}`}><Arrow /></a></Reveal>)}</div>
        </div>
      </section>
      <section className="about wrap" id="sobre">
        <Reveal className="about-grid">
          <div className="about-brand"><img src="/orbit-symbol-purple.png" width="240" height="170" alt="Símbolo original da Orbit Web" /><span>Design, tecnologia e comunicação.</span></div>
          <div className="about-copy"><p className="section-label">Sobre a Orbit Web</p><h2>Seu projeto acompanhado de perto.</h2><p>Sou Suyane Cardoso, desenvolvedora de sites e profissional de marketing digital. Criei a Orbit Web para ajudar negócios a terem uma presença online profissional, com soluções que respeitam a identidade de cada marca.</p><p>Você conversa diretamente comigo, da primeira ideia até a entrega. Sem complicação, sem projetos genéricos.</p><a className="inline-link" href={site.instagram} target="_blank" rel="noopener noreferrer">Conheça a Orbit no Instagram <Arrow /></a></div>
        </Reveal>
      </section>
      <section className="process wrap" id="processo">
        <Reveal className="section-heading"><div><p className="section-label">Como funciona</p><h2>Da conversa à entrega.</h2></div></Reveal>
        <div className="steps">{steps.map(([title,desc],i) => <Reveal className="step" key={title}><b>0{i+1}</b><h3>{title}</h3><p>{desc}</p></Reveal>)}</div>
      </section>
      <section className="contact" id="contato"><div className="wrap">
        <Reveal className="contact-grid">
          <div><p className="section-label">Vamos trabalhar juntos?</p><h2>Vamos construir o próximo passo da sua marca.</h2></div>
          <div className="contact-copy"><p>Me conte um pouco sobre o seu negócio e receba uma proposta personalizada.</p><a className="button-primary" href={wa} target="_blank" rel="noopener noreferrer">Conversar no WhatsApp <Arrow /></a><button className="inline-link" onClick={() => setQuote(!quote)} aria-expanded={quote} aria-controls="quote-form">{quote ? 'Fechar formulário −' : 'Prefiro preencher um formulário +'}</button></div>
        </Reveal>
        {quote && <div id="quote-form" className="quote-panel"><QuoteForm /></div>}
      </div></section>
    </main>
    <footer className="footer"><div className="wrap footer-inner">
      <Brand /><p>Sites · Sistemas · Marketing digital</p>
      <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram <Arrow /></a>
      <a href={wa} target="_blank" rel="noopener noreferrer">WhatsApp <Arrow /></a>
      <span>© {new Date().getFullYear()} Orbit Web</span>
    </div></footer>
  </>
}
