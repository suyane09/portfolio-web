import { useEffect, useState } from 'react'
import { conversionAnalyticsEnabled, getConversionConsent, setConversionConsent, consentEvent, attachConversionTracking } from '../config/conversions'

export default function ConversionConsent({ onPrivacy }) {
  const [choice,setChoice] = useState(getConversionConsent)
  useEffect(() => {
    if (!conversionAnalyticsEnabled) return
    const update = () => setChoice(getConversionConsent())
    window.addEventListener(consentEvent,update)
    const cleanup = attachConversionTracking()
    return () => { cleanup(); window.removeEventListener(consentEvent,update) }
  },[])
  if (!conversionAnalyticsEnabled || choice) return null
  return <aside className="conversion-consent" aria-label="Preferências de métricas">
    <p><strong>Preferências de privacidade</strong><span>Com sua autorização, usamos métricas do Google Analytics para entender acessos e pedidos de orçamento. Você pode recusar sem perder funcionalidades.</span><button type="button" className="consent-policy" onClick={onPrivacy}>Política de privacidade</button></p>
    <div><button type="button" className="consent-decline" onClick={()=>setConversionConsent('declined')}>Recusar</button><button type="button" className="consent-accept" onClick={()=>setConversionConsent('accepted')}>Aceitar métricas</button></div>
  </aside>
}
