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

document.getElementById('ano').textContent = new Date().getFullYear()

/* Bonequinhos: cada um respira no seu ritmo, se inclina para o lado do mouse,
   fica feliz quando ele chega perto e, de vez em quando, mexe no computador,
   clica ou fica pensando. Se ninguém mexe na página, alguns tiram um cochilo. */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
const creatures = []
const random = (min, max) => min + Math.random() * (max - min)

/* Explosão do topo: um bando de ZaiZaibots sai de dentro do ovo e voa para as bordas da tela */
const burstLayer = document.querySelector('.burst')
// Cada agente tem a sua cor, então a cor vem junto com o formato
const BURST_COLORS = { lia: '#4ade80', bia: '#ec4899', teo: '#3b82f6', nina: '#8b5cf6', davi: '#facc15', rafa: '#f97316' }
const BURST_SHAPES = ['lia', 'bia', 'nina', 'rafa', 'teo', 'davi']
const burstBots = []
if (burstLayer) {
  const count = matchMedia('(max-width: 640px)').matches ? 8 : 18
  for (let i = 0; i < count; i++) {
    const item = document.createElement('div')
    item.className = 'bi'
    const depth = .45 + ((i * 37) % 11) / 20 // 0,45 a 0,95: quanto mais perto, maior e mais rápido
    item.style.setProperty('--depth', depth.toFixed(2))
    const size = Math.round((count === 8 ? 30 : 46) + depth * (count === 8 ? 36 : 78))
    item.innerHTML = `<div class="bp"><svg data-creature="${BURST_SHAPES[i % BURST_SHAPES.length]}" data-color="${BURST_COLORS[BURST_SHAPES[i % BURST_SHAPES.length]]}" width="${size}" height="${size}"></svg></div>`
    if (depth < .6) item.classList.add('far')
    burstLayer.append(item)
    burstBots.push({ item, depth, size })
  }
}

/* Os ZaiZaibots são sprites: cada personagem tem uma folha com as 6 poses lado a lado,
   na ordem parado, computador, clicando, pensando, feliz e dormindo. */
const POSES = { parado: 0, computador: 1, clicando: 2, pensando: 3, feliz: 4, dormindo: 5 }
const QUADRO = 124
const PERSONAGEM = { zai: 'rafa', lia: 'lia', bia: 'bia', teo: 'teo', nina: 'nina', davi: 'davi', rafa: 'rafa',
  flower: 'lia', clover: 'bia', square: 'teo', star: 'nina', bean: 'davi', round: 'rafa' }
const GESTOS = ['computador', 'clicando', 'pensando', 'computador']

