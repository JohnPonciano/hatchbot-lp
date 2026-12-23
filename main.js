// Configure aqui o contato. Com o número preenchido, todos os botões de chamada
// abrem uma conversa no WhatsApp; os botões dos planos já citam o plano escolhido.
const WHATSAPP_NUMBER = '5511988661865' // DDI + DDD + número, só dígitos
const WHATSAPP_TEXT = 'Oi! Quero pedir uma vaga no beta da ZaiZai para minha empresa.'
function linkWhatsApp() {
  if (!WHATSAPP_NUMBER) return
  const mode = document.getElementById('precos')?.dataset.mode === 'nc' ? 'com chave própria' : 'com IA inclusa'
  document.querySelectorAll('[data-cta]').forEach(link => {
    let text = WHATSAPP_TEXT
    if (link.dataset.plan) {
      text = `Oi! Quero pedir uma vaga no beta da ZaiZai para minha empresa. Tenho interesse no plano ${link.dataset.plan} ${mode}.`
    } else if (link.hasAttribute('data-quote')) {
      text = `Oi! Minha empresa tem entre 11 e 49 pessoas. Quero uma proposta ${mode} e informações sobre o beta da ZaiZai.`
    } else if (link.hasAttribute('data-demo')) {
      text = 'Oi! Quero agendar uma demonstração do ZaiZai para minha empresa.'
    }
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    link.target = '_blank'
    link.rel = 'noopener'
  })
}
linkWhatsApp()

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
  star: '<path d="M50 4 C57 31 69 43 96 50 C69 57 57 69 50 96 C43 69 31 57 4 50 C31 43 43 31 50 4 Z" stroke="currentColor" stroke-width="10" stroke-linejoin="round"/>',
  clover: '<circle cx="35" cy="37" r="23"/><circle cx="65" cy="35" r="23"/><circle cx="64" cy="64" r="23"/><circle cx="35" cy="64" r="22"/>',
}
const EYES = { round: [44, 34], flower: [44, 38], bean: [46, 38], square: [44, 36], star: [44, 40], clover: [44, 38] }
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
const creatures = []
const random = (min, max) => min + Math.random() * (max - min)

/* Explosão do topo: um bando de ZaiZaibots sai de dentro do ovo e voa para as bordas da tela */
const burstLayer = document.querySelector('.burst')
const BURST_COLORS = ['#4ade80', '#ec4899', '#3b82f6', '#8b5cf6', '#f97316', '#facc15', '#4fb8a4', '#e7e5e4']
const BURST_SHAPES = ['flower', 'clover', 'star', 'round', 'square', 'bean']
const burstBots = []
if (burstLayer) {
  const count = matchMedia('(max-width: 640px)').matches ? 8 : 18
  for (let i = 0; i < count; i++) {
    const item = document.createElement('div')
    item.className = 'bi'
    const depth = .45 + ((i * 37) % 11) / 20 // 0,45 a 0,95: quanto mais perto, maior e mais rápido
    item.style.setProperty('--depth', depth.toFixed(2))
    const size = Math.round((count === 8 ? 30 : 46) + depth * (count === 8 ? 36 : 78))
    item.innerHTML = `<div class="bp"><svg data-creature="${BURST_SHAPES[i % BURST_SHAPES.length]}" data-color="${BURST_COLORS[(i * 3) % BURST_COLORS.length]}" width="${size}" height="${size}"></svg></div>`
    if (depth < .6) item.classList.add('far')
    burstLayer.append(item)
    burstBots.push({ item, depth, size })
  }
}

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
  const items = document.querySelectorAll('.hero-head > :not(.hero-egg), .hero-stage, .marquee, .section-head, .section .split > div:first-child, .step-row > *, .shot, .card, .list-item, .faq details, .cta .wrap > *')
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('in')
      reveal.unobserve(entry.target)
    }
  }, { rootMargin: '0px 0px -8% 0px' })
  items.forEach(item => {
    const siblings = [...item.parentElement.children].filter(el => el.matches?.('.card, .list-item, details') || item.closest('.hero-head, .cta'))
    item.style.setProperty('--i', Math.max(0, siblings.indexOf(item)))
    item.classList.add('reveal')
    reveal.observe(item)
  })
}

/* A janela do app no topo começa inclinada e se endireita conforme a página rola */
const tilt = document.querySelector('.hero-window')
if (tilt && !reduce.matches) {
  let ticking = false
  const update = () => {
    ticking = false
    const progress = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * .55)))
    tilt.style.setProperty('--tilt', (1 - progress).toFixed(3))
  }
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }, { passive: true })
  update()
}

