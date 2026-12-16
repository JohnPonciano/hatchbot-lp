// Marca do ZaiZai: formatos, cores e olhinhos iguais aos dos bots do app.
const SHAPES = {
  round: '<circle cx="50" cy="50" r="45"/>',
  flower: [0, 60, 120, 180, 240, 300].map(a =>
    `<circle r="21" cx="${(50 + 24 * Math.cos(a * Math.PI / 180)).toFixed(2)}" cy="${(50 + 24 * Math.sin(a * Math.PI / 180)).toFixed(2)}"/>`
  ).join('') + '<circle cx="50" cy="50" r="28"/>',
  bean: '<rect x="6" y="27" width="88" height="48" rx="24" transform="rotate(-10 50 50)"/>',
  square: '<rect x="15" y="15" width="70" height="70" rx="17" transform="rotate(-12 50 50)"/>',
  star: '<path d="M50 4 C57 31 69 43 96 50 C69 57 57 69 50 96 C43 69 31 57 4 50 C31 43 43 31 50 4 Z" stroke="currentColor" stroke-width="10" stroke-linejoin="round"/>',
  clover: '<circle cx="35" cy="37" r="23"/><circle cx="65" cy="35" r="23"/><circle cx="64" cy="64" r="23"/><circle cx="35" cy="64" r="22"/>',
}
const EYES = { round: [44, 34], flower: [44, 38], bean: [46, 38], square: [44, 36], star: [44, 40], clover: [44, 38] }

const COLORS = {
  verde: '#4ade80', rosa: '#ec4899', azul: '#3b82f6', violeta: '#8b5cf6',
  laranja: '#f97316', amarelo: '#facc15', turquesa: '#4fb8a4', perola: '#e7e5e4',
}

// A turma que aparece nos materiais
const TURMA = [
  { nome: 'Lia', papel: 'Mensagens', forma: 'flower', cor: COLORS.verde },
  { nome: 'Bia', papel: 'Agenda', forma: 'clover', cor: COLORS.rosa },
  { nome: 'Téo', papel: 'Vendas', forma: 'square', cor: COLORS.azul },
  { nome: 'Nina', papel: 'Pesquisa', forma: 'star', cor: COLORS.violeta },
  { nome: 'Davi', papel: 'Análise', forma: 'bean', cor: COLORS.amarelo },
  { nome: 'Rafa', papel: 'Acompanhamento', forma: 'round', cor: COLORS.laranja },
]

// look: deslocamento dos olhos (-1 a 1) para o bichinho olhar para algum lado
function bot(forma, cor, { size = 100, look = [0, 0], rotate = 0, eyes = '#141414', style = '' } = {}) {
  const [x, y] = EYES[forma]
  const [lx, ly] = look
  return `<svg class="bot" width="${size}" height="${size}" viewBox="-6 -6 112 112" style="color:${cor};transform:rotate(${rotate}deg);${style}" xmlns="http://www.w3.org/2000/svg">
  <g fill="${cor}">${SHAPES[forma]}</g>
  <g fill="${eyes}" transform="translate(${lx * 5} ${ly * 4})">
    <rect x="${x - 4}" y="${y}" width="7" height="17" rx="3.5" transform="rotate(-8 ${x} ${y + 8})"/>
    <rect x="${x + 10}" y="${y - 1}" width="7" height="17" rx="3.5" transform="rotate(-8 ${x + 14} ${y + 8})"/>
  </g>
</svg>`
}

// Ovo (o ponto de partida de todo agente)
function ovo(size = 100, rachado = false) {
  return `<svg class="ovo" width="${size * .78}" height="${size}" viewBox="0 0 78 100" xmlns="http://www.w3.org/2000/svg">
  <defs><radialGradient id="ovo-brilho" cx=".34" cy=".26" r=".3"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <radialGradient id="ovo-sombra" cx=".5" cy=".35" r=".75"><stop offset=".55" stop-color="#efe8da"/><stop offset="1" stop-color="#bdb5a5"/></radialGradient></defs>
  <path d="M39 2C17 2 2 34 2 60c0 22 16 38 37 38s37-16 37-38C76 34 61 2 39 2Z" fill="url(#ovo-sombra)"/>
  <path d="M39 2C17 2 2 34 2 60c0 22 16 38 37 38s37-16 37-38C76 34 61 2 39 2Z" fill="url(#ovo-brilho)"/>
  ${rachado ? '<path d="M6 46l9 7 8-8 8 9 9-9 8 9 8-8 8 8 9-6" fill="none" stroke="#8a8170" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>' : ''}
  <circle cx="52" cy="40" r="2.4" fill="#cfc6b4"/><circle cx="30" cy="70" r="3.6" fill="#d6cdbb"/><circle cx="56" cy="66" r="2.6" fill="#d6cdbb"/>
</svg>`
}

module.exports = { SHAPES, EYES, COLORS, TURMA, bot, ovo }
