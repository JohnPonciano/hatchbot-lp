// Configure aqui o contato do piloto. Com o número preenchido, todos os botões
// de chamada abrem uma conversa no WhatsApp com a mensagem abaixo.
const WHATSAPP_NUMBER = '' // ex.: '5511999999999' (DDI + DDD + número, só dígitos)
const WHATSAPP_TEXT = 'Oi! Quero montar minha equipe no ZaiZai.'

if (WHATSAPP_NUMBER) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`
  document.querySelectorAll('[data-cta]').forEach(link => {
    link.href = url
    link.target = '_blank'
    link.rel = 'noopener'
  })
}
document.getElementById('ano').textContent = new Date().getFullYear()

/* Bonequinhos: os mesmos formatos e olhinhos dos bots do app. */
const NS = 'http://www.w3.org/2000/svg'
const SHAPES = {
  round: '<circle cx="50" cy="50" r="45"/>',
  flower: [0, 60, 120, 180, 240, 300].map(a =>
    `<circle r="21" cx="${50 + 24 * Math.cos(a * Math.PI / 180)}" cy="${50 + 24 * Math.sin(a * Math.PI / 180)}"/>`
  ).join('') + '<circle cx="50" cy="50" r="28"/>',
  bean: '<rect x="6" y="27" width="88" height="48" rx="24" transform="rotate(-10 50 50)"/>',
  square: '<rect x="15" y="15" width="70" height="70" rx="17" transform="rotate(-12 50 50)"/>',
}
const EYES = { round: [44, 34], flower: [44, 38], bean: [46, 38], square: [44, 36] }
const creatures = []

document.querySelectorAll('svg[data-creature]').forEach(svg => {
  const shape = svg.dataset.creature in SHAPES ? svg.dataset.creature : 'round'
  const [x, y] = EYES[shape]
  svg.setAttribute('viewBox', '0 0 100 100')
  svg.setAttribute('aria-hidden', 'true')
  svg.classList.add('creature')
  svg.style.color = svg.dataset.color || '#4fb8a4'
  svg.innerHTML = `
    <g class="lean" style="transform-origin:50px 88px">
      <g fill="currentColor">${SHAPES[shape]}</g>
      <g class="look" style="transform-origin:${x + 7}px ${y + 8}px">
        <g fill="#141414" class="creature-eyes">
          <rect x="${x - 4}" y="${y}" width="7" height="17" rx="3.5" transform="rotate(-8 ${x} ${y + 8})"/>
          <rect x="${x + 10}" y="${y - 1}" width="7" height="17" rx="3.5" transform="rotate(-8 ${x + 14} ${y + 8})"/>
        </g>
      </g>
    </g>`
  creatures.push({ svg, lean: svg.querySelector('.lean'), look: svg.querySelector('.look') })
  svg.addEventListener('pointerdown', () => {
    if (reduce.matches) return
    svg.animate([
      { transform: 'scale(1, 1)' },
      { transform: 'scale(1.12, .86)', offset: .3 },
      { transform: 'scale(.94, 1.08)', offset: .65 },
      { transform: 'scale(1, 1)' },
    ], { duration: 420, easing: 'ease-out' })
  })
})

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
const pointer = { x: 0, y: 0, active: false }
let frame = 0
let idle = 0

function update() {
  frame = 0
  for (const { svg, lean, look } of creatures) {
    if (!pointer.active || reduce.matches) {
      look.style.transform = ''
      lean.style.transform = ''
      continue
    }
    const box = svg.getBoundingClientRect()
    if (box.width === 0 || box.bottom < 0 || box.top > innerHeight) continue
    const dx = pointer.x - (box.left + box.width / 2)
    const dy = pointer.y - (box.top + box.height * 0.42)
    const distance = Math.hypot(dx, dy) || 1
    const reach = Math.min(1, distance / 140)
    const near = distance < box.width * 0.75
    look.style.transform = `translate(${(dx / distance * 6 * reach).toFixed(2)}px, ${(dy / distance * 5 * reach).toFixed(2)}px)${near ? ' scale(1.15)' : ''}`
    const pull = Math.max(0, 1 - distance / (box.width * 4 + 120))
    lean.style.transform = `rotate(${(Math.max(-1, Math.min(1, dx / 120)) * 7 * pull).toFixed(2)}deg)`
  }
}
const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }

addEventListener('pointermove', event => {
  pointer.x = event.clientX
  pointer.y = event.clientY
  pointer.active = true
  clearTimeout(idle)
  idle = setTimeout(() => { pointer.active = false; schedule() }, 3500)
  schedule()
}, { passive: true })
document.documentElement.addEventListener('pointerleave', () => { pointer.active = false; schedule() })
addEventListener('scroll', schedule, { passive: true })

/* Abas de instalação por sistema operacional */
const tabs = [...document.querySelectorAll('.os-tabs [role="tab"]')]
function selectTab(tab) {
  for (const other of tabs) {
    const active = other === tab
    other.setAttribute('aria-selected', String(active))
    other.tabIndex = active ? 0 : -1
    document.getElementById(other.getAttribute('aria-controls')).hidden = !active
  }
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTab(tab))
  tab.addEventListener('keydown', event => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    const next = tabs[(index + step + tabs.length) % tabs.length]
    selectTab(next)
    next.focus()
  })
})
const platform = (navigator.userAgentData?.platform || navigator.platform || '').toLowerCase()
if (platform.includes('mac')) selectTab(document.getElementById('tab-mac'))
else if (platform.includes('linux')) selectTab(document.getElementById('tab-linux'))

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
