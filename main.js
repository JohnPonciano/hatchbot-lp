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

/* Os ZaiZaibots são sprites: cada personagem tem uma folha com as 6 poses lado a lado,
   na ordem parado, computador, clicando, pensando, feliz e dormindo. */
const POSES = { parado: 0, computador: 1, clicando: 2, pensando: 3, feliz: 4, dormindo: 5 }
const QUADRO = 124
const PERSONAGEM = { zai: 'rafa', lia: 'lia', bia: 'bia', teo: 'teo', nina: 'nina', davi: 'davi', rafa: 'rafa',
  flower: 'lia', clover: 'bia', square: 'teo', star: 'nina', bean: 'davi', round: 'rafa' }
const GESTOS = ['computador', 'clicando', 'pensando', 'computador']

/* Olhinhos: os seis têm o mesmo rosto, então a posição dos olhos (em pixels da folha)
   vale para todos. Nas poses com olho aberto, um adesivo cobre o olho desenhado
   e uma pupila igualzinha anda um pouquinho na direção do mouse. */
const PELE = '#fefdfa'
const OLHO = '#132136'
const OLHOS = {
  parado: [[52, 69, 4, 7], [81, 68, 4, 7]],
  computador: [[50.5, 71.5, 3.75, 6.5], [78, 72.5, 4, 6.5]],
}

