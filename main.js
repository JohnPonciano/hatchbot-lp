// Configure aqui o contato. Com o número preenchido, todos os botões de chamada
// abrem uma conversa no WhatsApp; os botões dos planos já citam o plano escolhido.
const WHATSAPP_NUMBER = '5511988661865' // DDI + DDD + número, só dígitos
const WHATSAPP_TEXT = 'Oi! Quero conhecer o ZaiZai para a minha empresa.'
const WHATSAPP_PLAN_TEXT = plan => `Oi! Tenho interesse no plano ${plan} do ZaiZai.`

function linkWhatsApp() {
  if (!WHATSAPP_NUMBER) return
  const noChains = document.getElementById('precos')?.dataset.mode === 'nc'
  document.querySelectorAll('[data-cta]').forEach(link => {
    const plan = link.dataset.plan && (noChains ? `${link.dataset.plan} no-chains` : link.dataset.plan)
    const text = plan ? WHATSAPP_PLAN_TEXT(plan) : WHATSAPP_TEXT
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    link.target = '_blank'
    link.rel = 'noopener'
  })
}
linkWhatsApp()

/* Planos: alterna entre "Com IA inclusa" e "No-chains" */
const pricing = document.getElementById('precos')
document.querySelectorAll('.billing-toggle button').forEach(button => {
  button.addEventListener('click', () => {
    pricing.dataset.mode = button.dataset.mode
    document.querySelectorAll('.billing-toggle button').forEach(other =>
      other.setAttribute('aria-pressed', String(other === button)))
    linkWhatsApp()
  })
})
document.getElementById('ano').textContent = new Date().getFullYear()

/* Bonequinhos: os mesmos formatos e olhinhos dos bots do app.
   Cada um respira, pisca no seu ritmo, segue o mouse com os olhos e,
   quando o mouse some, fica olhando em volta. */
const SHAPES = {
  round: '<circle cx="50" cy="50" r="45"/>',
  flower: [0, 60, 120, 180, 240, 300].map(a =>
    `<circle r="21" cx="${50 + 24 * Math.cos(a * Math.PI / 180)}" cy="${50 + 24 * Math.sin(a * Math.PI / 180)}"/>`
  ).join('') + '<circle cx="50" cy="50" r="28"/>',
  bean: '<rect x="6" y="27" width="88" height="48" rx="24" transform="rotate(-10 50 50)"/>',
  square: '<rect x="15" y="15" width="70" height="70" rx="17" transform="rotate(-12 50 50)"/>',
}
const EYES = { round: [44, 34], flower: [44, 38], bean: [46, 38], square: [44, 36] }
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
const creatures = []
const random = (min, max) => min + Math.random() * (max - min)

document.querySelectorAll('svg[data-creature]').forEach(svg => {
  const shape = svg.dataset.creature in SHAPES ? svg.dataset.creature : 'round'
  const [x, y] = EYES[shape]
  const hops = svg.classList.contains('bounce')
  svg.setAttribute('viewBox', '0 0 100 100')
  svg.setAttribute('aria-hidden', 'true')
  svg.classList.add('creature')
  svg.style.color = svg.dataset.color || '#4fb8a4'
  // Cada bonequinho tem o seu ritmo, para não balançarem todos juntos.
  const duration = hops ? random(2.2, 2.8) : random(2.8, 3.8)
  svg.style.setProperty('--dur', `${duration.toFixed(2)}s`)
  svg.style.setProperty('--delay', `${(-Math.random() * duration).toFixed(2)}s`)
  svg.innerHTML = `
    ${hops ? '<ellipse class="shadow" cx="50" cy="98" rx="30" ry="4"/>' : ''}
    <g class="bob">
      <g class="lean">
        <g fill="currentColor">${SHAPES[shape]}</g>
        <g class="look" style="transform-origin:${x + 7}px ${y + 8}px">
          <g fill="#141414" class="creature-eyes">
            <rect x="${x - 4}" y="${y}" width="7" height="17" rx="3.5" transform="rotate(-8 ${x} ${y + 8})"/>
            <rect x="${x + 10}" y="${y - 1}" width="7" height="17" rx="3.5" transform="rotate(-8 ${x + 14} ${y + 8})"/>
          </g>
        </g>
      </g>
    </g>`
  const creature = {
    svg,
    lean: svg.querySelector('.lean'),
    look: svg.querySelector('.look'),
    eyes: svg.querySelector('.creature-eyes'),
    eye: { x: 0, y: 0, vx: 0, vy: 0 },
    body: { r: 0, vr: 0, x: 0, vx: 0 },
    zoom: 1,
    wander: { x: 0, y: 0, next: 0 },
    blinkAt: performance.now() + random(800, 4000),
    visible: false,
  }
  creatures.push(creature)

  svg.addEventListener('pointerdown', () => squish(svg))
  svg.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' && svg.clientWidth >= 40) boing(svg)
  })
})

