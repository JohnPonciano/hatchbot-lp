/* Os ZaiZaibots: frutas chapadas numa cor só, com os dois olhinhos de pílula.
   Um arquivo só, usado pela página (window.ZaiBichos) e pelo gerador do kit de mídia (require).
   Todos desenhados num quadro de 100 x 100. */
;(function (raiz) {
  const TINTA = '#141414'

  // Os nomes antigos dos formatos continuam funcionando
  const APELIDOS = { flower: 'lia', clover: 'bia', square: 'teo', star: 'nina', bean: 'davi', round: 'rafa' }
  const NOMES = ['zai', 'lia', 'bia', 'teo', 'nina', 'davi', 'rafa']
  const forma = nome => APELIDOS[nome] || (NOMES.includes(nome) ? nome : 'zai')

  const sementes = pts => `<g fill="#000" opacity=".22">${pts.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.4" ry="2.2"/>`).join('')}</g>`

  const FORMAS = {
    // par de cerejas, um Zai e outro Zai: o símbolo da marca
    zai: '<path d="M30 50C34 34 44 20 58 10M68 50C66 34 62 22 58 10" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/>' +
      '<path d="M58 10c8-6 22-6 28 2-8 6-20 6-28-2Z"/><circle cx="30" cy="68" r="22"/><circle cx="69" cy="70" r="24"/>',
    // pera
    lia: '<path d="M50 20c10 0 14 9 16 20 2 11 20 17 20 36 0 14-15 20-36 20S14 90 14 76c0-19 18-25 20-36 2-11 6-20 16-20Z"/>' +
      '<rect x="47" y="6" width="6" height="16" rx="3" transform="rotate(10 50 14)"/><path d="M53 15c6-9 18-10 23-5-6 7-16 8-23 5Z"/>',
    // morango
    bia: '<path d="M50 94C28 86 10 64 12 44c1-10 8-16 18-16h40c10 0 17 6 18 16 2 20-16 42-38 50Z"/>' +
      '<path d="M26 32 34 16 44 26 50 10 56 26 66 16 74 32Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>',
    // mirtilo, com a coroinha em cima
    teo: '<ellipse cx="50" cy="60" rx="40" ry="34"/><path d="M36 30 38 14 46 22 50 10 54 22 62 14 64 30Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M66 28c6-10 20-12 26-6-6 8-18 10-26 6Z"/>',
    // cacho de uva
    nina: '<path d="M50 20V8" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M52 13c8-8 22-8 28-1-8 7-20 7-28 1Z"/>' +
      [[28, 34], [50, 32], [72, 34], [38, 54], [62, 54], [50, 74], [24, 52], [76, 52]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15"/>`).join('') +
      '<path d="M30 40h40L50 76Z"/>',
    // banana
    davi: '<path d="M12 20C8 62 40 92 82 86c8-1 13-6 14-13C70 76 46 58 36 18Z"/>' +
      '<path d="M14 22 12 8 24 6 34 20Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>',
    // abacaxi
    rafa: '<path d="M50 40 32 22 44 27 38 5 50 20 62 5 56 27 68 22Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>' +
      '<ellipse cx="50" cy="67" rx="29" ry="29"/>',
  }

  // Detalhes por cima do corpo (sementinhas e o xadrez do abacaxi)
  const DETALHES = {
    bia: sementes([[30, 46], [70, 46], [26, 60], [74, 60], [38, 76], [62, 76], [50, 84]]),
    rafa: '<g fill="none" stroke="#000" stroke-opacity=".16" stroke-width="2"><path d="M28 54 58 92M40 42 76 86M60 40 76 58M24 72 40 92M72 54 42 92M60 42 24 82M40 41 24 58M76 74 62 92"/></g>',
  }

  // Centro do par de olhinhos de cada formato
  const OLHOS = { zai: [69, 70], lia: [50, 70], bia: [50, 52], teo: [50, 62], nina: [50, 48], davi: [44, 62], rafa: [50, 68] }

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
      corpo: `<g fill="currentColor">${FORMAS[f]}</g>` + (mono ? '' : DETALHES[f] || ''),
      olhos: '',
      // o símbolo tem duas cerejas, então ganha dois pares de olhinhos
      pupilas: olhinhos([x, y], mono ? fundo : TINTA) + (f === 'zai' ? olhinhos([30, 68], mono ? fundo : TINTA) : ''),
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
