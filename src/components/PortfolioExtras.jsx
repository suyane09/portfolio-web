import { useEffect, useRef, useState } from 'react'
import { whatsappLink } from '../config/site'

export const catalogProjects = [
  { id: 'life-catalogo', title: 'Life Activewear', type: 'Loja virtual · Moda fitness', description: 'Loja virtual com coleções, categorias, detalhes dos produtos e sacola de compras, com finalização do pedido pelo WhatsApp.', features: ['Coleções e categorias', 'Vitrine e detalhes dos produtos', 'Sacola e pedido pelo WhatsApp'], image: 'https://lifeactivewear.vercel.app/assets/img/i7306.jpg', imageAlt: 'Fotografia da coleção de moda fitness Life Activewear', url: 'https://lifeactivewear.vercel.app/' },
  { id: 'lumini-catalogo', title: 'Lumini Semijoias', type: 'Catálogo digital · Semijoias', description: 'Uma vitrine de semijoias que reúne as peças, fotos e informações de cada produto em um catálogo digital da própria marca.', features: ['Produtos organizados', 'Fotos e detalhes das peças', 'Experiência adaptada ao celular'], image: '/marketing/lumini-conjunto-azul.webp', imageAlt: 'Imagem de produto da Lumini Semijoias', url: 'https://luminisemijoias.vercel.app/' },
  { id: 'sushi-catalogo', title: 'Sushi by Fábio', type: 'Site comercial · Cardápio para eventos', description: 'Projeto de site para apresentar o buffet japonês, os serviços para eventos e o cardápio organizado por categoria, com solicitação de orçamento.', features: ['Cardápio por categoria', 'Apresentação dos serviços para eventos', 'Solicitação de orçamento'], image: 'https://sushibyfabio.vercel.app/assets/sushi-final-01.png', imageAlt: 'Fotografia de pratos do cardápio Sushi by Fábio', url: 'https://sushibyfabio.vercel.app/' },
]

const caseDetails = {
  'alisson-souza': {
    goal: 'Apresentar a consultoria do personal trainer com clareza e facilitar o contato de novos alunos.',
    solution: 'Site institucional com identidade própria, apresentação do método, opções de acompanhamento, resultados de alunos e chamada direta para o WhatsApp.',
    features: ['Layout responsivo', 'Planos de consultoria', 'Resultados de alunos', 'Contato pelo WhatsApp'],
    result: '3 consultorias fechadas em menos de 24 horas após a publicação — resultado informado pela Orbit Web. Resultados individuais podem variar.',
  },
  'procopio-team': {
    goal: 'Organizar os serviços de nutrição esportiva e facilitar a decisão de quem procura acompanhamento.',
    solution: 'Apresentação da metodologia, opções de acompanhamento, resultados e canais de agendamento em um único endereço.',
    features: ['Apresentação dos serviços', 'Planos e metodologia', 'Resultados', 'Agendamento e contato'],
  },
  'beatriz-reis': {
    goal: 'Apresentar o trabalho em neuropsicologia e explicar o atendimento a quem busca avaliação e acompanhamento.',
    solution: 'Estrutura informativa, áreas de atuação e pré-agendamento, com linguagem clara e identidade visual profissional.',
    features: ['Áreas de atuação', 'Informações sobre atendimento', 'Pré-agendamento', 'Layout para diferentes telas'],
  },
  'imperio-optico': {
    goal: 'Centralizar as informações da ótica e os principais canais de comunicação em uma página própria.',
    solution: 'Página de links com identidade visual da loja, destaque para a oferta comercial, acesso ao catálogo, WhatsApp e localização.',
    features: ['Vitrine e divulgação de ofertas', 'Catálogo', 'Contato pelo WhatsApp', 'Localização'],
  },
  'joao-veloso': { goal: 'Apresentar a consultoria e o método VERTEX de forma organizada.', solution: 'Site institucional focado na marca do personal, método de trabalho e contato.', features: ['Identidade personalizada', 'Método de atendimento', 'Contato direto'] },
  'albuquerque': { goal: 'Facilitar o acesso aos canais e informações comerciais da loja.', solution: 'Página de links personalizada com os principais canais de contato.', features: ['Página de links', 'Identidade da marca', 'Contato direto'] },
  'sinesios': { goal: 'Reunir as informações e canais de atendimento da empresa.', solution: 'Página de links com visual personalizado para o segmento de tecnologia.', features: ['Página de links', 'Identidade visual', 'Canais de contato'] },
}

