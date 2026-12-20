import { useEffect, useRef, useState } from 'react'
import { projects as originalProjects } from './data/projects'
import { site, whatsappLink, whatsappMessages } from './config/site'
import QuoteForm from './components/QuoteForm'
import GlassFolders from './components/GlassFolders'
import { ProjectDetails, PrivacyInfo } from './components/PortfolioExtras'
import WhatsAppButton from './components/WhatsAppButton'
import { additionalProjects } from './data/additionalProjects'
import { DeviceComposition } from './components/ProjectDevices'
import ConversionConsent from './components/ConversionConsent'
import { segments, segmentPath } from './data/segments'
import './styles/segments.css'

const featured = {
  id: 'alisson-souza',
  title: 'Alisson Souza',
  type: 'Site institucional · Personal trainer',
  category: 'Personal',
  image: '/projects/alisson-souza.webp',
  url: 'https://alissonsouza.vercel.app/',
  description: 'Uma experiência digital para apresentar a consultoria, os resultados dos alunos e facilitar o contato pelo WhatsApp.',
}
const projects = [
  featured,
  { id: 'procopio-team', title: 'Procópio Team', type: 'Site institucional · Nutrição esportiva', image: '/projects/procopio.jpg', url: 'https://procopioteam.com.br/', category: 'Nutrição' },
  { id: 'imperio-optico', title: 'Império Óptico', type: 'Página de links · Ótica', image: '/projects/imperio-optico.jpg', url: 'https://imperiooptico.vercel.app/', category: 'Comércio' },
  { id: 'joao-veloso', title: 'João Veloso Personal', type: 'Site institucional · Método VERTEX', image: '/projects/joao-veloso.webp', url: 'https://joaovelosopersonal.vercel.app/', category: 'Personal' },
  { id: 'albuquerque', title: 'Albuquerque Imports', type: 'Página de links · Varejo', image: '/projects/albuquerque-desktop.webp', url: 'https://albuquerqueimports.vercel.app/', category: 'Comércio' },
  { id: 'sinesios', title: 'Sinesios iPhones', type: 'Página de links · Tecnologia', image: '/projects/sinesios.webp', url: 'https://sinesiosiphone.vercel.app/', category: 'Comércio' },
  ...additionalProjects,
  ...originalProjects.map(p => ({ ...p, category: p.id === 'beatriz-reis' ? 'Psicologia' : 'Personal' })),
]
// A seleção inicial apresenta um exemplo de cada segmento, sem ocultar os demais projetos dos filtros.
const featuredProjectIds = ['alisson-souza', 'procopio-team', 'beatriz-reis', 'imperio-optico']
const featuredProjects = featuredProjectIds.map(id => projects.find(project => project.id === id)).filter(Boolean)
const orderedProjects = [...featuredProjects, ...projects.filter(project => !featuredProjectIds.includes(project.id))]
const portfolioFilters = ['Todos', 'Personal', 'Nutrição', 'Psicologia', 'Comércio']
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
  ['Investimento transparente', 'Escopo, prazo, condições de pagamento e suporte definidos na proposta, antes de iniciar.'],
  ['Experiência em diferentes telas', 'Design responsivo, navegação clara e caminhos diretos para contato.'],
  ['Estratégia além do visual', 'Estrutura pensada para apresentar serviços, facilitar decisões e acompanhar oportunidades de contato.'],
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
  ['Criação e aprovação', 'Após a confirmação da contratação, desenvolvo a solução e apresento as etapas para sua aprovação.'],
  ['Revisão e entrega', 'Reviso conteúdo, navegação e funcionamento antes da publicação. No marketing, valido os materiais antes das entregas.'],
  ['Acompanhamento', 'Oriento sobre o uso da solução e realizo o suporte ou acompanhamento previsto na proposta.'],
]
function Arrow({ diagonal = true }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={diagonal ? 'M6 18 18 6M6 6h12v12' : 'M3 12h17m-7-7 7 7-7 7'} /></svg>
}
function Brand({ onNavigate }) {
  // Na home o logo leva ao topo com rolagem suave e sem deixar "#inicio" na URL.
  const goTop = event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    onNavigate?.()
    window.scrollTo({ top: 0 })
    if (window.location.hash) history.replaceState(null, '', window.location.pathname + window.location.search)
  }
  return <a href="#inicio" className="brand" aria-label="Orbit Web, início" onClick={goTop}><img src="/orbit-symbol-small.webp" width="62" height="44" alt="" /><span>orbit<span className="brand-accent">web.</span></span></a>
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
function ProjectCard({ project, index = 0, onProject }) {
  return <Reveal className="project" delay={(index % 3) * 85}>
    <button type="button" className="project-link project-case-button" onClick={() => onProject(project)} aria-label={'Ver detalhes de '+project.title}>
      <div className="project-image project-device-image"><DeviceComposition project={project}/></div>
      <div className="project-info"><div><p>{project.id === 'beatriz-reis' ? 'Site institucional · Neuropsicologia' : project.type}</p><h3>{project.title}</h3></div><span className="project-case-arrow"><span>Ver detalhes</span><Arrow /></span></div>
    </button>
  </Reveal>
}

