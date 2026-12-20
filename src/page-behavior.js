/**
 * Comportamentos de página compartilhados entre a home e as páginas estáticas
 * (segmentos, política de privacidade e 404). Funciona sobre o DOM, então não
 * depende de React e não precisa de dependências extras.
 *
 *  1. Scrollbar fina que fica discreta quando a página está parada (só desktop).
 *  2. Navbar que se esconde ao rolar para baixo e volta ao rolar para cima.
 *  3. FAQ (<details>) com abertura e fechamento suaves.
 */

const EASE = 'cubic-bezier(.22,.8,.24,1)'
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- 1. Scrollbar: destaque só enquanto há atividade ---------- */
function initScrollbarFade() {
  // Em telas de toque a barra nativa (overlay) continua como está.
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
  const root = document.documentElement
  let timer = 0
  const wake = () => {
    root.classList.add('is-scrolling')
    window.clearTimeout(timer)
    timer = window.setTimeout(() => root.classList.remove('is-scrolling'), 1100)
  }
  window.addEventListener('scroll', wake, { passive: true })
  // Perto da borda direita o usuário provavelmente vai pegar a barra: mostra por inteiro.
  window.addEventListener('mousemove', (e) => {
    if (window.innerWidth - e.clientX < 28) wake()
  }, { passive: true })
}

/* ---------- 2. Navbar: esconde ao descer, volta ao subir ---------- */
function initHeaderAutoHide() {
  let header = null
  let lastY = window.scrollY
  let armed = false
  let queued = false

  // Evita esconder a navbar por causa do salto inicial de restauração de rolagem.
  window.setTimeout(() => { armed = true; lastY = window.scrollY }, 900)

  const setHidden = (hidden) => {
    if (header) header.classList.toggle('is-hidden', hidden)
  }

  const update = () => {
    queued = false
    // O React monta a navbar depois deste módulo, então ela é procurada sob demanda.
    if (!header) {
      header = document.querySelector('.header, .segment-header')
      if (!header) return
      header.addEventListener('focusin', () => setHidden(false))
    }
    const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
    const y = Math.min(Math.max(0, window.scrollY), max)
    const delta = y - lastY
    lastY = y
    if (!armed) return

    const menuOpen = Boolean(header.querySelector('.navigation.open'))
    if (y < 40 || menuOpen) setHidden(false)
    else if (delta > 4 && y > 120) setHidden(true)
    else if (delta < -4) setHidden(false)
  }

  window.addEventListener('scroll', () => {
    if (queued) return
    queued = true
    window.requestAnimationFrame(update)
  }, { passive: true })
}

/* ---------- 3. FAQ: <details> com altura animada ---------- */
const running = new WeakMap()

function animateDetails(details) {
  const content = details.querySelector(':scope > p, :scope > div')
  // Estado atual lido antes de cancelar, para retomar de onde a animação estava.
  const from = details.offsetHeight
  const opening = details.classList.contains('is-closing') || !details.open
  running.get(details)?.cancel()

  let to
  if (opening) {
    details.open = true
    to = details.offsetHeight
  } else {
    details.open = false
    to = details.offsetHeight
    details.open = true
    details.classList.add('is-closing')
  }
  details.classList.remove(opening ? 'is-closing' : 'is-opening')
  if (opening) details.classList.add('is-opening')

  details.style.overflow = 'hidden'
  const duration = opening ? 380 : 300
  const anim = details.animate({ height: [`${from}px`, `${to}px`] }, { duration, easing: EASE })
  running.set(details, anim)
  if (opening && content) {
    content.animate(
      { opacity: [0, 1], transform: ['translateY(-6px)', 'translateY(0)'] },
      { duration, easing: EASE },
    )
  }
  anim.onfinish = () => {
    if (running.get(details) !== anim) return
    running.delete(details)
    if (!opening) details.open = false
    details.classList.remove('is-closing', 'is-opening')
    details.style.overflow = ''
  }
}

function initFaqAccordions() {
  document.addEventListener('click', (event) => {
    const summary = event.target instanceof Element ? event.target.closest('summary') : null
    const details = summary?.parentElement
    if (!details || !details.matches('.faq-list > details, .segment-faq > details')) return
    // Com movimento reduzido, ou sem Web Animations, vale o comportamento nativo.
    if (reducedMotion() || typeof details.animate !== 'function') return
    event.preventDefault()
    animateDetails(details)
  })
}

let started = false
export function initPageBehavior() {
  if (started || typeof window === 'undefined') return
  started = true
  initScrollbarFade()
  initHeaderAutoHide()
  initFaqAccordions()
}
