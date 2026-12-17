// Marca do ZaiZai: os mesmos bichinhos do site, desenhados em ../../bichos.js
const Z = require('../../bichos.js')

const COLORS = {
  verde: '#4ade80', rosa: '#ec4899', azul: '#3b82f6', violeta: '#8b5cf6',
  laranja: '#f97316', amarelo: '#facc15', turquesa: '#4fb8a4', perola: '#e7e5e4',
}

// A turma que aparece nos materiais. Cada agente é um amuleto ou bichinho do folclore asiático que ganhou vida.
const TURMA = [
  { nome: 'Lia', papel: 'Mensagens', forma: 'lia', cor: COLORS.verde, detalhe: 'garça de origami, leva os recados no bico' },
  { nome: 'Bia', papel: 'Agenda', forma: 'bia', cor: COLORS.rosa, detalhe: 'daruma, ganha o segundo olho quando a meta é cumprida' },
  { nome: 'Téo', papel: 'Vendas', forma: 'teo', cor: COLORS.amarelo, detalhe: 'maneki-neko, chama clientes com a patinha' },
  { nome: 'Nina', papel: 'Pesquisa', forma: 'nina', cor: COLORS.violeta, detalhe: 'kitsune, a raposa esperta que descobre tudo' },
  { nome: 'Davi', papel: 'Análise', forma: 'davi', cor: COLORS.azul, detalhe: 'panda de óculos, lê planilha comendo bambu' },
  { nome: 'Rafa', papel: 'Acompanhamento', forma: 'rafa', cor: COLORS.laranja, detalhe: 'carpa koi, nada contra a corrente até chegar lá' },
]

// look: para onde o bichinho olha (-1 a 1). forma 'zai' + mono é o símbolo da marca.
function bot(forma, cor, { size = 100, look = [0, 0], rotate = 0, mono = false, fundo = '#000', style = '' } = {}) {
  return Z.svg(forma, cor, { size, mono, fundo, olhar: look })
    .replace('viewBox="0 0 100 100"', 'viewBox="-6 -6 112 112"')
    .replace('style="', `class="bot" style="transform:rotate(${rotate}deg);${style}`)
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

module.exports = { COLORS, TURMA, bot, ovo }