const projectStories = [
  { id: 'feedback-alunos', name: 'Cliente da Orbit Web', area: 'Site para consultoria fitness', label: 'Mensagem recebida pelo WhatsApp', quotes: ['Quero agradecer por ter feito o site pra mim. Através dele, em menos de 24 horas, com o link consegui 39 novos alunos que elogiaram bastante a praticidade.'], highlight: true },
  { id: 'feedback-indicacao', name: 'Cliente da Orbit Web', area: 'Site para consultoria fitness', label: 'Mensagens recebidas pelo WhatsApp', quotes: ['Mostrei seu trabalho! Estou sempre falando de você aqui.', 'Enquanto tô voando com seu site...'] },
  { id: 'feedback-praticidade', name: 'Cliente da Orbit Web', area: 'Desenvolvimento de site', label: 'Feedback resumido pela Orbit', headline: 'Praticidade e uma imagem mais profissional', copy: 'O cliente destacou a praticidade do site, a organização das informações e uma presença online mais profissional, que facilitou a chegada de novos clientes.' },
  { id: 'feedback-atendimento', name: 'Cliente da Orbit Web', area: 'Desenvolvimento de site', label: 'Feedback resumido pela Orbit', headline: 'Mais clientes e atendimento facilitado', copy: 'O cliente relatou que o link ajudou a conquistar mais clientes. Mesmo quando não conseguia responder na hora, o site permitia que as pessoas conhecessem os serviços e esclarecessem suas principais dúvidas.' },
  { id: 'resultado-consultorias', name: 'Cliente da Orbit Web', area: 'Site para personal trainer', label: 'Resultado informado pela Orbit', headline: '3 consultorias em menos de 24 horas', copy: 'Consultorias fechadas após a publicação do site do profissional. Um resultado informado pela Orbit Web, não uma mensagem direta do cliente.' },
]
const storiesStyles = `
  .orbit-stories {padding-block:clamp(52px,7vw,94px);border-top:1px solid var(--line);min-width:0}
  .orbit-stories .section-heading {margin-bottom:25px}
  .orbit-stories .section-heading h2 {max-width:14ch}
  .orbit-stories-shell {min-width:0;position:relative;padding:clamp(16px,2.8vw,38px);border-radius:26px;border:1px solid rgba(130,99,180,.2);background:radial-gradient(ellipse at 12% 4%,rgba(182,149,239,.32),transparent 59%),radial-gradient(ellipse at 94% 100%,rgba(210,194,252,.52),transparent 61%),linear-gradient(125deg,#f2eef7,#f9f8fa 60%,#ede9f5);}
  .orbit-stories-track {display:flex;gap:16px;overflow-x:auto;overscroll-behavior-inline:contain;scroll-snap-type:x mandatory;scrollbar-width:thin;scrollbar-color:#c8b9df transparent;padding:3px 2px 14px;min-width:0;max-width:100%;align-items:stretch;-webkit-overflow-scrolling:touch}
  .orbit-stories-track::-webkit-scrollbar {height:5px}
  .orbit-stories-track::-webkit-scrollbar-thumb {background:#c8b9df;border-radius:9px}
  .orbit-story-card {flex:0 0 calc((100% - 16px)/2);min-width:0;display:flex;flex-direction:column;gap:14px;scroll-snap-align:start;padding:22px;border:1px solid rgba(255,255,255,.82);border-radius:20px;background:linear-gradient(150deg,rgba(255,255,255,.86),rgba(255,255,255,.43));box-shadow:0 7px 16px rgba(46,25,78,.07),inset 0 0 0 1px rgba(114,78,172,.09);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)}
  .orbit-story-card.is-highlight {background:linear-gradient(150deg,#fdfaff,#e7ddf8);border-color:#fff;box-shadow:0 8px 18px rgba(80,43,133,.12),inset 0 0 0 1px rgba(119,70,190,.13)}
  .orbit-story-person {display:flex;align-items:center;gap:10px;min-height:38px}
  .orbit-story-brand {width:36px;height:34px;flex:0 0 36px;display:block;object-fit:contain;object-position:center;max-width:36px;filter:drop-shadow(0 1px 2px rgba(82,43,141,.12))}
  .orbit-story-quote {margin:0;display:flex;flex-direction:column;gap:13px;font-size:clamp(20px,2.05vw,29px);font-weight:540;line-height:1.38;letter-spacing:-.028em;color:#30263e;overflow-wrap:break-word}
  .orbit-story-quote p {margin:0}
  .orbit-story-card.is-highlight .orbit-story-quote {color:#4e2b94}
  .orbit-story-person strong {font-size:15px;font-weight:700;line-height:1.25;display:block}
  .orbit-story-person span {font-size:12px;color:#675e72;display:block;margin-top:4px;line-height:1.3}
  .orbit-story-label {font-size:11px;font-weight:700;color:#6241a0;text-transform:uppercase;letter-spacing:.06em;line-height:1.4;margin-top:3px}
  .orbit-story-card h3 {font-size:clamp(24px,2.25vw,34px);line-height:1.12;letter-spacing:-.043em;color:#272036}
  .orbit-story-card.is-highlight h3 {color:#6031ba}
  .orbit-story-copy {font-size:14px;line-height:1.6;color:#554c61}
  .orbit-story-card .inline-link {align-self:flex-start;margin-top:auto;font-size:13px}
  .orbit-stories-controls {display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:16px;flex-wrap:wrap}
  .orbit-stories-controls p {color:#6d6279;font-size:12px;line-height:1.45;max-width:470px}
  .orbit-stories-buttons {display:flex;align-items:center;gap:8px;margin-left:auto}
  .orbit-stories-buttons button {display:grid;place-items:center;height:42px;min-width:42px;border-radius:50%;border:1px solid #cfc4df;background:#ffffffa3;color:#30263e;transition:background .2s,color .2s}
  .orbit-stories-buttons button:hover {background:#5836a7;color:#fff}
  .orbit-stories-buttons button:nth-child(2) {border-radius:24px;padding-inline:13px;display:flex;gap:6px;font-size:12px;}
  .orbit-stories-buttons button svg {width:17px;height:17px}
  .orbit-stories-buttons button:first-child svg {transform:rotate(180deg)}
  @media(max-width:1050px){.orbit-story-card{flex-basis:calc((100% - 16px)/2)}}
  @media(max-width:650px){.orbit-stories-shell{padding:15px 12px;border-radius:20px}.orbit-story-card{flex-basis:88%;padding:20px;gap:12px;min-height:270px}.orbit-story-card h3{font-size:27px}.orbit-story-quote{font-size:20px;line-height:1.45}.orbit-stories-track{gap:12px}.orbit-stories-controls{margin-top:10px}.orbit-stories-buttons{margin-left:0}.orbit-stories-controls p{font-size:11px}}
`
function ProjectStories() {
  const trackRef = useRef(null)
  const shellRef = useRef(null)
  const [paused, setPaused] = useState(false)
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const [inView, setInView] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const move = direction => {
    const track = trackRef.current
    if (!track || !track.firstElementChild) return
    const first = track.firstElementChild
    const second = first.nextElementSibling
    const step = second ? second.offsetLeft - first.offsetLeft : first.clientWidth
    const max = Math.max(0, track.scrollWidth - track.clientWidth)
    if (max < 2) return
    const next = direction > 0 && track.scrollLeft >= max - 4 ? 0 :
      direction < 0 && track.scrollLeft <= 4 ? max :
      Math.max(0, Math.min(max, track.scrollLeft + direction * step))
    track.scrollTo({left: next, behavior: reduceMotion ? 'auto' : 'smooth'})
  }
  useEffect(() => {
    const el = shellRef.current
    if (!el) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const change = e => setReduceMotion(e.matches)
    preference.addEventListener?.('change', change)
    if (!window.IntersectionObserver) setInView(true)
    const observer = window.IntersectionObserver ? new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .3 }) : null
    observer?.observe(el)
    return () => {observer?.disconnect(); preference.removeEventListener?.('change', change)}
  }, [])
  useEffect(() => {
    if (paused || hover || focus || !inView || reduceMotion) return
    const timer = window.setInterval(() => { if (!document.hidden) move(1) }, 5500)
    return () => window.clearInterval(timer)
  }, [paused, hover, focus, inView, reduceMotion])
  return <section className="orbit-stories wrap" id="resultados" aria-labelledby="orbit-stories-heading">
    <style>{storiesStyles}</style>
    <Reveal className="section-heading">
      <div><p className="section-label">Depoimentos e resultados</p><h2 id="orbit-stories-heading">O que nossos clientes dizem.</h2></div>
      <p>Mensagens e feedbacks de profissionais que já confiaram à Orbit Web o desenvolvimento de sua presença digital.</p>
    </Reveal>
    <div ref={shellRef} className="orbit-stories-shell" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocusCapture={() => setFocus(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false) }}>
      <div id="orbit-stories-track" className="orbit-stories-track" ref={trackRef} role="region" aria-label="Depoimentos e resultados da Orbit Web" tabIndex={0} onTouchStart={() => setPaused(true)}>
        {projectStories.map(story => <article key={story.id} className={'orbit-story-card'+(story.highlight ? ' is-highlight' : '')}>
          <div className="orbit-story-person"><img className="orbit-story-brand" src="/orbit-symbol-small.webp" alt="" width="36" height="34" /><div><strong>{story.name}</strong><span>{story.area}</span></div></div>
          <p className="orbit-story-label">{story.label}</p>
          {story.quotes ? <blockquote className="orbit-story-quote">{story.quotes.map(quote => <p key={quote}>“{quote}”</p>)}</blockquote> : <><h3>{story.headline}</h3><p className="orbit-story-copy">{story.copy}</p></>}
        </article>)}
      </div>
      <div className="orbit-stories-controls">
        <p>Mensagens e resumos de feedbacks informados à Orbit, com nomes omitidos. Resultados individuais podem variar.</p>
        <div className="orbit-stories-buttons" role="group" aria-label="Controles do carrossel">
          <button type="button" aria-label="Card anterior" aria-controls="orbit-stories-track" onClick={() => {setPaused(true);move(-1)}}><Arrow diagonal={false}/></button>
          {!reduceMotion && <button type="button" aria-label={paused ? 'Reproduzir carrossel' : 'Pausar carrossel'} onClick={() => setPaused(value => !value)}>{paused ? 'Reproduzir' : 'Pausar'}</button>}
          <button type="button" aria-label="Próximo card" aria-controls="orbit-stories-track" onClick={() => {setPaused(true);move(1)}}><Arrow diagonal={false}/></button>
        </div>
      </div>
    </div>
  </section>
}

