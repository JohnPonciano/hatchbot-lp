/* Os ZaiZaibots: formas chapadas numa cor só, com os dois olhinhos de pílula.
   Cada formato vem de um objeto da cultura asiática.
   Um arquivo só, usado pela página (window.ZaiBichos) e pelo gerador do kit de mídia (require).
   Todos desenhados num quadro de 100 x 100. */
;(function (raiz) {
  const TINTA = '#141414'

  // Os nomes antigos dos formatos continuam funcionando
  const APELIDOS = { flower: 'lia', clover: 'bia', square: 'teo', star: 'nina', bean: 'davi', round: 'rafa' }
  const NOMES = ['zai', 'lia', 'bia', 'teo', 'nina', 'davi', 'rafa']
  const forma = nome => APELIDOS[nome] || (NOMES.includes(nome) ? nome : 'zai')

  const petala = '<path d="M50 52C37 40 35 22 44 8l6 7 6-7c9 14 7 32-6 44Z"/>'

  const FORMAS = {
    // onigiri, o bolinho de arroz: o símbolo da marca
    zai: '<path d="M50 20 84 78H16Z" stroke="currentColor" stroke-width="24" stroke-linejoin="round"/>',
    // cabaça (hyōtan), com o cabinho e a folha
    lia: '<circle cx="50" cy="66" r="29"/><circle cx="50" cy="31" r="18"/><path d="M38 44h24v12H38Z"/>' +
      '<rect x="47" y="5" width="6" height="12" rx="3"/><path d="M53 12c6-8 16-8 20-4-6 6-14 7-20 4Z"/>',
    // flor de cerejeira (sakura), com o chanfro na ponta de cada pétala
    bia: [0, 72, 144, 216, 288].map(a => `<g transform="rotate(${a} 50 52)">${petala}</g>`).join('') + '<circle cx="50" cy="52" r="20"/>',
    // lanterna de papel (chōchin), com as tampas e a alcinha
    teo: '<path d="M27 22Q11 50 27 80H73Q89 50 73 22Z"/><rect x="31" y="14" width="38" height="10" rx="3"/><rect x="31" y="78" width="38" height="10" rx="3"/>' +
      '<path d="M44 14c0-8 12-8 12 0" fill="none" stroke="currentColor" stroke-width="4"/>',
    // guioza (pastelzinho chinês), com as dobrinhas em cima
    nina: '<path d="M6 70C10 38 30 24 50 24s40 14 44 46c-14 10-30 14-44 14S20 80 6 70Z"/>' +
      [[22, 34], [36, 25], [50, 22], [64, 25], [78, 34]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8"/>`).join(''),
    // folha de ginkgo, com o recorte no meio e o cabinho
    davi: '<path d="M50 76C30 76 6 56 8 26c14-12 30-12 39-4l3 12 3-12c9-8 25-8 39 4 2 30-22 50-42 50Z"/>' +
      '<path d="M50 72v20" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>',
    // taiyaki, o bolinho japonês em forma de peixe
    rafa: '<path d="M10 56C10 36 30 24 54 25c14 1 24 8 30 17l11-12c4 15 4 29-1 40L84 60C78 72 64 82 44 81 24 80 10 72 10 56Z"/>' +
      '<path d="M34 28c4-10 18-13 26-7l-6 6Z"/><path d="M40 80c4 6 12 8 18 5l-4-6Z"/>',
  }

  // Centro do par de olhinhos de cada formato
  const OLHOS = { zai: [50, 52], lia: [50, 64], bia: [50, 52], teo: [50, 50], nina: [50, 58], davi: [50, 48], rafa: [40, 52] }

  function olhinhos([x, y], cor) {
    const a = x - 7, b = x + 7 // dois olhos de pílula, um pouco inclinados
    return `<g fill="${cor}"><rect x="${a - 3.5}" y="${y - 8.5}" width="7" height="17" rx="3.5" transform="rotate(-8 ${a} ${y})"/>` +
      `<rect x="${b - 3.5}" y="${y - 9.5}" width="7" height="17" rx="3.5" transform="rotate(-8 ${b} ${y - 1})"/></g>`
  }

  /* Partes do bicho, para quem monta o SVG (a página anima os olhinhos).
     mono: o logo, com os olhinhos vazados na cor do fundo. */
  function partes(nome, { mono = false, fundo = '#000' } = {}) {
    const f = forma(nome)
    const [x, y] = OLHOS[f]
    return {
      forma: f,
      olhoX: x,
      olhoY: y,
      mexe: 1,
      corpo: `<g fill="currentColor">${FORMAS[f]}</g>` +
        (f === 'zai' ? `<rect x="36" y="68" width="28" height="23" rx="3" fill="${mono ? fundo : TINTA}"/>` : ''),
      olhos: '',
      pupilas: olhinhos([x, y], mono ? fundo : TINTA),
      boca: '',
      frente: '',
      casca: '',
    }
  }

  // SVG pronto, parado (para imagens, favicon e kit). olhar: para onde olha, de -1 a 1
  function svg(nome, cor, { size = 100, mono = false, fundo = '#000', olhar = [0, 0], extra = '' } = {}) {
    const p = partes(nome, { mono, fundo })
    const [lx, ly] = olhar
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100" style="color:${cor};overflow:visible"${extra}>` +
      p.corpo + `<g transform="translate(${(lx * 5).toFixed(2)} ${(ly * 4).toFixed(2)})">${p.pupilas}</g></svg>`
  }

  const api = { TINTA, APELIDOS, forma, partes, svg }
  if (typeof module === 'object' && module.exports) module.exports = api
  else raiz.ZaiBichos = api
})(typeof window !== 'undefined' ? window : globalThis)
