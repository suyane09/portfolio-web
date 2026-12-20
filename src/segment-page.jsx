import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/instrument-sans'
import './styles/global.css'
import './styles/segments.css'
import { PrivacyInfo } from './components/PortfolioExtras'
import ConversionConsent from './components/ConversionConsent'
import { initPageBehavior } from './page-behavior.js'

initPageBehavior()

function SegmentControls() {
  const [privacy, setPrivacy] = useState(false)
  useEffect(() => {
    const button = document.getElementById('segment-privacy')
    const open = () => setPrivacy(true)
    button?.addEventListener('click',open)
    return () => button?.removeEventListener('click',open)
  }, [])
  return <>{privacy && <PrivacyInfo onDismiss={() => setPrivacy(false)}/>}<ConversionConsent onPrivacy={() => setPrivacy(true)}/></>
}
createRoot(document.getElementById('segment-controls')).render(<StrictMode><SegmentControls/></StrictMode>)