/* O que cada um diz no balão do escritório, conforme a tarefa */
const FALAS = {
  lia: { computador: 'respondendo o WhatsApp…', clicando: 'enviando as aprovadas', pensando: 'lendo a conversa…', feliz: 'cliente respondido!' },
  bia: { computador: 'organizando a agenda…', clicando: 'reservando 14h30', pensando: 'achando um horário…', feliz: 'horário confirmado!' },
  teo: { computador: 'escrevendo follow-ups…', clicando: 'atualizando o funil', pensando: 'quem esfriou?', feliz: '3 follow-ups prontos!' },
  nina: { computador: 'pesquisando concorrentes…', clicando: 'abrindo o site deles', pensando: 'comparando preços…', feliz: 'relatório pronto!' },
  davi: { computador: 'montando a planilha…', clicando: 'gerando o gráfico', pensando: 'olhando os números…', feliz: 'vendas subiram 12%!', dormindo: 'zzz… volto sexta às 9h' },
  rafa: { computador: 'conferindo os pedidos…', clicando: 'cobrando o orçamento', pensando: 'o que ficou faltando?', feliz: 'tudo em dia!' },
  _: { parado: 'pronto pro próximo', dormindo: 'zzz… cochilando' },
}
const SVG = 'http://www.w3.org/2000/svg'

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
            <g class="olhos"></g>
          </svg>
        </g>
      </g>
    </g>`
  const tarefas = svg.dataset.tarefas ? svg.dataset.tarefas.split(',') : null
  const olhos = svg.querySelector('.olhos')
  const pupilas = [0, 1].map(() => {
    const capa = document.createElementNS(SVG, 'ellipse')
    const pupila = document.createElementNS(SVG, 'ellipse')
    capa.setAttribute('fill', PELE)
    pupila.setAttribute('fill', OLHO)
    olhos.append(capa, pupila)
    return { capa, pupila }
  })
  const mesa = svg.closest('[data-mesa]')
  const creature = {
    svg,
    nome,
    tarefas,
    base: tarefas ? tarefas[0] : 'parado',
    olhos,
    pupilas,
    olhar: { x: 0, y: 0, vx: 0, vy: 0 },
    balao: mesa && mesa.querySelector('.balao'),
    lean: svg.querySelector('.lean'),
    image: svg.querySelector('image'),
    pose: null,
    gesto: null,
    gestoAte: 0,
    proximoGesto: performance.now() + random(600, 5000),
    // os pequenininhos (logo, avisos) só ficam parados ou felizes
    quieto: svg.classList.contains('logo') || Number(svg.getAttribute('width')) < 44,
    dorminhoco: !tarefas && Math.random() < .35,
    body: { r: 0, vr: 0, x: 0, vx: 0 },
    wander: { x: 0, next: 0 },
    visible: false,
  }
  creatures.push(creature)
  mostrar(creature, creature.base)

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

  const olhos = OLHOS[pose]
  c.olhos.style.display = olhos ? '' : 'none'
  if (olhos) c.pupilas.forEach(({ capa, pupila }, i) => {
    const [cx, cy, rx, ry] = olhos[i]
    capa.setAttribute('cx', cx); capa.setAttribute('cy', cy)
    capa.setAttribute('rx', rx + 1.4); capa.setAttribute('ry', ry + 1.4)
    pupila.setAttribute('cx', cx); pupila.setAttribute('cy', cy)
    pupila.setAttribute('rx', rx); pupila.setAttribute('ry', ry)
  })

  if (c.balao) {
    const fala = (FALAS[c.nome] || {})[pose] || FALAS._[pose]
    if (fala) {
      c.balao.textContent = fala
      c.balao.classList.remove('troca')
      void c.balao.offsetWidth
      c.balao.classList.add('troca')
    }
  }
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

    let lean = 0, shift = 0, perto = false, olharX = 0, olharY = 0
    const box = c.svg.getBoundingClientRect()
    if (pointer.active && box.width) {
      const dx = pointer.x - (box.left + box.width / 2)
      const dy = pointer.y - (box.top + box.height * .45)
      // pupilas: até 2,6 px para os lados e 2 px para cima e para baixo (em pixels da folha)
      const alcance = Math.hypot(dx, dy) || 1
      const forca = Math.min(1, alcance / 120)
      olharX = dx / alcance * 2.6 * forca
      olharY = (dy + box.height * .1) / alcance * 2 * forca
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
    const lista = c.tarefas || GESTOS
    if (!c.quieto && !reduce.matches && !c.gesto && !perto && now >= c.proximoGesto && lista.length > (c.tarefas ? 1 : 0)) {
      // quem tem tarefas próprias alterna entre elas; a primeira é a de sempre
      const opcoes = c.tarefas ? lista.slice(1) : lista
      c.gesto = opcoes[Math.floor(Math.random() * opcoes.length)]
      c.gestoAte = now + random(2600, 4800)
      c.proximoGesto = c.gestoAte + random(2000, 6000)
    }
    let pose = c.base
    if (perto) pose = 'feliz'
    else if (c.gesto) pose = c.gesto
    else if (sonolento && c.dorminhoco && !c.quieto) pose = 'dormindo'
    mostrar(c, pose)

    spring(c.body, 'r', 'vr', lean, dt, 90, 9)
    spring(c.body, 'x', 'vx', shift, dt, 90, 11)
    c.lean.style.transform = `translateX(${c.body.x.toFixed(2)}px) rotate(${c.body.r.toFixed(2)}deg)`
    if (OLHOS[c.pose]) {
      spring(c.olhar, 'x', 'vx', reduce.matches ? 0 : olharX, dt, 260, 22)
      spring(c.olhar, 'y', 'vy', reduce.matches ? 0 : olharY, dt, 260, 22)
      const t = `translate(${c.olhar.x.toFixed(2)}px, ${c.olhar.y.toFixed(2)}px)`
      c.pupilas[0].pupila.style.transform = t
      c.pupilas[1].pupila.style.transform = t
    }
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
  const items = document.querySelectorAll('.hero-head > *, .escritorio, .hero-stage, .marquee, .section-head, .section .split > div:first-child, .step-row > *, .shot, .card, .list-item, .faq details, .cta .wrap > *')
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

/* Relógio do escritório */
const relogio = document.getElementById('relogio')
if (relogio) {
  const hora = () => { relogio.textContent = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) }
  hora()
  setInterval(hora, 15000)
}