document.querySelectorAll('svg[data-creature]').forEach(svg => {
  const nome = PERSONAGEM[svg.dataset.creature] || 'rafa'
  const hops = svg.classList.contains('bounce')
  svg.setAttribute('viewBox', '0 0 100 100')
  svg.setAttribute('aria-hidden', 'true')
  svg.classList.add('creature')
  // Cada bonequinho tem o seu ritmo, para não balançarem todos juntos.
  const duration = hops ? random(2.2, 2.8) : random(2.8, 3.8)
  svg.style.setProperty('--dur', `${duration.toFixed(2)}s`)
  svg.style.setProperty('--delay', `${(-Math.random() * duration).toFixed(2)}s`)
  svg.innerHTML = `
    ${hops ? '<ellipse class="shadow" cx="50" cy="98" rx="30" ry="4"/>' : ''}
    <g class="bob">
      <g class="lean">
        <g class="acao">
          <svg class="quadro" width="100" height="100" viewBox="0 0 ${QUADRO} ${QUADRO}" overflow="hidden">
            <image href="sprites/${nome}.png?v=2" width="${QUADRO * 6}" height="${QUADRO}"/>
          </svg>
        </g>
      </g>
    </g>`
  const creature = {
    svg,
    lean: svg.querySelector('.lean'),
    image: svg.querySelector('image'),
    pose: 'parado',
    gesto: null,
    gestoAte: 0,
    proximoGesto: performance.now() + random(600, 5000),
    // os pequenininhos (logo, avisos) só ficam parados ou felizes
    quieto: svg.classList.contains('logo') || Number(svg.getAttribute('width')) < 44,
    dorminhoco: Math.random() < .35,
    body: { r: 0, vr: 0, x: 0, vx: 0 },
    wander: { x: 0, next: 0 },
    visible: false,
  }
  creatures.push(creature)

  svg.addEventListener('pointerdown', () => {
    squish(svg)
    creature.gesto = 'feliz'
    creature.gestoAte = performance.now() + 1400
  })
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
function mostrar(c, pose) {
  if (c.pose === pose) return
  c.pose = pose
  c.image.setAttribute('x', -POSES[pose] * QUADRO)
  c.svg.dataset.pose = pose // o CSS anima cada tarefa: digitando, clicando, pensando...
}

const pointer = { x: 0, y: 0, active: false }
let idle = 0
let frame = 0
let last = 0
let ultimoMovimento = performance.now()

// Molinha: chega no alvo com uma leve passada, para o corpo parecer vivo.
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
  // Sem ninguém mexendo o mouse por um tempo, os dorminhocos tiram um cochilo
  const sonolento = !reduce.matches && now - ultimoMovimento > 14000

  for (const c of creatures) {
    if (!c.visible) continue
    anyVisible = true

    let lean = 0, shift = 0, perto = false
    const box = c.svg.getBoundingClientRect()
    if (pointer.active && box.width) {
      const dx = pointer.x - (box.left + box.width / 2)
      const dy = pointer.y - (box.top + box.height * .45)
      const distance = Math.hypot(dx, dy) || 1
      const pull = .3 + .7 * Math.max(0, 1 - distance / (box.width * 4 + 260))
      const side = Math.max(-1, Math.min(1, dx / 160))
      lean = reduce.matches ? 0 : side * 7 * pull
      shift = reduce.matches ? 0 : side * 3 * pull
      perto = distance < Math.max(70, box.width * .9)
    } else if (!reduce.matches) {
      if (now >= c.wander.next) {
        c.wander.x = Math.random() < .3 ? 0 : random(-5, 5)
        c.wander.next = now + random(900, 3200)
      }
      lean = c.wander.x * .6
    }

    // Qual pose mostrar agora
    if (c.gesto && now > c.gestoAte) c.gesto = null
    if (!c.quieto && !reduce.matches && !c.gesto && !perto && now >= c.proximoGesto) {
      c.gesto = GESTOS[Math.floor(Math.random() * GESTOS.length)]
      c.gestoAte = now + random(2600, 4800)
      c.proximoGesto = c.gestoAte + random(2000, 6000)
    }
    let pose = 'parado'
    if (perto) pose = 'feliz'
    else if (c.gesto) pose = c.gesto
    else if (sonolento && c.dorminhoco && !c.quieto) pose = 'dormindo'
    mostrar(c, pose)

    spring(c.body, 'r', 'vr', lean, dt, 90, 9)
    spring(c.body, 'x', 'vx', shift, dt, 90, 11)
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
  ultimoMovimento = performance.now()
  clearTimeout(idle)
  idle = setTimeout(() => { pointer.active = false }, 4500)
}, { passive: true })
addEventListener('scroll', () => { ultimoMovimento = performance.now() }, { passive: true })
document.documentElement.addEventListener('pointerleave', () => { pointer.active = false })
document.addEventListener('visibilitychange', start)
reduce.addEventListener?.('change', start)

/* Entrada suave dos blocos conforme a página rola */
if (!reduce.matches && 'IntersectionObserver' in window) {
  const items = document.querySelectorAll('.hero-head > *, .hero-stage, .marquee, .section-head, .section .split > div:first-child, .step-row > *, .shot, .card, .list-item, .faq details, .cta .wrap > *')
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
      clearTimeout(egg.back); egg.back = setTimeout(() => egg.classList.remove('hatch'), 2600)
    }
    burstBots.forEach((bot, i) => {
      const tx = layer.width * bot.x / 100 + bot.size / 2
      const ty = layer.height * bot.y / 100 + bot.size / 2
      const dx = ox - tx, dy = oy - ty
      const spin = Math.random() < .5 ? -360 : 360 // dá uma volta inteira no ar
      const lift = random(60, 160) // sobe um pouco antes de cair no lugar, como um arco
      bot.item.animate([
        { transform: `translate(${dx}px, ${dy}px) scale(.1) rotate(0deg)`, opacity: 0 },
        { transform: `translate(${dx * .45}px, ${dy * .45 - lift}px) scale(1.15) rotate(${spin * .7}deg)`, opacity: 1, offset: .45 },
        { transform: `translate(${-dx * .06}px, ${-dy * .06}px) scale(.95) rotate(${spin * .98}deg)`, offset: .8 },
        { transform: `translate(0, 0) scale(1) rotate(${spin}deg)`, opacity: 1 },
      ], { duration: 1100 + bot.depth * 500, delay: 380 + i * 28, easing: 'cubic-bezier(.2,.75,.3,1)', fill: 'backwards' })
      bot.item.style.rotate = `${random(-14, 14).toFixed(1)}deg` // e para de pé, meio torto
    })
  }

  placeAll()
  if (reduce.matches) {
    burstLayer.classList.add('still')
  } else {
    requestAnimationFrame(() => requestAnimationFrame(explode))
    egg?.addEventListener('click', () => {
      // Recolhe todos para dentro do ovo e explode de novo em lugares novos
      const layer = burstLayer.getBoundingClientRect()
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
        void layer
      })
    })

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