export default function App() {
  const [menu, setMenu] = useState(false)
  const [filter, setFilter] = useState('Todos')
  const [selectedProject, setSelectedProject] = useState(null)
  const [privacyOpen, setPrivacyOpen] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [active, setActive] = useState('')
  const [showTop, setShowTop] = useState(false)
  const wa = whatsappLink(whatsappMessages.general)
  const filtered = orderedProjects.filter(p => filter === 'Todos' || p.category === filter)
  const featuredView = filter === 'Todos' && !expanded
  const items = featuredView ? featuredProjects : filtered
  useEffect(() => {
    const close = e => { if(e.key === 'Escape') setMenu(false) }
    addEventListener('keydown', close)
    // Ao atualizar (ou voltar), retoma a posição salva; a âncora da URL só vale em visita nova.
    const SCROLL_KEY = 'orbit-scroll-y'
    const navigation = performance.getEntriesByType('navigation')[0]
    let saved = 0
    try { saved = Number(sessionStorage.getItem(SCROLL_KEY)) || 0 } catch {}
    const restoring = saved > 0 && navigation && (navigation.type === 'reload' || navigation.type === 'back_forward')
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    const id = window.location.hash.slice(1)
    let frame = 0
    if (restoring) {
      // A página ainda está montando e crescendo; tenta até alcançar a posição salva.
      let tries = 0
      const restore = () => {
        window.scrollTo({ top: saved, behavior: 'instant' })
        if (Math.abs(window.scrollY - saved) > 2 && tries++ < 40) frame = requestAnimationFrame(restore)
      }
      frame = requestAnimationFrame(restore)
    } else if (id) {
      frame = requestAnimationFrame(() => {
        const target = document.getElementById(id === 'solucoes' ? 'portfolio' : id)
        if (target) target.scrollIntoView({block:'start', behavior:'instant'})
      })
    }
    // Marca no menu a seção que cruza o meio da tela e mostra "voltar ao topo" depois de rolar.
    const ids = ['portfolio','marketing','resultados','servicos','sobre','duvidas']
    const seen = new Set()
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => e.isIntersecting ? seen.add(e.target.id) : seen.delete(e.target.id))
      setActive(ids.find(id => seen.has(id)) || '')
    }, { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el) })
    let pending = false
    const onScroll = () => {
      setShowTop(window.scrollY > 1200)
      if (pending) return
      pending = true
      requestAnimationFrame(() => {
        pending = false
        try { sessionStorage.setItem(SCROLL_KEY, String(Math.round(window.scrollY))) } catch {}
      })
    }
    addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {removeEventListener('keydown', close); cancelAnimationFrame(frame); observer.disconnect(); removeEventListener('scroll', onScroll)}
  }, [])
  return <>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <header className="header">
      <div className="wrap header-inner">
        <Brand onNavigate={() => setMenu(false)} />
        <nav id="mobile-links" className={menu ? 'navigation open' : 'navigation'} aria-label="Menu principal">
          {[['#portfolio','Portfólio'],['#marketing','Marketing'],['#resultados','Depoimentos'],['#servicos','Serviços'],['#sobre','Sobre'],['#duvidas','Dúvidas']].map(([href,label]) => <a key={href} href={href} aria-current={active === href.slice(1) ? 'true' : undefined} onClick={() => setMenu(false)}>{label}</a>)}
          <a className="nav-contact" href="#contato" onClick={() => setMenu(false)}>Pedir orçamento <Arrow /></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="mobile-links">{menu ? 'Fechar −' : 'Menu +'}</button>
      </div>
    </header>
    <main id="conteudo" tabIndex={-1}>
      <section className="orbit-home" id="inicio" aria-labelledby="orbit-home-title">
        <div className="wrap orbit-home-layout">
          <div className="hero-copy orbit-home-copy">
            <p className="orbit-home-kicker"><span aria-hidden="true"></span> Desenvolvimento web e marketing digital</p>
            <h1 id="orbit-home-title">Sua marca em <em>outra órbita.</em></h1>
            <p className="hero-lead">Desenvolvemos sites, sistemas e estratégias de marketing digital para fortalecer sua marca, apresentar seu trabalho e conquistar novos clientes.</p>
            <div className="hero-actions orbit-home-actions">
              <a className="button-primary" href="#contato">Começar um projeto <Arrow /></a>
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
          {featuredProjects.map(project => <a href={project.url} key={project.id} target="_blank" rel="noopener noreferrer" aria-label={'Visitar o site de '+project.title}>{project.title}<Arrow /></a>)}
        </div>
      </section>
      <section className="portfolio wrap" id="portfolio">
        <Reveal className="section-heading">
          <div><p className="section-label">Portfólio web</p><h2>Alguns dos nossos projetos.</h2></div>
          <p>Conheça uma seleção de sites que desenvolvemos para profissionais e empresas de diferentes segmentos.</p>
        </Reveal>
        <div className="portfolio-proof" aria-label="Experiência da Orbit Web">
          <div><strong>Sob medida</strong><span>design alinhado à identidade de cada marca</span></div>
          <div><strong>39</strong><span>novos alunos em menos de 24h, relato de um cliente</span></div>
          <div><strong>Todo o Brasil</strong><span>atendimento direto e remoto</span></div>
        </div>
        <div className="filters" role="group" aria-label="Filtrar projetos">
          {portfolioFilters.map(f => <button key={f} aria-pressed={filter === f} onClick={() => { setFilter(f); setExpanded(false) }}>{f}</button>)}
        </div>
        <style>{`@media(min-width: 901px){.project-grid.featured-project-grid{grid-template-columns:repeat(2,minmax(0,1fr));}}`}</style>
        <div id="portfolio-projects" className={featuredView ? "project-grid featured-project-grid" : "project-grid"}>{items.map((project,index) => <ProjectCard project={project} index={index} key={project.id} onProject={setSelectedProject}/>)}</div>
        {filter === 'Todos' && projects.length > featuredProjects.length && <div className="more-row"><button className="button-secondary" onClick={() => { if (expanded) { document.getElementById('portfolio')?.scrollIntoView({ block: 'start', behavior: 'instant' }); setExpanded(false); requestAnimationFrame(() => document.getElementById('portfolio')?.scrollIntoView({ block: 'start', behavior: 'instant' })); } else { setExpanded(true); } }} aria-expanded={expanded} aria-controls="portfolio-projects">{expanded ? 'Mostrar menos projetos' : 'Ver mais projetos'} <span aria-hidden="true">{expanded ? '−' : '+'}</span></button></div>}
        <a className="inline-link" href={wa} target="_blank" rel="noopener noreferrer">Quero um projeto para minha empresa <Arrow /></a>
        <nav className="orbit-segment-links" id="segmentos" aria-label="Sites por segmento">
          <h3>Encontre uma solução para o seu segmento.</h3>
          <div className="orbit-segment-list">{segments.map(segment => <a key={segment.slug} href={segmentPath(segment.slug)}>{segment.label}<Arrow /></a>)}</div>
        </nav>
      </section>
      <section className="marketing wrap" id="marketing" aria-labelledby="marketing-heading">
        <Reveal className="section-heading">
          <div><p className="section-label">Marketing &amp; social media</p><h2 id="marketing-heading">Alguns dos nossos trabalhos de marketing.</h2></div>
          <p>Conteúdo que respeita a identidade de cada marca, com estratégia, direção visual e comunicação pensadas para o público certo.</p>
        </Reveal>
        <div className="marketing-grid">
          {marketingProjects.map((project,index) => <Reveal className="marketing-card" delay={index * 85} key={project.title}>
            <div className={'marketing-artwork '+project.theme}>
              {project.images.map(image => <a key={image.src} href={image.src} target="_blank" rel="noopener noreferrer" aria-label={'Ampliar '+image.alt}><img src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" decoding="async" /><span className="art-expand"><Arrow /></span></a>)}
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
        <div className="marketing-scope" aria-label="O que o acompanhamento de marketing pode incluir">
          <div><h3>Planejamento</h3><p>Diagnóstico do perfil, linha editorial e definição de temas conforme o objetivo da marca.</p></div>
          <div><h3>Produção</h3><p>Artes, legendas, stories e edição de vídeos alinhados à identidade e à rotina do negócio.</p></div>
          <div><h3>Acompanhamento</h3><p>Análise dos indicadores disponíveis e ajustes de conteúdo para orientar as próximas ações.</p></div>
        </div>
        <div className="marketing-contact">
          <p>Quer uma comunicação profissional para o seu negócio?</p>
          <a className="button-primary" href={whatsappLink('Olá! Conheci o portfólio da Orbit Web e gostaria de uma proposta de marketing digital para minha empresa.')} target="_blank" rel="noopener noreferrer">Solicitar proposta de marketing <Arrow /></a>
        </div>
      </section>
      <ProjectStories />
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
            <img src="/founder/suyane-cardoso.webp" width="864" height="1536" loading="lazy" decoding="async" alt="Suyane Cardoso, fundadora da Orbit Web" />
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
        <Reveal className="section-heading"><div><p className="section-label">Como funciona</p><h2>Da primeira conversa à entrega.</h2></div><p>Você conhece as condições antes de contratar e acompanha cada etapa do projeto.</p></Reveal>
        <div className="steps">{steps.map(([title,desc],i) => <Reveal className="step glass-card" key={title} delay={i * 70}><b>0{i+1}</b><h3>{title}</h3><p>{desc}</p></Reveal>)}</div>
      </section>
      <section className="faq wrap" id="duvidas">
        <Reveal className="section-heading"><div><p className="section-label">Dúvidas frequentes</p><h2>O que você precisa saber.</h2></div><p>Informações para ajudar você a escolher o serviço ideal e iniciar seu projeto com clareza.</p></Reveal>
        <Reveal className="faq-list" motion="soft">{questions.map(([question,answer]) => <details key={question}><summary>{question}<span aria-hidden="true"></span></summary><p>{answer}</p></details>)}</Reveal>
      </section>
      <section className="contact" id="contato"><div className="wrap contact-layout-pro">
        <Reveal className="contact-copy-pro" motion="soft">
          <p className="section-label">Vamos trabalhar juntos?</p>
          <h2>Vamos construir o próximo passo da sua marca.</h2>
          <p>Me conte o que você precisa e receba uma proposta personalizada, com escopo e condições definidos antes da contratação.</p>
          <div className="contact-direct"><a className="button-secondary" href={wa} target="_blank" rel="noopener noreferrer">Prefiro conversar direto <Arrow /></a><span>Atendimento pelo WhatsApp · Todo o Brasil</span></div>
        </Reveal>
        <div id="quote-form" className="quote-panel"><QuoteForm /></div>
      </div></section>
    </main>
    <footer className="footer site-footer-pro">
      <div className="wrap footer-cta">
        <div className="footer-cta__copy">
          <p className="section-label">Pronto para começar?</p>
          <h2>Vamos colocar sua marca em outra órbita.</h2>
        </div>
        <div className="footer-cta__actions">
          <a className="button-primary" href="#contato">Pedir orçamento <Arrow /></a>
          <a className="button-secondary" href={wa} target="_blank" rel="noopener noreferrer">Chamar no WhatsApp <Arrow /><span className="sr-only"> (abre em nova aba)</span></a>
        </div>
      </div>
      <div className="wrap">
      <div className="footer-columns">
        <div className="footer-brand-column"><Brand /><p>Desenvolvimento web, sistemas e marketing digital com atendimento personalizado.</p><a className="footer-social-link" href={site.instagram} target="_blank" rel="noopener noreferrer">@orbitweb_ <Arrow /></a></div>
        <div><h3>Conheça</h3><a href="#portfolio">Portfólio web</a><a href="#marketing">Marketing</a><a href="#resultados">Depoimentos</a><a href="#sobre">Sobre a Orbit</a></div>
        <div><h3>Serviços</h3><a href="#servicos">Sites profissionais</a><a href="#servicos">Lojas e catálogos</a><a href="#servicos">Sistemas personalizados</a><a href="#marketing">Gestão de redes sociais</a></div>
        <div><h3>Contato</h3><a href={wa} target="_blank" rel="noopener noreferrer">WhatsApp (82) 98214-3150</a><a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram da Orbit</a><a href="#contato">Solicitar orçamento</a><span>Atendimento em todo o Brasil</span></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Orbit Web. Todos os direitos reservados.</span><a href="/politica-de-privacidade/">Política de privacidade</a></div>
      </div>
      <div className="footer-wordmark" aria-hidden="true"><span>orbit<em>web.</em></span></div>
    </footer>
    {selectedProject && <ProjectDetails project={selectedProject} onDismiss={() => setSelectedProject(null)} Arrow={Arrow}/>}
    {privacyOpen && <PrivacyInfo onDismiss={() => setPrivacyOpen(false)}/>}
    {showTop && <WhatsAppButton/>}
    {showTop && <button type="button" className="back-to-top" aria-label="Voltar ao topo" onClick={() => window.scrollTo({ top: 0 })}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>}
    <ConversionConsent onPrivacy={() => setPrivacyOpen(true)}/>

  </>
}

