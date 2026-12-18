import { useEffect, useRef, useState } from 'react'
import { projects as originalProjects } from './data/projects'
import { site, whatsappLink, whatsappMessages } from './config/site'
import QuoteForm from './components/QuoteForm'
import GlassFolders from './components/GlassFolders'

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
const marketingProjects = [
  { title: 'Alisson Souza', category: 'Fitness · Personal trainer', theme: 'marketing-fitness', description: 'Conteúdo educativo para fortalecer o posicionamento profissional e apresentar a metodologia de treino com clareza.', deliverables: ['Planejamento editorial','Stories e capas de Reels','Edição de vídeos'], instagram: 'https://www.instagram.com/alissondesoouza/', images: [
    {src:'/marketing/alisson-story-novas-metas.webp', width:810, height:1440, alt:'Story de Alisson Souza: uma nova semana, novas metas'},
    {src:'/marketing/alisson-capa-reel-descanso.webp', width:810, height:1440, alt:'Capa de Reel de Alisson Souza sobre descanso entre as séries'},
  ]},
  { title: 'Lumini Semijoias', category: 'Moda · Acessórios', theme: 'marketing-jewelry', description: 'Direção visual para valorizar as peças, apresentar coleções e criar campanhas sazonais com a identidade da marca.', deliverables: ['Conteúdo de produto','Artes para feed e stories','Campanhas sazonais'], instagram: 'https://www.instagram.com/luminii.semijoias/', images: [
    {src:'/marketing/lumini-riviera-natal.webp', width:960, height:1440, alt:'Riviera vermelha da Lumini Semijoias em composição natalina'},
    {src:'/marketing/lumini-conjunto-azul.webp', width:960, height:1200, alt:'Conjunto de semijoias azuis da Lumini em decoração de Natal'},
  ]},
]
const services = [
  { title: 'Sites profissionais', desc: 'Apresente sua empresa com credibilidade e transforme visitas em oportunidades de contato.', detail: 'Institucionais, landing pages e links na bio', includes: ['Design personalizado e responsivo', 'WhatsApp e formulários de contato', 'SEO básico para facilitar a indexação no Google'] },
  { title: 'Lojas e catálogos digitais', desc: 'Organize seus produtos e serviços em uma vitrine própria, com uma experiência de compra mais simples.', detail: 'Lojas virtuais, catálogos e cardápios', includes: ['Produtos organizados por categorias', 'Jornada de pedido adaptada ao negócio', 'Integrações conforme a necessidade'] },
  { title: 'Sistemas sob medida', desc: 'Centralize informações e facilite tarefas do dia a dia com uma solução desenvolvida para sua operação.', detail: 'Gestão, pedidos e agendamentos', includes: ['Mapeamento dos processos', 'Painéis e funcionalidades personalizadas', 'Acesso e organização de dados conforme o projeto'] },
  { title: 'Gestão de redes sociais', desc: 'Cuide da presença da sua marca no Instagram com conteúdos relevantes, consistência e identidade profissional.', detail: 'Social media e produção de conteúdo', includes: ['Calendário editorial e legendas', 'Artes, stories, carrosséis e edição de Reels', 'Acompanhamento de métricas e desempenho'] },
  { title: 'Marketing digital', desc: 'Defina como sua marca pode se posicionar, alcançar o público certo e gerar mais oportunidades comerciais.', detail: 'Estratégia, posicionamento e campanhas', includes: ['Análise do perfil, público e concorrência', 'Planejamento de campanhas e divulgação', 'Estratégias de comunicação e conversão'] },
]
const advantages = [
  ['Identidade própria', 'Cada projeto é pensado para o seu negócio, sem depender de um modelo genérico.'],
  ['Foco no cliente', 'Sites e conteúdos organizados para apresentar seu trabalho e facilitar o primeiro contato.'],
  ['Atendimento direto', 'Você acompanha o desenvolvimento, aprova as etapas e conversa diretamente comigo.'],
]
const questions = [
  ['Quanto custa um site?', 'O orçamento depende das páginas, funcionalidades, integrações e identidade visual do projeto. A proposta apresenta o valor e o que está incluído antes da contratação.'],
  ['Preciso pagar mensalidade pelo site?', 'Sites institucionais podem ser contratados por um valor único de desenvolvimento. Domínio, hospedagem, serviços de terceiros e futuras manutenções, quando necessários, são informados separadamente na proposta.'],
  ['Como funciona o pagamento?', 'As condições são combinadas na proposta. Em projetos de desenvolvimento, normalmente trabalhamos com uma entrada para iniciar e o saldo na entrega.'],
  ['Posso contratar apenas o marketing ou a gestão do Instagram?', 'Sim. Você pode contratar a gestão de redes sociais ou o planejamento de marketing mesmo que seu negócio já tenha um site. A frequência de publicações e as entregas são definidas no pacote mensal ou pontual.'],
  ['Qual é o prazo de entrega?', 'O prazo é informado na proposta e varia conforme a complexidade do projeto, o envio dos materiais e as aprovações.'],
  ['O site funciona em celulares e pode ter domínio próprio?', 'Sim. Os projetos web são desenvolvidos para diferentes tamanhos de tela. Também podemos configurar um domínio próprio, conforme a disponibilidade e as condições definidas no orçamento.'],
  ['Posso solicitar alterações depois da entrega?', 'Sim. O suporte, as manutenções incluídas e eventuais serviços adicionais são definidos na proposta de cada projeto.'],
]
const steps = [
  ['Diagnóstico', 'Entendo sua marca, seu público, suas necessidades e os objetivos que deseja alcançar.'],
  ['Proposta', 'Você recebe o escopo, o prazo, o investimento e as condições de contratação.'],
  ['Criação e aprovação', 'Desenvolvo o projeto ou o planejamento de conteúdo e compartilho as etapas para sua aprovação.'],
  ['Entrega e acompanhamento', 'No desenvolvimento, reviso e publico o projeto. No marketing, acompanho as entregas e os indicadores conforme o serviço contratado.'],
]
function Arrow({ diagonal = true }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={diagonal ? 'M6 18 18 6M6 6h12v12' : 'M3 12h17m-7-7 7 7-7 7'} /></svg>
}
function Brand() {
  return <a href="#inicio" className="brand" aria-label="Orbit Web, início"><img src="/orbit-symbol-purple.png" width="62" height="44" alt="" /><span>orbit<span className="brand-accent">web.</span></span></a>
}
function Reveal({ children, className = '', delay = 0, motion = 'up' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !window.IntersectionObserver) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (preference.matches) return
    const bounds = el.getBoundingClientRect()
    if (bounds.top <= window.innerHeight && bounds.bottom >= 0) return
    el.classList.add('reveal-pending')
    const reveal = () => {
      el.classList.remove('reveal-pending')
      el.classList.add('revealed')
      io.disconnect()
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) reveal()
    }, { threshold: .06, rootMargin: '0px 0px -3% 0px' })
    io.observe(el)
    const onMotionChange = e => { if (e.matches) reveal() }
    preference.addEventListener?.('change', onMotionChange)
    return () => {
      io.disconnect()
      preference.removeEventListener?.('change', onMotionChange)
      el.classList.remove('reveal-pending', 'revealed')
    }
  }, [])
  return <div ref={ref} className={`reveal ${className}`} data-reveal={motion} style={{'--reveal-delay': `${delay}ms`}}>{children}</div>
}
function ProjectCard({ project, index = 0 }) {
  return <Reveal className="project" delay={(index % 3) * 85}>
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
          {[['#portfolio','Portfólio'],['#marketing','Marketing'],['#servicos','Serviços'],['#sobre','Sobre'],['#duvidas','Dúvidas']].map(([href,label]) => <a key={href} href={href} onClick={() => setMenu(false)}>{label}</a>)}
          <a className="nav-contact" href="#contato" onClick={() => setMenu(false)}>Pedir orçamento <Arrow /></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="mobile-links">{menu ? 'Fechar −' : 'Menu +'}</button>
      </div>
    </header>
    <main id="conteudo">
      <section className="orbit-home" id="inicio" aria-labelledby="orbit-home-title">
        <div className="wrap orbit-home-layout">
          <div className="hero-copy orbit-home-copy">
            <p className="orbit-home-kicker"><span aria-hidden="true"></span> Desenvolvimento web e marketing digital</p>
            <h1 id="orbit-home-title">Sua marca em <em>outra órbita.</em></h1>
            <p className="hero-lead">Desenvolvemos sites, sistemas e estratégias de marketing digital para fortalecer sua marca, apresentar seu trabalho e conquistar novos clientes.</p>
            <div className="hero-actions orbit-home-actions">
              <a className="button-primary" href={wa} target="_blank" rel="noopener noreferrer">Começar um projeto <Arrow /></a>
              <a className="orbit-work-link" href="#portfolio"><span className="orbit-work-icon"><Arrow diagonal={false}/></span> Conhecer projetos</a>
            </div>
            <p className="hero-note">Atendimento direto · Projetos sob medida · Todo o Brasil</p>
          </div>
          <div className="orbit-sculpture" aria-hidden="true">
            <div className="orbit-sculpture-glow"></div>
            <img src="/orbit-sculpture-transparent.webp" width="1440" height="1080" alt="" fetchPriority="high" draggable="false" />
          </div>
        </div>
        <div className="wrap orbit-project-strip">
          <p>Alguns projetos realizados</p>
          {projects.slice(0,4).map(project => <a href={project.url} key={project.id} target="_blank" rel="noopener noreferrer" aria-label={'Visitar o site de '+project.title}>{project.title}<Arrow /></a>)}
        </div>
      </section>
      <section className="portfolio wrap" id="portfolio">
        <Reveal className="section-heading">
          <div><p className="section-label">Portfólio web</p><h2>Alguns dos nossos projetos.</h2></div>
          <p>Uma seleção dos trabalhos que desenvolvemos para empresas e profissionais de diferentes segmentos.</p>
        </Reveal>
        <div className="filters" role="group" aria-label="Filtrar projetos">
          {['Todos','Fitness','Comércio','Saúde'].map(f => <button key={f} aria-pressed={filter === f} onClick={() => { setFilter(f); setExpanded(false) }}>{f}</button>)}
        </div>
        <div className="project-grid">{items.map((project,index) => <ProjectCard project={project} index={index} key={project.id} />)}</div>
        {filter === 'Todos' && projects.length > 6 && <div className="more-row"><button className="button-secondary" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>{expanded ? 'Mostrar menos projetos' : 'Ver mais projetos'} <span aria-hidden="true">{expanded ? '−' : '+'}</span></button></div>}
        <a className="inline-link" href={wa} target="_blank" rel="noopener noreferrer">Quero um projeto para minha empresa <Arrow /></a>
      </section>
      <section className="marketing wrap" id="marketing" aria-labelledby="marketing-heading">
        <Reveal className="section-heading">
          <div><p className="section-label">Marketing &amp; social media</p><h2 id="marketing-heading">Alguns dos nossos trabalhos de marketing.</h2></div>
          <p>Conteúdo que respeita a identidade de cada marca, com estratégia, direção visual e comunicação pensadas para o público certo.</p>
        </Reveal>
        <div className="marketing-grid">
          {marketingProjects.map((project,index) => <Reveal className="marketing-card" delay={index * 85} key={project.title}>
            <div className={'marketing-artwork '+project.theme}>
              {project.images.map(image => <a key={image.src} href={image.src} target="_blank" rel="noopener noreferrer" aria-label={'Ampliar '+image.alt}><img src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" /><span className="art-expand"><Arrow /></span></a>)}
            </div>
            <div className="marketing-card-copy">
              <p className="marketing-category">{project.category}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="marketing-deliverables">{project.deliverables.map(item => <li key={item}>{item}</li>)}</ul>
              <a className="inline-link" href={project.instagram} target="_blank" rel="noopener noreferrer">Conhecer perfil <Arrow /></a>
            </div>
          </Reveal>)}
        </div>
        <div className="marketing-contact">
          <p>Quer uma comunicação profissional para o seu negócio?</p>
          <a className="button-primary" href={whatsappLink('Olá! Conheci o portfólio da Orbit Web e gostaria de uma proposta de marketing digital para minha empresa.')} target="_blank" rel="noopener noreferrer">Solicitar proposta de marketing <Arrow /></a>
        </div>
      </section>
      <section className="services" id="servicos">
        <div className="wrap">
          <Reveal className="section-heading">
            <div><p className="section-label">Serviços</p><h2>O que podemos desenvolver para você.</h2></div>
            <p>Desenvolvimento, gestão de redes sociais e estratégias de divulgação. Você pode contratar cada serviço separadamente ou combinar soluções.</p>
          </Reveal>
          <GlassFolders services={services} />
          <div className="service-list">{services.map((service,i) => <Reveal key={service.title} className="service glass-service" delay={(i % 2) * 80}><div><h3>{service.title}</h3><p>{service.detail}</p></div><div className="service-content"><p>{service.desc}</p><ul className="service-includes">{service.includes.map(item => <li key={item}>{item}</li>)}</ul></div><a href={whatsappLink(`Olá! Gostaria de saber mais sobre ${service.title.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer" aria-label={`Consultar ${service.title}`}><Arrow /></a></Reveal>)}</div>
        </div>
      </section>
      <section className="about wrap" id="sobre">
        <Reveal className="about-grid founder-grid" motion="soft">
          <figure className="founder-photo">
            <img src="/founder/suyane-cardoso.webp" width="864" height="1536" loading="lazy" alt="Suyane Cardoso, fundadora da Orbit Web" />
            <figcaption><strong>Suyane Cardoso</strong><span>Fundadora da Orbit Web</span></figcaption>
          </figure>
          <div className="about-copy">
            <p className="section-label">Quem está por trás da Orbit Web</p>
            <h2>Seu projeto acompanhado de perto.</h2>
            <p className="founder-role">Desenvolvimento web e marketing digital</p>
            <p>Sou Suyane Cardoso, fundadora da Orbit Web. Meu trabalho une desenvolvimento, design e estratégia digital para ajudar empresas e profissionais a construírem uma presença online que represente sua marca.</p>
            <p>Você conversa diretamente comigo, da primeira ideia até a entrega. Atendo clientes de todo o Brasil, com propostas personalizadas para cada necessidade.</p>
            <a className="inline-link" href={site.instagram} target="_blank" rel="noopener noreferrer">Conheça a Orbit no Instagram <Arrow /></a>
          </div>
        </Reveal>
      </section>
      <section className="advantages wrap" aria-labelledby="advantages-heading">
        <Reveal className="section-heading"><div><p className="section-label">Por que escolher a Orbit</p><h2 id="advantages-heading">Soluções feitas para o seu negócio.</h2></div></Reveal>
        <div className="advantages-grid">{advantages.map(([title,desc],i) => <Reveal className="advantage glass-card" key={title} delay={i * 85}><h3>{title}</h3><p>{desc}</p></Reveal>)}</div>
      </section>
      <section className="process wrap" id="processo">
        <Reveal className="section-heading"><div><p className="section-label">Como funciona</p><h2>Como trabalhamos.</h2></div></Reveal>
        <div className="steps">{steps.map(([title,desc],i) => <Reveal className="step glass-card" key={title} delay={i * 70}><b>0{i+1}</b><h3>{title}</h3><p>{desc}</p></Reveal>)}</div>
      </section>
      <section className="faq wrap" id="duvidas">
        <Reveal className="section-heading"><div><p className="section-label">Dúvidas frequentes</p><h2>O que você precisa saber.</h2></div><p>Informações para ajudar você a escolher o serviço ideal e iniciar seu projeto com clareza.</p></Reveal>
        <Reveal className="faq-list" motion="soft">{questions.map(([question,answer]) => <details key={question}><summary>{question}<span aria-hidden="true"></span></summary><p>{answer}</p></details>)}</Reveal>
      </section>
      <section className="contact" id="contato"><div className="wrap">
        <Reveal className="contact-grid glass-contact" motion="soft">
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