/* Explosão: posições pelas bordas, voo com rodopio e o mouse empurrando de leve */
if (burstLayer) {
  const egg = document.querySelector('.hero-egg')
  const placeAll = () => {
    const n = burstBots.length
    burstBots.forEach((bot, i) => {
      const left = i % 2 === 0
      const row = Math.floor(i / 2) / Math.ceil(n / 2) // 0 a 1, de cima para baixo
      const narrow = innerWidth < 700 // no celular eles ficam mais para fora, espiando da borda
      const x = narrow ? (left ? random(-14, 2) : random(86, 102)) : left ? random(-6, 17) : random(83, 106)
      const y = 4 + row * 88 + random(-4, 4)
      bot.x = x; bot.y = y
      bot.item.style.left = `${x}%`
      bot.item.style.top = `${y}%`
    })
  }

  function explode() {
    const layer = burstLayer.getBoundingClientRect()
    const e = (egg && egg.offsetParent ? egg : burstLayer).getBoundingClientRect()
    const ox = e.left + e.width / 2 - layer.left
    const oy = e.top + e.height / 2 - layer.top
    if (egg) {
      egg.classList.remove('hatch'); void egg.offsetWidth; egg.classList.add('hatch')
    }
    const flights = burstBots.map((bot, i) => {
      const tx = layer.width * bot.x / 100 + bot.item.offsetWidth / 2
      const ty = layer.height * bot.y / 100 + bot.item.offsetHeight / 2
      const dx = ox - tx, dy = oy - ty
      const spin = Math.random() < .5 ? -360 : 360 // dá uma volta inteira no ar
      const lift = random(60, 160) // sobe um pouco antes de cair no lugar, como um arco
      const flight = bot.item.animate([
        { transform: `translate(${dx}px, ${dy}px) scale(.1) rotate(0deg)`, opacity: 0 },
        { transform: `translate(${dx * .45}px, ${dy * .45 - lift}px) scale(1.15) rotate(${spin * .7}deg)`, opacity: 1, offset: .45 },
        { transform: `translate(${-dx * .06}px, ${-dy * .06}px) scale(.95) rotate(${spin * .98}deg)`, offset: .8 },
        { transform: `translate(0, 0) scale(1) rotate(${spin}deg)`, opacity: 1 },
      ], { duration: 1100 + bot.depth * 500, delay: 380 + i * 28, easing: 'cubic-bezier(.2,.75,.3,1)', fill: 'backwards' })
      bot.item.style.rotate = `${random(-14, 14).toFixed(1)}deg` // e para de pé, meio torto
      return flight.finished
    })
    Promise.all(flights).then(() => egg?.classList.replace('hatch', 'hatched'))
  }

  egg?.addEventListener('click', () => {
    if (!egg.classList.contains('hatched')) return
    egg.classList.remove('hatched')
    // Recolhe todos para dentro do ovo e explode de novo em lugares novos
    const e = egg.getBoundingClientRect()
    const anims = burstBots.map(bot => {
      const r = bot.item.getBoundingClientRect()
      return bot.item.animate([
        { transform: 'translate(0, 0) scale(1)' },
        { transform: `translate(${e.left + e.width / 2 - r.left - r.width / 2}px, ${e.top + e.height / 2 - r.top - r.height / 2}px) scale(.1)`, opacity: 0 },
      ], { duration: 420, easing: 'cubic-bezier(.6,0,.9,.4)', fill: 'forwards' })
    })
    egg.classList.add('gulp')
    Promise.all(anims.map(a => a.finished)).then(() => {
      anims.forEach(a => a.cancel())
      egg.classList.remove('gulp')
      placeAll()
      explode()
    })
  })

  placeAll()
  if (reduce.matches) {
    egg?.classList.add('hatched')
  } else {
    requestAnimationFrame(() => requestAnimationFrame(explode))
    // Os bots fogem um pouquinho do mouse e acompanham o movimento com profundidade
    let mx = 0, my = 0, raf = 0
    addEventListener('pointermove', ev => {
      mx = ev.clientX / innerWidth - .5
      my = ev.clientY / innerHeight - .5
      if (!raf) raf = requestAnimationFrame(() => {
        raf = 0
        burstBots.forEach(bot => {
          bot.item.firstElementChild.style.transform = `translate(${(-mx * 46 * bot.depth).toFixed(1)}px, ${(-my * 30 * bot.depth).toFixed(1)}px)`
        })
      })
    }, { passive: true })
  }
}

// Meça a intenção na landing page. O cadastro só pode ser confirmado pelo app.
const pricing = document.getElementById('precos')
if (pricing && 'IntersectionObserver' in window) {
  const pricingView = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return
    pricingView.disconnect()
    window.gtag?.('event', 'view_pricing', { plan_mode: pricing.dataset.mode })
  })
  pricingView.observe(pricing.querySelector('#plan-cards'))
}

// Delegação mantém o rastreio quando a troca de versão recria os cartões.
document.addEventListener('click', event => {
  const link = event.target.closest('a[data-start], a[data-cta], a[data-plan-id]')
  if (!link) return
  const params = {
    cta_location: link.closest('header') ? 'header' : link.closest('section')?.id || 'hero'
  }
  if (link.dataset.planId) {
    params.plan_id = link.dataset.planId
    params.plan_mode = pricing.dataset.mode
    window.gtag?.('event', 'select_plan', params)
  }
  if (link.hasAttribute('data-start')) window.gtag?.('event', 'click_start', params)
  if (link.hasAttribute('data-demo')) window.gtag?.('event', 'demo_contact_click', params)
  if (link.hasAttribute('data-quote')) window.gtag?.('event', 'request_quote_click', { ...params, plan_mode: pricing.dataset.mode })
  if (link.hasAttribute('data-beta')) window.gtag?.('event', 'click_beta', params)
  if (link.hostname === 'wa.me') window.gtag?.('event', 'click_whatsapp', params)
})


const demo = document.getElementById('demo')
const approve = demo.querySelector('[data-approve]')
function showReply(approved) {
  demo.querySelector('#demo-status').textContent = approved
    ? 'Você aprovou a resposta da Lia na simulação'
    : 'Lia · Rascunho para você revisar'
  approve.textContent = approved ? 'Repetir simulação' : 'Aprovar resposta'
  demo.classList.toggle('approved', approved)
}
document.querySelector('[data-demo-open]').addEventListener('click', event => {
  if (!demo.showModal) return
  event.preventDefault()
  showReply(false)
  demo.showModal()
  window.gtag?.('event', 'click_demo', { cta_location: 'hero' })
})
approve.addEventListener('click', () => showReply(!demo.classList.contains('approved')))
