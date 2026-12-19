// No conversion telemetry is transmitted until a Google Analytics measurement ID
// is configured for this deployment and the visitor has explicitly opted in.
const measurementId = (import.meta.env.VITE_GA_MEASUREMENT_ID || 'G-D1MHG7VJDW').trim()
export const conversionAnalyticsEnabled = /^G-[A-Z0-9]+$/.test(measurementId)
const key = 'orbit-conversion-consent'
export const consentEvent = 'orbit-conversion-consent-changed'
let initialized = false

export function getConversionConsent() {
  try { return localStorage.getItem(key) } catch { return null }
}
const safeLocation = () => window.location.origin + window.location.pathname
function safeReferrer() {
  try { const url = new URL(document.referrer); return url.origin } catch { return '' }
}
function initGoogleAnalytics() {
  if (!conversionAnalyticsEnabled || getConversionConsent() !== 'accepted') return false
  window['ga-disable-' + measurementId] = false
  if (initialized) return true
  window.dataLayer = window.dataLayer || []
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments) }
  window.gtag('consent', 'default', { analytics_storage:'granted', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied' })
  window.gtag('js', new Date())
  window.gtag('config', measurementId, {
    send_page_view:false, allow_google_signals:false, allow_ad_personalization_signals:false,
    page_location:safeLocation(), page_referrer:safeReferrer()
  })
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId)
  document.head.appendChild(script)
  initialized = true
  window.gtag('event', 'page_view', { page_location:safeLocation(), page_referrer:safeReferrer() })
  return true
}
export function setConversionConsent(value) {
  if (!conversionAnalyticsEnabled) return
  try { localStorage.setItem(key, value) } catch { return }
  if (value === 'accepted') {
    window['ga-disable-' + measurementId] = false
    if (initialized) window.gtag('consent','update',{ analytics_storage:'granted', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied' })
    initGoogleAnalytics()
  } else {
    window['ga-disable-' + measurementId] = true
    if (initialized) window.gtag('consent','update',{ analytics_storage:'denied', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied' })
  }
  window.dispatchEvent(new Event(consentEvent))
}
export function trackConversion(eventName, source) {
  if (!['whatsapp_click','quote_prepared'].includes(eventName)) return
  if (!initGoogleAnalytics()) return
  const allowed = ['inicio','portfolio','marketing','resultados','servicos','sobre','duvidas','contato','project_dialog','footer','quote_form','other']
  // Never attach the WhatsApp URL, personal data, or entered quote-form values.
  window.gtag('event', eventName, { event_source: allowed.includes(source) ? source : 'other', page_location:safeLocation(), transport_type:'beacon' })
}
export function attachConversionTracking() {
  if (!conversionAnalyticsEnabled) return () => {}
  initGoogleAnalytics()
  const handle = e => {
    const target = e.target instanceof Element ? e.target.closest('a[href]') : null
    if (!target) return
    let url
    try { url = new URL(target.href) } catch { return }
    if (url.hostname !== 'wa.me' && url.hostname !== 'api.whatsapp.com') return
    // The privacy contact link is not a sales conversion.
    if (target.closest('.privacy-dialog')) return
    const source = target.closest('dialog') ? 'project_dialog' : target.closest('footer') ? 'footer' : target.closest('section[id]')?.id || 'other'
    trackConversion('whatsapp_click', source)
  }
  document.addEventListener('click',handle,true)
  return () => document.removeEventListener('click',handle,true)
}
