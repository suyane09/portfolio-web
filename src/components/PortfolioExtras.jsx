import { useEffect, useRef, useState } from 'react'
import { whatsappLink } from '../config/site'
import { ProjectDeviceGallery } from './ProjectDevices'
import { segments, segmentPath } from '../data/segments'
import { conversionAnalyticsEnabled, getConversionConsent, setConversionConsent } from '../config/conversions'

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
  const segment = segments.find(s => s.caseId === project.id)
  const goal = detail?.goal || project.description || 'Apresentar o trabalho da marca e facilitar o contato com o público.'
  const solution = detail?.solution || project.description || 'Uma presença digital personalizada para organizar as informações e os canais de contato.'
  const features = detail?.features || project.features || project.tags || ['Identidade personalizada', 'Apresentação profissional', 'Contato direto']
  return <SiteDialog title={'Projeto: '+project.title} onDismiss={onDismiss} className="project-dialog">
    <div className="case-dialog-heading">
      <p className="section-label">{project.type}</p>
      <h2>{project.title}</h2>
      <p>{goal}</p>
    </div>
    <ProjectDeviceGallery project={project}/>
    <div className="case-dialog-body">
      <div><h3>O que desenvolvemos</h3><p>{solution}</p></div>
      <div><h3>Funcionalidades</h3><ul>{features.map(feature => <li key={feature}>{feature}</li>)}</ul></div>
      {segment && <div><a className="inline-link" href={segmentPath(segment.slug)+"#estudo-de-caso"}>Ver estudo do projeto e soluções para {segment.label.toLowerCase()} <Arrow /></a></div>}
      {detail?.result && <div className="case-result"><h3>Resultado relatado</h3><p>{detail.result}</p></div>}
    </div>
    <div className="case-actions"><a className="button-primary" href={project.url} target="_blank" rel="noopener noreferrer">Visitar site <Arrow /></a><a className="button-secondary" href={whatsappLink('Olá! Vi o projeto '+project.title+' no portfólio da Orbit Web e quero conversar sobre meu próprio projeto.')} target="_blank" rel="noopener noreferrer">Quero um projeto assim <Arrow /></a></div>
  </SiteDialog>
}

export function PrivacyInfo({ onDismiss }) {
  const [disabled, setDisabled] = useState(() => {try{return localStorage.getItem('orbit-analytics-opt-out') === '1'}catch{return false}})
  const [extraConsent,setExtraConsent] = useState(getConversionConsent)
  function toggleConversionMetrics(){const value=extraConsent === 'accepted' ? 'declined' : 'accepted';setConversionConsent(value);setExtraConsent(getConversionConsent())}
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
      {conversionAnalyticsEnabled && <><h3>Métricas opcionais de conversão</h3><p>Com sua autorização, o Google Analytics registra visitas, cliques em links comerciais do WhatsApp e a preparação de pedidos de orçamento. Não enviamos os dados preenchidos no formulário, números de telefone ou textos das mensagens. Você pode recusar ou retirar sua autorização a qualquer momento.</p><button type="button" className="button-secondary" onClick={toggleConversionMetrics} aria-pressed={extraConsent === 'accepted'}>{extraConsent === 'accepted' ? 'Desativar métricas de conversão' : 'Autorizar métricas de conversão'}</button><p className="privacy-status" role="status">{extraConsent === 'accepted' ? 'Métricas de conversão autorizadas.' : 'Métricas de conversão desativadas.'}</p></>}
      <h3>Serviços externos</h3><p>Ao visitar páginas de terceiros, como WhatsApp, Instagram e os projetos apresentados, você passa a usar serviços que possuem suas próprias políticas de privacidade. A hospedagem é realizada pela Vercel.</p>
      <h3>Dúvidas e solicitações</h3><p>Para conversar sobre informações compartilhadas com a Orbit Web, <a href={whatsappLink('Olá! Gostaria de conversar sobre privacidade e meus dados.')} target="_blank" rel="noopener noreferrer">fale diretamente conosco pelo WhatsApp.</a></p>
    </div>
  </SiteDialog>
}

