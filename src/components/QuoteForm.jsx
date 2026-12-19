import { useRef, useState } from 'react'
import { site, whatsappLink } from '../config/site'
import { deadlines, projectTypes } from '../data/process'
import { WhatsAppIcon } from './Icons.jsx'
import { trackConversion } from '../config/conversions'

const initial = { name: '', business: '', segment: '', type: '', goal: '', deadline: '', budget: '', details: '' }
const segments = ['Personal trainer / academia','Nutrição','Psicologia / saúde','Comércio / loja','Gastronomia / eventos','Arquitetura / construção','Serviços profissionais','Outro segmento']
const goals = ['Conquistar novos clientes','Apresentar minha empresa ou serviços','Vender produtos online','Organizar atendimentos ou processos','Melhorar minha presença nas redes sociais','Outro objetivo']
const budgets = ['Até R$ 500','R$ 500 a R$ 1.000','R$ 1.000 a R$ 2.000','R$ 2.000 a R$ 5.000','Acima de R$ 5.000','Quero receber uma orientação']

function buildMessage(v) {
  const lines = ['Olá, '+site.name+'! Vim pelo site e gostaria de solicitar um orçamento.', '', 'Nome: '+v.name.trim(), 'Segmento: '+v.segment, 'Serviço: '+v.type]
  if (v.business.trim()) lines.push('Negócio/perfil: '+v.business.trim())
  if (v.goal) lines.push('Objetivo: '+v.goal)
  if (v.deadline) lines.push('Prazo desejado: '+v.deadline)
  if (v.budget) lines.push('Faixa de investimento: '+v.budget)
  if (v.details.trim()) lines.push('', 'Detalhes: '+v.details.trim())
  return lines.join('\n')
}

export default function QuoteForm() {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [sentLink, setSentLink] = useState('')
  const fields = useRef({})
  const set = name => e => {
    setValues(v => ({ ...v, [name]: e.target.value }))
    if (errors[name]) setErrors(previous => ({ ...previous, [name]: undefined }))
    setSentLink('')
  }
  const onSubmit = e => {
    e.preventDefault()
    const found = {}
    if (values.name.trim().length < 2) found.name = 'Informe seu nome.'
    if (!values.segment) found.segment = 'Selecione o segmento do seu negócio.'
    if (!values.type) found.type = 'Escolha o serviço de interesse.'
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      fields.current[first]?.focus()
      return
    }
    const link = whatsappLink(buildMessage(values))
    setSentLink(link)
    trackConversion('quote_prepared','quote_form')
    window.open(link, '_blank', 'noopener,noreferrer')
  }
  const field = name => ({
    id:'f-'+name, name, value:values[name], onChange:set(name),
    ref:el => { fields.current[name] = el },
    'aria-invalid':errors[name] ? 'true' : undefined,
    'aria-describedby':errors[name] ? 'e-'+name : undefined,
  })
  function error(name) { return errors[name] && <p className="form__error" id={'e-'+name}>{errors[name]}</p> }
  function select(name,label,options,required = false) {
    return <div className="form__row"><label htmlFor={'f-'+name}>{label}{!required && <span className="form__opt"> (opcional)</span>}</label><select {...field(name)} required={required}><option value="">Selecione</option>{options.map(option => <option key={option} value={option}>{option}</option>)}</select>{error(name)}</div>
  }
  return <form className="form orbit-quote-form" onSubmit={onSubmit} noValidate>
    <h3 className="form__title">Solicite uma proposta</h3>
    <p className="quote-intro">Conte um pouco sobre o seu negócio. Você escolhe se deseja enviar a mensagem pelo WhatsApp.</p>
    <div className="form__grid">
      <div className="form__row"><label htmlFor="f-name">Seu nome</label><input type="text" autoComplete="name" maxLength="100" required placeholder="Como podemos chamar você?" {...field('name')}/>{error('name')}</div>
      <div className="form__row"><label htmlFor="f-business">Empresa ou Instagram <span className="form__opt">(opcional)</span></label><input type="text" autoComplete="organization" maxLength="120" placeholder="Nome ou @perfil" {...field('business')}/></div>
    </div>
    <div className="form__grid">{select('segment','Segmento',segments,true)}{select('type','Qual serviço você precisa?',projectTypes,true)}</div>
    {select('goal','Objetivo principal',goals)}
    <div className="form__grid">{select('deadline','Prazo desejado',deadlines)}{select('budget','Faixa de investimento',budgets)}</div>
    <div className="form__row"><label htmlFor="f-details">Detalhes do projeto <span className="form__opt">(opcional)</span></label><textarea rows="3" maxLength="1500" placeholder="O que você gostaria de criar ou melhorar?" {...field('details')}/></div>
    <button type="submit" className="button-primary quote-submit"><WhatsAppIcon/> Continuar no WhatsApp</button>
    <p className="form__note">O site não armazena seus dados. O WhatsApp abrirá com uma mensagem pronta; o envio é feito por você.</p>
    <div className="form__status" role="status" aria-live="polite">{sentLink && <p>Mensagem preparada! Se o WhatsApp não abriu, <button type="button" className="quote-reopen" onClick={()=>{trackConversion('whatsapp_click','quote_form');window.open(sentLink, '_blank', 'noopener,noreferrer')}}>toque aqui para abrir.</button></p>}</div>
  </form>
}