function squish(svg) {
  if (reduce.matches) return
  svg.animate([
    { transform: 'scale(1, 1)' },
    { transform: 'scale(1.14, .84)', offset: .25 },
    { transform: 'scale(.92, 1.1) translateY(-6%)', offset: .6 },
    { transform: 'scale(1.03, .97)', offset: .85 },
    { transform: 'scale(1, 1)' },
  ], { duration: 520, easing: 'ease-out' })
}
function boing(svg) {
  if (reduce.matches || svg.getAnimations().length) return
  svg.animate([
    { transform: 'translateY(0) scale(1, 1)' },
    { transform: 'translateY(0) scale(1.06, .94)', offset: .2 },
    { transform: 'translateY(-10%) scale(.96, 1.05)', offset: .5 },
    { transform: 'translateY(0) scale(1.04, .96)', offset: .8 },
    { transform: 'translateY(0) scale(1, 1)' },
  ], { duration: 460, easing: 'ease-out' })
}
function blink(creature, now) {
  const double = Math.random() < .2
  creature.eyes.animate(
    double
      ? [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.1)', offset: .2 }, { transform: 'scaleY(1)', offset: .4 }, { transform: 'scaleY(.1)', offset: .6 }, { transform: 'scaleY(1)' }]
      : [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.1)', offset: .45 }, { transform: 'scaleY(1)' }],
    { duration: double ? 340 : 170, easing: 'ease-in-out' })
  creature.blinkAt = now + random(2200, 6500)
}

const pointer = { x: 0, y: 0, active: false }
let idle = 0
let frame = 0
let last = 0

// Molinha: chega no alvo com uma leve passada, para o olhar parecer vivo.
function spring(state, key, velocity, target, dt, stiffness = 170, damping = 15) {
  const force = (target - state[key]) * stiffness - state[velocity] * damping
  state[velocity] += force * dt
  state[key] += state[velocity] * dt
}

function tick(now) {
  frame = 0
  const dt = Math.min(.05, (now - (last || now)) / 1000) || 1 / 60
  last = now
  let anyVisible = false

  for (const c of creatures) {
    if (!c.visible) continue
    anyVisible = true
    if (now >= c.blinkAt) blink(c, now)

    let eyeX = 0, eyeY = 0, lean = 0, shift = 0, zoom = 1
    const box = c.svg.getBoundingClientRect()
    if (pointer.active && box.width) {
      const dx = pointer.x - (box.left + box.width / 2)
      const dy = pointer.y - (box.top + box.height * .42)
      const distance = Math.hypot(dx, dy) || 1
      const reach = Math.min(1, distance / 90)
      eyeX = dx / distance * 7.5 * reach
      eyeY = dy / distance * 6 * reach
      const pull = .3 + .7 * Math.max(0, 1 - distance / (box.width * 4 + 260))
      const side = Math.max(-1, Math.min(1, dx / 160))
      lean = reduce.matches ? 0 : side * 8 * pull
      shift = reduce.matches ? 0 : side * 3 * pull
      if (distance < box.width * .7) zoom = 1.18
    } else if (!reduce.matches) {
      // Sem mouse: olha em volta de vez em quando.
      if (now >= c.wander.next) {
        const center = Math.random() < .3
        c.wander.x = center ? 0 : random(-6.5, 6.5)
        c.wander.y = center ? 0 : random(-4, 5)
        c.wander.next = now + random(900, 3200)
      }
      eyeX = c.wander.x
      eyeY = c.wander.y
      lean = c.wander.x * .5
    }

    spring(c.eye, 'x', 'vx', eyeX, dt, 220, 16)
    spring(c.eye, 'y', 'vy', eyeY, dt, 220, 16)
    spring(c.body, 'r', 'vr', lean, dt, 90, 9)
    spring(c.body, 'x', 'vx', shift, dt, 90, 11)
    c.zoom += (zoom - c.zoom) * Math.min(1, dt * 12)
    c.look.style.transform = `translate(${c.eye.x.toFixed(2)}px, ${c.eye.y.toFixed(2)}px) scale(${c.zoom.toFixed(3)})`
    c.lean.style.transform = `translateX(${c.body.x.toFixed(2)}px) rotate(${c.body.r.toFixed(2)}deg)`
  }
  if (anyVisible && !document.hidden) frame = requestAnimationFrame(tick)
}
function start() {
  if (!frame && !document.hidden) {
    last = 0
    frame = requestAnimationFrame(tick)
  }
}