export function SiteDialog({ title, onDismiss, children, className = '' }) {
  const dialog = useRef(null)
  const close = useRef(null)
  useEffect(() => {
    const el = dialog.current
    const previous = document.activeElement
    const previousOverflow = document.body.style.overflow
    if (el && !el.open) el.showModal()
    document.body.style.overflow = 'hidden'
    close.current?.focus()
    return () => {
      if (el?.open) el.close()
      document.body.style.overflow = previousOverflow
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true })
    }
  }, [])
  return <dialog ref={dialog} className={'orbit-dialog '+className} aria-label={title}
    onCancel={e => {e.preventDefault();onDismiss()}} onClick={e => {if (e.target === e.currentTarget) onDismiss()}}>
    <div className="orbit-dialog-content">
      <button ref={close} className="orbit-dialog-close" type="button" aria-label="Fechar" onClick={onDismiss}>×</button>
      {children}
    </div>
  </dialog>
}

export function ProjectDetails({ project, onDismiss, Arrow }) {
  const detail = caseDetails[project.id]
  const goal = detail?.goal || project.description || 'Apresentar o trabalho da marca e facilitar o contato com o público.'
  const solution = detail?.solution || project.description || 'Uma presença digital personalizada para organizar as informações e os canais de contato.'
  const features = detail?.features || project.features || project.tags || ['Identidade personalizada', 'Apresentação profissional', 'Contato direto']
  return <SiteDialog title={'Projeto: '+project.title} onDismiss={onDismiss} className="project-dialog">
    <div className="case-dialog-heading">
      <p className="section-label">{project.type}</p>
      <h2>{project.title}</h2>
      <p>{goal}</p>
    </div>
    <div className={'case-dialog-image'+(project.id.endsWith('-catalogo') ? ' case-product-photo' : '')}><img src={project.image} alt={project.imageAlt || 'Captura real do site de '+project.title} width="1400" height="960"/></div>
    <div className="case-dialog-body">
      <div><h3>O que desenvolvemos</h3><p>{solution}</p></div>
      <div><h3>Funcionalidades</h3><ul>{features.map(feature => <li key={feature}>{feature}</li>)}</ul></div>
      {detail?.result && <div className="case-result"><h3>Resultado relatado</h3><p>{detail.result}</p></div>}
    </div>
    <div className="case-actions"><a className="button-primary" href={project.url} target="_blank" rel="noopener noreferrer">Visitar site <Arrow /></a><a className="button-secondary" href={whatsappLink('Olá! Vi o projeto '+project.title+' no portfólio da Orbit Web e quero conversar sobre meu próprio projeto.')} target="_blank" rel="noopener noreferrer">Quero um projeto assim <Arrow /></a></div>
  </SiteDialog>
}

const initialAppointments = [
  { id: 'a1', hour: '09:00', service: 'Avaliação inicial', status: 'Confirmado' },
  { id: 'a2', hour: '11:30', service: 'Consulta de retorno', status: 'Pendente' },
  { id: 'a3', hour: '15:00', service: 'Novo atendimento', status: 'Pendente' },
]

function SystemDemo({ Arrow }) {
  const [items, setItems] = useState(initialAppointments)
  const [filter, setFilter] = useState('Todos')
  const [message, setMessage] = useState('')
  const confirmed = items.filter(item => item.status === 'Confirmado').length
  const pending = items.length - confirmed
  const visibleItems = filter === 'Todos' ? items : items.filter(item => item.status === filter)
  function confirmAppointment(id) {
    setItems(current => current.map(item => item.id === id ? {...item, status:'Confirmado'} : item))
    setMessage('Agendamento de exemplo confirmado.')
  }
  function reset() {
    setItems(initialAppointments)
    setFilter('Todos')
    setMessage('Demonstração reiniciada.')
  }
  return <article className="system-showcase">
    <div className="system-copy">
      <p className="section-label">Demonstração interativa · Dados fictícios</p>
      <h3>Sistemas que simplificam a rotina.</h3>
      <p>Além de sites, desenvolvemos ferramentas sob medida, como painéis de agendamento, gestão de clientes e controle de pedidos. Experimente o modelo ao lado.</p>
      <a className="inline-link" href={whatsappLink('Olá! Quero conversar sobre um sistema personalizado para meu negócio.')} target="_blank" rel="noopener noreferrer">Solicitar um sistema <Arrow /></a>
    </div>
    <div className="system-demo" aria-label="Demonstração de agenda digital">
      <div className="system-demo-heading"><div><p>Agenda digital</p><h4>Atendimentos de exemplo</h4></div><button type="button" onClick={reset} className="demo-reset">Reiniciar</button></div>
      <div className="demo-statline"><div><strong>{items.length}</strong><span>Atendimentos</span></div><div><strong>{confirmed}</strong><span>Confirmados</span></div><div><strong>{pending}</strong><span>Pendentes</span></div></div>
      <div className="demo-filters" role="group" aria-label="Filtrar agenda demonstrativa">{['Todos','Pendente','Confirmado'].map(item => <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item === 'Pendente' ? 'Pendentes' : item === 'Confirmado' ? 'Confirmados' : item}</button>)}</div>
      <div className="demo-appointments">
        {visibleItems.length === 0 ? <p className="demo-empty">Nenhum atendimento nesta situação.</p> : visibleItems.map(item => <div className="demo-appointment" key={item.id}><time>{item.hour}</time><div><strong>{item.service}</strong><span>{item.status}</span></div>{item.status === 'Pendente' && <button type="button" onClick={() => confirmAppointment(item.id)} aria-label={'Confirmar '+item.service}>Confirmar</button>}{item.status === 'Confirmado' && <span className="demo-ok">Confirmado</span>}</div>)}
      </div>
      <p className="demo-note">Exemplo funcional local. Nenhum dado real é coletado ou armazenado.</p>
      <span className="demo-sr-only" role="status">{message}</span>
    </div>
  </article>
}

