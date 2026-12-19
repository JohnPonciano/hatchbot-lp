/* Os ZaiZaibots: formas grandes e chapadas, com olhinhos de bolinha bem afastados,
   bocão aberto com dentinho e língua, e bochechas que vazam pelas bordas.
   Um arquivo só, usado pela página (window.ZaiBichos) e pelo gerador do kit de mídia (require).
   Todos desenhados num quadro de 100 x 100. */
;(function (raiz) {
  const TINTA = '#141414'
  const BOCHECHA = '#f2557a'
  const LINGUA = '#f47a95'

  // Os nomes antigos dos formatos continuam funcionando
  const APELIDOS = { flower: 'lia', clover: 'bia', square: 'teo', star: 'nina', bean: 'davi', round: 'rafa' }
  const NOMES = ['zai', 'lia', 'bia', 'teo', 'nina', 'davi', 'rafa']
  const forma = nome => APELIDOS[nome] || (NOMES.includes(nome) ? nome : 'zai')

  const estrela = (() => {
    const p = []
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 25 : 42
      p.push(`${(50 + r * Math.cos(a)).toFixed(1)} ${(55 + r * Math.sin(a)).toFixed(1)}`)
    }
    return `<path d="M${p.join('L')}Z" stroke="currentColor" stroke-width="14" stroke-linejoin="round"/>`
  })()

  // Formato, olhos [esq, dir, y, raio], boca [x, y, largura] e bochechas [x, y, raio] de cada um
  const BICHOS = {
    // o símbolo: um quadradinho de cantos redondos, como um ícone de app
    zai: { forma: '<rect x="8" y="8" width="84" height="84" rx="26"/>', olhos: [27, 73, 44, 5], boca: [50, 54, 19], bochechas: [[10, 66, 15], [90, 66, 15]] },
    // Cada um tem o seu jeito: olhar (bola, piscada, feliz, brilho), boca (bocao, sorriso, o, lingua) e sobrancelhas
    // Mensagens: balão de conversa
    lia: { forma: '<rect x="6" y="10" width="88" height="70" rx="28"/><path d="M18 70 12 94 42 76Z" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>', olhos: [27, 73, 38, 4.6], boca: [50, 48, 17], bochechas: [[10, 56, 13], [90, 56, 13]], olhar: 'piscada', jeito: 'bocao' },
    // Agenda: biscoitinho de bordinha ondulada
    bia: { forma: [...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `<circle cx="${(50 + 37 * Math.cos(a)).toFixed(1)}" cy="${(52 + 37 * Math.sin(a)).toFixed(1)}" r="11"/>` }).join('') + '<circle cx="50" cy="52" r="38"/>', olhos: [31, 69, 44, 4.6], boca: [50, 55, 16], bochechas: [[18, 64, 11], [82, 64, 11]], olhar: 'feliz', jeito: 'bocao' },
    // Vendas: cápsula em pé
    teo: { forma: '<rect x="18" y="4" width="64" height="92" rx="32"/>', olhos: [33, 67, 40, 4.6], boca: [50, 51, 15], bochechas: [[20, 58, 11], [80, 58, 11]], olhar: 'bola', jeito: 'sorriso', sobrancelhas: 'confiante' },
    // Pesquisa: estrelinha gordinha
    nina: { forma: estrela, olhos: [39, 61, 52, 4], boca: [50, 62, 11], bochechas: [[29, 65, 7], [71, 65, 7]], olhar: 'brilho', jeito: 'o' },
    // Análise: feijão deitado
    davi: { forma: '<rect x="4" y="20" width="92" height="64" rx="32"/>', olhos: [24, 76, 44, 4.8], boca: [50, 54, 18], bochechas: [[10, 64, 12], [90, 64, 12]], olhar: 'bola', jeito: 'lingua' },
    // Acompanhamento: arco, como uma janelinha
    rafa: { forma: '<path d="M8 50a42 42 0 0 1 84 0v34q0 10-10 10H18Q8 94 8 84Z"/>', olhos: [28, 72, 50, 4.8], boca: [50, 61, 18], bochechas: [[11, 72, 13], [89, 72, 13]], olhar: 'bola', jeito: 'bocao', sobrancelhas: 'decidido' },
  }

  // Bocão aberto: em cima quase reto, embaixo redondo, com dentinho e língua
  function bocao([x, y, w], mono, fundo, umDente = false) {
    const d = `M${x - w} ${y}Q${x} ${y + 3} ${x + w} ${y - 2}Q${x + w * .95} ${y + w * 1.05} ${x} ${y + w * .95}Q${x - w * .95} ${y + w * .95} ${x - w} ${y}Z`
    if (mono) return `<path d="${d}" fill="${fundo}"/>`
    const t = w * .55
    return `<path d="${d}" fill="${TINTA}"/>` +
      `<path d="M${x - t} ${y + w * .72}Q${x} ${y + w * .42} ${x + t} ${y + w * .66}Q${x + t * .7} ${y + w * .9} ${x} ${y + w * .92}Q${x - t * .7} ${y + w * .9} ${x - t} ${y + w * .72}Z" fill="${LINGUA}"/>` +
      `${umDente ? '' : `<rect x="${x - w * .32}" y="${y + .6}" width="${w * .26}" height="${w * .3}" rx="1.4" fill="#fff"/>`}<rect x="${x + w * .02}" y="${y + .2}" width="${w * .26}" height="${w * .26}" rx="1.4" fill="#fff"/>`
  }

  function olhinhos(tipo, [e, d, y, r], cor, mono) {
    const bola = (x, k = 1) => `<circle cx="${x}" cy="${y}" r="${r * k}" fill="${cor}"/>` +
      (mono ? '' : `<circle cx="${x + r * k * .35}" cy="${y - r * k * .38}" r="${r * k * .34}" fill="#fff"/>` +
        (k > 1 ? `<circle cx="${x - r * .35}" cy="${y + r * .4}" r="${r * .18}" fill="#fff"/>` : ''))
    const arco = x => `<path d="M${x - r * 1.25} ${y + r * .55}Q${x} ${y - r * 1.5} ${x + r * 1.25} ${y + r * .55}" fill="none" stroke="${cor}" stroke-width="${r * .85}" stroke-linecap="round"/>`
    if (tipo === 'feliz') return arco(e) + arco(d)
    if (tipo === 'piscada') return bola(e) + arco(d)
    if (tipo === 'brilho') return bola(e, 1.4) + bola(d, 1.4)
    return bola(e) + bola(d)
  }

  function sobrancelhas(tipo, [e, d, y, r]) {
    const t = `fill="none" stroke="${TINTA}" stroke-width="2.6" stroke-linecap="round"`
    if (tipo === 'confiante') return `<path d="M${e - r * 1.3} ${y - r * 2.1}h${r * 2.4}M${d - r * 1.2} ${y - r * 2.6}q${r * 1.2} ${-r * 1.1} ${r * 2.4} ${r * .2}" ${t}/>`
    if (tipo === 'decidido') return `<path d="M${e - r * 1.3} ${y - r * 2.5}Q${e} ${y - r * 2.9} ${e + r * 1.3} ${y - r * 2.1}M${d + r * 1.3} ${y - r * 2.5}Q${d} ${y - r * 2.9} ${d - r * 1.3} ${y - r * 2.1}" ${t}/>`
    return ''
  }

  function boca(tipo, [x, y, w], mono, fundo) {
    const tinta = mono ? fundo : TINTA
    if (tipo === 'o') return `<ellipse cx="${x}" cy="${y + w * .6}" rx="${w * .55}" ry="${w * .68}" fill="${tinta}"/>` +
      (mono ? '' : `<ellipse cx="${x}" cy="${y + w * 1.02}" rx="${w * .32}" ry="${w * .2}" fill="${LINGUA}"/>`)
    if (tipo === 'lingua') return (mono ? '' : `<path d="M${x + w * .02} ${y + w * .38}h${w * .56}v${w * .34}a${w * .28} ${w * .28} 0 0 1 ${-w * .56} 0Z" fill="${LINGUA}"/><path d="M${x + w * .3} ${y + w * .45}v${w * .3}" stroke="#d94d6c" stroke-width="1.2" stroke-linecap="round"/>`) +
      `<path d="M${x - w * .8} ${y}Q${x} ${y + w * .75} ${x + w * .8} ${y - w * .1}" fill="none" stroke="${tinta}" stroke-width="3" stroke-linecap="round"/>`
    if (tipo === 'sorriso') return `<g transform="rotate(-9 ${x} ${y})">${bocao([x, y, w * .82], mono, fundo, true)}</g>`
    return bocao([x, y, w], mono, fundo)
  }

  /* Partes do bicho, para quem monta o SVG (a página anima os olhinhos).
     mono: o logo, numa cor só, com olhos e boca vazados na cor do fundo e sem bochechas. */
  function partes(nome, { mono = false, fundo = '#000' } = {}) {
    const f = forma(nome)
    const b = BICHOS[f]
    const [, , y] = b.olhos
    const id = `zz-${f}`
    const enfeite = mono ? '' :
      `<clipPath id="${id}">${b.forma}</clipPath><g clip-path="url(#${id})">` +
      `<g fill="${f === 'bia' ? '#b0174f' : BOCHECHA}" opacity="${f === 'bia' ? .55 : 1}">` +
      b.bochechas.map(([cx, cy, cr]) => `<circle cx="${cx}" cy="${cy}" r="${cr}"/>`).join('') + '</g>' +
      '<ellipse cx="26" cy="14" rx="16" ry="6" fill="#fff" opacity=".2" transform="rotate(-18 26 14)"/></g>'
    return {
      forma: f,
      olhoX: 50,
      olhoY: y,
      mexe: .7,
      corpo: `<g fill="currentColor">${b.forma}</g>` + enfeite,
      olhos: '',
      pupilas: olhinhos(mono ? 'bola' : b.olhar, b.olhos, mono ? fundo : TINTA, mono),
      boca: boca(mono ? 'bocao' : b.jeito, b.boca, mono, fundo),
      frente: mono ? '' : sobrancelhas(b.sobrancelhas, b.olhos),
      casca: '',
    }
  }

  // SVG pronto, parado (para imagens, favicon e kit). olhar: para onde olha, de -1 a 1
  function svg(nome, cor, { size = 100, mono = false, fundo = '#000', olhar = [0, 0], extra = '' } = {}) {
    const p = partes(nome, { mono, fundo })
    const [lx, ly] = olhar
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100" style="color:${cor};overflow:visible"${extra}>` +
      p.corpo + `<g transform="translate(${(lx * 3).toFixed(2)} ${(ly * 2.4).toFixed(2)})">${p.pupilas}</g>` + p.boca + p.frente + '</svg>'
  }

  const api = { TINTA, APELIDOS, forma, partes, svg }
  if (typeof module === 'object' && module.exports) module.exports = api
  else raiz.ZaiBichos = api
})(typeof window !== 'undefined' ? window : globalThis)