const seen = new IntersectionObserver(entries => {
  for (const entry of entries) {
    const creature = creatures.find(c => c.svg === entry.target)
    if (creature) creature.visible = entry.isIntersecting
  }
  start()
}, { rootMargin: '80px' })
creatures.forEach(c => seen.observe(c.svg))

addEventListener('pointermove', event => {
  pointer.x = event.clientX
  pointer.y = event.clientY
  pointer.active = true
  clearTimeout(idle)
  idle = setTimeout(() => { pointer.active = false }, 4500)
}, { passive: true })
document.documentElement.addEventListener('pointerleave', () => { pointer.active = false })
document.addEventListener('visibilitychange', start)
reduce.addEventListener?.('change', start)

/* Entrada suave dos blocos conforme a página rola */
if (!reduce.matches && 'IntersectionObserver' in window) {
  const items = document.querySelectorAll('.hero-head > *, .section-head, .section .split > div:first-child, .card, .list-item, .team-card, .faq details, .cta .wrap > *')
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('in')
      reveal.unobserve(entry.target)
    }
  }, { rootMargin: '0px 0px -8% 0px' })
  items.forEach(item => {
    const siblings = [...item.parentElement.children].filter(el => el.matches?.('.card, .list-item, .team-card, details') || item.closest('.hero-head, .cta'))
    item.style.setProperty('--i', Math.max(0, siblings.indexOf(item)))
    item.classList.add('reveal')
    reveal.observe(item)
  })
}

/* Abas das telas do produto e da instalação */
const platform = (navigator.userAgentData?.platform || navigator.platform || '').toLowerCase()

document.querySelectorAll('[data-tabs]').forEach(group => {
  const list = group.querySelector('[role="tablist"]')
  const tabs = [...list.querySelectorAll('[role="tab"]')]
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')))

  function selectTab(selected) {
    tabs.forEach((tab, index) => {
      const active = tab === selected
      tab.setAttribute('aria-selected', String(active))
      tab.tabIndex = active ? 0 : -1
      panels[index].hidden = !active
    })
  }

  list.addEventListener('keydown', event => {
    const index = tabs.indexOf(event.target)
    if (index < 0) return

    let next
    if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length]
    else if (event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length]
    else if (event.key === 'Home') next = tabs[0]
    else if (event.key === 'End') next = tabs[tabs.length - 1]
    else return

    event.preventDefault()
    selectTab(next)
    next.focus()
  })

  tabs.forEach(tab => tab.addEventListener('click', () => selectTab(tab)))
  const osTab = platform.includes('mac') ? 'tab-mac' : platform.includes('linux') ? 'tab-linux' : 'tab-windows'
  selectTab(tabs.find(tab => tab.id === osTab) ?? tabs.find(tab => tab.getAttribute('aria-selected') === 'true'))
  list.hidden = false
})

document.querySelectorAll('.copy').forEach(button => {
  button.addEventListener('click', async () => {
    const text = button.parentElement.querySelector('code').textContent
    try {
      await navigator.clipboard.writeText(text)
      button.textContent = 'Copiado'
    } catch {
      button.textContent = 'Selecione e copie'
    }
    setTimeout(() => { button.textContent = 'Copiar' }, 2000)
  })
})