export function DigitalSolutions({ onProject, Arrow }) {
  return <section className="digital-solutions wrap" id="solucoes" aria-labelledby="solutions-heading">
    <div className="section-heading"><div><p className="section-label">Soluções digitais</p><h2 id="solutions-heading">Catálogos e sistemas.</h2></div><p>Do produto à operação, soluções pensadas para o dia a dia do seu negócio.</p></div>
    <div className="catalog-grid">{catalogProjects.map(project => <article className="catalog-card" key={project.id}>
      <button type="button" className="catalog-cover" onClick={() => onProject(project)} aria-label={'Ver projeto '+project.title}><img src={project.image} alt={project.imageAlt} width="700" height="450" loading="lazy" decoding="async"/><span>Conhecer projeto <Arrow /></span></button>
      <div className="catalog-body"><p className="section-label">{project.type}</p><h3>{project.title}</h3><p>{project.description}</p><a href={project.url} className="inline-link" target="_blank" rel="noopener noreferrer">Visitar site <Arrow /></a></div>
    </article>)}</div>
    <SystemDemo Arrow={Arrow}/>
  </section>
}

export function PrivacyInfo({ onDismiss }) {
  const [disabled, setDisabled] = useState(() => {try{return localStorage.getItem('orbit-analytics-opt-out') === '1'}catch{return false}})
  function toggleMetrics() {
    try {
      if (disabled) localStorage.removeItem('orbit-analytics-opt-out')
      else localStorage.setItem('orbit-analytics-opt-out','1')
      setDisabled(!disabled)
    } catch {}
  }
  return <SiteDialog title="Privacidade" onDismiss={onDismiss} className="privacy-dialog">
    <div className="case-dialog-heading"><p className="section-label">Orbit Web</p><h2>Política de privacidade.</h2><p>Como usamos as informações durante sua visita e o primeiro contato.</p></div>
    <div className="privacy-content">
      <h3>Orçamentos e contato</h3><p>O formulário prepara uma mensagem para você enviar pelo WhatsApp. Os campos do orçamento permanecem no seu navegador até que você decida abrir o WhatsApp; não há banco de dados de formulários neste site. As informações enviadas voluntariamente são utilizadas para conversar sobre seu projeto, elaborar propostas e prestar atendimento.</p>
      <h3>Métricas de acesso</h3><p>Utilizamos Vercel Web Analytics para acompanhar visitas e entender o uso geral do portfólio. Os dados preenchidos no formulário de orçamento não são enviados como métricas. Você pode desativar a mensuração neste navegador.</p>
      <button type="button" className="button-secondary" onClick={toggleMetrics} aria-pressed={disabled}>{disabled ? 'Ativar métricas neste navegador' : 'Desativar métricas neste navegador'}</button>
      <p className="privacy-status" role="status">{disabled ? 'Métricas desativadas para este navegador.' : 'Métricas ativadas para este navegador.'}</p>
      <h3>Serviços externos</h3><p>Ao visitar páginas de terceiros, como WhatsApp, Instagram e os projetos apresentados, você passa a usar serviços que possuem suas próprias políticas de privacidade. A hospedagem é realizada pela Vercel.</p>
      <h3>Dúvidas e solicitações</h3><p>Para conversar sobre informações compartilhadas com a Orbit Web, <a href={whatsappLink('Olá! Gostaria de conversar sobre privacidade e meus dados.')} target="_blank" rel="noopener noreferrer">fale diretamente conosco pelo WhatsApp.</a></p>
    </div>
  </SiteDialog>
}
